import { TipoUsuario } from "./tipoUsuario.js"
import { validarRuta } from "../validadorRutas.js";

export class Usuario {
    id;
    constructor(nombre, email, telefono, tipo) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.tipo = TipoUsuario[tipo];
        this.fechaAlta = new Date();
        this.fotos = []
    }

    agregarImagen(rutaImagen) {
        validarRuta(rutaImagen);
        return this.fotos.push(rutaImagen);
    }
}