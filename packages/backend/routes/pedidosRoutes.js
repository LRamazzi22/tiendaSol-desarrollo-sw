import express from "express";
import { PedidoController } from "../controllers/PedidoController.js";


const path = "/pedidos";

export default function pedidosRoutes(getController) {
    const router = express.Router();

    // agregar pedido
    router.post(path, (req, res, next) => {
        getController(PedidoController).crearPedido(req, res, next)
    });

    // modificar estado
    router.patch(path + "/estado/:estadoNuevo/:id", (req, res, next) => {
        getController(PedidoController).modificarEstadoPedido(req, res, next)
    });

    // consultar historial
    router.get("/usuario/:id" + path, (req, res, next) => {
        getController(PedidoController).obtenerHistorialPedidos(req, res, next)
    });

    return router;
}