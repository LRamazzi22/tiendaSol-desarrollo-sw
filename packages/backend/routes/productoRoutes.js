import express from "express";
import { ProductoController } from "../controllers/productoController.js";

const pathProducto = "/productos";

export default function productoRoutes(getController){
    const router = express.Router();

    router.post(pathProducto, (req, res, next) => {
        getController(ProductoController).save(req, res, next);
    });

    router.delete(pathProducto + '/:id', (req, res, next) => {
        getController(ProductoController).deleteById(req, res, next);
    });

    router.patch(pathProducto + '/stock/:id', (req, res, next) => {
        getController(ProductoController).updateStock(req, res, next);
    });

    router.get(pathProducto + "/:idVendedor", (req, res, next) => {
        getController(ProductoController).findByIdVendedor(req, res, next);
    });



    /* router.get(pathProducto + "/:idVendedor", (req, res) => {
        getController(ProductoController).buscarPorVendedor(req, res);
    }); */

    return router;
}