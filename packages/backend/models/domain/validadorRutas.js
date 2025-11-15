import { DomainValidationException } from "../../errors/DomainValidationException.js";

const validarRutaImagen = (rutaImagen) => {
        const regex = /^([./]?[\w-]+\/)*[\w-]+\.(jpg|jpeg|png|gif|webp|svg)$/i;
        return regex.test(rutaImagen);
}

export const validarRuta = (ruta) =>{
    if (!validarRutaImagen(ruta)) {
                throw new DomainValidationException("La ruta de la imagen no es válida.");
    }
} 

