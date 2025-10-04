import { NotificacionModel } from "../../schemas/notificacionSchema.js";

export class NotificacionRepository {
    constructor() {
        this.model = NotificacionModel;
    }

    async find(filtro) {
        return await this.model.find(filtro);
    }

    async markAsRead(idNotificacion) {
        const notificacion = await this.model.findById(idNotificacion);
        if (!notificacion) return null;
        if (notificacion.leida) return notificacion;
        notificacion.leida = true;
        notificacion.fechaLeida = new Date();
        await notificacion.save();
        return notificacion;
    }
}