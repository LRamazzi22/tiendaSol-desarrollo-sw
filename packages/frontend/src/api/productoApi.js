import axios from 'axios';
//import qs from 'qs';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';


export const getProductos = async(params = {}) => {
    try {
        const token = localStorage.getItem('userToken');
        const response = await axios.get(`${API_BASE_URL}/productos`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }, params })
        return response.data
    } catch (error) {

        throw error
    }
}

export const fetchOneProducto = async(id) => {
    try {
    const token = localStorage.getItem('userToken');
    const response = await axios.get(`${API_BASE_URL}/productos/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
        return response.data
    } catch (error) {
        console.error("No se pudo obtener el producto", error)
        throw error
    }
}

export const getVendedores = async() => {
    try {
        const token = localStorage.getItem('userToken');
        const response = await axios.get(`${API_BASE_URL}/usuario/vendedor`);
        return response.data
    } catch (error) {
        console.error("No se pudo obtener los vendedores");
        throw error
    }
}

export const getCategorias = async () => {
  try {
    const token = localStorage.getItem('userToken');
    const response = await axios.get(`${API_BASE_URL}/categorias`);
    return response.data;
  } catch (error) {
    console.error("No se pudo obtener las categorías");
    throw error;
  }
}