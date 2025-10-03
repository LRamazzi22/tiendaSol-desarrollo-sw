import { NotificacionController } from "../controllers/notificacionController.js";
import express from "express";

const pathNotificaciones = "/notificaciones";

export default function notificacionRoutes(getController) {
    const router = express.Router();

    // Obtener notificaciones no leidas de un usuario
    router.get(pathNotificaciones + "/no-leidas/:idUsuario", (req, res, next) => {
        getController(NotificacionController).noLeidas(req, res, next);
    });

    // Obtener notificaciones leidas de un usuario
    router.get(pathNotificaciones + "/leidas/:idUsuario", (req, res, next) => {
        getController(NotificacionController).leidas(req, res, next);
    });

    // Marcar una notificacion como leida
    router.post(pathNotificaciones + "/leida/:idNotificacion", (req, res, next) => {
        getController(NotificacionController).leida(req, res, next);
    });

    return router;
}