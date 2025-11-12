import mongoose from "mongoose";
import { Usuario } from "../domain/usuarios/usuario.js"
import { TipoUsuario } from "../domain/usuarios/tipoUsuario.js";

const usuarioSchema = new mongoose.Schema({
    nombre:{
        type: String,
        required: true,
        unique: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    telefono:{
        type: String,
        required: true
    },
    tipo:{
        type: String,
        enum: Object.values(TipoUsuario),
        required: true
    },
    password:{
        type: String,
        required : true
    }},
    {
        timestamps: true,
        collection: 'usuarios'
    }
)

usuarioSchema.loadClass(Usuario);

export const UsuarioModel = mongoose.model("Usuario", usuarioSchema);