import mongoose from "mongoose";
import { Producto } from "../models/domain/productos/producto.js";

const productoSchema = new mongoose.Schema({
  vendedor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true
  },
  titulo: {
    type: String,
    required: true,
    trim: true
  },
  descripcion: {
    type: String,
    trim: true
  },
  categoria: [{
    type: String,
    trim: true
  }],
  moneda: {
    type: String,
    enum: ["DOLAR_USA", "PESO_ARG", "EURO"],
    default: "DOLAR_USA"
  },
  precio: {
    type: Number,
    default: 0
  },
  stock: {
    type: Number,
    default: 0
  },
  cantidadVentas: {
    type: Number,
    default: 0
  },
  fotos: [{
    type: String
  }],
  activo: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  collection: "productos"
});

productoSchema.loadClass(Producto);

export const ProductoModel = mongoose.model("Producto", productoSchema);
