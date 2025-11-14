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
        if (error.response?.status === 401) {
            
            localStorage.removeItem('userToken');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);


export const getProductos = async(params = {}) => {
    try {
        const response = await apiClient.get('/productos', { params });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const fetchOneProducto = async(id) => {
    try {
        const response = await apiClient.get(`/productos/${id}`);
        return response.data;
    } catch (error) {
        console.error("No se pudo obtener el producto", error);
        throw error;
    }
}

export const getVendedores = async() => {
    try {
        const response = await apiClient.get('/usuario/vendedor');
        return response.data;
    } catch (error) {
        console.error("No se pudo obtener los vendedores");
        throw error;
    }
}

export const getCategorias = async () => {
    try {
        const response = await apiClient.get('/categorias');
        return response.data;
    } catch (error) {
        console.error("No se pudo obtener las categorías");
        throw error;
    }
}

export const crearCategoria = async (nombre) => {
    try {
        const response = await apiClient.post('/categorias', { nombre });
        return response.data;
    } catch (error) {
        console.error("Error al crear la categoría", error);
        throw error;
    }
}

export const crearProducto = async (productoData, archivos) => {
    try {
        const formData = new FormData();
        
      
        formData.append('idUsuario', productoData.idUsuario);
        formData.append('titulo', productoData.titulo);
        formData.append('descripcion', productoData.descripcion);
        formData.append('precio', productoData.precio);
        formData.append('monedaCodigo', productoData.monedaCodigo);
        formData.append('stock', productoData.stock);
        formData.append('categorias', JSON.stringify(productoData.categorias));
        
      
        if (archivos && archivos.length > 0) {
            archivos.forEach((archivo) => {
                formData.append('fotos', archivo);
            });
        }
        
        const response = await apiClient.post('/productos', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
                
            }
        });
        
        return response.data;
    } catch (error) {
        console.error("Error al crear el producto", error);
        throw error;
    }
}