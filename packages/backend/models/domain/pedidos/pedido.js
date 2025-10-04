import { EstadoPedido } from "./estadoPedido.js";
import { CambioEstadoPedido } from "./cambioEstadoPedido.js";
import { DomainValidationException } from "../../../errors/DomainValidationException.js";

export class Pedido {

    id;
    total; // calculado
    constructor(comprador, moneda, direccionEntrega, items) { // actualizamos constructor

        if (comprador.tipo !== "COMPRADOR") { //Validar que el usuario sea comprador
            throw new DomainValidationException("El usuario debe ser de tipo 'COMPRADOR' para crear un pedido.");
        }
        this.comprador = comprador;
        this.items = items; // lista de ItemPedido
        this.moneda = moneda;
        this.direccionEntrega = direccionEntrega;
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

    getTotal() {
        return this.total;
    }

    getMoneda() {
        return this.moneda;
    }

    getDireccionEntrega() {
        return this.direccionEntrega;
    }

    getEstado() {
        return this.estado;
    }

    getFechaCreacion() {
        return this.fechaCreacion;
    }

    getHistorialEstados() {
        return this.historialEstados;
    }

    getVendedor() {
        return this.items[0].producto.getVendedor()
    }

    setId(nuevoId) {
        this.id = nuevoId
        return
    }

    setComprador(nuevoComprador) {
        this.comprador = nuevoComprador;
    }

    setItems(nuevosItems) {
        this.items = nuevosItems;
    }

    setTotal(nuevoTotal) {
        this.total = nuevoTotal;
    }

    setMoneda(nuevaMoneda) {
        this.moneda = nuevaMoneda;
    }

    setDireccionEntrega(nuevaDireccion) {
        this.direccionEntrega = nuevaDireccion;
    }

    setEstado(nuevoEstado) {
        this.estado = nuevoEstado;
    }

    setFechaCreacion(nuevaFecha) {
        this.fechaCreacion = nuevaFecha;
    }

    calcularTotal() {
        this.total = this.items.reduce((acumulador, item) => acumulador + item.subTotal(), 0);

        }
        //agregar validaciones de estado, el estado no tiene que ser una lista. 
    actualizarEstado(nuevoEstado, usuario, motivo) {
            this.estado = nuevoEstado;
            const estadoGenerado = new CambioEstadoPedido(nuevoEstado, this, usuario, motivo);
            this.historialEstados.push(estadoGenerado);
        }
        //cambiar el nombre de consultar stock
    consultarStock() {
        return this.items.every(item => item.consultarStock())
    }

    restituirStock() {
        this.items.forEach(item => item.restituirStock());
    }

}