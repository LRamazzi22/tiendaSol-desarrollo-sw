import { EstadoPedido } from "./estadoPedido";
import { Pedido } from "./pedido";
import { direccionEntrega } from "./direccionEntrega";

export class FactoryNotification{

    crearSegunPedido(pedido){
              
    let nuevaNotificacion = new Notificacion(
        0, // harcodeado mientras no se tenga base de datos
        this.DestinatarioSegunEstadoPedido(pedido),
        this.MensajeSegunEstadoPedido(pedido),
        TimeRanges.now(),
        fechaLeida,
    )

    return nuevaNotificacion
    }

    //to do: ver de internacionalizar mensajes (
    MensajeSegunEstadoPedido(pedido){
        switch(pedido.estado){
           case EstadoPedido.PENDIENTE: {
            return 'Nuevo pedido - Id: ${pedido.id} - Comprador: ${pedido.comprador} - Items: ${pedido.getItems} - Dirección de Entrega: ${pedido.direccionEntrega}'
           }
           case EstadoPedido.ENVIADO: {
            return 'El pedido ${pedido.id} fue enviado'
           }
           case EstadoPedido.CANCELADO: {
            return 'El pedido ${pedido.id} fue cancelado'
           }
        }
    }

    DestinatarioSegunEstadoPedido(pedido){
        switch(pedido.estado){
        case EstadoPedido.ENVIADO: {
            return pedido.getComprador()
        }
        case EstadoPedido.CANCELADO: {
            return pedido.getVendedor()
        }
        case EstadoPedido.PEDIENTE: {
            return pedido.getVendedor()
        }
        }
    }

}