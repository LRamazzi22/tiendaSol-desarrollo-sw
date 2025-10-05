import { DomainValidationException } from "../../../errors/DomainValidationException.js";
import { TipoUsuario } from "../usuarios/tipoUsuario.js";

export class Producto {
    id;
    constructor(vendedor, titulo, descripcion, precio, moneda) {
        if (vendedor.tipo !== TipoUsuario.VENDEDOR) { // Validar que el usuario sea vendedor
            throw new DomainValidationException("El usuario debe ser de tipo 'VENDEDOR' para crear un producto.");
        }
        this.vendedor = vendedor;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.precio = precio;
        this.moneda = moneda;
        this.stock = 0; // Tomé la decisión de setearlo dsp att: Lucas A.
        this.categorias = [];
        this.fotos = [];
        this.activo = true; // por default empieza activo
    }

    agregarCategoria(categoriaNueva)
    {
        return this.categorias.push(categoriaNueva)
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
        if (cantidad < 0) {
            throw new DomainValidationException("La cantidad a reducir no puede ser negativa.");
        }
        if (cantidad > this.stock) {
            throw new DomainValidationException("La cantidad solicitada excede el stock disponible.");
        }
        this.setStock(Math.max(this.stock - cantidad, 0));
    }

    setStock(cantidad) {
        this.stock = cantidad
    }

    // EXCLUSIVAMENTE PARA SETEAR ID EN LOS TESTS.
    setId(id)
    {
        this.id = id;
    }
}
