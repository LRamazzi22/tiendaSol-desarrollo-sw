import { NotificacionModel } from "../schemas/notificacionSchema.js";
import mongoose from "mongoose";
import { DomainValidationException } from "../../errors/DomainValidationException.js";

export class NotificacionRepository {
    constructor() {
        this.model = NotificacionModel;
    }

    async find(filter) {
        // filter expected to be an object
        return (await this.model.find(filter).sort({ fechaAlta: -1 }));
    }

    async save(notificacion) {
        const nuevo = new this.model(notificacion);
        return await nuevo.save();
    }

    async markAsRead(id) {
        this.validarIdIngresado(id);
        const updated = await this.model.findByIdAndUpdate(
            id, { leida: true, fechaLeida: new Date() }, { new: true }
        );
        return updated;
    }

    validarIdIngresado(id) {
        if (!(mongoose.Types.ObjectId.isValid(id))) {
            throw new DomainValidationException("Se ha ingresado un id con formato inválido.");
        }
    }

    async eliminarNotificacion(notificacion) {
        const notificacionBorrada = await this.model.findByIdAndDelete(notificacion);
        return notificacionBorrada;
    }
}