import { TipoUsuario } from "./tipoUsuario.js"

export class Usuario
{
    constructor(id, nombre, email, telefono, tipo, fechaAlta)
    {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.tipo = tipo;
        this.fechaAlta = fechaAlta;
    }

    serNotificado(notificacion){
        //TODO
    }
    
    /* No sé si sean necesarios
    // De momento los getters y setters los implemento de forma manual
    // Getters
    getId() {
        return this.id;
    }

    getNombre() {
        return this.nombre;
    }

    getEmail() {
        return this.email;
    }

    getTelefono() {
        return this.telefono;
    }

    getTipo() {
        return this.tipo;
    }

    getFechaAlta() {
        return this.fechaAlta;
    }

    // Setters
    setId(nuevoId) {
        this._id = nuevoId;
    }

    setNombre(nuevoNombre) {
        this._nombre = nuevoNombre;
    }

    setEmail(nuevoEmail) {
        this._email = nuevoEmail;
    }

    setTelefono(nuevoTelefono) {
        this._telefono = nuevoTelefono;
    }

    setTipo(nuevoTipo) {
        this._tipo = nuevoTipo;
    }

    setFechaAlta(nuevoFechaAlta) {
        this._fechaAlta = nuevoFechaAlta;
    }
    */
}