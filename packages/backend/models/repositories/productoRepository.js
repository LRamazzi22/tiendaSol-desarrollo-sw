import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Producto } from "../domain/productos/producto.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class ProductoRepository{

    // Provisional hasta ver Mongo
    static productoPath= path.join(__dirname, "../../data/productos.json")

    async buscarPorVendedor(idVendedor, page = 1, limit = 10) {
    try {
      const data = await fs.readFile(ProductoRepository.productoPath, "utf-8");
      const productosJson = JSON.parse(data);

      // Filtrar por vendedor
      const filtrados = productosJson.filter(
        p => Number(p.vendedorId) === Number(idVendedor)
      );
      if (filtrados.length === 0) return null;

      // Paginacion
      const offset = (page - 1) * limit;
      const paginados = filtrados.slice(offset, offset + Number(limit));

      // Mapear a instancias de Producto
      const productos = paginados.map(p => {
        const producto = new Producto(p.vendedorId, p.titulo, p.descripcion);
        producto.precio = p.precio;
        producto.stock = p.stock;
        producto.moneda = p.moneda;
        producto.categoria = Array.isArray(p.categoria) ? p.categoria : [p.categoria];
        producto.activo = p.activo;
        return producto;
      });

      return {
        total: filtrados.length,
        page: Number(page),
        limit: Number(limit),
        data: productos
      };
    } catch (error) {
      console.error("Error leyendo productos:", error);
      return null;
    }
  }
}