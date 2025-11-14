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

export const crearCategoria = async (nombre) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/categorias`, { nombre });
    return response.data;
  } catch (error) {
    console.error("Error al crear la categoría", error);
    throw error;
  }
}

export const crearProducto = async (productoData, archivos) => {
  try {
    const formData = new FormData();
    
    // Agregar campos del producto
    formData.append('idUsuario', productoData.idUsuario);
    formData.append('titulo', productoData.titulo);
    formData.append('descripcion', productoData.descripcion);
    formData.append('precio', productoData.precio);
    formData.append('monedaCodigo', productoData.monedaCodigo);
    formData.append('stock', productoData.stock);
    formData.append('categorias', JSON.stringify(productoData.categorias));
    
    // Agregar archivos (fotos)
    if (archivos && archivos.length > 0) {
      archivos.forEach((archivo) => {
        formData.append('fotos', archivo);
      });
    }
    
    const response = await axios.post(`${API_BASE_URL}/productos`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  } catch (error) {
    console.error("Error al crear el producto", error);
    throw error;
  }
}