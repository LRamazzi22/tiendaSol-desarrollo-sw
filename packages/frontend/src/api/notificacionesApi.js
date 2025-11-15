import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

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
        if (error.response?.status === 401) {
            
            localStorage.removeItem('userToken');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);


const apiClient = axios.create({
    baseURL: API_BASE_URL
});


export const fetchNotificaciones = async(data) => {
    try {
        const response = await apiClient.get('/notificaciones', {data});
        return response.data
    }
    catch(error){
        console.error("No se pudo obtener las notificaciones")
        throw error;     
    }
}