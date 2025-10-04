export class ProductoService{
    constructor(productoRepository){
        this.productoRepository = productoRepository
    }

    async save(producto){
        return await this.productoRepository.save(producto)
  }

  async deleteById(id){
        return await this.productoRepository.deleteById(id)
  }

  async updateStock(id, nuevoStock){
        return await this.productoRepository.updateStock(id, nuevoStock);
  }

     async findByIdVendedor(idVendedor, page, limit,filtros){
        console.log("idVendedor service",idVendedor)
        return await this.productoRepository.findByIdVendedor(idVendedor, page, limit,filtros);
    }
 
    
}