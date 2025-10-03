// packages/backend/test/int/notificacionController.integration.test.js
import request from "supertest";
import express from "express";
import { NotificacionService } from "../../services/notificacionService.js";
import { NotificacionController } from "../../controllers/notificacionController.js";
import { jest } from "@jest/globals";

// Mock del repositorio
const mockRepo = {
    findUnreadByUser: jest.fn(),
    findReadByUser: jest.fn(),
    markAsRead: jest.fn(),
};

const service = new NotificacionService(mockRepo);
const controller = new NotificacionController(service);

const app = express();
app.use(express.json());
app.get("/notificaciones/no-leidas/:idUsuario", (req, res, next) => controller.noLeidas(req, res, next));
app.get("/notificaciones/leidas/:idUsuario", (req, res, next) => controller.leidas(req, res, next));
app.post("/notificaciones/leida/:idNotificacion", (req, res, next) => controller.leida(req, res, next));

describe("Endpoints de notificaciones", () => {
    test("GET /notificaciones/no-leidas/:idUsuario devuelve no leidas", async () => {
        mockRepo.findUnreadByUser.mockResolvedValue([
            { _id: 1, usuarioDestino: "user1", mensaje: "msg", leida: false, fechaAlta: new Date() }
        ]);
        const res = await request(app).get("/notificaciones/no-leidas/user1");
        expect(res.status).toBe(200);
        expect(res.body[0].mensaje).toBe("msg");
    });

    test("GET /notificaciones/leidas/:idUsuario devuelve leidas", async () => {
        mockRepo.findReadByUser.mockResolvedValue([
            { _id: 2, usuarioDestino: "user1", mensaje: "leida", leida: true, fechaAlta: new Date() }
        ]);
        const res = await request(app).get("/notificaciones/leidas/user1");
        expect(res.status).toBe(200);
        expect(res.body[0].leida).toBe(true);
    });

    test("POST /notificaciones/leida/:idNotificacion marca como leida", async () => {
        mockRepo.markAsRead.mockResolvedValue({
            _id: 3, usuarioDestino: "user1", mensaje: "msg", leida: true, fechaAlta: new Date(), fechaLeida: new Date()
        });
        const res = await request(app).post("/notificaciones/leida/3");
        expect(res.status).toBe(200);
        expect(res.body.leida).toBe(true);
    });
});