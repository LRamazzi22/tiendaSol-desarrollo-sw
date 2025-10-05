import { Producto } from "../models/domain/productos/producto.js";
import { validarUsuarioEncontrado } from "./funciones.js";
import { validarProductoEncontrado } from "./funciones.js";
export class ProductoService {

    constructor(productoRepository, usuarioRepository, categoriaRepository) {
        this.productoRepository = productoRepository;
        this.usuarioRepository = usuarioRepository;
        this.categoriaRepository = categoriaRepository;
    }

    async crearProducto(data) {
        const vendedor = await validarUsuarioEncontrado(data.idUsuario, this.usuarioRepository);
        const producto = new Producto(vendedor, data.titulo, data.descripcion, data.precio, data.monedaCodigo);
        producto.setStock(data.stock);
        this.productoRepository.save(producto);
        return producto;
        //No es necesario tener un stock inicial
    }

    async agregarStock(idProducto, cantidad) {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);
        producto.sumarStock(cantidad);
        //Método update a implementar --> Ver como integrar con mongo
        await this.productoRepository.update(producto);
        return producto;
    }

    async agregarCategoria(idProducto, idCategoria)
    {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);

        const categoria = await this.validarCategoriaEncontrada(idCategoria);

        producto.agregarCategoria(categoria);

        this.productoRepository.update(producto._id, producto);

        return producto;
    }

    async eliminarProducto(idProducto) {

        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);

        producto.eliminarProducto();

        return producto;
    }

    async validarCategoriaEncontrada(idCategoria)
    {
        try{
            const categoria = await this.categoriaRepository.findById(idCategoria);
            console.log(categoria);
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
}