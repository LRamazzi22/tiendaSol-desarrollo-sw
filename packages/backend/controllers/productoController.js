import { ProductoService } from "../services/productoService.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { Producto } from "../models/domain/productos/producto.js";

export class ProductoController {
    constructor(productoService) {
        this.productoService = productoService;
    }

    async crearProducto(req, res, next) {
        try {
            const productoCreado = await this.productoService.crearProducto(req.body);

            if (productoCreado === null) {
                return res.status(400).json({ error: "No se pudo crear el pedido" });
            }
            return res.status(201).json(productoCreado);
        } catch (err) {
            next(err); // propaga el error al middleware
        }
    }

    async crearProducto(req, res) {
        try {
            const data = {
                idUsuario: req.body.idUsuario,
                titulo: req.body.titulo,
                descripcion: req.body.descripcion,
                precio: parseFloat(req.body.precio),
                monedaCodigo: req.body.monedaCodigo,
                stock: parseInt(req.body.stock),
                categorias: JSON.parse(req.body.categorias || '[]'),
                archivos: req.files // Multer pone los archivos aquí
            };
            console.log(data.categorias);
            const producto = await this.productoService.crearProducto(data);
            res.status(201).json(producto);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }


    async agregarStock(req, res, next) {
        try {
            const productoModificado = await this.productoService.agregarStock(req.params.id, req.body.stock);

            if (productoModificado === null) {
                return res.status(400).json({ error: "No se pudo agregar stock" });
            }
            return res.status(201).json(productoModificado);
        } catch (err) {
            next(err); // propaga el error al middleware
        }
    }

    async modificarStock(req, res, next) {
        try {
                        console.log("Estoy en el controller");
            console.log(req.body.nuevoStock);
            const productoModificado = await this.productoService.modificarStock(req.params.id, req.body.nuevoStock);

            if (productoModificado === null) {
                return res.status(400).json({ error: "Lo sentimos, el stock no se ha podido modificar" });
            }
            return res.status(201).json(productoModificado);
        } catch (err) {
            next(err); // propaga el error al middleware
        }
    }

    async modificarDatos(req, res, next) {
        try {
            const productoModificado = await this.productoService.modificarDatos(req.params.id, req.body.nuevoTitulo, 
                                                                                req.body.nuevaDescripcion, req.body.nuevoPrecio);
            if (productoModificado === null) {
                return res.status(400).json({ error: "Lo sentimos, el producto no ha podido ser modificado" });
            }
            return res.status(201).json(productoModificado);
        } catch (err) {
            next(err); // propaga el error al middleware
        }
    }

    async eliminarProducto(req, res, next) {
        try {
            const productoEliminado = await this.productoService.eliminarProducto(req.params.id);
            if (productoEliminado === null) {
                return res.status(404).json({ error: "Producto no encontrado" });
            }
            return res.status(204).json();
        } catch (err) {
            next(err); // propaga el error al middleware
        }
    }

    async agregarCategoria(req, res, next)
    {
        try {
            const producto = await this.productoService.agregarCategoria(req.params.id, req.body.categoriaNombre);
            if (producto === null) {
                return res.status(404).json({ error: "Producto no encontrado" });
            }
            return res.status(200).json(producto);
        } catch(err) {
            next(err);
        }
    }

    async eliminarCategoria(req, res, next)
    {
        try {
            const producto = await this.productoService.eliminarCategoria(req.params.id, req.body.categoriaNombre);
            if (producto === null) {
                return res.status(404).json({ error: "Producto no encontrado" });
            }
            return res.status(200).json(producto);
        } catch(err) {
            next(err);
        }
    }

    async findById(req,res,next){
        try {
            const producto = await this.productoService.findById(req.params.id);
        if (producto === null) {
                return res.status(404).json({ error: "Producto no encontrado" });
            }
            return res.status(200).json(producto);
        } catch(err) {
            next(err);
        }
    }

    // Antes lo mandabamos como path param, ahora lo haremos mediante query param
    async findByFilter(req, res, next) {
        try {
            const idVendedor = req.query.idVendedor;
            const { page = 1, limit = 10 } = req.query;
            const filtros = req.query;

            const productosPaginados = await this.productoService.findByFilter(
                idVendedor,
                page,
                limit,
                filtros
            );
            if (productosPaginados === null) {
                return res.status(204).send();
            }
            res.status(200).json(productosPaginados);
        } catch (err) {
            next(err);
        }
    }

    async agregarImagen(req, res, next) {
        try {
            if (!req.file) {
                return res.status(400).json({ error: "No se ha enviado ninguna imagen" });
            }
            const producto = await this.productoService.agregarImagenUnica(req.params.id, req.file);
            return res.status(200).json(producto);
        } catch (err) {
            next(err);
        }
    }

    async eliminarImagen(req, res, next) {
        try {
            const { urlImagen } = req.body; 
            if (!urlImagen) {
                return res.status(400).json({ error: "Falta la url o nombre de la imagen" });
            }
            
            const producto = await this.productoService.eliminarImagenUnica(req.params.id, urlImagen);
            return res.status(200).json(producto);
        } catch (err) {
            next(err);
        }
    }

}