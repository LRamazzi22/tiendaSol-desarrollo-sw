
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const getImage = (ruta) => {
  if (!ruta) return '/images/tiendaSolLogo.png';
  if (ruta.startsWith('http')) return ruta;
  if (ruta.startsWith('/images/')) return ruta; // Backward compatibility
  
 
  return `${API_BASE_URL}/media/${ruta}`;
};