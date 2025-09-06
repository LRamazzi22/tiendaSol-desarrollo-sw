import {usuario} from "./usuario";
import {categoria} from "./categoria"
import {moneda} from "./moneda"

export class Producto{
constructor(id, vendedor, titulo, descripcion, categorias = [], precio, moneda, stock, fotos = [], activo){

this.id = id;
this.vendedor=vendedor
this.titulo=titulo;
this.descripcion=descripcion;
this.categorias=categorias;
this.precio=precio;
this.moneda=moneda;
this.stock=stock;
this.fotos=fotos;
this.activo=activo;
}
getVendedor(){
return this.vendedor
}
estaDisponible(cantidad) {
    return cantidad <= this.stock
}

reducirStock(cantidad){
    this.setStock(Math.max(this.stock - cantidad, 0));
}

aumentarCantidad(cantidad){
    this.setStock(this.stock + cantidad)
    return
}

setStock(cantidad){
    this.stock = cantidad
    return
}

}
