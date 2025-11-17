import { EstadoPedido } from "./estadoPedido.js";
import { CambioEstadoPedido } from "./cambioEstadoPedido.js";
import { DomainValidationException } from "../../../errors/DomainValidationException.js";
import { TipoUsuario } from "../usuarios/tipoUsuario.js";

export class Pedido {
    id;
    estado;
    fechaCreacion;
    historialEstados;
    vendedor;
    constructor(vendedor, comprador, moneda, direccionEntrega, items) {
        if (comprador.tipo !== TipoUsuario.COMPRADOR) { //Validar que el usuario sea comprador
            throw new DomainValidationException("El usuario debe ser de tipo 'COMPRADOR' para crear un pedido.");
        }
        this.vendedor = vendedor;
        this.comprador = comprador;
        this.moneda = moneda;
        this.direccionEntrega = direccionEntrega;
        this.items = items; // lista de ItemPedido
    }

    // Tomé la decisión que estos campos se instancien después -> Así puedo usar el constructor para reconstruir desde el repo.
    nuevoPedido() {
        this.estado = EstadoPedido.PENDIENTE;
        this.fechaCreacion = new Date();
        this.historialEstados = [new CambioEstadoPedido(this.estado, this, this.comprador, "Pedido creado")];
    }


    agregarItem(item) {
        this.items.push(item);
    }

    getId() {
        return this.id;
    }

    getComprador() {
        return this.comprador;
    }

    getItems() {
        return this.items;
    }

    getVendedor() {
        return this.items[0].producto.vendedor
    }

    calcularTotal() {
        return this.total = this.items.reduce((acumulador, item) => acumulador + item.subTotal(), 0);
    }

    //agregar validaciones de estado, el estado no tiene que ser una lista. 
    actualizarEstado(nuevoEstado, usuario, motivo) {
        this.estado = nuevoEstado;
        const estadoGenerado = new CambioEstadoPedido(nuevoEstado, this, usuario, motivo);
        this.historialEstados.push(estadoGenerado);
    }

    confirmarPedido() {
        if (consultarStock()) {
            this.estado = EstadoPedido.CONFIRMADO
            this.items.every(item => item.confirmarVenta())
        };
        throw new Error("No hay stock suficiente para confirmar el pedido")
    }

    //cambiar el nombre de consultar stock
    consultarStock() {
        return this.items.every(item => item.consultarStock())
    }

    restituirStock() {
        this.items.forEach(item => item.restituirStock());
    }

}