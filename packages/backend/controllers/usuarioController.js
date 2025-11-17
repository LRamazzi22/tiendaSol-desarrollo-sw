import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
export class UsuarioController {
    constructor(usuarioService) {
        this.usuarioService = usuarioService;
    }

    async save(req, res, next) {

       
        try {
            const { email, password, nombre, tipo, telefono} = req.body;

            //console.log("Datos recibidos en el controlador:", req.body);

            if (!email || !password || !nombre || !tipo || !telefono) {
                return res.status(400).json({ err: "Faltan datos obligatorios" });
            }

            if (password.length < 6) {
                return res.status(400).json({ err: "La contraseña debe tener al menos 6 caracteres" });
            }

            if(typeof telefono !== 'string') {
                return res.status(400).json({ err: "El teléfono debe ser un string" });
            }

            const hash = await bcrypt.hash(password, 10);
            req.body.password = hash;

            const nuevo = await this.usuarioService.save(req.body);

                const token = jwt.sign(
                { id: nuevo._id.toString(),
                nombre: nuevo.nombre, 
                email: nuevo.email, tipo: nuevo.tipo },
                process.env.JWT_SECRET,
                 { expiresIn: '3h' } );
                res.status(201).json({ token, usuario: nuevo });

        } catch (err) {
            if (err.code === 11000) {
        
                return res.status(400).json({ err: "El email ya está registrado" });
            }
            next(err);
        }
    }


    async login(req, res){

        
        const { email, password, nombre, tipo, telefono} = req.body;

        const user = await this.usuarioService.findByEmail(email);
        if (!user) {
        return res.status(401).json({ message: 'Usuario no encontrado' });
        }

    const validPassword = await bcrypt.compare(password, user[0].password);

    if (!validPassword) {
        return res.status(401).json({ message: 'Contraseña incorrecta' });
    }

                const token = jwt.sign(
                { id: user[0]._id.toString(),
                nombre: user[0].nombre, 
                email: user[0].email, tipo: user[0].tipo },
                process.env.JWT_SECRET,
                 { expiresIn: '3h' } );
            

    
    res.status(200).json({ token });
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