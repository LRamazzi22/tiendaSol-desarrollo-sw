export class PedidoMapper {
    static toPersitance(pedidoDomain) {
        return {
            vendedor: pedidoDomain.vendedor.id,
            comprador: pedidoDomain.comprador.id,
            moneda: pedidoDomain.moneda,
            direccionEntrega: {
                calle: pedidoDomain.direccionEntrega.calle,
                altura: pedidoDomain.direccionEntrega.altura,
                departamento: pedidoDomain.direccionEntrega.departamento || '',
                codigoPostal: pedidoDomain.direccionEntrega.codigoPostal,
                ciudad: pedidoDomain.direccionEntrega.ciudad,
                provincia: pedidoDomain.direccionEntrega.provincia,
                pais: pedidoDomain.direccionEntrega.pais
            },
            items: pedidoDomain.items.map(item => ({
                producto: item.producto.id,
                cantidad: item.cantidad,
                precioUnitario: item.precioUnitario
            })),
            estado: pedidoDomain.estado,
            fechaCreacion: pedidoDomain.fechaCreacion,
            historialEstados: pedidoDomain.historialEstados.map(cambio => ({
                estadoPedido: cambio.estadoPedido,
                usuario: cambio.usuario._id, // Solo referencia, no objeto completo
                motivo: cambio.motivo,
                fecha: cambio.fecha
            })),
            total: pedidoDomain.total // Asegurar total
        };
    }
}