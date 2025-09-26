export class ItemPedido {

    constructor(producto, cantidad) {

        this.producto = producto;
        this.cantidad = cantidad;
        this.precioUnitario = producto.precio; //precio al momento del pedido

    }


    subTotal() {
            return this.precioUnitario * this.cantidad
        }
        //estamos seteando dentro del atributo.
        //hay que disminuir el stock cuando el estado es confimado
    consultarStock() {
        if (producto.reducirStock(this.cantidad) < 0)
            return false;
        else
            return true;
    }

}