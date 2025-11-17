import { Producto } from "../models/domain/productos/producto.js";
import mongoose from "mongoose"
import { validarUsuarioEncontrado } from "./funciones.js";
import { validarProductoEncontrado } from "./funciones.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { UsuarioModel } from "../models/schemas/usuarioSchema.js";
import { ServicesValidationException } from "../errors/ServicesValidationException.js"
import fs from 'fs/promises';
import path from 'path';

import { fileURLToPath } from "url";

// Simular __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class ProductoService {

    constructor(productoRepository, usuarioRepository, categoriaRepository, categoriaService) {
        this.productoRepository = productoRepository;
        this.usuarioRepository = usuarioRepository;
        this.categoriaRepository = categoriaRepository;
        this.categoriaService = categoriaService;
        this.mediaPath = path.join(__dirname, '../media');
        this.ensureMediaDirectoryExists();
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

    async ensureMediaDirectoryExists() {
            try {
                await fs.access(this.mediaPath);
            } catch {
                await fs.mkdir(this.mediaPath, { recursive: true });
            }
        }

    async guardarImagenes(archivos) {
        const rutasGuardadas = [];

        for (const archivo of archivos) {
            const extension = path.extname(archivo.originalname);
            const nombreBase = path.basename(archivo.originalname, extension);
            const timestamp = Date.now();
            const nombreArchivo = `${nombreBase}_${timestamp}${extension}`;
            const rutaCompleta = path.join(this.mediaPath, nombreArchivo);
            
            await fs.writeFile(rutaCompleta, archivo.buffer);
            
            
            rutasGuardadas.push(nombreArchivo);
        }

        return rutasGuardadas;
    }

    async crearProducto(data) {
        const vendedor = await validarUsuarioEncontrado(data.idUsuario, this.usuarioRepository);
        const producto = new Producto(vendedor, data.titulo, data.descripcion, data.precio, data.monedaCodigo);
        producto.stock = data.stock;

        // Guardar imágenes si vienen en la request
        if (data.archivos && data.archivos.length > 0) {
            const rutasImagenes = await this.guardarImagenes(data.archivos);
            rutasImagenes.forEach(ruta => producto.agregarImagen(ruta));
        }
        // Si vienen URLs directas (backward compatibility)
        else if (data.fotos && data.fotos.length > 0) {
            data.fotos.forEach(foto => producto.agregarImagen(foto));
        }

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

    async modificarStock(idProducto, nuevoStock){
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);
        producto.definirStock(nuevoStock);
        await this.productoRepository.update(producto._id, producto);
        return producto;
    }

    async modificarDatos(idProducto, nuevoTitulo, nuevaDescripcion, nuevoPrecio){ // Quizá a futuro sea conveniente agregar una validacion del usuario que lo hace
        
        console.log(idProducto);
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);

        if( nuevoTitulo )
        {
            producto.titulo = nuevoTitulo;
        }

        if( nuevaDescripcion )
        {
            producto.descripcion = nuevaDescripcion;
        }

        if( nuevoPrecio )
        {
            producto.definirNuevoPrecio(nuevoPrecio);
        }
        console.log("llegue hasta acá papi")
        console.log(producto);
        await this.productoRepository.update(producto._id, producto);
        console.log("antes de devolver");
        console.log(producto);
        return producto;
    }

    async agregarCategoria(idProducto, categoriaNombre)
    {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);

        const categoria = await this.categoriaRepository.findByNombre(categoriaNombre);

        if( !categoria )
        {
            throw new NotFoundError("No se ha encontrado la categoría.")
        }

        producto.agregarCategoria(categoria);

        await this.productoRepository.update(producto._id, producto);

        return producto;
    }

    async eliminarCategoria(idProducto, categoriaNombre)
    {
        console.log("HOLA ESTAMOS EN SERVICE")
        console.log(categoriaNombre)

        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);
        console.log(producto.categorias);

        const categoria = await this.categoriaRepository.findByNombre(categoriaNombre);

        console.log(categoria);
        if( !categoria )
        {
            throw new NotFoundError("No se ha encontrado la categoría.")
        }

        producto.eliminarCategoriaProduct(categoria.nombre);

        console.log(producto.categorias);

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

    async agregarImagenUnica(idProducto, archivo) {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);
        const rutasGuardadas = await this.guardarImagenes([archivo]);
        const nuevaRuta = rutasGuardadas[0];
        producto.agregarImagen(nuevaRuta); 
        await this.productoRepository.update(producto._id, producto);
        return await this.productoToDTO(producto);
    }

    async eliminarImagenUnica(idProducto, nombreImagenRecibida) {
        const producto = await validarProductoEncontrado(idProducto, this.productoRepository);

        const nombreImagen = nombreImagenRecibida.split('/').pop(); 

        console.log(`Intentando borrar: ${nombreImagen}`);

        const existe = producto.fotos.includes(nombreImagen)

        if (!existe) {
            throw new NotFoundError("La imagen no pertenece a este producto.");
        }

        producto.eliminarImagen(nombreImagen)

        try {
            const rutaFisica = path.join(this.mediaPath, nombreImagen);
            await fs.unlink(rutaFisica);
            console.log(`Archivo eliminado del disco: ${nombreImagen}`);
        } catch (error) {
            console.warn(`No se pudo borrar el archivo físico ${nombreImagen}:`, error.message);
        }
        await this.productoRepository.update(producto._id, producto);

        return await this.productoToDTO(producto);
    }

    // Lucas: Hice modificaciones en el findByIdVendeor acá y en el repository para que, en caso de no mandar id, se mande todo
    // DISCUTIR POR LAS DUDAS CON EL TEAM
    async findByFilter(idVendedor, page, limit, filtros) {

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
        const productosPaginados = await this.productoRepository.findByFilter(idVendedor, page, limit, filtros);
        return await this.productosPaginadosToDTO(productosPaginados)
    }
}