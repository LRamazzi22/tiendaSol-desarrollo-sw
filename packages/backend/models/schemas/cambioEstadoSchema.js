import mongoose from "mongoose";
import { EstadoPedido } from "../domain/pedidos/estadoPedido";

export const cambioEstadoSchema = new mongoose.Schema({
    estado:{
        type: String,
        enum: Object.values(EstadoPedido),
        required: true
    },
    pedido:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Pedido",
        required: true
    },
    usuario:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
    },
    motivo:{
        type: String,
        required: true
    },
    fecha:{
        type: Date,
        required: true
    }
})