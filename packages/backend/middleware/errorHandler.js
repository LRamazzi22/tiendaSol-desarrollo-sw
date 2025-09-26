import { NotFoundError } from "../errors/NotFoundError.js";

export function errorHandler(err, req, res, next) {
    console.error(err);

    if (err instanceof NotFoundError) {
        return res.status(404).json({ error: err.message });
    }

    // cualquier otro error no controlado -> 500
    res.status(500).json({ error: "Internal Server Error" });
}