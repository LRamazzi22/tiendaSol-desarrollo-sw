import express from "express";
import request from "supertest";
import mongoose from "mongoose";
import { ProductoService } from "../../services/ProductoService.js";
import { ProductoController } from "../../controllers/productoController.js";
import { jest } from "@jest/globals";
import { UsuarioModel } from "../../models/schemas/usuarioSchema.js";

//MOCKS

// Mock del UsuarioModel
jest.spyOn(mongoose.Types.ObjectId, "isValid").mockReturnValue(true);
jest.spyOn(UsuarioModel, "findById").mockResolvedValue({ _id: "64a0f3f6a0b5d", tipo: "VENDEDOR" });

// Mock del repositorio de productos
const mockRepo = {
  save: jest.fn(),
  deleteById: jest.fn(),
  updateStock: jest.fn(),
  findByIdVendedor: jest.fn()
};

// Service y controller usando mocks
const productoService = new ProductoService(mockRepo);
const productoController = new ProductoController(productoService);

// App de Express
const app = express();
app.use(express.json());
app.post("/productos", (req, res, next) => productoController.save(req, res, next));
app.delete("/productos/:id", (req, res, next) => productoController.deleteById(req, res, next));
app.patch("/productos/stock/:id", (req, res, next) => productoController.updateStock(req, res, next));
app.get("/productos/:idVendedor", (req, res, next) => productoController.findByIdVendedor(req, res, next));

//TESTS

describe("POST /productos", () => {
  test("caso exitoso", async () => {
    const producto = { titulo: "Producto1" };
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
    const producto = { _id: "123" };
    mockRepo.deleteById.mockResolvedValue(producto);

    const res = await request(app).delete("/productos/123");

    expect(res.status).toBe(200);
    expect(res.body).toEqual(producto);
  });
});

describe("PATCH /productos/stock/:id", () => {
  test("caso exitoso", async () => {
    const producto = { _id: "123", stock: 10 };
    mockRepo.updateStock.mockResolvedValue(producto);

    const res = await request(app)
      .patch("/productos/stock/123")
      .send({ stock: 10 });

    expect(res.status).toBe(200);
    expect(res.body).toEqual(producto);
  });
});

describe("GET /productos/:idVendedor", () => {
  test("caso exitoso", async () => {
    const productos = { total: 1, page: 1, limit: 10, data: [{ titulo: "Producto1" }] };
    mockRepo.findByIdVendedor.mockResolvedValue(productos);

    const res = await request(app).get("/productos/64a0f3f6a0b5d");

    expect(res.status).toBe(200);
    expect(res.body).toEqual(productos);
  });
});
