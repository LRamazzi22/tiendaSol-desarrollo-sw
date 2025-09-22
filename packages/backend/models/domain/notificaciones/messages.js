
export const messages = {
  es: {
    pedido: {
      pendiente: (pedido) =>
        `Nuevo pedido - Id: ${pedido.id} - Comprador: ${pedido.comprador} - Items: ${pedido.getItems()} - Dirección de Entrega: ${pedido.direccionEntrega}`,
      enviado: (pedido) => `El pedido ${pedido.id} fue enviado`,
      cancelado: (pedido) => `El pedido ${pedido.id} fue cancelado`,
      desconocido: (pedido) => `Estado desconocido para el pedido ${pedido.id}`,
    },
  },
  en: {
    pedido: {
      pendiente: (pedido) =>
        `New order - Id: ${pedido.id} - Buyer: ${pedido.comprador} - Items: ${pedido.getItems()} - Delivery Address: ${pedido.direccionEntrega}`,
      enviado: (pedido) => `Order ${pedido.id} has been shipped`,
      cancelado: (pedido) => `Order ${pedido.id} was cancelled`,
      desconocido: (pedido) => `Unknown status for order ${pedido.id}`,
    },
  },
};
