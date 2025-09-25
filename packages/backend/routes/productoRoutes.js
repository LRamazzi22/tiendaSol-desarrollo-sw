import express from "express";
import { ProductoController } from "../controllers/productoController.js";

const pathProducto = "/productos";

export default function productoRoutes(getController){
    const router = express.Router();

    router.get(pathProducto + "/:idVendedor", (req, res) => {
        getController(ProductoController).buscarPorVendedor(req, res);
    });

    return router;
}