// controllers/mediaController.js
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);

export class mediaController {
    async obtenerImagen(req, res, next) {
        try {
            const { ruta } = req.params;



            // carpeta donde están las imágenes
            const mediaDir = path.join(__dirname, "../media");

            // normalizar y construir ruta absoluta
            const rutaCompleta = path.normalize(path.join(mediaDir, ruta));



            // evitar salir de /media con "../"
            if (!rutaCompleta.startsWith(mediaDir)) {
                return res.status(403).json({ error: "Acceso denegado" });
            }

            // validar que el archivo existe
            if (!fs.existsSync(rutaCompleta)) {
                return res.status(404).json({ error: "Imagen no encontrada" });
            }

            // enviar el archivo
            return res.sendFile(rutaCompleta);
        } catch (error) {
            next(error);
        }
    }
}