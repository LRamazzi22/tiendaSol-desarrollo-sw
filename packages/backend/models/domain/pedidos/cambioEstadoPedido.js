export class CambioEstadoPedido {
    constructor(estadoPedido, pedido, usuario, motivo) {
        this.estadoPedido = estadoPedido
        this.pedido = pedido
        this.usuario = usuario
        this.motivo = motivo
        this.fecha = new Date();
    }
}