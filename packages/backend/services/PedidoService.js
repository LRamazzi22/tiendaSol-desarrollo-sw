import { Pedido } from "../models/domain/pedidos/pedido.js";
import { DireccionEntrega } from "../models/domain/pedidos/direccionEntrega.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { FactoryNotificacion } from "../models/domain/notificaciones/factoryNotificacion.js";
import { Moneda } from "../models/domain/productos/moneda.js";
import { ItemPedido } from "../models/domain/pedidos/itemPedido.js";
import { validarUsuarioEncontrado } from "./Funciones.js"
import { validarProductoEncontrado } from "./Funciones.js";
import { TipoUsuario } from "../models/domain/usuarios/tipoUsuario.js";
import { EstadoPedido } from "../models/domain/pedidos/estadoPedido.js";
import { ServicesValidationException } from "../errors/ServicesValidationException.js";
import { PedidoMapper } from "../models/domain/pedidos/pedidoMapper.js";

export class PedidoService {

    constructor(pedidoRepository, usuarioRepository, productoRepository, notificacionService) {
        this.pedidoRepository = pedidoRepository;
        this.usuarioRepository = usuarioRepository;
        this.productoRepository = productoRepository;
        this.factoryNotificacion = new FactoryNotificacion("es");
        this.notificacionService = notificacionService;

    }

    pedidoToDTO(pedido) {
        return {
            id: pedido.id,
            comprador: pedido.comprador,
            vendedor: pedido.vendedor,
            moneda: pedido.moneda,
            direccionEntrega: pedido.direccionEntrega,
            items: pedido.items,
            estado: pedido.estado,
            fechaCreacion: pedido.fechaCreacion,
            historialEstados: pedido.historialEstados.map(h => ({
                estadoPedido: h.estadoPedido,
                usuario: h.usuario,
                motivo: h.motivo,
                fecha: h.fecha
            })),
            total: pedido.calcularTotal()
        }
    }

    generarMensajeNotificacion(producto) {
        producto.calcularTotal();
        const comprador = producto.comprador;
        const vendedor = producto.vendedor;
        const productos = producto.items
            .map(item => `- ${item.producto.nombre} x${item.cantidad} (${item.subTotal()} ${this.moneda})`)
            .join("\n");


        return `
        📢 Nuevo pedido para ${vendedor.nombre}

        👤 Comprador: ${comprador.nombre} (${comprador.email})
        🏠 Dirección de entrega: ${producto.direccionEntrega.toString()}
        💰 Total: ${producto.total} ${producto.moneda}

        🛒 Productos:
            ${productos}

            (${producto.subTotal()}

        Por favor, revisa el pedido en el sistema y confirma el estado.
            `;
    }

    // Creación de pedido -> Completado -> falta persisitir notificacion
    async crearPedido(data) {
        console.log("id producto: ", data.items[0].idProducto);

        const comprador = await validarUsuarioEncontrado(data.compradorId, this.usuarioRepository);
        console.log("Comprador encontrado: ", comprador);
        const producto = await this.productoRepository.findById(data.items[0].idProducto);
        const vendedorId = producto.vendedor;
        const vendedor = await this.usuarioRepository.findById(vendedorId)
        console.log("Id del vende:or ", vendedorId);
        console.log("Vendedor encontrado: ", vendedor);
        console.log("Tipo de comprador: ", comprador.tipo);

        if (comprador.tipo !== TipoUsuario.COMPRADOR) {

            throw new ServicesValidationException("El usuario debe ser de tipo 'COMPRADOR' para crear un pedido.");
        }
        if (vendedor.tipo != TipoUsuario.VENDEDOR) {
            throw new ServicesValidationException("El usuario debe ser de tipo 'VENDEDOR' para hacer esta accion.");
        }
        if (!data.items || data.items.length === 0) {
            throw new ServicesValidationException("El pedido debe contener al menos un item.");
        }

        const direccionEntrega = new DireccionEntrega(
            data.calle,
            data.altura,
            data.departamento,
            data.codigoPostal,
            data.ciudad,
            data.provincia,
            data.pais
        );

        const itemsPedidos = await Promise.all(
            data.items.map(async({ idProducto, cantidad }) => {
                const producto = await validarProductoEncontrado(idProducto, this.productoRepository);
                if (!producto.estaDisponible(cantidad)) {
                    throw new ServicesValidationException(`El producto ${producto.titulo} no tiene stock suficiente.`);
                }
                producto.reducirStock(cantidad);
                await this.productoRepository.update(producto._id, producto);
                return new ItemPedido(producto, cantidad, producto.precio);
            }));

        const pedidoNuevo = new Pedido(vendedor, comprador, Moneda[data.monedaCodigo], direccionEntrega, itemsPedidos);
        pedidoNuevo.nuevoPedido() // se completan atributos para la creación de un nuevo pedido.
        pedidoNuevo.calcularTotal(); // calculamos el pedido antes de guardarlo


        const pedidoMapeado = PedidoMapper.toPersitance(pedidoNuevo); // antes de persistirlo, lo mapeamos a un formato persistente

        const ret = await this.pedidoRepository.save(pedidoMapeado);

        // Asegurar que el objeto de dominio tenga el id generado por la persistencia
        pedidoNuevo.id = ret._id ? ret._id.toString() : (ret.id || ret._id);

        const notificacion = this.factoryNotificacion.crearSegunPedido(pedidoNuevo);

        if (this.notificacionService && typeof this.notificacionService.crear === 'function') {
            try {
                await this.notificacionService.crear(notificacion);
            } catch (err) {
                console.error('Error al persistir la notificacion para el pedido', ret.id, err);
            }
        }

        return this.pedidoToDTO(ret);
    }



