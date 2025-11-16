import { PedidoModel } from "../schemas/pedidoSchema.js";
import { DireccionEntrega } from "../domain/pedidos/direccionEntrega.js";
import { ItemPedido } from "../domain/pedidos/itemPedido.js";
import { Pedido } from "../domain/pedidos/pedido.js";
import { CambioEstadoPedido } from "../domain/pedidos/cambioEstadoPedido.js";
import mongoose from "mongoose";
export class PedidoRepository {

    constructor() {
        this.model = PedidoModel
    }

    async findAll() {
        const pedidos = await this.model.find().populate("comprador").populate("vendedor").populate("items.producto").populate("historialEstados.usuario");
        return pedidos.map(p => this.reconstruirPedido(p));
    }

    async findById(id) {
        this.validarIdIngresado(id);
        const pedidoRet = await this.model.findById(id).populate("comprador").populate("vendedor").populate("items.producto").populate("direccionEntrega");
        return this.reconstruirPedido(pedidoRet);
    }

    async save(pedido) {
        const pedidoNuevo = new this.model(pedido);
        return await pedidoNuevo.save();
    }

    async update(id, pedidoActualizado) {
        this.validarIdIngresado(id);
        //const pedidoAGuardar = new this.model(pedidoActualizado);
        return await this.model.findByIdAndUpdate(id, pedidoActualizado, { new: true });
    }

    async delete(id) {
        this.validarIdIngresado(id);
        return await this.model.findByIdAndDelete(id);
    }

    async obtenerHistorialPedidos(rol, id) {
        this.validarIdIngresado(id);
        let filtro = {};
        if (rol == "COMPRADOR") {
            filtro = {
                comprador: id,
            };
        }
        if (rol == "VENDEDOR") {
            filtro = {
                vendedor: id,
            };
        }
        const orden = {
            fechaCreacion: -1
        };

        const pedidos = await this.model.find(filtro)
            .sort(orden)
            .populate("comprador")
            .populate("vendedor")
            .populate("items.producto")
            .populate("historialEstados.usuario")
            .populate("direccionEntrega");

        return pedidos.map(p => this.reconstruirPedido(p));
    }

    validarIdIngresado(id) {
        if (!(mongoose.Types.ObjectId.isValid(id))) {
            throw new DomainValidationException("Se ha ingresado un id con formato inválido.");
        }
    }

    // Al tener al pedido con atributos embebidos, debemos reconstruirlo correctamente, instanciando cada
    // una de los objetos que tiene dentro de sí

    reconstruirPedido(pedidoData) {

        if (!pedidoData) {
            return null;
        }

        console.log(pedidoData);

        // Construimos la dirección.
        const direccionEntrega = new DireccionEntrega(
            pedidoData.direccionEntrega.calle,
            pedidoData.direccionEntrega.altura,
            pedidoData.direccionEntrega.departamento,
            pedidoData.direccionEntrega.codigoPostal,
            pedidoData.direccionEntrega.ciudad,
            pedidoData.direccionEntrega.provincia,
            pedidoData.direccionEntrega.pais
        );

        // Construimos cada item de pedido.
        const itemsPedidos = pedidoData.items.map(itemData =>
            new ItemPedido(
                itemData.producto,
                itemData.cantidad,
                itemData.precioUnitario
            )
        );

        // Construimos pedido
        const pedido = new Pedido(
            pedidoData.vendedor,
            pedidoData.comprador,
            pedidoData.moneda,
            direccionEntrega,
            itemsPedidos
        );

        // Insertamos resto de datos
        pedido.id = pedidoData._id.toString();
        pedido.estado = pedidoData.estado;
        pedido.fechaCreacion = pedidoData.fechaCreacion;
        pedido.total = pedidoData.total;

        if (pedidoData.historialEstados && pedidoData.historialEstados.length > 0) {
            pedido.historialEstados = pedidoData.historialEstados.map(historialData =>
                new CambioEstadoPedido(
                    historialData.estadoPedido,
                    pedido,
                    historialData.usuario,
                    historialData.motivo,
                    historialData.fecha
                )
            );
        }
        return pedido;
    }
}