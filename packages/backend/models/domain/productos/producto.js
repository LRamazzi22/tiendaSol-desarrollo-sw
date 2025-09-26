export class Producto {
    id;
    constructor(vendedor, titulo, descripcion, precio, moneda) {
        this.vendedor = vendedor
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.precio = precio;
        this.moneda = moneda;
        this.stock = 0; // Tomé la decisión de setearlo dsp att: Lucas A.
        this.categoria = [];
        this.fotos = [];
        this.activo = true; // por default empieza activo
    }

    setStock(stockNuevo) {
        this.stock = stockNuevo; // A validar
    }

    sumarStock(stockAdicional) {
        this.stock += stockAdicional;
    }

    eliminarProducto() {
        this.activo = false;
    }

    getVendedor() {
        return this.vendedor
    }
    estaDisponible(cantidad) {
            return cantidad <= this.stock
        }
        //agregarValidaciones, error si es menor a 0
        //Nunca valido, reduzco directamente
    reducirStock(cantidad) {
        this.setStock(Math.max(this.stock - cantidad, 0));
    }

    aumentarCantidad(cantidad) {
        this.setStock(this.stock + cantidad)
    }

    setStock(cantidad) {
        this.stock = cantidad
    }

}