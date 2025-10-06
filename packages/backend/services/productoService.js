import { Producto } from "../models/domain/productos/producto.js";
import { validarUsuarioEncontrado } from "./funciones.js";
import { validarProductoEncontrado } from "./funciones.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { UsuarioModel } from "../models/schemas/usuarioSchema.js";
import mongoose from "mongoose";
export class ProductoService {

    constructor(productoRepository, usuarioRepository, categoriaRepository) {
        this.productoRepository = productoRepository;
        this.usuarioRepository = usuarioRepository;
        this.categoriaRepository = categoriaRepository;
    }

    async crearProducto(data) {
        var idObject = new mongoose.Types.ObjectId();
        idObject = data.idUsuario;
        console.log("idObject", idObject);
        const vendedor = await validarUsuarioEncontrado(idObject, this.usuarioRepository);
        const producto = new Producto(vendedor, data.titulo, data.descripcion, data.precio, data.monedaCodigo);
        producto.stock = data.stock;
        const ret = await this.productoRepository.save(producto);
        return ret;
    }

    async agregarStock(idProducto, cantidad) {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);
        producto.sumarStock(cantidad);
        await this.productoRepository.update(producto._id, producto);
        return producto;
    }

    async agregarCategoria(idProducto, idCategoria) {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);

        const categoria = await this.validarCategoriaEncontrada(idCategoria);

        producto.agregarCategoria(categoria);

        await this.productoRepository.update(producto._id, producto);

        return producto;
    }

    async eliminarProducto(idProducto) {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);

        await this.productoRepository.delete(producto._id);

        return producto;
    }

    async validarCategoriaEncontrada(idCategoria) {
        try {
            const categoria = await this.categoriaRepository.findById(idCategoria);
            if (!categoria) {
                throw new NotFoundError(`Categoria de id: ${idCategoria} no se ha encontrado`);
            }
            return categoria;
        } catch (error) {
            throw new NotFoundError(`Categoria de id: ${idCategoria} no se ha encontrado`);
        }
    }

    async findByIdVendedor(idVendedor, page, limit, filtros) {
        if (!mongoose.Types.ObjectId.isValid(idVendedor)) {
            throw new ServicesValidationException("El id es invalido") // cambié de error a ServiceValidationException para que no de 500
        }
        const usuario = await UsuarioModel.findById(idVendedor)
        if (!usuario) {
            throw new ServicesValidationException("No existe el usuario con ese id")
        }
        if (usuario.tipo !== "VENDEDOR") {
            throw new ServicesValidationException("El usuario seleccionado no es un vendedor")
        }

        return await this.productoRepository.findByIdVendedor(idVendedor, page, limit, filtros);
    }

}