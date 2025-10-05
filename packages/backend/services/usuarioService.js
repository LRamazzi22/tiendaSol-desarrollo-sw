export class UsuarioService{
    constructor(usuarioRepository){
        this.usuarioRepository = usuarioRepository
    }
    async save(usuario){
        return await this.usuarioRepository.save(usuario)
    }

    async deleteById(id){
        return await this.usuarioRepository.deleteById(id)
    }

    async findAll() {
        return await this.usuarioRepository.findAll()
    }
}