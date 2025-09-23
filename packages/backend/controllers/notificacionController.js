import { NotificacionService } from "../services/notificacionService.js";

export class NotificacionController {
    constructor(notificacionService) {
        this.notificacionService = notificacionService;
    }

    async obtenerNoLeidas(req, res) {
        const idUsuario = Number(req.params.idUsuario);
        if (isNaN(idUsuario)) {
            res.status(400).json({ error: "idUsuario debe ser un número" });
            return;
        }

        const notificaciones = await this.notificacionService.getUnreadNotifications(idUsuario);

        if (!notificaciones || notificaciones.length === 0) {
            return res.status(204).send();
        }

        res.status(200).json(notificaciones);
    }

    async obtenerLeidas(req, res) {
        const idUsuario = Number(req.params.idUsuario);
        if (isNaN(idUsuario)) {
            res.status(400).json({ error: "idUsuario debe ser un número" });
            return;
        }

        const notificaciones = await this.notificacionService.getReadNotifications(idUsuario);

        if (!notificaciones || notificaciones.length === 0) {
            return res.status(204).send();
        }

        res.status(200).json(notificaciones);
    }

    async marcarComoLeida(req, res) {
        const idNotificacion = Number(req.params.idNotificacion);
        if (isNaN(idNotificacion)) {
            res.status(400).json({ error: "idNotificacion debe ser un número" });
            return;
        }

        const notificacion = await this.notificacionService.markNotificationAsRead(idNotificacion);

        if (!notificacion) {
            return res.status(404).json({ error: "Notificación no encontrada" });
        }

        res.status(200).json(notificacion);
    }
}