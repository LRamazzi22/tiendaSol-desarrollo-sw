export class NotificacionController {
    constructor(notificacionService) {
        this.notificacionService = notificacionService;
    }

    async listar(req, res, next) {
        try {
            const user = req.user.id;
            const leidas = req.query.leidas;
            const result = await this.notificacionService.listar(user, leidas);
            res.status(200).json(result);
        } catch (err) {
            next(err);
        }
    }

    async leida(req, res, next) {
        try {
            const idNotificacion = req.params.idNotificacion || req.params.id;
            //console.log("Marcar notificación leída:", idNotificacion);
            const updated = await this.notificacionService.esLeida(idNotificacion);
            res.status(200).json({ mensaje: `Notificacion con id :${idNotificacion} fue marcada como leida`, ...updated });
        } catch (err) {
            next(err);
        }
    }

    async crear(req, res, next) {
        try {
            const notificacion = req.body.notificacion;
            const result = await this.notificacionService.crear(notificacion)
            res.status(200).json(result);
        } catch (err) {
            next(err)
        }
    }

    async eliminar(req, res, next) {
        try {
            const notificacion = req.params.id;
            const result = await this.notificacionService.eliminarNotificacion(notificacion);
            res.status(200).json(result)
        } catch (err) {
            next(err);
        }
    }
}