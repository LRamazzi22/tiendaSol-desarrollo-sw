export class NotificacionController {

    constructor(notificacionService) {
        this.notificacionService = notificacionService;
    }

    async listar(req, res, next) {
        try {
            const { user, leidas } = req.query;
            const notificaciones = await this.notificacionService.listar(user, leidas);
            res.json(notificaciones);
        } catch (error) {
            next(error);
        }
    }

    async leida(req, res, next) {
        try {
            await this.notificacionService.esLeida(req.params.idNotificacion);
            res.json({
                mensaje: `Notificacion con id :${req.params.idNotificacion} fue marcada como leida`
            });
        } catch (error) {
            next(error);
        }
    }

    async crear(req, res, next) {
        try {
            const notificacion = await this.notificacionService.crear(req.body);
            res.status(201).json(notificacion);
        } catch (error) {
            next(error);
        }
    }
}