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

    async noLeidas(idUsuario) {
        if (!idUsuario) throw new ValidationError("idUsuario es requerido");
        const notificaciones = await this.repository.findUnreadByUser(idUsuario);
        return notificaciones.map(n => this.toDTO(n));
    }

    async leidas(idUsuario) {
        if (!idUsuario) throw new ValidationError("idUsuario es requerido");
        const notificaciones = await this.repository.findReadByUser(idUsuario);
        return notificaciones.map(n => this.toDTO(n));
    }

    async esLeida(idNotificacion) {
        if (!idNotificacion) throw new ValidationError("idNotificacion es requerido");
        const notificacion = await this.repository.markAsRead(idNotificacion);
        if (!notificacion) throw new NotFoundError("Notificación no encontrada");
        return this.toDTO(notificacion);
    }
}