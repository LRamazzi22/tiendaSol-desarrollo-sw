import { ProductoModel } from "../schemas/productoSchema.js";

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
        return await this.model.findByIdAndUpdate(id, productoModificado, { new: true });
    }

    async delete(id)
    {
        return await this.model.findByIdAndDelete(id);
    }

}