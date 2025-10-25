import axios from 'axios';
//import qs from 'qs';

const API_BASE_URL = process.env.REACT_APP_API_URL

  export const getProductos = async (params = {}) => {
    try{
      const response = await axios.get(`${API_BASE_URL}/productos`, { params })
      return response.data
    } catch (error){
      console.error("Error obteniendo los productos", error)
      throw error
    }
  }

