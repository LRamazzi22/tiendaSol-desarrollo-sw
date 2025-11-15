import React, { createContext, useState, useContext, useEffect } from 'react';
import { fetchNotificaciones } from '../../api/notificacionesApi';
import { useSesion } from './SesionContext';

const NotificacionesContext = createContext();

export const NotificacionesProvider = ({ children }) => {
    const [notificacionesLeidas, setLeidas] = useState([]);
    const [notificacionesNoLeidas, setNoLeidas] = useState([]);
    
    const { usuario } = useSesion();
    const userId = usuario?.id || usuario?.sub;

    const obtenerNotificaciones = async () => {
        if (!userId) return; // Validar que exista userId
        
        try {
            const leidas = await fetchNotificaciones(userId, "true");
            const noLeidas = await fetchNotificaciones(userId, "false");
            
            setLeidas(leidas);
            setNoLeidas(noLeidas);
        } catch (error) {
            console.error("Error obteniendo notificaciones:", error);
        }
    };

    // Cargar notificaciones al montar o cuando cambie userId
    useEffect(() => {
        if (userId) {
            obtenerNotificaciones();
        }
    }, [userId]);

    // Cron job: actualizar cada 5 minutos
    useEffect(() => {
        if (!userId) return;

        // 5 minutos * 60 segundos * 1000 milisegundos = 300000
        const intervalId = setInterval(() => {
            console.log("Actualizando notificaciones...");
            obtenerNotificaciones();
        }, 300000);

        // Limpiar intervalo al desmontar o cambiar userId
        return () => clearInterval(intervalId);
    }, [userId]);

    const value = {
        notificacionesLeidas,
        notificacionesNoLeidas,
        obtenerNotificaciones
    };

    return (
        <NotificacionesContext.Provider value={value}>
            {children}
        </NotificacionesContext.Provider>
    );
};

export const useNotificaciones = () => {
    const context = useContext(NotificacionesContext);
    if (!context) {
        throw new Error("useNotificaciones debe ser usado dentro de un NotificacionesProvider");
    }
    return context;
};