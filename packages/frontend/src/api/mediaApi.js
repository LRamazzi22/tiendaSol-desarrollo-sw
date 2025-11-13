const API_BASE_URL = process.env.REACT_APP_API_URL; // http://localhost:3001

export const getImage = (ruta) => {
  // ruta viene como "/media/camisetaBulls.jpg"
  // Solo construimos la URL completa, NO hacemos petición con axios
  
  // Si la ruta ya incluye /media/, la quitamos para no duplicar
  const nombreArchivo = ruta.startsWith('/media/') 
    ? ruta.replace('/media/', '')
    : ruta;
  
  // Retornamos la URL completa como STRING
  return `${API_BASE_URL}/media/${nombreArchivo}`;
};