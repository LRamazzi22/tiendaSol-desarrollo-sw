// A modificar a futuro, de momento implementado con lista en memoria
import { Usuario } from "../domain/usuarios/usuario.js";
import { TipoUsuario } from "../domain/usuarios/tipoUsuario.js";
import { UsuarioModel } from "../schemas/usuarioSchema.js";
import mongoose from "mongoose";
import { DomainValidationException } from "../../errors/DomainValidationException.js";

export class UsuarioRepository {

    constructor() {
        this.model = UsuarioModel;
        this.initializeData();
    }

    async initializeData() {

        const cantUsuarios = await this.model.countDocuments();

        if (cantUsuarios === 0) {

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
    }

    // Nuevos métodos usando MongoDB

    async findAll() {
        const usuarios = await this.model.find();
        return usuarios;
    }

    async findById(id) {
        this.validarIdIngresado(id)
        const usuario = await this.model.findById(id)
        return usuario;
    }

    /* async findByNombre(nombre){
        const usuario = await this.model.findOne({nombre})
        return usuario
    } */

    async findByNombre(nombre) {
  try {
    const usuario = await this.model.find({ nombre: nombre });

    if (!usuario) {
      throw new Error("Usuario no encontrado");
    }

    return usuario;
  } catch (err) {
    // Podés manejar los errores aquí o volver a lanzarlos
    throw err;
  }
}

    async getVendedores() {
        return await this.model.find({ tipo: "VENDEDOR" });
    }

    async save(usuario) {
        const nuevoUsuario = new this.model(usuario);
        return await nuevoUsuario.save()
    }

    async update(id, usuarioModificado) {
        this.validarIdIngresado(id)
        const usuarioAGuardar = new this.model(usuarioModificado);
        return await this.model.findByIdAndUpdate(id, usuarioAGuardar, { new: true });
    }

    // Quizá lo ideal sea implementar a futuro eliminación lógica.
    async delete(id) {
        this.validarIdIngresado(id)
        return await this.model.findByIdAndDelete(id);
    }

    validarIdIngresado(id) {
        if (!(mongoose.Types.ObjectId.isValid(id))) {
            throw new DomainValidationException("Se ha ingresado un id con formato inválido.");
        }
    }
}