// A modificar a futuro, de momento implementado con lista en memoria
export class PedidoRepository {

    constructor() {
        this.pedidos = new Map();
        this.nextId = 1;
        this.initializeData();
    }

    async initializeData() {
        // Por ahora sin pedidos iniciales
        // Podrías cargar algunos de prueba con this.save(...)
    }

    async findAll() {
        return Promise.resolve(Array.from(this.pedidos.values()));
    }

    async findById(id) {
        return Promise.resolve(this.pedidos.get(id));
    }

    async save(pedido) {
        if (!pedido.getId()) {
            const nuevoId = `PED${String(this.nextId++).padStart(3, "0")}`;
            pedido.setId(nuevoId);
        }
        this.pedidos.set(pedido.getId(), pedido);
        return Promise.resolve(pedido);
    }

    // A definir
    async update(pedido) {}

    async delete(id) {
        return Promise.resolve(this.pedidos.delete(id));
    }

    async obtenerHistorialPedidos(usuarioId) {
        const historialPedidos = Array.from(this.pedidos.values()).filter(pedido =>
            pedido.comprador._id === usuarioId || pedido.vendedor._id === usuarioId
        );
        return Promise.resolve(historialPedidos);
    }
}