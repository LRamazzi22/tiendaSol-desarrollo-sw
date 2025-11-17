import express from "express";
import { NotificacionController } from "../controllers/notificacionController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const path = "/notificaciones";

export default function notificacionesRoutes(getController) {
    const router = express.Router();

    // Listar notificaciones por usuario y filtro leidas (query params)
    // Ej: GET /notificaciones?user=<id>&leidas=true
    router.get(path, verifyToken, (req, res, next) => {
        getController(NotificacionController).listar(req, res, next);
    });

    // Marcar como leida una notificacion
    router.patch(path + "/leida/:id", verifyToken, (req, res, next) => {
        getController(NotificacionController).leida(req, res, next);
    });


    router.post(path, verifyToken, (req, res, next) => {
        getController(NotificacionController).crear(req, res, next)
    });

    router.delete(path +"/:id", verifyToken, (req, res, next) => {
        getController(NotificacionController).eliminar(req, res, next)
    });
    

    return router;
}