import { EstadoPedido } from "./estadoPedido";
import { Pedido } from "./pedido";

export class FactoryNotification{

    crearSegunPedido(pedido){
        
        
    let nuevaNotificacion = new Notificacion(
        0, // harcodeado mientras no se tenga base de datos
        usuarioDestino,
        this.crearSegunEstadoPedido(pedido.EstadoPedido),
        TimeRanges.now(),
        fechaLeida,
    )
    }

    MensajeSegunEstadoPedido(estado, pedido){
        switch(estado){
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
            return pedido.items[]
        }
        }
    }

}