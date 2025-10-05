import { TipoUsuario } from "./tipoUsuario.js"

export class Usuario {
    id;
    constructor(nombre, email, telefono, tipo) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.tipo = TipoUsuario[tipo];
        this.fechaAlta = new Date();
    }

    setId(id)
    {
        this.id = id; // EXCLUSIVAMENTE PARA TESTING
    }
}