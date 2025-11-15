import express from "express";
import { UsuarioController } from "../controllers/usuarioController.js";

const pathUsuario = "/usuario";

export default function usuarioRoutes(getController) {
    const router = express.Router();

    router.get(pathUsuario, (req, res, next) => {
        getController(UsuarioController).findAll(req, res, next);
    });

    router.post('/register', (req, res, next) => {
        getController(UsuarioController).save(req, res, next);
        
    });

    router.post('/login', (req, res, next) => {
        getController(UsuarioController).login(req, res, next);
        
    });

    router.delete(pathUsuario + '/:id', (req, res, next) => {
        getController(UsuarioController).deleteById(req, res, next);
    });

    router.get(pathUsuario + "/vendedor", (req, res, next) => {
        getController(UsuarioController).findVendedores(req, res, next);
    });
    
    return router;
}