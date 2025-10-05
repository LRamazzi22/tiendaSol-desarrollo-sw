import mongoose from "mongoose";
import { Categoria } from "../domain/productos/categoria.js";

const categoriaSchema = new mongoose.Schema({
    nombre:{
        type: String,
        required: true,
    }
})

categoriaSchema.loadClass(Categoria);

export const CategoriaModel = mongoose.model("Categoria", categoriaSchema);