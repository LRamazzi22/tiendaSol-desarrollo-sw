import request from "supertest";
import express from "express";
import { NotificacionService } from "../../services/notificacionService.js";
import { NotificacionController } from "../../controllers/notificacionController.js";
import { jest } from "@jest/globals";

//Mockeo el repo
const mockRepo = {
    find: jest.fn(),
    markAsRead: jest.fn(),
};

const service = new NotificacionService(mockRepo);
const controller = new NotificacionController(service);

const app = express();
app.use(express.json());
app.get("/notificaciones", (req, res, next) => controller.listar(req, res, next));
app.post("/notificaciones/leida/:idNotificacion", (req, res, next) => controller.leida(req, res, next));

describe("Endpoints de notificaciones", () => {
    test("GET /notificaciones?user=user1&leidas=false devuelve no leidas", async () => {
        mockRepo.find.mockResolvedValue([
            { _id: 1, usuarioDestino: "user1", mensaje: "msg", leida: false, fechaAlta: new Date() }
        ]);
        const res = await request(app).get("/notificaciones?user=user1&leidas=false");
        expect(res.status).toBe(200);
        expect(res.body[0].leida).toBe(false);
    });

    test("GET /notificaciones?user=user1&leidas=true devuelve leidas", async () => {
        mockRepo.find.mockResolvedValue([
            { _id: 2, usuarioDestino: "user1", mensaje: "leida", leida: true, fechaAlta: new Date() }
        ]);
        const res = await request(app).get("/notificaciones?user=user1&leidas=true");
        expect(res.status).toBe(200);
        expect(res.body[0].leida).toBe(true);
    });

    test("PATCH /notificaciones/leida/:idNotificacion marca como leida", async () => {
        mockRepo.markAsRead.mockResolvedValue({
            _id: 3, usuarioDestino: "user1", mensaje: "msg", leida: true, fechaAlta: new Date(), fechaLeida: new Date()
        });
        const res = await request(app).post("/notificaciones/leida/3");
        expect(res.status).toBe(200);
        expect(res.body.mensaje).toBe("Notificacion con id :3 fue marcada como leida");
    });
});