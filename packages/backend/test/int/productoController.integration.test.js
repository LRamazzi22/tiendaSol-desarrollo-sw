import express from "express";
import request from "supertest";
import mongoose from "mongoose";
import { ProductoService } from "../../services/ProductoService.js";
import { ProductoController } from "../../controllers/ProductoController.js";
import { jest } from "@jest/globals";
import { UsuarioModel } from "../../models/schemas/usuarioSchema.js";

// Mocks
jest.spyOn(mongoose.Types.ObjectId, "isValid").mockReturnValue(true);
jest.spyOn(UsuarioModel, "findById").mockResolvedValue({ _id: "64a0f3f6a0b5d", tipo: "VENDEDOR" });

const mockRepo = {
  save: jest.fn(),
  update: jest.fn(),
  findById: jest.fn(),
  deleteById: jest.fn(),
  findByIdVendedor: jest.fn()
};

mockRepo.findByIdVendedor.mockResolvedValue({
  total: 1,
  page: 1,
  limit: 10,
  data: [{ titulo: "Producto1" }]
});

const mockCategoriaRepo = {
  findById: jest.fn().mockResolvedValue({ _id: "abc", nombre: "Categoria1" })
};


const productoService = new ProductoService(mockRepo, UsuarioModel, mockCategoriaRepo);
const productoController = new ProductoController(productoService);

const app = express();
app.use(express.json());
app.post("/productos", (req, res, next) => productoController.crearProducto(req, res, next));
app.delete("/productos/:id", (req, res, next) => productoController.eliminarProducto(req, res, next));
app.delete("/productos/:id", (req, res, next) => productoController.eliminarProducto(req, res, next));
app.patch("/productos/:id/stock", (req, res, next) => productoController.agregarStock(req, res, next));
app.patch("/productos/categoria", (req, res, next) => productoController.agregarCategoria(req, res, next));
app.get("/productos/:idVendedor", (req, res, next) => productoController.findByIdVendedor(req, res, next));


// Tests

describe("POST /productos", () => {
  test("caso exitoso", async () => {
    const producto = {
      idUsuario: "64a0f3f6a0b5d",
      titulo: "Producto1",
      descripcion: "desc",
      precio: 100,
      monedaCodigo: "ARS",
      stock: 10
    };

    mockRepo.save.mockResolvedValue(producto);

    const res = await request(app)
      .post("/productos")
      .send(producto)
      .set("Content-Type", "application/json");

    expect(res.status).toBe(201);
    expect(res.body).toEqual(producto);
  });
});

describe("DELETE /productos/:id", () => {
  test("caso exitoso", async () => {
    const producto = { _id: "123", eliminarProducto: jest.fn() };
    mockRepo.findById.mockResolvedValue(producto);

    const res = await request(app).delete("/productos/123");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ _id: "123" });
  });
});

describe("PATCH /productos/:id/stock", () => {
  test("caso exitoso", async () => {
    const producto = { _id: "123", stock: 0, sumarStock: jest.fn(function (cantidad) {
      this.stock += cantidad;
    }) };

    mockRepo.findById.mockResolvedValue(producto);

    // Simulamos que el repo devuelve el producto con stock actualizado
    const productoActualizado = { _id: "123", stock: 10 };
    mockRepo.update.mockResolvedValue(productoActualizado);

    const res = await request(app)
      .patch("/productos/123/stock")
      .send({ cantidad: 10 });

    expect(res.status).toBe(201);
    expect(res.body).toEqual(productoActualizado);
  });
});



describe("PATCH /productos/categoria", () => {
  test("caso exitoso", async () => {
    const producto = {
      _id: "123",
      categorias: [],
      agregarCategoria: jest.fn(function (categoria) {
        this.categorias.push(categoria._id);
      })
    };

    mockRepo.findById.mockResolvedValue(producto);
    mockCategoriaRepo.findById.mockResolvedValue({ _id: "abc", nombre: "Categoria1" });
    mockRepo.update.mockResolvedValue({ _id: "123", categorias: ["abc"] });

    const res = await request(app)
      .patch("/productos/categoria")
      .send({ idProducto: "123", idCategoria: "abc" });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ _id: "123", categorias: ["abc"] });
  });
});


describe("GET /productos/:idVendedor", () => {
  test("caso exitoso", async () => {
    const productos = {
      total: 1,
      page: 1,
      limit: 10,
      data: [{ titulo: "Producto1" }]
    };

    mockRepo.findByIdVendedor.mockResolvedValue(productos);

    const res = await request(app).get("/productos/64a0f3f6a0b5d");

    expect(res.status).toBe(200);
    expect(res.body).toEqual(productos);
  });
});
