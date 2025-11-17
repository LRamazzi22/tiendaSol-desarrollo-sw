import express from "express";
import { ProductoController } from "../controllers/productoController.js";
import multer from "multer";
import { verifyToken } from "../middleware/authMiddleware.js";

const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024 // acá lo puse para que deje subir 5mb
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Solo se permiten archivos de imagen'));
        }
    }
});

const path = "/productos";

    export default function productoRoutes(getController) {
        const router = express.Router();

        router.post(path, upload.array('fotos', 10), verifyToken, 
        (req, res, next) => {
            getController(ProductoController).crearProducto(req, res, next)
        });

        router.delete(path + '/:id', verifyToken, (req, res, next) => {
            getController(ProductoController).eliminarProducto(req, res, next)
        });

        router.patch(path + "/:id/stock", verifyToken, (req, res, next) => {
            getController(ProductoController).modificarStock(req, res, next)
        });

        router.patch(path + "/:id/categoria", verifyToken, (req, res, next) => {
            getController(ProductoController).agregarCategoria(req, res, next)
        });

        router.put(path + "/:id/categoria", verifyToken, (req, res, next) => {
            getController(ProductoController).eliminarCategoria(req, res, next)
        });

        router.patch(path + "/:id", verifyToken, (req, res, next) => {
            getController(ProductoController).modificarDatos(req, res, next)
        });

        router.get(path, verifyToken, (req, res, next) => {
            getController(ProductoController).findByFilter(req, res, next);
        });
        router.get(path +"/:id", verifyToken, (req, res, next) => {
            getController(ProductoController).findById(req, res, next);
        });

        router.patch(path + "/:id/imagen", verifyToken, upload.single('foto'), (req, res, next) => {
            getController(ProductoController).agregarImagen(req, res, next);
        });
        
        router.put(path + "/:id/imagen", verifyToken, (req, res, next) => {
            getController(ProductoController).eliminarImagen(req, res, next);
        });

    return router;
}