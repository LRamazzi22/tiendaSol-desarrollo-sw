import mongoose from "mongoose";
import { Pedido } from "../domain/pedidos/pedido.js";
import { Moneda } from "../domain/productos/moneda.js";
import { DireccionEntregaSchema } from "./direccionEntregaSchema.js"
import { ItemSchema } from "./itemSchema.js"
import { EstadoPedido } from "../domain/pedidos/estadoPedido.js";
import { cambioEstadoSchema } from "./cambioEstadoSchema.js"

// TODO:
const pedidoSchema = new mongoose.Schema({
    comprador: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
    },
    vendedor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
    },
    moneda: {
        type: String,
        enum: Object.values(Moneda),
        required: true
    },
    direccionEntrega: {
        type: DireccionEntregaSchema,
        required: true
    },
    items: {
        type: [ItemSchema],
        required: true,
    },
    estado: {
        type: String,
        enum: Object.values(EstadoPedido),
        required: true,
    },
    fechaCreacion: {
        type: Date,
        required: true
    },
    historialEstados: {
        type: [cambioEstadoSchema],
    },
    total: {
        type: Number,
        required: true
    }
})


pedidoSchema.loadClass(Pedido);

export const PedidoModel = mongoose.model("Pedido", pedidoSchema);