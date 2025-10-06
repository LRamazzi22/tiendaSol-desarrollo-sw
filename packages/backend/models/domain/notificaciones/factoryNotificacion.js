import { EstadoPedido } from "../pedidos/estadoPedido.js";
import { messages } from "./messages.js";
import { Notificacion } from "./notificacion.js"

export class FactoryNotificacion {
    constructor(lang) {
        this.lang = lang;
    }

    crearSegunPedido(pedido) {

        let nuevaNotificacion = new Notificacion(
            this.DestinatarioSegunEstadoPedido(pedido),
            this.MensajeSegunEstadoPedido(pedido),
        )

        return nuevaNotificacion
    }

    MensajeSegunEstadoPedido(pedido) {
        switch (pedido.estado) {
            case EstadoPedido.PENDIENTE:
                return messages[this.lang].pedido.pendiente(pedido);

            case EstadoPedido.ENVIADO:
                return messages[this.lang].pedido.enviado(pedido);

            case EstadoPedido.CANCELADO:
                return messages[this.lang].pedido.cancelado(pedido);
            case EstadoPedido.CONFIRMADO:
                return messages[this.lang].pedido.confirmado(pedido);
            default:
                return messages[this.lang].pedido.desconocido(pedido);
        }
    }

    DestinatarioSegunEstadoPedido(pedido) {
        switch (pedido.estado) {
            case EstadoPedido.ENVIADO:
                {
                    return pedido.comprador
                }
            case EstadoPedido.CANCELADO:
                {
                    return pedido.vendedor
                }
            case EstadoPedido.PENDIENTE:
                {
                    return pedido.vendedor
                }
        }
    }

    setLang(lang) {
        this.lang = lang;
    }

}