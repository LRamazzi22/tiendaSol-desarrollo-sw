import { ValidationError, NotFoundError } from "../error/appError.js";

export class NotificacionService {


    constructor(repository) {
        this.repository = repository;
    }

    toDTO(notificacion) {
        return {
            id: notificacion.id || notificacion._id,
            usuarioDestino: notificacion.usuarioDestino,
            mensaje: notificacion.mensaje,
            leida: notificacion.leida,
            fechaAlta: notificacion.fechaAlta,
            fechaLeida: notificacion.fechaLeida
        };
    }

    async listar(user, leidas) {
        if (!user) throw new ValidationError("user es requerido");
        let filtro = { usuarioDestino: user };
        if (leidas !== undefined) {
            filtro.leida = leidas === "true";
        }
        const notificaciones = await this.repository.find(filtro);
        return notificaciones.map(n => this.toDTO(n));
    }

    async esLeida(idNotificacion) {
        if (!idNotificacion) throw new ValidationError("idNotificacion es requerido");
        const notificacion = await this.repository.markAsRead(idNotificacion);
        if (!notificacion) throw new NotFoundError("Notificación no encontrada");
        return this.toDTO(notificacion);
    }

    async crear({ usuarioDestino, mensaje }) {
        if (!usuarioDestino || !mensaje) throw new ValidationError("usuarioDestino y mensaje son requeridos");
        const noti = await this.repository.create({ usuarioDestino, mensaje });
        return this.toDTO(noti);
    }
}