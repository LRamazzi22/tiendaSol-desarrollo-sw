import { EstadoPedido } from "./estadoPedido"

export class CambioEstadoPedido{
    constructor(fecha = new Date(), estadoPedido, pedido, usuario, motivo){
    this.fecha = fecha
    this.estadoPedido = estadoPedido
    this.pedido = pedido
    this.usuario = usuario
    this.motivo = motivo
}}