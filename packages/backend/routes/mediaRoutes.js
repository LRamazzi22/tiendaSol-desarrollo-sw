// routes/mediaRoutes.js
import express from "express";
import { mediaController } from "../controllers/mediaController.js";

export default function mediaRoutes(getController) {
    const router = express.Router();

    // Ruta completa, porque el Server monta en raíz "/"
    // GET /media/:ruta
    router.get("/media/:ruta", (req, res, next) => {
        getController(mediaController).obtenerImagen(req, res, next);
    });

    return router;
}
