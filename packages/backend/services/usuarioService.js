export class UsuarioService {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository
    }
    async save(usuario) {
        return await this.usuarioRepository.save(usuario)
    }

    async getUsuarioById(id) {
        return await this.usuarioRepository.findById(id);
    }

    async getVendedores() {
        return await this.usuarioRepository.getVendedores();
    }

    async deleteById(id) {
        return await this.usuarioRepository.delete(id)
    }

    async findAll() {
        return await this.usuarioRepository.findAll()
    }

    async findByNombre(nombre){
        return await this.usuarioRepository.findByNombre(nombre)
    }
}