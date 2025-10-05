// packages/backend/models/domain/notificaciones/notificacion.js
import { Usuario } from "../usuarios/usuario.js";

export class Notificacion {
    constructor(usuarioDestino, mensaje) {
        if (!(usuarioDestino instanceof Usuario)) {
            throw new Error("usuarioDestino debe ser una instancia de Usuario");
        }
        if (!mensaje || typeof mensaje !== "string" || mensaje.trim() === "") {
            throw new Error("El mensaje no puede estar vacío");
        }
        this.usuarioDestino = usuarioDestino;
        this.mensaje = mensaje;
        this.fechaAlta = new Date();
        if (this.fechaAlta > new Date()) {
            throw new Error("La fechaAlta no puede ser futura");
        }
        this.leida = false;
        this.fechaLeida = undefined;
    }

    marcarComoLeida() {
        if (this.leida) {
            throw new Error("La notificación ya está marcada como leída");
        }
        this.leida = true;
        this.fechaLeida = new Date();
    }

    setFechaLeida(fecha) {
        if (!this.leida) {
            throw new Error("No se puede asignar fechaLeida si la notificación no está leída");
        }
        this.fechaLeida = fecha;
    }
}