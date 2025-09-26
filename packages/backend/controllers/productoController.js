//import

export class ProductoController{
    constructor(productoService){
        this.productoService = productoService
    }

    async buscarPorVendedor(req, res) {
    const idVendedor = Number(req.params.idVendedor);
    const { page = 1, limit = 10 } = req.query;
    const filtros = req.query;

    const productosPaginados = await this.productoService.buscarPorVendedor(
      idVendedor,
      page,
      limit,
      filtros
    );
    if (productosPaginados === null) {
      return res.status(204).send();
    }
    res.status(200).json(productosPaginados);
  }
}