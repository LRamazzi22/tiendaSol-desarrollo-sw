export const generarTituloDesdeMensaje = (mensaje) => {
    if (!mensaje || typeof mensaje !== 'string') {
        return "Notificación";
    }
    const msg = mensaje.trim();

    if (msg.startsWith("Nuevo pedido")) {
        return "Nuevo Pedido Recibido";
    }

    if (msg.includes("fue enviado")) {
        return "Tu Pedido fue Enviado";
    }

    if (msg.includes("fue cancelado")) {
        return "Pedido Cancelado";
    }

    if (msg.includes("fue confirmado")) {
        return "Pedido Confirmado";
    }

    if (msg.includes("fue modificado")) {
        return "Pedido Modificado";
    }
}