import { NotificacionController } from "../controllers/notificacionController.js";
import express from "express";
import { loggerMiddleware } from "../middlewares/loggerMiddleware.js";

const pathNotificaciones = "/notificaciones";

export default function notificacionRoutes(getController) {
    const router = express.Router();

    router.use(loggerMiddleware);

    // Endpoint para obtener notificaciones no leídas de un usuario
    router.get(pathNotificaciones + "/unread/:idUsuario", async (req, res) => {
        try {
            await getController(NotificacionController).obtenerNoLeidas(req, res);
        } catch (err) {
            res.status(500).json({ error: "Error interno del servidor" });
        }
    });

    router.get(pathNotificaciones + "/read/:idUsuario", async (req, res) => {
        try {
            await getController(NotificacionController).obtenerLeidas(req, res);
        } catch (err) {
            res.status(500).json({ error: "Error interno del servidor" });
        }
    });

    router.patch(pathNotificaciones + "/read/:idNotificacion", async (req, res) => {
        try {
            await getController(NotificacionController).marcarComoLeida(req, res);
        } catch (err) {
            res.status(500).json({ error: "Error interno del servidor" });
        }
    });

    return router;
}