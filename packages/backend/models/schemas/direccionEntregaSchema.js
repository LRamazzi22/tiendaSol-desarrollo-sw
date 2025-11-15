import mongoose from "mongoose";

export const DireccionEntregaSchema  = new mongoose.Schema({
    calle:{ 
        type: String, 
        required: true },
    altura:{ 
        type: String, 
        required: true },
    departamento:{ 
        type: String 
    },
    codigoPostal:{ 
        type: String, 
        required: true },
    ciudad:{ 
        type: String, 
        required: true },
    provincia:{ 
        type: String, 
        required: true },
    pais:{ 
        type: String, 
        required: true }
    },
  { 
    _id: false 
})