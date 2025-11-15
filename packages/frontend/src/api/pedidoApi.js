import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';


const apiClient = axios.create({
    baseURL: API_BASE_URL
});


export const crearPedido = async (pedido) => {
    try{
        const response = await apiClient.post('/pedidos', pedido);
        return response.data;
    } catch(error){
        console.error("No se ha podido crear el pedido");
        throw error;
    }
};