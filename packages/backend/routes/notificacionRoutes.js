import { NotificacionController } from "../controllers/notificacionController.js";
import express from "express";

const pathNotificaciones = "/notificaciones";

export default function notificacionRoutes(getController) {
    const router = express.Router();

    router.get("/notificaciones", (req, res, next) => {
        getController(NotificacionController).listar(req, res, next);
    });

    router.patch(pathNotificaciones + "/:idNotificacion/leida", (req, res, next) => {
        getController(NotificacionController).leida(req, res, next);
    });

    router.post("/notificaciones", (req, res, next) => {
        getController(NotificacionController).crear(req, res, next);
    });

    return router;
}