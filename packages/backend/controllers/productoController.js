//import

export class ProductoController{
    constructor(productoService){
        this.productoService = productoService
    }

    async save(req, res, next) {
    const nuevoProducto = await this.productoService.save(req.body);
    res.status(201).json(nuevoProducto);
  }

  async deleteById(req, res, next) {
    const productoEliminado = await this.productoService.deleteById(req.params.id);
    if (!productoEliminado) {
      return res.status(404).json({ error: "Producto no encontrado" });}
    res.json(productoEliminado);
  }

  async updateStock(req, res, next) {
    const productoActualizado = await this.productoService.updateStock(req.params.id, req.body.stock);
    if (!productoActualizado) 
      {return res.status(404).json({ error: "Producto no encontrado" });}
    res.json(productoActualizado);
  }

  async findByIdVendedor(req, res, next) {
    const idVendedor = req.params.idVendedor;
    const { page = 1, limit = 10 } = req.query;

    const productos = await this.productoService.findByIdVendedor(idVendedor, page, limit);
    if (!productos || productos.data.length === 0) 
      return res.status(204).send();
    res.json(productos);
  }



    /* async buscarPorVendedor(req, res) {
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
  } */
}