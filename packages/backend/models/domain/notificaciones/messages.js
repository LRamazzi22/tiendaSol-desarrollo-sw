export const messages = {
    es: {
        pedido: {
            pendiente: (pedido) => {
                const pedidoId =
                    pedido.id ||
                    (pedido._id ? (pedido._id.toString ? pedido._id.toString() : pedido._id) : "");
                const items = (pedido.items || [])
                    .map(
                        (i) =>
                        `- ${i.producto.titulo || i.producto.nombre} x${i.cantidad} -> ${i.subTotal()} ${pedido.moneda}`
                    )
                    .join("\n");
                return `Nuevo pedido - Id: ${pedidoId}\nComprador: ${pedido.comprador?.nombre || pedido.comprador} (${pedido.comprador?.email || ""})\nTotal: ${pedido.total} ${pedido.moneda}\nDirección de Entrega: ${pedido.direccionEntrega?.toString() || pedido.direccionEntrega}\nProductos:\n${items}`;
            },
            enviado: (pedido) => {
                const pedidoId = pedido.id || (pedido._id ? (pedido._id.toString ? pedido._id.toString() : pedido._id) : "");
                return `El pedido ${pedidoId} fue enviado`;
            },
            cancelado: (pedido) => {
                const pedidoId = pedido.id || (pedido._id ? (pedido._id.toString ? pedido._id.toString() : pedido._id) : "");
                return `El pedido ${pedidoId} fue cancelado`;
            },
            desconocido: (pedido) => {
                const pedidoId = pedido.id || (pedido._id ? (pedido._id.toString ? pedido._id.toString() : pedido._id) : "");
                return `Estado desconocido para el pedido ${pedidoId}`;
            },
            confirmado: (pedido) => {
                const pedidoId = pedido.id || (pedido._id ? (pedido._id.toString ? pedido._id.toString() : pedido._id) : "");
                return `El pedido ${pedidoId} fue confirmado`;
            },
        },
    },
    en: {
        pedido: {
            pendiente: (pedido) => {
                const pedidoId =
                    pedido.id ||
                    (pedido._id ? (pedido._id.toString ? pedido._id.toString() : pedido._id) : "");
                const items = (pedido.items || [])
                    .map(
                        (i) =>
                        `- ${i.producto.titulo || i.producto.nombre} x${i.cantidad} -> ${i.subTotal()} ${pedido.moneda}`
                    )
                    .join("\n");
                return `New order - Id: ${pedidoId}\nBuyer: ${pedido.comprador?.nombre || pedido.comprador} (${pedido.comprador?.email || ""})\nTotal: ${pedido.total} ${pedido.moneda}\nDelivery Address: ${pedido.direccionEntrega?.toString() || pedido.direccionEntrega}\nProducts:\n${items}`;
            },
            enviado: (pedido) => {
                const pedidoId = pedido.id || (pedido._id ? (pedido._id.toString ? pedido._id.toString() : pedido._id) : "");
                return `Order ${pedidoId} has been shipped`;
            },
            cancelado: (pedido) => {
                const pedidoId = pedido.id || (pedido._id ? (pedido._id.toString ? pedido._id.toString() : pedido._id) : "");
                return `Order ${pedidoId} was cancelled`;
            },
            desconocido: (pedido) => {
                const pedidoId = pedido.id || (pedido._id ? (pedido._id.toString ? pedido._id.toString() : pedido._id) : "");
                return `Unknown status for order ${pedidoId}`;
            },
            confirmado: (pedido) => {
                const pedidoId = pedido.id || (pedido._id ? (pedido._id.toString ? pedido._id.toString() : pedido._id) : "");
                return `Order ${pedidoId} has been confirmed`;
            },
        },
    },
};