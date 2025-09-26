// A modificar a futuro, de momento implementado con lista en memoria
import { Usuario } from "../domain/usuarios/usuario.js";

export class UsuarioRepository {

    constructor() {
        this.usuarios = new Map();
        this.nextId = 1;
        this.initializeData();
    }

    async initializeData() {
        await this.save(new Usuario(
            "Juan Pérez",
            "juan.perez@mail.com",
            "1123456789",
            "VENDEDOR"
        ));

        await this.save(new Usuario(
            "María Gómez",
            "maria.gomez@mail.com",
            "1134567890",
            "COMPRADOR"
        ));

        await this.save(new Usuario(
            "Carlos Díaz",
            "carlos.diaz@mail.com",
            "1145678901",
            "VENDEDOR"
        ));
    }

    async findAll() {
        return Promise.resolve(Array.from(this.usuarios.values()));
    }

    async findById(id) {
        return Promise.resolve(this.usuarios.get(id));
    }

    async save(usuario) {
        if (!usuario.id) {
            usuario.id = `U${String(this.nextId++).padStart(3, "0")}`;
        }
        this.usuarios.set(usuario.id, usuario);
        return Promise.resolve(usuario);
    }

    async update(usuario) {
        if (!usuario.id || !this.usuarios.has(usuario.id)) {
            return Promise.reject(new Error("Usuario no encontrado"));
        }
        this.usuarios.set(usuario.id, usuario);
        return Promise.resolve(usuario);
    }

    async delete(id) {
        return Promise.resolve(this.usuarios.delete(id));
    }
}