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

export const modificarDatosProducto = async (idProducto, nuevoTitulo, nuevaDescripcion, nuevoPrecio) => {
    try {
        const datosModificados = {
            nuevoTitulo: nuevoTitulo,
            nuevaDescripcion: nuevaDescripcion,
            nuevoPrecio: nuevoPrecio
        }
        
        const response = await apiClient.patch(`/productos/${idProducto}`, datosModificados);
        return response.data
    } catch(error){
        console.error("Error al modificar los datos del producto", error);
        throw error;
    }
}

export const modificarStockProducto = async (idProducto, nuevoStock) => {
    try{
        
        const response = await apiClient.patch(`/productos/${idProducto}/stock`, { nuevoStock: nuevoStock});
        return response.data

    } catch(error) {
        console.error("Error al modificar el stock del producto", error);
        throw error;
    }
}

export const eliminarCategoria = async (idProducto, categoriaNombre) => {
    try{
        const response = await apiClient.put(`/productos/${idProducto}/categoria`, {
            categoriaNombre: categoriaNombre
        });
        return response.data
    } catch(error) {
        console.error("Error al eliminar la categoría del producto.", error);
        throw error;
    }
}

export const agregarCategoria = async (idProducto, categoriaNombre) => {
    try{
        const response = await apiClient.patch(`/productos/${idProducto}/categoria`, {
            categoriaNombre: categoriaNombre
        });
        return response.data
    } catch(error) {
        console.error("Error al agregar la categoría del producto.", error);
        throw error;
    }
}


export const agregarImagenProducto = async (idProducto, archivo) => {
    try{ 
        const formData = new FormData();
        formData.append('foto', archivo);
        const response = await apiClient.patch(`/productos/${idProducto}/imagen`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    } catch(error) {
        console.error("Error al subir la imagen.", error);
        throw error;
    }
};

export const eliminarImagenProducto = async (idProducto, urlImagen) => {
    try {
        const response = await apiClient.put(`/productos/${idProducto}/imagen`, { urlImagen });
        return response.data;
    } catch(error) {
        console.error("Error al eliminar la imagen.", error);
        throw error;
    }
};

export const eliminarProductoBack = async (idProducto) => {
    try {
        const response = await apiClient.delete(`/productos/${idProducto}`);
        return response.data;
    } catch(error) {
        console.error("Error al eliminar la imagen.", error);
        throw error;
    }
};
