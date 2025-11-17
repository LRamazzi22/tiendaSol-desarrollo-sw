import React, { useState } from "react";
import "./ListaNotificaciones.css";
import { marcarNotificacionLeida } from "../../api/notificacionesApi.js";
import { useNotificaciones } from "../context/NotificacionesContext.jsx";
import { generarTituloDesdeMensaje } from "./TituloFactory.js"

const ListaNotificaciones = () => {
    const [vistaActual, setVistaActual] = useState("noLeidas"); // "noLeidas" o "leidas"
    const { notificacionesLeidas, notificacionesNoLeidas, obtenerNotificaciones } = useNotificaciones();

    const eliminar = (id) => {
        // modal de confirmacion antes de eliminar una notificacion
        if (!window.confirm("¿Eliminar esta notificación?")) return;
        // TODO: Implementar llamada al backend para eliminar
        console.log("Eliminar notificación:", id);
    };

    const marcarLeida = async (id) => {
        try {
            await marcarNotificacionLeida(id);
            // Refrescar notificaciones después de marcar como leída
            obtenerNotificaciones();
        } catch (error) {
            console.error("Error al marcar notificación:", error);
        }
    };

    // Determinar qué notificaciones mostrar según la vista actual
    const notificacionesMostradas = vistaActual === "noLeidas" 
        ? notificacionesNoLeidas 
        : notificacionesLeidas;

    return (
        <div className="mis-notificaciones-page">
            <div className="page-header">
                <h2>Mis Notificaciones</h2>
            </div>

            {/* Tabs para cambiar entre vistas */}
            <div className="tabs-container">
                <button
                    className={`tab-btn ${vistaActual === "noLeidas" ? "active" : ""}`}
                    onClick={() => setVistaActual("noLeidas")}
                >
                    Sin leer ({notificacionesNoLeidas.length})
                </button>
                <button
                    className={`tab-btn ${vistaActual === "leidas" ? "active" : ""}`}
                    onClick={() => setVistaActual("leidas")}
                >
                    Leídas ({notificacionesLeidas.length})
                </button>
            </div>

            <div className="notif-list-wrapper">
                {notificacionesMostradas.length === 0 && (
                    <div className="no-items">
                        {vistaActual === "noLeidas" 
                            ? "No tienes notificaciones sin leer." 
                            : "No tienes notificaciones leídas."}
                    </div>
                )}

                {notificacionesMostradas.map((n) => (
                    <div key={n.id} className={`notif-card ${vistaActual === "noLeidas" ? "unread" : "read"}`}>
                        <div className="notif-content">
                            <div className="notif-title-row">
                                <div className="notif-title">{generarTituloDesdeMensaje(n.mensaje)}</div>
                                {vistaActual === "noLeidas" && (
                                    <span className="badge-unread">SIN LEER</span>
                                )}
                            </div>

                            <div className="notif-time">{n.tiempo}</div>
                            <div className="notif-message">{n.mensaje}</div>
                        </div>

                        <div className="notif-actions">
                            {/* Solo mostrar botón de marcar como leída en vista de no leídas */}
                            {vistaActual === "noLeidas" && (
                                <button
                                    className="btn btn-outline"
                                    onClick={() => marcarLeida(n.id)}
                                >
                                    <i className="fa-regular fa-eye" style={{marginRight: 6}}></i>
                                    Marcar como leído
                                </button>
                            )}
                            <button className="btn btn-link" onClick={() => eliminar(n.id)}>
                                Eliminar
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ListaNotificaciones;