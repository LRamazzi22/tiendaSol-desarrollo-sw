import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL;

const apiClient = axios.create({
    baseURL: API_BASE_URL
});



apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('userToken');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);


apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('userToken');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);


export const fetchNotificaciones = async(userid, leidas) => {
    try {
        const response = await apiClient.get('/notificaciones', {
            params: {
                leidas: leidas
            }
        });
        return response.data
    } catch (error) {
        console.error("No se pudo obtener las notificaciones")
        throw error;
    }
}

export const marcarNotificacionLeida = async(notificacionId) => {
    try {
        const response = await apiClient.patch(`/notificaciones/leida/${notificacionId}`);
        return response.data;
    } catch (error) {
        console.error("No se pudo marcar la notificación como leída")
        throw error;
    }
}

export const eliminarNotificacion = async(notificacionId) => {
    try {
        const response = await apiClient.delete(`/notificaciones/${notificacionId}`);
        return response.data;
    } catch (error) {
        console.error("No se pudo eliminar la notificacion")
        throw error;
    }
}