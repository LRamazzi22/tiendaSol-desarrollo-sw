import { NotFoundError } from "../errors/NotFoundError.js";

export async function validarUsuarioEncontrado(usuarioId, usuarioRepository) {
    const usuario = await usuarioRepository.findById(usuarioId);
    if (!usuario) {
        throw new NotFoundError(`Usuario de id: ${usuarioId} no se ha encontrado`);
    }
    return usuario;
}


export async function validarProductoEncontrado(idProducto, productoRepository) {
    const producto = await productoRepository.findById(idProducto);
    if (!producto) {
        throw new NotFoundError(`El pedido de id: ${idProducto} no se ha encontrado`);
    }
    return producto;
}