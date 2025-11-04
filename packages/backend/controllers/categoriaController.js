export class CategoriaController {
    constructor(categoriaService) {
        this.categoriaService = categoriaService;
    }

    async getAll(req, res, next) {
        try {
            const categorias = await this.categoriaService.obtenerTodas();
            res.status(200).json(categorias);
        } catch (err) {
            next(err);
        }
    }

    async create(req, res, next) {
        try {
            const { nombre } = req.body;
            const categoria = await this.categoriaService.crearCategoria(nombre);
            res.status(201).json(categoria);
        } catch (err) {
            next(err);
        }
    }

    async getById(req, res, next) {
        try {
            const { id } = req.params;
            const categoria = await this.categoriaService.obtenerPorId(id);
            res.status(200).json(categoria);
        } catch (err) {
            next(err);
        }
    }
}
