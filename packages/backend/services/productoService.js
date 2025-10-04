import mongoose from "mongoose";
import { UsuarioModel } from "../schemas/usuarioSchema.js";
import { Usuario } from "../models/domain/usuarios/usuario.js";
import { TipoUsuario } from "../models/domain/usuarios/tipoUsuario.js";
export class ProductoService{
    constructor(productoRepository){
        this.productoRepository = productoRepository
    }

    async save(producto){
        return await this.productoRepository.save(producto)
  }

  async deleteById(id){
        return await this.productoRepository.deleteById(id)
  }

  async updateStock(id, nuevoStock){
        return await this.productoRepository.updateStock(id, nuevoStock);
  }

     async findByIdVendedor(idVendedor, page, limit,filtros){
        console.log("idVendedor service",idVendedor)
        if(!mongoose.Types.ObjectId.isValid(idVendedor)){
            throw new Error("El id es invalido")
        }
        const usuario = await UsuarioModel.findById(idVendedor)
        if(!usuario){
            throw new Error("No existe el usuario con ese id")
        }
        if(usuario.tipo !== "VENDEDOR"){
            throw new Error("El usuario seleccionado no es un vendedor")
        }

        return await this.productoRepository.findByIdVendedor(idVendedor, page, limit,filtros);
    }
 
    
}