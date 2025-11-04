import axios from 'axios';
//import qs from 'qs';

const API_BASE_URL = process.env.REACT_APP_API_URL

export const getProductos = async(params = {}) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/productos`, { params })
        return response.data
    } catch (error) {
        console.error("Error obteniendo los productos", error)
        throw error
    }
}

export const fetchOneProducto = async(id) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/productos/${id}`)
        return response.data
    } catch (error) {
        console.error("No se pudo obtener el producto", error)
        throw error
    }
}

export const getVendedores = async() => {
    try {
        const response = await axios.get(`${API_BASE_URL}/usuario/vendedor`);
        return response.data
    } catch (error) {
        console.error("No se pudo obtener los vendedores");
        throw error
    }
}

export const getCategorias = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/categorias`);
    return response.data;
  } catch (error) {
    console.error("No se pudo obtener las categorías");
    throw error;
  }
}