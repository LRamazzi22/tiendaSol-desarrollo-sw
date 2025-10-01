import { Pedido } from "../models/domain/pedidos/pedido.js";
import { DireccionEntrega } from "../models/domain/pedidos/direccionEntrega.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { FactoryNotificacion } from "../models/domain/notificaciones/factoryNotificacion.js";
import { Moneda } from "../models/domain/productos/moneda.js";
import { ItemPedido } from "../models/domain/pedidos/itemPedido.js";
import { validarUsuarioEncontrado } from "./funciones.js"
import { validarProductoEncontrado } from "./funciones.js";
import { TipoUsuario } from "../models/domain/usuarios/tipoUsuario.js";
import { EstadoPedido } from "../models/domain/pedidos/estadoPedido.js";


export class PedidoService {

    constructor(pedidoRepository, usuarioRepository, productoRepository) {
        this.pedidoRepository = pedidoRepository;
        this.usuarioRepository = usuarioRepository;
        this.productoRepository = productoRepository;
        this.factoryNotificacion = new FactoryNotificacion();
    }

    async crearPedido(data) {
        const comprador = await validarUsuarioEncontrado(data.compradorId, this.usuarioRepository);

        const direccionEntrega = new DireccionEntrega(
            data.calle,
            data.altura,
            data.departamento,
            data.codigoPostal,
            data.ciudad,
            data.provincia,
            data.pais
        );

        console.log(data.items);
        const itemsPedidos = await Promise.all(

            data.items.map(async({ idProducto, cantidad }) => {

                const producto = await validarProductoEncontrado(idProducto, this.productoRepository);

                if (!producto.estaDisponible(cantidad)) {
                    throw new Error(`El producto ${producto.titulo} no tiene stock suficiente`);
                }
                producto.reducirStock(cantidad);
                return new ItemPedido(producto, cantidad);

            }));

        const pedidoNuevo = new Pedido(comprador, Moneda[data.monedaCodigo], direccionEntrega, itemsPedidos);

        await this.pedidoRepository.save(pedidoNuevo);

        const notificacion = this.factoryNotificacion.crearSegunPedido(pedidoNuevo);
        //Guardar la notifiacacion en el repositorio correspondiente
        return pedidoNuevo;
    }



    async modificarEstadoPedido(pedidoId, motivo, nuevoEstado, usuarioId) {

        const usuario = await validarUsuarioEncontrado(usuarioId, this.usuarioRepository);

        const pedido = await this.validarPedidoEncontrado(pedidoId);

        //Ver si el usuario que cancela tiene que ser el mismo del que compra
        if (usuario.tipo == TipoUsuario.VENDEDOR && nuevoEstado == EstadoPedido.ENVIADO) {

            pedido.actualizarEstado(nuevoEstado, usuario, motivo);
            await this.pedidoRepository.save(pedido);
            const notificacion = this.factoryNotificacion.crearSegunPedido(pedido);
            return pedido;
        }

        if (
            usuario.tipo == TipoUsuario.COMPRADOR &&
            nuevoEstado == EstadoPedido.CANCELADO &&
            pedido.estado != EstadoPedido.ENVIADO &&
            pedido.estado != EstadoPedido.ENTREGADO
        ) {
            pedido.actualizarEstado(nuevoEstado, usuario, motivo);
            await this.pedidoRepository.save(pedido);
            const notificacion = this.factoryNotificacion.crearSegunPedido(pedido);
            return pedido;
        }
        return null; // acción no permitida
    }


    async obtenerHistorialPedidos(usuarioId) {
        return await this.pedidoRepository.obtenerHistorialPedidos(usuarioId);
    }


    async validarPedidoEncontrado(pedidoId) {
        const pedido = await this.pedidoRepository.findById(pedidoId);
        if (!pedido) {
            throw new NotFoundError(`El pedido de id: ${pedidoId} no se ha encontrado`);
        }
        return pedido;
    }
}