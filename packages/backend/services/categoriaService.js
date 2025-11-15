import { Categoria } from "../models/domain/productos/categoria.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { ServicesValidationException } from "../errors/ServicesValidationException.js";

export class CategoriaService {
    constructor(categoriaRepository) {
        this.categoriaRepository = categoriaRepository;
    }

    async obtenerTodas() {
        return await this.categoriaRepository.findAll();
    }

    async crearCategoria(nombre) {
        if (!nombre || typeof nombre !== "string") {
            throw new ServicesValidationException("Nombre de categoría inválido");
        }

        const existente = await this.categoriaRepository.findByNombre(nombre);
        if (existente) {
            return existente;
        }

        const nueva = new Categoria(nombre);
        return await this.categoriaRepository.save(nueva);
    }

    async obtenerPorId(id) {
        const categoria = await this.categoriaRepository.findById(id);
        if (!categoria) {
            throw new NotFoundError(`No se encontró la categoría con id ${id}`);
        }
        return categoria;
    }

    async crearCategoriaSiNoExiste(nombre) {
    if (!nombre || typeof nombre !== "string") {
        throw new ServicesValidationException("Nombre de categoría inválido");
    }

    const existente = await this.categoriaRepository.findByNombre(nombre);
    if (existente) {
        return existente;
    }

    const nueva = new Categoria(nombre);
    return await this.categoriaRepository.save(nueva);
}

}
