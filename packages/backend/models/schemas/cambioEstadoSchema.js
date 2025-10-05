import mongoose from "mongoose";
import { EstadoPedido } from "../domain/pedidos/estadoPedido.js";

export const cambioEstadoSchema = new mongoose.Schema({
    estadoPedido:{
        type: String,
        enum: Object.values(EstadoPedido),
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
    }},
    {
        _id: false
})