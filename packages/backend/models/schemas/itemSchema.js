import mongoose from "mongoose";

export const ItemSchema = new mongoose.Schema({
    producto:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Producto",
        required: true
    },
    cantidad:{
        type: Number,
        required: true,
        min:0
    },
    precioUnitario:{
        type: Number,
        required: true,
        min: 0
    }
    },
    {
        _id: false
})