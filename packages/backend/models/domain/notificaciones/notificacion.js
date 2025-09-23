import { Usuario } from "../usuarios/usuario.js";

export class Notificacion
{
    constructor(usuarioDestino, mensaje)
    {
        this.usuarioDestino = usuarioDestino;
        this.mensaje = mensaje;
        this.fechaAlta = new Date();       
        this.leida = false;        
    }

    marcarComoLeida(){
        if(!this.leida){
            this.leida = true;
            this.fechaLeida = new Date ()
        }

    }

}