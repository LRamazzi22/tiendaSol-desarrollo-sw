import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL  || 'http://localhost:8000'

console.log("process.env en FRONT:", process.env);
console.log("REACT_APP_API_URL:", process.env.REACT_APP_API_URL);

export const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, { email, password });
    return response.data;
  } catch (error) {
    console.error("Error al inicar sesion", error);
    throw error;
  }
}

export const register = async (usuario) => {
  try {
    console.log("process.env en FRONT:", process.env);
    console.log("REACT_APP_API_URL:", process.env.REACT_APP_API_URL);
    console.log("Enviando datos de registro al API:", `${API_BASE_URL}/register`);
    const response = await axios.post(`${API_BASE_URL}/register`, usuario);
    return response.data;
  } catch (error) {
    console.error("Error al regitrarse", error);
    throw error;
  }
}