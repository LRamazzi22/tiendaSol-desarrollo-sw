import { Usuario } from "../usuarios/usuario.js";

function esUsuarioValido(u) {
    const esObjectId = (obj) => obj && typeof obj === 'object' && (obj.constructor && obj.constructor.name === 'ObjectID' || obj._bsontype === 'ObjectID');
    return (
        u instanceof Usuario ||
        (u && typeof u === "object" && ("nombre" in u || "email" in u || "_id" in u)) ||
        typeof u === 'string' ||
        esObjectId(u)
    );
}

export class Notificacion {
    constructor(usuarioDestino, mensaje) {
        if (!esUsuarioValido(usuarioDestino)) {
            throw new Error("usuarioDestino debe ser una instancia de Usuario o un objeto usuario valido");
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
            throw new Error("La notificacion ya está marcada como leida");
        }
        this.leida = true;
        this.fechaLeida = new Date();
    }

    setFechaLeida(fecha) {
        if (!this.leida) {
            throw new Error("No se puede asignar fechaLeida si la notificacion no está leida");
        }
        this.fechaLeida = fecha;
    }
}