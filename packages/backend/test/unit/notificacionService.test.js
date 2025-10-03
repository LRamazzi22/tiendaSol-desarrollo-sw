import { NotificacionService } from "../../services/notificacionService.js";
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

    test("getUnreadNotifications llama al repo y retorna las no leídas", async () => {
        mockRepository.findUnreadByUser.mockResolvedValue([{ mensaje: "No leída" }]);
        const result = await service.getUnreadNotifications(1);
        expect(mockRepository.findUnreadByUser).toHaveBeenCalledWith(1);
        expect(result).toEqual([{ mensaje: "No leída" }]);
    });

    test("getReadNotifications llama al repo y retorna las leídas", async () => {
        mockRepository.findReadByUser.mockResolvedValue([{ mensaje: "Leída" }]);
        const result = await service.getReadNotifications(2);
        expect(mockRepository.findReadByUser).toHaveBeenCalledWith(2);
        expect(result).toEqual([{ mensaje: "Leída" }]);
    });

    test("markNotificationAsRead llama al repo y retorna la notificación actualizada", async () => {
        mockRepository.markAsRead.mockResolvedValue({ leida: true });
        const result = await service.markNotificationAsRead(3);
        expect(mockRepository.markAsRead).toHaveBeenCalledWith(3);
        expect(result).toEqual({ leida: true });
    });
});