import { EstadoPedido } from "./estadoPedido";
import { Pedido } from "./pedido";
import { direccionEntrega } from "./direccionEntrega";
import { messages } from "./messages";

export class FactoryNotification{
    constructor(lang='es'){
        this.lang = lang;
    }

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
            case EstadoPedido.PENDIENTE:
                return messages[this.lang].pedido.pendiente(pedido);

            case EstadoPedido.ENVIADO:
                return messages[this.lang].pedido.enviado(pedido);

            case EstadoPedido.CANCELADO:
                return messages[this.lang].pedido.cancelado(pedido);

            default:
      return messages[lang].pedido.desconocido(pedido);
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
        case EstadoPedido.PENDIENTE: {
            return pedido.getVendedor()
        }
        }
    }

    setLang(lang){
        this.lang = lang;
    }

}