import { ProductoService } from "../../services/productoService.js";
import { UsuarioModel } from "../../schemas/usuarioSchema.js";
import mongoose from "mongoose";
import { jest } from "@jest/globals";

describe("ProductoService", () => {
  const mockRepo = {
    save: jest.fn(),
    deleteById: jest.fn(),
    updateStock: jest.fn(),
    findByIdVendedor: jest.fn()
  };

  const productoService = new ProductoService(mockRepo);

  test("save guarda producto correctamente", async () => {
    const producto = { titulo: "Producto1" };
    mockRepo.save.mockResolvedValue(producto);

    const resultado = await productoService.save(producto);

    expect(mockRepo.save).toHaveBeenCalledWith(producto);
    expect(resultado).toEqual(producto);
  });

  test("deleteById elimina producto correctamente", async () => {
    const producto = { _id: "123" };
    mockRepo.deleteById.mockResolvedValue(producto);

    const resultado = await productoService.deleteById("123");

    expect(mockRepo.deleteById).toHaveBeenCalledWith("123");
    expect(resultado).toEqual(producto);
  });

  test("updateStock actualiza stock correctamente", async () => {
    const producto = { _id: "123", stock: 10 };
    mockRepo.updateStock.mockResolvedValue(producto);

    const resultado = await productoService.updateStock("123", 15);

    expect(mockRepo.updateStock).toHaveBeenCalledWith("123", 15);
    expect(resultado).toEqual(producto);
  });

  test("findByIdVendedor lanza error si id invalido", async () => {
    await expect(productoService.findByIdVendedor("abc")).rejects.toThrow("El id es invalido");
  });

  test("findByIdVendedor lanza error si usuario no existe", async () => {
    jest.spyOn(mongoose.Types.ObjectId, "isValid").mockReturnValue(true);
    jest.spyOn(UsuarioModel, "findById").mockResolvedValue(null);

    await expect(productoService.findByIdVendedor("64a0f3f6a0b5d")).rejects.toThrow("No existe el usuario con ese id");

    UsuarioModel.findById.mockRestore();
  });

  test("findByIdVendedor lanza error si usuario no es vendedor", async () => {
    jest.spyOn(mongoose.Types.ObjectId, "isValid").mockReturnValue(true);
    jest.spyOn(UsuarioModel, "findById").mockResolvedValue({ tipo: "COMPRADOR" });

    await expect(productoService.findByIdVendedor("64a0f3f6a0b5d")).rejects.toThrow("El usuario seleccionado no es un vendedor");

    UsuarioModel.findById.mockRestore();
  });

});
