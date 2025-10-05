import mongoose, { mongo } from "mongoose";
import { ProductoModel } from "../schemas/productoSchema.js";
import { DomainValidationException } from "../../errors/DomainValidationException.js";

export class ProductoRepository {

    constructor() {
        this.model = ProductoModel;
    }

    async findAll()
    {
        const productos = await this.model.find();
        return productos;
    }

    async findById(id)
    {
        this.validarIdIngresado(id)
        const producto = await this.model.findById(id);
        return producto;        
    }

    async save(producto)
    {
        const nuevoProducto = new this.model(producto);
        return await nuevoProducto.save();
    }

    async update(id, productoModificado)
    {
        this.validarIdIngresado(id)
        return await this.model.findByIdAndUpdate(id, productoModificado, { new: true });
    }

    async delete(id)
    {
        this.validarIdIngresado(id)
        return await this.model.findByIdAndDelete(id);
    }

    validarIdIngresado(id)
    {
        if( !(mongoose.Types.ObjectId.isValid(id)) )
        {
            throw new DomainValidationException("Se ha ingresado un id con formato inválido.");
        }
    }

}