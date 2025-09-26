// A modificar a futuro, de momento implementado con lista en memoria
import { Producto } from "../domain/productos/producto.js"
import { Usuario } from "../domain/usuarios/usuario.js";
import { Moneda } from "../domain/productos/moneda.js";

export class ProductoRepository {

    constructor() {
        this.productos = new Map();
        this.nextId = 1;
    }

    async findAll() {
        const activos = Array.from(this.productos.values()).filter(p => p.activo);
        return Promise.resolve(activos);
    }

    async findById(id) {
        return Promise.resolve(this.productos.get(id));
    }

    async save(producto) {
        if (!producto.id) {
            producto.id = `P${String(this.nextId++).padStart(3, "0")}`;
        }
        this.productos.set(producto.id, producto);
        return Promise.resolve(producto);
    }

    async update(producto) {
        if (!producto.id || !this.productos.has(producto.id)) {
            return Promise.reject(new Error("Producto no encontrado"));
        }
        this.productos.set(producto.id, producto);
        return Promise.resolve(producto);
    }

    async delete(id) {
        return Promise.resolve(this.productos.delete(id));
    }
}