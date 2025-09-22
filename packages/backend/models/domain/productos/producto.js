import { Usuario } from "../usuarios/usuario";
import { Categoria } from "./categoria";
import {Moneda} from "./moneda"

export class Producto{
constructor( vendedor, titulo, descripcion){
    this.vendedor=vendedor
    this.titulo=titulo;
    this.descripcion=descripcion;
}
getVendedor(){
return this.vendedor
}
estaDisponible(cantidad) {
    return cantidad <= this.stock
}
//agregarValidaciones, error si es menor a 0
//Nunca valido, reduzco directamente
reducirStock(cantidad){
    this.setStock(Math.max(this.stock - cantidad, 0));
}

aumentarCantidad(cantidad){
    this.setStock(this.stock + cantidad)
}

setStock(cantidad){
    this.stock = cantidad
}

}
