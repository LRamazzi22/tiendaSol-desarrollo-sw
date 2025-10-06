import { DomainValidationException } from "../errors/DomainValidationException.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { ServicesValidationException } from "../errors/ServicesValidationException.js";

export function errorHandler(err, req, res, next) {
     //console.error(`[${err.name}] ${err.message}`);
    console.error(err);
    if (err instanceof NotFoundError) {
        return res.status(404).json({ error: err.message });
    }

    if( err instanceof ServicesValidationException){
        return res.status(400).json({ error: err.message });
    }

    if( err instanceof DomainValidationException )
    {
        return res.status(400).json({ error: err.message });
    }

    // cualquier otro error no controlado -> 500
     // -> Ver todo el stack trace en caso de un error no esperado.
    res.status(500).json({ error: "Internal Server Error" });
}