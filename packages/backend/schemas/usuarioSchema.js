import mongoose from "mongoose";
import { Usuario } from "../models/domain/usuarios/usuario.js";

const usuarioSchema = new mongoose.Schema({
    nombre:{
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    tipo:{
        type: String,
        required: true,
        trim: true,
        enum: ['COMPRADOR', 'VENDEDOR', 'ADMIN']
    }},
    {
        timestamps: true,
        collection: 'usuarios'
    }
)

usuarioSchema.loadClass(Usuario);


export const UsuarioModel = mongoose.model('Usuario', usuarioSchema);