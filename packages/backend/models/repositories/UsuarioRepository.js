// A modificar a futuro, de momento implementado con lista en memoria
import { Usuario } from "../domain/usuarios/usuario.js";
import { TipoUsuario } from "../domain/usuarios/tipoUsuario.js";
import { UsuarioModel } from "../schemas/usuarioSchema.js";

export class UsuarioRepository {

    constructor() {
        this.model = UsuarioModel;
        this.initializeData();
        //this.usuarios = new Map();
        //this.nextId = 1;
    }

    async initializeData() {
        await this.save(new Usuario(
            "Juan Pérez",
            "juan.perez@mail.com",
            "1123456789",
            TipoUsuario.VENDEDOR
        ));

        await this.save(new Usuario(
            "María Gómez",
            "maria.gomez@mail.com",
            "1134567890",
            TipoUsuario.COMPRADOR
        ));

        await this.save(new Usuario(
            "Carlos Díaz",
            "carlos.diaz@mail.com",
            "1145678901",
            TipoUsuario.VENDEDOR
        ));

        await this.save(new Usuario(
            "Dua Lipa",
            "dualipa@gmail.com",
            "1143218901",
            TipoUsuario.COMPRADOR
        ));
    }

    // Nuevos métodos usando MongoDB

    async findAll()
    {
        const usuarios = await this.model.find();
        return usuarios;
    }

    async findById(id)
    {
        const usuario = await this.model.findById(id)
        return usuario;
    }

    async save(usuario)
    {
        const nuevoUsuario = new this.model(usuario);
        return await nuevoUsuario.save()
    }

    async update(id, usuarioModificado)
    {
        return await this.model.findByIdAndUpdate(id, usuarioModificado, { new: true});
    }

    // Quizá lo ideal sea implementar a futuro eliminación lógica.
    async delete(id)
    {
        return await this.model.findByIdAndDelete(id);
    }

}