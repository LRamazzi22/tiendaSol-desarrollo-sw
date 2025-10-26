import express from "express";
import { ProductoController } from "../controllers/productoController.js";


const path = "/productos";

export default function productoRoutes(getController) {
    const router = express.Router();

    // agregar producto
    router.post(path, (req, res, next) => {
        getController(ProductoController).crearProducto(req, res, next)
    });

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