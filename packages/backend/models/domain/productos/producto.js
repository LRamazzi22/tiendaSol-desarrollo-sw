import { DomainValidationException } from "../../../errors/DomainValidationException.js";
import { TipoUsuario } from "../usuarios/tipoUsuario.js";
import { validarRuta } from "../validadorRutas.js";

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
        this.cantidadVentas =
        this.fotos = [];
        this.activo = true; // por default empieza activo
        this.cantidadVentas = 0
    }

    agregarCategoria(categoriaNueva) {
        return this.categorias.push(categoriaNueva)
    }

    agregarImagen(rutaImagen) {
        validarRuta(rutaImagen);
        return this.fotos.push(rutaImagen);
    }

    eliminarImagen(imagen) {
        this.fotos = this.fotos.filter(f => f !== imagen);
    }   

    sumarStock(stockAdicional) {
        this.stock += stockAdicional;
    }

    eliminarProducto() {
        this.activo = false;
    }
    
    eliminarCategoriaProduct(categoriaNombre) {
        console.log("////////////")
        console.log(categoriaNombre);
        console.log(this.categorias);
      this.categorias = this.categorias.filter(c => c.nombre !== categoriaNombre);
      console.log(this.categorias);
    }


    confirmarVenta() {
        //this.stock -= 1
        this.ventas += 1
    }

    definirStock(stockNuevo)
    {
        if( stockNuevo < 0 )
        {
            throw new DomainValidationException("¡No puedes tener stock negativo!");
        }
        this.stock = stockNuevo;
    }

    definirNuevoPrecio(nuevoPrecio)
    {
        if( nuevoPrecio < 0 )
        {
            throw new DomainValidationException("El precio no puede ser una cantidad negativa");
        }
        this.precio = nuevoPrecio;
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
        this.stock = (Math.max(this.stock - cantidad, 0));
    }

    // EXCLUSIVAMENTE PARA SETEAR ID EN LOS TESTS.

}