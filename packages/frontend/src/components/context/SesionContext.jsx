import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import PropTypes from "prop-types";

// Crear el contexto
const SesionContext = createContext();

// Hook personalizado para usar el contexto
export const useSesion = () => {
    const context = useContext(SesionContext);
    if (!context) {
        throw new Error("useSesion debe ser usado dentro de un SesionProvider");
    }
    return context;
};

// Provider del contexto
export const SessionContextProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);
    const [token, setToken] = useState(null);
    const [cargando, setCargando] = useState(true);
    const navigate = useNavigate();

    // Cargar sesión desde localStorage al montar el componente
    useEffect(() => {
        cargarSesion();
    }, []);

    // Función para decodificar el token JWT
    const decodificarToken = (token) => {
        try {
            const decoded = jwtDecode(token);
            
            // Verificar si el token ha expirado
            const fechaExpiracion = decoded.exp * 1000; // Convertir a milisegundos
            const ahora = Date.now();
            
            if (fechaExpiracion < ahora) {
                console.error("Token expirado");
                return null;
            }
            
            return decoded;
        } catch (error) {
            console.error("Error al decodificar el token:", error);
            return null;
        }
    };

    // Función para cargar la sesión desde localStorage
    const cargarSesion = () => {
        try {
            const tokenGuardado = localStorage.getItem("userToken");

            if (tokenGuardado) {
                const payload = decodificarToken(tokenGuardado);
                
                if (payload) {
                    setToken(tokenGuardado);
                    setUsuario(payload);
                } else {
                    // Token inválido o expirado
                    cerrarSesion();
                }
            }
        } catch (error) {
            console.error("Error al cargar la sesión:", error);
            cerrarSesion();
        } finally {
            setCargando(false);
        }
    };

    // Función para iniciar sesión
    const iniciarSesion = (tokenRecibido) => {
        try {
            const payload = decodificarToken(tokenRecibido);
            
            if (!payload) {
                console.error("Token inválido");
                return false;
            }

            // Guardar en el estado
            setUsuario(payload);
            setToken(tokenRecibido);

            // Guardar en localStorage
            localStorage.setItem("userToken", tokenRecibido);
            localStorage.setItem("userId", payload.id || payload.sub);

            console.log("Sesión iniciada para el usuario:", payload);

            return true;
        } catch (error) {
            console.error("Error al iniciar sesión:", error);
            return false;
        }
    };

    // Función para cerrar sesión
    const cerrarSesion = () => {
        try {
            // Limpiar el estado
            setUsuario(null);
            setToken(null);

            // Limpiar localStorage
            localStorage.removeItem("userToken");
            localStorage.removeItem("userId");

            // Redirigir al login
            navigate("/login");
        } catch (error) {
            console.error("Error al cerrar sesión:", error);
        }
    };


    // Función para verificar si el usuario está autenticado
    const estaAutenticado = () => {
        if (!token || !usuario) return false;
        
        // Verificar si el token sigue siendo válido
        const payload = decodificarToken(token);
        return !!payload;
    };

    // Función para verificar el rol del usuario
    const tieneRol = (rol) => {
        return usuario?.tipo === rol || usuario?.role === rol;
    };

    // Función para obtener el tiempo restante del token
    const tiempoRestanteToken = () => {
        if (!token) return 0;
        
        try {
            const decoded = jwtDecode(token);
            const fechaExpiracion = decoded.exp * 1000;
            const ahora = Date.now();
            return Math.max(0, fechaExpiracion - ahora);
        } catch (error) {
            return 0;
        }
    };

    // Verificar automáticamente si el token expiró
    useEffect(() => {
        if (!token) return;

        const intervalo = setInterval(() => {
            if (!estaAutenticado()) {
                console.log("Token expirado, cerrando sesión...");
                cerrarSesion();
            }
        }, 60000); // Verificar cada minuto

        return () => clearInterval(intervalo);
    }, [token]);

    // Valores del contexto
    const value = {
        usuario,
        token,
        cargando,
        iniciarSesion,
        cerrarSesion,
        estaAutenticado,
        tieneRol,
        tiempoRestanteToken,
        decodificarToken,
    };

    return (
        <SesionContext.Provider value={value}>
            {children}
        </SesionContext.Provider>
    );


};

    SessionContextProvider.propTypes = {
    children: PropTypes.node.isRequired
    };

export default SesionContext;