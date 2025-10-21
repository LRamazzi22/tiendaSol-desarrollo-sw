export const messages = {
  es: {
    pedido: {
      pendiente: (pedido) => {
        const items = (pedido.items || [])
          .map(
            (i) =>
              `- ${i.producto.titulo || i.producto.nombre} x${i.cantidad} -> ${i.subTotal()} ${pedido.moneda}`
          )
          .join("\n");
        return `Nuevo pedido - Id: ${pedido.id}\nComprador: ${
          pedido.comprador?.nombre || pedido.comprador
        } (${pedido.comprador?.email || ""})\nTotal: ${pedido.total} ${
          pedido.moneda
        }\nDirección de Entrega: ${
          pedido.direccionEntrega?.toString() || pedido.direccionEntrega
        }\nProductos:\n${items}`;
      },
      enviado: (pedido) => `El pedido ${pedido.id} fue enviado`,
      cancelado: (pedido) => `El pedido ${pedido.id} fue cancelado`,
      desconocido: (pedido) => `Estado desconocido para el pedido ${pedido.id}`,
      confirmado: (pedido) => `El pedido ${pedido.id} fue confirmado`,
    },
  },
  en: {
    pedido: {
      pendiente: (pedido) => {
        const items = (pedido.items || [])
          .map(
            (i) =>
              `- ${i.producto.titulo || i.producto.nombre} x${i.cantidad} -> ${i.subTotal()} ${pedido.moneda}`
          )
          .join("\n");
        return `New order - Id: ${pedido.id}\nBuyer: ${
          pedido.comprador?.nombre || pedido.comprador
        } (${pedido.comprador?.email || ""})\nTotal: ${pedido.total} ${
          pedido.moneda
        }\nDelivery Address: ${
          pedido.direccionEntrega?.toString() || pedido.direccionEntrega
        }\nProducts:\n${items}`;
      },
      enviado: (pedido) => `Order ${pedido.id} has been shipped`,
      cancelado: (pedido) => `Order ${pedido.id} was cancelled`,
      desconocido: (pedido) => `Unknown status for order ${pedido.id}`,
      confirmado: (pedido) => `Order ${pedido.id} has been confirmed`,
    },
  },
};
