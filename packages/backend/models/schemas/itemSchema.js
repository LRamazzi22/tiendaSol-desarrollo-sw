import mongoose from "mongoose";

export const ItemSchema = new mongoose.Schema({
        producto: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Producto",
            required: true
        },
        cantidad: {
            type: Number,
            required: true,
            min: 0
        },
        precioUnitario: {
            type: Number,
            required: true,
            min: 0
        }
    }, {
        _id: false
    })
    /*
    ItemSchema.pre(/^find/, function(next) {
        this.populate({
            // 1. Le decís que entre a 'items' y popule el campo 'producto'
            path: 'items.producto',

            // 2. Le decís que de 'producto', solo te traiga el 'titulo'
            select: 'titulo -_id'
        });
        next();
    });*/