    async modificarEstadoPedido(pedidoId, motivo, nuevoEstado, usuarioId) {
        const usuario = await validarUsuarioEncontrado(usuarioId, this.usuarioRepository);
        const pedido = await this.validarPedidoEncontrado(pedidoId);

        if (pedido.estado === nuevoEstado) {
            throw new ServicesValidationException(`El pedido ya está en estado ${nuevoEstado}.`);
        }

        const esCancelable = (p) => p.estado !== EstadoPedido.ENVIADO && p.estado !== EstadoPedido.ENTREGADO;

        const aplicar = async() => {
            pedido.actualizarEstado(nuevoEstado, usuario, motivo);
            const pedidoMapeado = PedidoMapper.toPersitance(pedido);
            await this.pedidoRepository.update(pedido.id, pedidoMapeado);

            // Enviar notificación cuando corresponda
            if (this.notificacionService && typeof this.notificacionService.crear === 'function') {
                if (nuevoEstado === EstadoPedido.ENVIADO || nuevoEstado === EstadoPedido.CANCELADO) {
                    const notificacion = this.factoryNotificacion.crearSegunPedido(pedido);
                    try {
                        await this.notificacionService.crear(notificacion);
                    } catch (err) {
                        console.error('Error al persistir la notificacion tras cambiar estado del pedido', pedido.id, err);
                    }
                }
            }

            return this.pedidoToDTO(pedido);
        };

        switch (usuario.tipo) {
            case TipoUsuario.VENDEDOR:
                if (nuevoEstado === EstadoPedido.ENVIADO) {
                    return await aplicar();
                }
                if (nuevoEstado === EstadoPedido.CONFIRMADO && pedido.estado === EstadoPedido.PENDIENTE) {
                    pedido.items = await Promise.all(pedido.items.map(async(i) => {
                        const producto = i.producto

                        // Aumento la cantidad de ventas para realizar filtrado
                        producto.cantidadVentas = (producto.cantidadVentas || 0) + i.cantidad;

                        await this.productoRepository.update(producto._id, producto);
                        return new ItemPedido(producto, i.cantidad, producto.precio);
                    }));
                    return await aplicar();
                }
                break;

            case TipoUsuario.COMPRADOR:
                if (nuevoEstado === EstadoPedido.CANCELADO && pedido.estado === EstadoPedido.CONFIRMADO) {
                    pedido.restituirStock();
                    return await aplicar();
                } else if (nuevoEstado === EstadoPedido.CANCELADO && esCancelable(pedido)) {
                    return await aplicar();
                }
                break;
        }

        throw new ServicesValidationException(
            `Acción no permitida para el usuario ${usuarioId} con rol ${usuario.tipo} hacia ${nuevoEstado}.`
        );
    }


    // Obtener historial -> Completado
    async obtenerHistorialPedidos(usuarioId) {
        await validarUsuarioEncontrado(usuarioId, this.usuarioRepository); // validamos usuario antes de siquiera buscarlo
        const usuario = await this.usuarioRepository.findById(usuarioId);
        const rol = usuario.tipo;
        console.log("rol", rol)
        const historialPedidos = await this.pedidoRepository.obtenerHistorialPedidos(rol, usuarioId);

        if (historialPedidos.length === 0) {
            throw new NotFoundError(`El usuario con id: ${usuarioId} no tiene pedidos en su historial.`);
        }

        return historialPedidos.map(p => this.pedidoToDTO(p));
    }


    // MÉTODOS AUXILIARES

    async validarPedidoEncontrado(pedidoId) {
        const pedido = await this.pedidoRepository.findById(pedidoId);
        if (!pedido) {
            throw new NotFoundError(`El pedido de id: ${pedidoId} no se ha encontrado`);
        }
        return pedido;
    }

    comprobarUsuario(idUsuario1, idUsuario2) {
        if (idUsuario1 != idUsuario2) {
            throw new ServicesValidationException("Este pedido no es suyo.");
        }
    }

}