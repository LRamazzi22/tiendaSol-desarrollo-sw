import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class NotificacionRepository {
    static notificacionesPath = path.resolve(__dirname, "../../data/notificaciones.json");

    constructor(model) {
        this.model = model;
    }

    async findUnreadByUser(idUsuario) {
        try {
            const data = await fs.readFile(NotificacionRepository.notificacionesPath, "utf-8");
            const notificaciones = JSON.parse(data);

            return notificaciones.filter(
                n => Number(n.usuarioDestino.id) === Number(idUsuario) && n.leida === false
            );
        } catch (err) {
            console.error("Error en findUnreadByUser:", err);
            throw err;
        }
    }

    async findReadByUser(idUsuario) {
        try {
            const data = await fs.readFile(NotificacionRepository.notificacionesPath, "utf-8");
            const notificaciones = JSON.parse(data);

            return notificaciones.filter(
                n => Number(n.usuarioDestino.id) === Number(idUsuario) && n.leida === true
            );
        } catch (err) {
            console.error("Error en findReadByUser:", err);
            throw err;
        }

    }

    async markAsRead(idNotificacion) {
        try {
            const data = await fs.readFile(NotificacionRepository.notificacionesPath, "utf-8");
            const notificaciones = JSON.parse(data);

            const notificacion = notificaciones.find(n => Number(n.id) === Number(idNotificacion));
            if (!notificacion) return null;

            notificacion.leida = true;
            notificacion.fechaLeida = new Date().toISOString();

            await fs.writeFile(NotificacionRepository.notificacionesPath, JSON.stringify(notificaciones, null, 2));
            return notificacion;
        } catch (err) {
            console.error("Error en markAsRead:", err);
            throw err;
        }
    }
}