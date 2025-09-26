export class ProductoService{
    constructor(productoRepository){
        this.productoRepository = productoRepository
    }

    async buscarPorVendedor(idVendedor, page, limit,filtros){
        return await this.productoRepository.buscarPorVendedor(idVendedor, page, limit,filtros);
    }

    
}