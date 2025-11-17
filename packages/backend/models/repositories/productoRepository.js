import mongoose, { mongo } from "mongoose";
import { ProductoModel } from "../schemas/productoSchema.js";
import { DomainValidationException } from "../../errors/DomainValidationException.js";
import { CategoriaModel } from "../schemas/categoriaSchema.js";
import { CategoriaRepository } from "./CategoriaRepository.js";

export class ProductoRepository {

    constructor() {
        this.model = ProductoModel;
    }

    async findAll() {
        const productos = await this.model.find();
        return productos.filter(p => p.activo);
    }

    async findById(id) {
        this.validarIdIngresado(id);
        const producto = await this.model.findById(id).populate('categorias');
        return producto;
    }

    async save(producto) {
        const nuevoProducto = new this.model(producto);
        const toRet = await nuevoProducto.save();
        return toRet.depopulate("vendedor");
    }

    async update(id, productoModificado) {
            this.validarIdIngresado(id);
            return await this.model.findByIdAndUpdate(
                id, 
                { $set: productoModificado },
                { new: true }
        );
    }

    async delete(id) {
        this.validarIdIngresado(id)
        return await this.model.findByIdAndDelete(id);
    }

    validarIdIngresado(id) {
        if (!(mongoose.Types.ObjectId.isValid(id))) {
            throw new DomainValidationException("Se ha ingresado un id con formato inválido.");
        }
    }

    async findByFilter(idVendedor, page = 1, limit = 10, filtros) {
        const query = {};

        // 2. Solo si idVendedor existe, lo convierte y lo agrega al query
        if (idVendedor) {
            const vendedorID = new mongoose.Types.ObjectId(idVendedor);
            query.vendedor = vendedorID;
        }


        filtros = filtros || {};



        // Filtros dinámicos
        if (filtros.excluirId) {
             query._id = { $ne: new mongoose.Types.ObjectId(filtros.excluirId) };
}
        if (filtros.titulo) {
            query.titulo = { $regex: filtros.titulo, $options: 'i' };
        }
        if (filtros.descripcion) {
            query.descripcion = { $regex: filtros.descripcion, $options: 'i' };
        }
        if (filtros.minPrice || filtros.maxPrice) {
            query.precio = {};
            if (filtros.minPrice) query.precio.$gte = filtros.minPrice;
            if (filtros.maxPrice) query.precio.$lte = filtros.maxPrice;


        }

        /* if (filtros.categoria) {
            const nombres = Array.isArray(filtros.categoria) ?
                filtros.categoria : [filtros.categoria];

            const categorias = await CategoriaModel.find({ nombre: { $in: nombres } });
            const categoriaIds = categorias.map(c => c._id);

            if (!categoriaIds.length) {
                return { total: 0, page: Number(page), limit: Number(limit), data: [] };
            }

            query.categorias = { $in: categoriaIds };
        }

        if (filtros.activo !== undefined) {
            query.activo = filtros.activo;
        } */

           if (filtros.categoria) {
    const nombres = Array.isArray(filtros.categoria)
        ? filtros.categoria
        : [filtros.categoria];

    const categoriaRepo = new CategoriaRepository();

    const categorias = await Promise.all(
        nombres.map(nombre => categoriaRepo.findByNombre(nombre))
    );

    const categoriaIds = categorias
        .filter(cat => cat !== null)
        .map(cat => cat._id);

    query.categorias = { $in: categoriaIds };
}


        // Ordenamiento
        const sort = {};
        switch (filtros.orden) {
            case 'asc':
                sort.precio = 1;
                break;
            case 'desc':
                sort.precio = -1;
                break;
            case 'ventas':
                sort.cantidadVentas = -1;
                break;
        }

        // Paginación
        const offset = (page - 1) * limit;
        const total = await this.model.countDocuments(query);
        const data = await this.model // Lucas att: Lo modifiqué para que solo retornemos productos activos, así el botón de elimina
        .find({ ...query, activo: true })
        .populate('categorias')
        .sort(sort)
        .skip(offset)
        .limit(limit);

        return {
            total,
            page: Number(page),
            limit: Number(limit),
            data
        };

    }
}