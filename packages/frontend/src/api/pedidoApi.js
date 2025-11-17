import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';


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

export const crearPedido = async(pedido) => {
    try {
        const response = await apiClient.post('/pedidos', pedido);
        return response.data;
    } catch (error) {
        console.error("No se ha podido crear el pedido");
        throw error;
    }
};

export const fetchPedidos = async(userId) => {
    try {
        const response = await apiClient.get(`usuario/${userId}/pedidos`)
        return response.data
    } catch (error) {
        console.error("No se pudo obtener el pedido")
        throw error;
    }
}

export const confirmarPedido = async(idPedido, motivo, usuarioId) => {
    try {

        const response = await apiClient.patch(`pedidos/estado/CONFIRMADO/${idPedido}`, { motivo, usuarioId })
        return response.data
    } catch (error) {
        console.error("No se pudo actualizar el pedido")
        throw error;
    }

}

export const marcarPedidoCancelado = async(idPedido, motivo, usuarioId) => {
    try {

        const response = await apiClient.patch(`pedidos/estado/CANCELADO/${idPedido}`, { motivo, usuarioId })
        return response.data
    } catch (error) {
        console.error("No se pudo actualizar el pedido")
        throw error;
    }

}

export const marcarPedidoEnviado = async(idPedido, motivo, usuarioId) => {
    try {

        const response = await apiClient.patch(`pedidos/estado/ENVIADO/${idPedido}`, { motivo, usuarioId })
        return response.data
    } catch (error) {
        console.error("No se pudo actualizar el pedido")
        throw error;
    }

}