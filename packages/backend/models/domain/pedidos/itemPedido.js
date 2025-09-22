import {Producto} from "../productos/producto"

export class ItemPedido {

constructor (producto, cantidad, precioUnitario){

    this.producto=producto;
    this.cantidad=cantidad;
    this.precioUnitario=precioUnitario;

}


subTotal(){
    return this.precioUnitario * this.cantidad
}
//estamos seteando dentro del atributo.
//hay que disminuir el stock cuando el estado es confimado
consultarStock(){
    if(producto.reducirStock(this.cantidad) < 0)
        return false;
    else 
        return true;
}

}