import { ServicesValidationException } from "../../errors/ServicesValidationException.js";
import { NotificacionService } from "../../services/notificacionService.js";
import { NotFoundError } from "../../errors/NotFoundError.js";
import { jest } from "@jest/globals";

describe("NotificacionService", () => {
    const mockRepository = {
        find: jest.fn(),
        markAsRead: jest.fn()
    };

    const service = new NotificacionService(mockRepository);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("listar lanza ValidationError si falta usuario", async () => {
        await expect(service.listar()).rejects.toThrow(ServicesValidationException);
    });

    test("listar llama al repo con filtro solo usuario", async () => {
        mockRepository.find.mockResolvedValue([{ _id: 1, usuarioDestino: "user1", mensaje: "msg", leida: false }]);
        const result = await service.listar("user1");
        expect(mockRepository.find).toHaveBeenCalledWith({ usuarioDestino: "user1" });
        expect(result[0].usuarioDestino).toBe("user1");
    });

    test("listar llama al repo con filtro usuario y leidas=true", async () => {
        mockRepository.find.mockResolvedValue([{ _id: 2, usuarioDestino: "user2", mensaje: "msg", leida: true }]);
        const result = await service.listar("user2", "true");
        expect(mockRepository.find).toHaveBeenCalledWith({ usuarioDestino: "user2", leida: true });
        expect(result[0].leida).toBe(true);
    });

    test("listar llama al repo con filtro usuario y leidas=false", async () => {
        mockRepository.find.mockResolvedValue([{ _id: 3, usuarioDestino: "user3", mensaje: "msg", leida: false }]);
        const result = await service.listar("user3", "false");
        expect(mockRepository.find).toHaveBeenCalledWith({ usuarioDestino: "user3", leida: false });
        expect(result[0].leida).toBe(false);
    });

    test("esLeida llama al repo y retorna la notificacion actualizada", async () => {
        mockRepository.markAsRead.mockResolvedValue({ _id: 4, leida: true });
        const result = await service.esLeida(4);
        expect(mockRepository.markAsRead).toHaveBeenCalledWith(4);
        expect(result.leida).toBe(true);
    });

    test("esLeida lanza ValidationError si falta idNotificacion", async () => {
        await expect(service.esLeida()).rejects.toThrow(ServicesValidationException);
    });

    test("esLeida lanza NotFoundError si no encuentra la notificación", async () => {
        mockRepository.markAsRead.mockResolvedValue(null);
        await expect(service.esLeida(123)).rejects.toThrow(NotFoundError);
    });
});