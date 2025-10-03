import { NotificacionService } from "../../services/notificacionService.js";
import { ValidationError, NotFoundError } from "../../error/appError.js";
import { jest } from "@jest/globals";

describe("NotificacionService", () => {
    const mockRepository = {
        findUnreadByUser: jest.fn(),
        findReadByUser: jest.fn(),
        markAsRead: jest.fn()
    };

    const service = new NotificacionService(mockRepository);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("noLeidas llama al repo y retorna las notificaciones no leidas", async () => {
        mockRepository.findUnreadByUser.mockResolvedValue([{ mensaje: "No leida" }]);
        const result = await service.noLeidas(1);
        expect(mockRepository.findUnreadByUser).toHaveBeenCalledWith(1);
        expect(result).toEqual([{ mensaje: "No leida" }]);
    });

    test("leidas llama al repo y retorna las notificaciones leidas", async () => {
        mockRepository.findReadByUser.mockResolvedValue([{ mensaje: "Leida" }]);
        const result = await service.leidas(2);
        expect(mockRepository.findReadByUser).toHaveBeenCalledWith(2);
        expect(result).toEqual([{ mensaje: "Leida" }]);
    });

    test("leida llama al repo y retorna la notificacion actualizada", async () => {
        mockRepository.markAsRead.mockResolvedValue({ leida: true });
        const result = await service.esLeida(3);
        expect(mockRepository.markAsRead).toHaveBeenCalledWith(3);
        expect(result).toEqual({ leida: true });
    });

    test("noLeidas lanza ValidationError si falta idUsuario", async () => {
        await expect(service.noLeidas()).rejects.toThrow(ValidationError);
    });

    test("leidas lanza ValidationError si falta idUsuario", async () => {
        await expect(service.leidas()).rejects.toThrow(ValidationError);
    });

    test("esLeida lanza ValidationError si falta idNotificacion", async () => {
        await expect(service.esLeida()).rejects.toThrow(ValidationError);
    });

    test("esLeida lanza NotFoundError si no encuentra la notificación", async () => {
        mockRepository.markAsRead.mockResolvedValue(null);
        await expect(service.esLeida(123)).rejects.toThrow(NotFoundError);
    });
});