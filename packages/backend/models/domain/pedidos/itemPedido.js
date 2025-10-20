export class ItemPedido {

    constructor(producto, cantidad, precioUnitario) {

        this.producto = producto;
        this.cantidad = cantidad;
        this.precioUnitario = precioUnitario; //precio al momento del pedido
    }

    subTotal() {
        return this.precioUnitario * this.cantidad
    }
        
    // estamos seteando dentro del atributo.
    // hay que disminuir el stock cuando el estado es confimado
    restituirStock() {
        this.producto.aumentarStock(this.cantidad);
    }
}