export class UsuarioController {
    constructor(usuarioService) {
        this.usuarioService = usuarioService;
    }

    async save(req, res, next) {
        try {
            const nuevo = await this.usuarioService.save(req.body);
            res.status(201).json(nuevo);
        } catch (err) {
            if (err.code === 11000) {
                // clave duplicada (por unique)
                return res.status(400).json({ err: "El email ya está registrado" });
            }
            next(err);
        }
    }

    async deleteById(req, res, next) {
        try {
            const eliminado = await this.usuarioService.deleteById(req.params.id);
            if (!eliminado) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }
            res.json(eliminado);
        } catch (err) {
            next(err);
        }
    }

    async findAll(req, res, next) {
        try {
            const usuarios = await this.usuarioService.findAll();
            res.json(usuarios);
        } catch (err) {
            next(err);
        }
    }
    async findVendedores(req, res, next) {
        try {
            const vendedores = await this.usuarioService.getVendedores();
            res.json(vendedores);
        } catch (err) {
            next(err);
        }
    }
}