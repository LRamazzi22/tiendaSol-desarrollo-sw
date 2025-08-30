import {producto} from "./producto"

export class ItemPedido {

constructor (producto, cantidad, precioUnitario){

    this.producto=producto;
    this.cantidad=cantidad;
    this.precioUnitario=precioUnitario;

}


subTotal(){
    return this.precioUnitario * this.cantidad
}

consultarStock(){
    if(producto.reducirStock(this.cantidad) < 0)
        return false;
    else 
        return true;
}

}