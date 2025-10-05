import { Categoria } from "../domain/productos/categoria.js";
import { CategoriaModel } from "../schemas/categoriaSchema.js";

export class CategoriaRepository
{
    constructor()
    {
        this.model = CategoriaModel;
        this.initializeData();
    }

    async initializeData() {
            await this.save(new Categoria(
                "Tecnología"
            ));
    
            await this.save(new Categoria(
                "Hogar"
            ));
    
            await this.save(new Categoria(
                "Refrigeradores"
            ));
        }

    async findAll()
    {
        const categorias = await this.model.find();
        return categorias;
    }

    async findById(id)
    {
        const categoria = await this.model.findById(id);
        return categoria
    }

    async save(categoria)
    {
        const nuevaCategoria = new this.model(categoria);
        return await nuevaCategoria.save()
    }

    async update(id, categoriaModificada)
    {
        return await this.model.findByIdAndUpdate(id, categoriaModificada, { new: true});
    }

    // Quizá lo ideal sea implementar a futuro eliminación lógica.
    async delete(id)
    {
        return await this.model.findByIdAndDelete(id);
    }
}