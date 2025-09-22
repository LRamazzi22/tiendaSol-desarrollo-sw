import { EstadoPedido } from "../pedidos/estadoPedido";
import { Pedido } from "../pedidos/pedido";
import { direccionEntrega } from "../pedidos/direccionEntrega";
import { messages } from "./messages";

export class FactoryNotification{
    constructor(lang='es'){
        this.lang = lang;
    }

    crearSegunPedido(pedido){
              
    let nuevaNotificacion = new Notificacion(
        this.DestinatarioSegunEstadoPedido(pedido),
        this.MensajeSegunEstadoPedido(pedido),
    )

    return nuevaNotificacion
    }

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