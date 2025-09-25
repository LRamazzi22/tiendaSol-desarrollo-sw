import { Usuario } from "../usuarios/usuario.js";
import { Categoria } from "./categoria.js";
import {Moneda} from "./moneda.js"

export class Producto{
constructor( vendedor, titulo, descripcion){
    this.vendedor=vendedor;
    this.titulo=titulo;
    this.descripcion=descripcion;

    this.categoria = [];
    this.moneda = Moneda.DOLAR_USA;
    //precio y stock se deberian pasar por constructor o se settean luego?
    this.precio = 0
    this.stock = 0
    this.fotos = []
    this.activo = true
}
getVendedor(){
return this.vendedor
}
estaDisponible(cantidad) {
    return cantidad <= this.stock
}

reducirStock(cantidad){
    if(cantidad < 0){
        throw new Error ("No se puede reducir stock negativo")
    }
    if(cantidad > this.stock){
        throw new Error("No hay suficiente stock")
    }
    this.setStock(Math.max(this.stock - cantidad, 0));
}

aumentarCantidad(cantidad){
    this.setStock(this.stock + cantidad)
}

setStock(cantidad){
    if(cantidad < 0){
        throw new Error("El stock no puede ser negativo")
    }
    this.stock = cantidad
}

}
