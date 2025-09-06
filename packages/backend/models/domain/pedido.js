import { EstadoPedido } from "./estadoPedido"
import { CambioEStadoPedido } from "./cambioEstadoPedido"
import { Moneda} from "./moneda";
import { Usuario } from "./usuario";
import { ItemPedido } from "./itemPedido";
import { direccionEntrega } from "./direccionEntrega";


export class Pedido{
    constructor(id,comprador,items=[],total,moneda,direccionEntrega,estado,fechaCreacion,historialEstados = []){
        this.id=id;
        this.comprador= comprador;
        this.items = items;
        this.total = total;
        this.moneda = moneda;
        this.direccionEntrega= direccionEntrega;
        this.estado = estado
        this.fechaCreacion = fechaCreacion;
        this.historialEstados = historialEstados;
    }

    getId(){
        return this.id;
    }

    getComprador(){
        return this.comprador;
    }

    getItems(){
        return this.items;
    }

    getTotal(){
        return this.total;
    }

    getMoneda(){
        return this.moneda;
    }

    getDireccionEntrega(){
        return this.direccionEntrega;
    }

    getEstado(){
        return this.estado;
    }

    getFechaCreacion(){
        return this.fechaCreacion;
    }

    getHistorialEstados(){
        return this.historialEstados;
    }

    getVendedor()
    {
        return this.items[0].producto.getVendedor()
    }
    
    setId(nuevoId){
        this.id = nuevoId
        return
    }

    setComprador(nuevoComprador){
        this.comprador = nuevoComprador;
    }

    setItems(nuevosItems){
        this.items = nuevosItems;
    }

    setTotal(nuevoTotal){
        this.total= nuevoTotal;
    }

    setMoneda(nuevaMoneda){
        this.moneda= nuevaMoneda;
    }

    setDireccionEntrega(nuevaDireccion){
        this.direccionEntrega= nuevaDireccion;
    }

    setEstado(nuevoEstado){
        this.estado = nuevoEstado;
    }

    setFechaCreacion(nuevaFecha){
        this.fechaCreacion = nuevaFecha;
    }

    calcularTotal(){
        return this.items.reduce((acumulador, item) => acumulador + item.subtotal(), 0);
    }

    actualizarEstado(nuevoEstado, usuario, motivo){
        const estadoGenerado = new CambioEstadoPedido(Date.now(),nuevoEstado,usuario, motivo);
        this.historialEstados.push(estadoGenerado);
    }

    validarStock(){
        return all.items.every(item => item.consultarStock())
    }

}