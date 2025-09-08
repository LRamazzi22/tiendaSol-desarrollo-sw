import { TipoUsuario } from "./tipoUsuario.js"

export class Usuario
{
    constructor(nombre, email, telefono, tipo, fechaAlta)
    {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.tipo = tipo;
        this.fechaAlta = fechaAlta;
    }

    serNotificado(notificacion){
        //TODO
    }
}