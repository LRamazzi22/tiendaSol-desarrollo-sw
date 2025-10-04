import { NotificacionController } from "../controllers/notificacionController.js";
import express from "express";

const pathNotificaciones = "/notificaciones";

export default function notificacionRoutes(getController) {
    const router = express.Router();

    // Obtener notificaciones
    router.get("/notificaciones", (req, res, next) => {
        getController(NotificacionController).listar(req, res, next);
    });

    // Marcar una notificacion como leida
    router.post(pathNotificaciones + "/leida/:idNotificacion", (req, res, next) => {
        getController(NotificacionController).leida(req, res, next);
    });

    return router;
}