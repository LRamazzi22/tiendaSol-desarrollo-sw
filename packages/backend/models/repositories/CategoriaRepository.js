import { Categoria } from "../domain/productos/categoria.js";
import { CategoriaModel } from "../schemas/categoriaSchema.js";
import mongoose from "mongoose";

export class CategoriaRepository
{
    constructor()
    {
        this.model = CategoriaModel;
        this.initializeData();
    }

    async initializeData() {
        const cantCategorias = await this.model.countDocuments();
        if( cantCategorias === 0 )
        {
            await this.save(new Categoria(
                "Tecnología"
            ));

            await this.save(new Categoria(
                "Deporte"
            ));

            await this.save(new Categoria(
                "Hogar"
            ));

            await this.save(new Categoria(
                "Alimentos"
            ));
        }
    }

    async findAll()
    {
        const categorias = await this.model.find();
        return categorias;
    }

    async findById(id)
    {
        this.validarIdIngresado(id);
        const categoria = await this.model.findById(id);
        return categoria;
    }

    async save(categoria)
    {
        const nuevaCategoria = new this.model(categoria);
        return await nuevaCategoria.save()
    }

    async update(id, categoriaModificada)
    {
        const categoriaAGuardar = new this.model(categoriaModificada);
        this.validarIdIngresado(id);
        return await this.model.findByIdAndUpdate(id, categoriaAGuardar, { new: true});
    }

    // Quizá lo ideal sea implementar a futuro eliminación lógica.
    async delete(id)
    {
        this.validarIdIngresado(id);
        return await this.model.findByIdAndDelete(id);
    }

    validarIdIngresado(id)
    {
        if( !(mongoose.Types.ObjectId.isValid(id)) )
        {
            throw new DomainValidationException("Se ha ingresado un id con formato inválido.");
        }
    }

    async findByNombre(nombre) {
    const categoria = await this.model.findOne({ nombre: new RegExp(`^${nombre}$`, 'i') });
    return categoria;
}

}