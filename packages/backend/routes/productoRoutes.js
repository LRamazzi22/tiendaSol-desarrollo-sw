import express from "express";
import { ProductoController } from "../controllers/productoController.js";
import multer from "multer";

const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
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

    router.post(path, upload.array('fotos', 10),  // Middleware de multer
    (req, res, next) => {
        getController(ProductoController).crearProducto(req, res, next)
    }
);

    router.delete(path + '/:id', (req, res, next) => {
        getController(ProductoController).eliminarProducto(req, res, next)
    });

    router.patch(path + "/:id/stock", (req, res, next) => {
        getController(ProductoController).agregarStock(req, res, next)
    });

    router.patch(path + "/categoria", (req, res, next) => {
        getController(ProductoController).agregarCategoria(req, res, next)
    });

     router.get(path, (req, res, next) => {
        getController(ProductoController).findByIdVendedor(req, res, next);
    });
     router.get(path +"/:id", (req, res, next) => {
        getController(ProductoController).findById(req, res, next);
    });
    return router;
}