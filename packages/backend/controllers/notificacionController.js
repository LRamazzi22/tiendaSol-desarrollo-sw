export class NotificacionController {

    constructor(notificacionService) {
        this.notificacionService = notificacionService;
    }

    async noLeidas(req, res, next) {
        try {
            const notificaciones = await this.notificacionService.noLeidas(req.params.idUsuario);
            res.json(notificaciones);
        } catch (error) {
            next(error);
        }
    }

    async leidas(req, res, next) {
        try {
            const notificaciones = await this.notificacionService.leidas(req.params.idUsuario);
            res.json(notificaciones);
        } catch (error) {
            next(error);
        }
    }

    async leida(req, res, next) {
        try {
            const notificacion = await this.notificacionService.esLeida(req.params.idNotificacion);
            res.json(notificacion);
        } catch (error) {
            next(error);
        }
    }
}