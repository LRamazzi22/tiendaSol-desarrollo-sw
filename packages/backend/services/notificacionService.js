export class NotificacionService {
    constructor(repository) {
        this.repository = repository;
    }

    async getUnreadNotifications(idUsuario) {
        return await this.repository.findUnreadByUser(idUsuario);
    }

    async getReadNotifications(idUsuario) {
        return await this.repository.findReadByUser(idUsuario);
    }

    async markNotificationAsRead(idNotificacion) {
        return await this.repository.markAsRead(idNotificacion);
    }
}