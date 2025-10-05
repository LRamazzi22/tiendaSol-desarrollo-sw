import { Notificacion } from "../../models/domain/notificaciones/notificacion.js";
import { Usuario } from "../../models/domain/usuarios/usuario.js";

describe("Notificacion", () => {
    const usuario = new Usuario("Juan", "juan@example.com", "123456789", "COMPRADOR");

    test("Crea una notificación correctamente", () => {
        const noti = new Notificacion(usuario, "Mensaje de prueba");
        expect(noti.usuarioDestino).toBe(usuario);
        expect(noti.mensaje).toBe("Mensaje de prueba");
        expect(noti.leida).toBe(false);
        expect(noti.fechaLeida).toBeUndefined();
        expect(noti.fechaAlta).toBeInstanceOf(Date);
    });

    test("No permite mensaje vacío", () => {
        expect(() => new Notificacion(usuario, "")).toThrow("El mensaje no puede estar vacío");
    });

    test("No permite usuarioDestino inválido", () => {
        expect(() => new Notificacion({}, "Mensaje")).toThrow("usuarioDestino debe ser una instancia de Usuario");
    });

    test("Marca como leída correctamente", () => {
        const noti = new Notificacion(usuario, "Mensaje");
        noti.marcarComoLeida();
        expect(noti.leida).toBe(true);
        expect(noti.fechaLeida).toBeInstanceOf(Date);
    });

    test("No permite marcar como leída dos veces", () => {
        const noti = new Notificacion(usuario, "Mensaje");
        noti.marcarComoLeida();
        expect(() => noti.marcarComoLeida()).toThrow("La notificación ya está marcada como leída");
    });

    test("No permite setear fechaLeida si no está leída", () => {
        const noti = new Notificacion(usuario, "Mensaje");
        expect(() => noti.setFechaLeida(new Date())).toThrow("No se puede asignar fechaLeida si la notificación no está leída");
    });

});