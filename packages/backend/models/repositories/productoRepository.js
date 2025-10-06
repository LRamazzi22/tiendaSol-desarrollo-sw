import { ProductoModel } from "../schemas/productoSchema.js";
import { DomainValidationException } from "../../errors/DomainValidationException.js";
import mongoose from 'mongoose';

export class ProductoRepository{
  constructor(){
    this.model = ProductoModel
  }

  async findAll()
  {
    const productos = await this.model.find();
    return productos;
  }

  async save(producto){
    const nuevoProducto = new this.model(producto)
    return await nuevoProducto.save()
  }

  async findById(id)
  {
      this.validarIdIngresado(id)
      console.log("prueba");
      const producto = await this.model.findById(id);
      return producto;        
  }

  async deleteById(id){
    this.validarIdIngresado(id)
    return await this.model.findByIdAndDelete(id)
  }

   async update(id, productoModificado)
   {
        this.validarIdIngresado(id)
        return await this.model.findByIdAndUpdate(id, productoModificado, { new: true });
    }

 async findByIdVendedor(idVendedor, page = 1, limit = 10, filtros) {
    console.log("IdVendedor repo", idVendedor , typeof(idVendedor))
    const vendedorID = new mongoose.Types.ObjectId(idVendedor);
    const query = { vendedor: vendedorID };
    filtros = filtros || {};

    // Filtros dinámicos
    if (filtros.nombre) {
      query.titulo = { $regex: filtros.nombre, $options: 'i' };
    }
    if (filtros.descripcion) {
      query.descripcion = { $regex: filtros.descripcion, $options: 'i' };
    }
    if (filtros.minPrice || filtros.maxPrice) {
      query.precio = {};
      if (filtros.minPrice) query.precio.$gte = filtros.minPrice;
      if (filtros.maxPrice) query.precio.$lte = filtros.maxPrice;
    }
    if (filtros.categoria) {
      query.categoria = { $in: [filtros.categoria] }; // o ajustá si es array
    }
    if (filtros.activo !== undefined) {
      query.activo = filtros.activo;
    }

    // Ordenamiento
    const sort = {};
    switch (filtros.orden) {
      case 'asc':
        sort.precio = 1;
        break;
      case 'desc':
        sort.precio = -1;
        break;
      case 'ventas':
        sort.cantidadVentas = -1;
        break;
    }

    // Paginación
    const offset = (page - 1) * limit;
    console.log("La query", query);
    console.log("Los filtros", filtros);
    const total = await this.model.countDocuments(query);
    const data = await this.model.find(query).sort(sort).skip(offset).limit(limit);

    return {
      total,
      page: Number(page),
      limit: Number(limit),
      data
    };
 }
  validarIdIngresado(id)
    {
        if( !(mongoose.Types.ObjectId.isValid(id)) )
        {
            throw new DomainValidationException("Se ha ingresado un id con formato inválido.");
        }
    }
}