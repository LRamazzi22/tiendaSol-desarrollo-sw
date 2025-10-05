import { NotFoundError } from "../errors/NotFoundError.js";

export async function validarUsuarioEncontrado(usuarioId, usuarioRepository) {
    try {
        const usuario = await usuarioRepository.findById(usuarioId);
        if (!usuario) 
        {
            throw new NotFoundError(`Producto de id: ${idProducto} no se ha encontrado`);
        }
        return usuario;
    } catch(error) {
        throw new NotFoundError(`Usuario de id: ${usuarioId} no se ha encontrado`);
    }
}


export async function validarProductoEncontrado(idProducto, productoRepository) {
    const producto = await productoRepository.findById(idProducto);
    if (!producto) {
        throw new NotFoundError(`Producto de id: ${idProducto} no se ha encontrado`);
    }
    return producto;
}