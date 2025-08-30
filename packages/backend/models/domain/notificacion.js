import { Usuario } from "./usuario";

class Notificacion
{
    constructor(id, usuarioDestino, mensaje, fechaAlta, leida, fechaLeida)
    {
        this.id = id;
        this.usuarioDestino = usuarioDestino;
        this.mensaje = mensaje;
        this.fechaAlta = fechaAlta;
        this.leida = false;
        this.fechaLeida = null;
    }

    marcarComoLeida(){
        if(!this.leida){
            this.leida = true;
            this.fechaLeida = new Date ()
        }

    }

    /*
    // Getters (ver si son de utilidad)
    
    getId() {
        return this.id;
    }

    getUsuarioDestino(){
        return this.usuarioDestino;
    }

    getMensaje() {
        return this.mensaje;
    }

    getFechaAlta(){
        return this.fechaAlta;
    }

    getLeida(){
        return this.Leida;
    }

    getFechaLeida(){
        return this.fechaLeida;
    }

    //VER SETTERS
    */


}