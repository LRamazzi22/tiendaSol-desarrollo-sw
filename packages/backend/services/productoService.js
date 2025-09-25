export class ProductoService{
    constructor(productoRepository){
        this.productoRepository = productoRepository
    }

    async buscarPorVendedor(idVendedor, page, limit){
        return await this.productoRepository.buscarPorVendedor(idVendedor, page, limit);
    }
}