import { Producto } from "../models/domain/productos/producto.js";
import { validarUsuarioEncontrado } from "./funciones.js";
import { validarProductoEncontrado } from "./funciones.js";
export class ProductoService {

    constructor(productoRepository, usuarioRepository) {
        this.productoRepository = productoRepository;
        this.usuarioRepository = usuarioRepository;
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
        //this.productoRepository.update(producto);
        return producto;
    }

    async eliminarProducto(idProducto) {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);
        producto.eliminarProducto();
        return producto;
    }



}