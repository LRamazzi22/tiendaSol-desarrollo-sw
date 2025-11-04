import { Producto } from "../models/domain/productos/producto.js";
import mongoose from "mongoose"
import { validarUsuarioEncontrado } from "./Funciones.js";
import { validarProductoEncontrado } from "./Funciones.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { UsuarioModel } from "../models/schemas/usuarioSchema.js";
import { ServicesValidationException } from "../errors/ServicesValidationException.js"
export class ProductoService {

    constructor(productoRepository, usuarioRepository, categoriaRepository, categoriaService) {
        this.productoRepository = productoRepository;
        this.usuarioRepository = usuarioRepository;
        this.categoriaRepository = categoriaRepository;
        this.categoriaService = categoriaService;
    }

    async obtenerNombreUsuario(id)
    {
        const user = await this.usuarioRepository.findById(id);
        const userObj = user.toObject();
        return userObj.nombre;
    }

    async productoToDTO(producto) {
        const productoObj = producto.toObject();
        return {
            ...productoObj, 
            nombreVendedor: await this.obtenerNombreUsuario(productoObj.vendedor)
        }
    }

    async crearProducto(data) {
        const vendedor = await validarUsuarioEncontrado(data.idUsuario, this.usuarioRepository);
        const producto = new Producto(vendedor, data.titulo, data.descripcion, data.precio, data.monedaCodigo);
        producto.stock = data.stock;
        data.fotos.forEach(foto => producto.agregarImagen(foto));

        if (Array.isArray(data.categorias)) {
        for (const nombreCategoria of data.categorias) {
            const categoria = await this.categoriaService.crearCategoriaSiNoExiste(nombreCategoria);
            producto.agregarCategoria(categoria);
        }
    }

        const ret = await this.productoRepository.save(producto);
        return await this.productoToDTO(ret);
    }

    async findById(id){
        const producto = await this.productoRepository.findById(id);
        if( !producto )
        {
            throw new NotFoundError("El producto no se ha encontrado");
        }
        return await this.productoToDTO(producto);
    }

    async agregarStock(idProducto, cantidad) {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);
        producto.sumarStock(cantidad);
        await this.productoRepository.update(producto._id, producto);
        return producto;
    }

    async agregarCategoria(idProducto, idCategoria)
    {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);

        const categoria = await this.validarCategoriaEncontrada(idCategoria);

        producto.agregarCategoria(categoria);

        await this.productoRepository.update(producto._id, producto);

        return producto;
    }

    async eliminarProducto(idProducto) {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);

        await producto.eliminarProducto();

        await this.productoRepository.update(idProducto, producto);

        return producto;
    }

    async validarCategoriaEncontrada(idCategoria)
    {
        try{
            const categoria = await this.categoriaRepository.findById(idCategoria);
            if( !categoria )
            {
                throw new NotFoundError(`Categoria de id: ${idCategoria} no se ha encontrado`);
            }
            return categoria;
        } catch(error)
        {
            throw new NotFoundError(`Categoria de id: ${idCategoria} no se ha encontrado`);
        }
    }

    async productosPaginadosToDTO(productosPaginados){
        return{
            total: productosPaginados.total,
            page: productosPaginados.page,
            limit: productosPaginados.limit,
            data: await Promise.all(productosPaginados.data.map( p => this.productoToDTO(p)))
        }
    }

    // Lucas: Hice modificaciones en el findByIdVendeor acá y en el repository para que, en caso de no mandar id, se mande todo
    // DISCUTIR POR LAS DUDAS CON EL TEAM
    async findByIdVendedor(idVendedor, page, limit, filtros) {

        if( idVendedor )
        {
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
        }
        const productosPaginados = await this.productoRepository.findByIdVendedor(idVendedor, page, limit, filtros);
        return await this.productosPaginadosToDTO(productosPaginados)
    }
}