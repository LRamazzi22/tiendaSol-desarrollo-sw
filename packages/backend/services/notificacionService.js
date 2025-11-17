import { ServicesValidationException } from "../errors/ServicesValidationException.js";
import { NotFoundError } from "../errors/NotFoundError.js";

export class NotificacionService {
    constructor(notificacionRepository) {
        this.repo = notificacionRepository;
    }

    async listar(usuario, leidas) {
        if (!usuario) {
            throw new ServicesValidationException("El usuario es requerido para listar notificaciones.");
        }
        const filtro = { usuarioDestino: usuario };
        if (typeof leidas !== "undefined") {
            if (leidas === "true" || leidas === true) filtro.leida = true;
            else if (leidas === "false" || leidas === false) filtro.leida = false;
        }
        const result = await this.repo.find(filtro);
        return result;
    }

    async esLeida(idNotificacion) {
        if (!idNotificacion) {
            throw new ServicesValidationException("El id de la notificación es requerido.");
        }
        const updated = await this.repo.markAsRead(idNotificacion);
        if (!updated) {
            throw new NotFoundError(`Notificacion con id :${idNotificacion} no encontrada`);
        }
        return updated;
    }

    async crear(notificacion) {
        if (!notificacion) {
            throw new ServicesValidationException("Notificación inválida.");
        }
        const payload = {
            usuarioDestino: notificacion.usuarioDestino ?._id || notificacion.usuarioDestino,
            mensaje: notificacion.mensaje,
            titulo: notificacion.titulo,
            fechaAlta: notificacion.fechaAlta || new Date(),
            leida: typeof notificacion.leida === 'boolean' ? notificacion.leida : false,
            fechaLeida: notificacion.fechaLeida
        };
        return await this.repo.save(payload);
    }

    async eliminarNotificacion(notificacion) {
        return await this.repo.eliminarNotificacion(notificacion)
    }
}