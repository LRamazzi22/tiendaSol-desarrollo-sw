import mongoose from "mongoose";
import { Producto } from "../domain/productos/producto.js";
import { Usuario } from "../domain/usuarios/usuario.js";
import { Moneda } from "../domain/productos/moneda.js";
import { Categoria } from "../domain/productos/categoria.js";

const productoSchema = new mongoose.Schema({
    vendedor:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
    },
    titulo:{
        type: String,
        required: true,
    },
    descripcion:{
        type: String,
        required: true,
    },
    precio:{
        type: Number,
        required: true,
        min:0
    },
    moneda:{
        type: String,
        enum: Object.values(Moneda)
    },
    stock:{
        type: Number,
        required: true,
        min:0
    },
    categorias:{
        type: [mongoose.Schema.Types.ObjectId],
        ref: "Categoria",
        required: true
    },
    fotos:[String], // Es una lista de paths a las fotos, considerar bien a futuro,
    activo:{
        type: Boolean,
        required: true
    },
    cantidadVentas: {
    type: Number,
    default: 0
    }     
    },
    {
        timestamps: true,
        collection: 'Producto'
    }
);
productoSchema.pre(/^find/, function(next) {
  this.populate({
    path: 'categorias',
    select: 'nombre -_id'
  });
  next();
});

productoSchema.loadClass(Producto);

export const ProductoModel = mongoose.model("Producto", productoSchema);