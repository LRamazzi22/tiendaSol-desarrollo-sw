import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL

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
    const response = await axios.post(`${API_BASE_URL}/register`, usuario);
    return response.data;
  } catch (error) {
    console.error("Error al regitrarse", error);
    throw error;
  }
}