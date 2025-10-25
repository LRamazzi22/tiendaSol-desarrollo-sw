/* import axios from 'axios';

export const getProductos = async () => {
  const response = await axios.get('/productos');
  return response.data.data;
}; */


import axios from 'axios';
import qs from 'qs';

// params es un objeto: { titulo, categoria, orden, page, limit, precioMin, precioMax, ... }
export const getProductos = async (params = {}) => {
  const queryString = qs.stringify(params, { arrayFormat: 'brackets', skipNulls: true });
  const url = '/productos' + (queryString ? `?${queryString}` : '');
  const response = await axios.get(url);

  // Devuelve directamente el array de productos
  if (response.data && Array.isArray(response.data.data)) {
    return response.data.data;
  }

  // Fallback: si no hay array, devuelve array vacío
  return [];
};
