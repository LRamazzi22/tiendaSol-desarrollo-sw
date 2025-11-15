import express from "express";
import { CategoriaController } from "../controllers/categoriaController.js";

const pathCategoria = "/categorias";

export default function  categoriaRoutes(getController){
    const router = express.Router();

    router.get(pathCategoria, (req, res, next) => {
        getController(CategoriaController).getAll(req, res, next);
    });
    router.post(pathCategoria, (req, res, next) => {
        getController(CategoriaController).create(req, res, next);
    });
    router.get(pathCategoria + '/:id', (req, res, next) => {
        getController(CategoriaController).getById(req, res, next);
    });

    return router;
};