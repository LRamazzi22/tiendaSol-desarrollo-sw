import axios from 'axios';

export const getProductos = async () => {
  const response = await axios.get('/productos');
  return response.data.data;
};


