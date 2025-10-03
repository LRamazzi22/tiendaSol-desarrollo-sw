import { ProductoModel } from "../../schemas/productoSchema.js";
import { Producto } from "../domain/productos/producto.js";

export class ProductoRepository{
  constructor(){
    this.model = ProductoModel
  }

  async save(producto){
    const nuevoProducto = new this.model(producto)
    return await nuevoProducto.save()
  }

  async deleteById(id){
    return await this.model.findByIdAndDelete(id)
  }

  async updateStock(id, nuevoStock){
    return await this.model.findByIdAndUpdate(id, { stock: nuevoStock }, { new: true });
  }

  async findByIdVendedor(idVendedor, page = 1, limit = 10){
    const offset = (page - 1) * limit

    const total = await this.model.countDocuments({vendedor: idVendedor})
    const data = await this.model.find({vendedor: idVendedor}).skip(offset).limit(limit)

    return {
      total,
      page: Number(page),
      limit: Number(limit),
      data
    }
  }


  //TODO: rehacer buscarPorVendedor

  /* 

    async buscarPorVendedor(idVendedor, page = 1, limit = 10, filtros) {
    try {
      const data = await fs.readFile(ProductoRepository.productoPath, "utf-8");
      const productosJson = JSON.parse(data);
     
      // Filtrar por vendedor
      const productosFiltrados = productosJson.filter(
        p => Number(p.vendedorId) === Number(idVendedor)
      );

      let productosFiltradosFinal = productosFiltrados;

      if (productosFiltrados.length === 0) return null;
      if(filtros != null){
         productosFiltradosFinal = await this.buscarConFiltros(filtros, productosFiltrados)
      }
      // Paginacion
      const offset = (page - 1) * limit;
      const paginados = productosFiltradosFinal.slice(offset, offset + Number(limit));

      // Mapear a instancias de Producto
      const productos = paginados.map(p => {
        const producto = new Producto(p.vendedorId, p.titulo, p.descripcion);
        producto.precio = p.precio;
        producto.stock = p.stock;
        producto.moneda = p.moneda;
        producto.cantidadVentas=p.cantidadVentas
        producto.categoria = Array.isArray(p.categoria) ? p.categoria : [p.categoria];
        producto.activo = p.activo;
        return producto;
      });

      return {
        total: productosFiltradosFinal.length,
        page: Number(page),
        limit: Number(limit),
        data: productos
      };
    } catch (error) {
      console.error("Error leyendo productos:", error);
      return null;
    }
  }

  async buscarConFiltros(filtros, productos){
    
      const {maxPrice} = filtros;
      const {minPrice} = filtros;
      const {nombre} = filtros;
      const {categoria} = filtros;
      const {descripcion} = filtros;
      const {orden} = filtros;
    let productosADevolver = productos

    if(maxPrice) {
        productosADevolver = this.precioMenorQue(maxPrice, productosADevolver)
    }
    if(minPrice) {
        productosADevolver = this.precioMayorQue(minPrice, productosADevolver)
    }
    if(nombre) {
        productosADevolver = this.FindByName(nombre, productosADevolver)
    }
    if(categoria) {
        productosADevolver = this.FindByCategoria(categoria, productosADevolver)
    }
    if(descripcion) {
        productosADevolver = this.FindByDescripcion(descripcion, productosADevolver)
    }
    if(orden){
      switch (orden){
        case 'asc': 
          return productosADevolver.sort((a, b) => a.precio - b.precio);
        case 'desc': 
          return productosADevolver.sort((a, b) => b.precio - a.precio);
        case 'ventas':
          return productosADevolver.sort((a, b) => b.cantidadVentas - a.cantidadVentas);
        default:
          throw new Error("Inserte un orden valido");
      }
    }

    return productosADevolver
    
  }

  precioMenorQue(precioMaximo, productos) {
        return productos.filter(p => p.precio < precioMaximo)
    }
  precioMayorQue(precioMinimo, productos) {
        return productos.filter(p => p.precio > precioMinimo)
    }
  FindByName(nombre, productos) {
        return productos.filter(p => String(p.titulo).toLowerCase().includes(String(nombre).toLowerCase()))
    }
  FindByCategoria(categoria, productos) {
        return productos.filter(p => String(p.categoria).toLowerCase().includes(String(categoria).toLowerCase()))
    }
  FindByDescripcion(descripcion, productos) {
        return productos.filter(p => String(p.descripcion).toLowerCase().includes(String(descripcion).toLowerCase()))
  } */
}