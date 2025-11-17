import React, { useState } from "react";
import "./ListaNotificaciones.css";
import { marcarNotificacionLeida, eliminarNotificacion } from "../../api/notificacionesApi.js";
import { useNotificaciones } from "../context/NotificacionesContext.jsx";
import { generarTituloDesdeMensaje } from "./TituloFactory.js";

const ListaNotificaciones = () => {
    const [vistaActual, setVistaActual] = useState("noLeidas"); // "noLeidas" o "leidas"
    const { notificacionesLeidas, notificacionesNoLeidas, obtenerNotificaciones } = useNotificaciones();

    // --- NUEVOS ESTADOS PARA EL MODAL DE ELIMINAR ---
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false); // Para el estado de carga

    // --- Esta función AHORA solo abre el modal ---
    const openDeleteModal = (id) => {
        setSelectedId(id);
        setShowDeleteModal(true);
    };

    // --- Esta nueva función maneja la lógica de eliminación ---
    const handleDeleteConfirm = async () => {
        if (!selectedId || isDeleting) return;

        setIsDeleting(true);
        try {
            await eliminarNotificacion(selectedId);
            // Refrescar la lista de notificaciones
            await obtenerNotificaciones(); 
            // Cerrar el modal
            setShowDeleteModal(false);
            setSelectedId(null);
        } catch (error) {
            console.error("Error al eliminar la notificación:", error);
            // Aquí podrías mostrar un modal de error
            alert("No se pudo eliminar la notificación.");
        } finally {
            setIsDeleting(false);
        }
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
                            {vistaActual === "noLeidas" && (
                                <button
                                    className="btn btn-outline"
                                    onClick={() => marcarLeida(n.id)}
                                >
                                    <i className="fa-regular fa-eye" style={{marginRight: 6}}></i>
                                    Marcar como leído
                                </button>
                            )}
                            
                            {/* --- ONCLICK CORREGIDO --- 
                                Antes tenías: onClick={eliminarNotificacion(n.id)}
                                Eso ejecuta la función al renderizar.
                                La forma correcta es con una función flecha.
                            */}
                            <button className="btn btn-link" onClick={() => openDeleteModal(n.id)}>
                                Eliminar
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* --- NUEVO MODAL DE CONFIRMACIÓN --- */}
            {showDeleteModal && (
                <div className="modal-overlay" onClick={() => !isDeleting && setShowDeleteModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <i className="fa-solid fa-triangle-exclamation modal-icon-warning"></i>
                            <h2>Confirmar Eliminación</h2>
                        </div>
                        <p className="modal-text">
                            ¿Estás seguro de que deseas eliminar esta notificación? Esta acción no se puede deshacer.
                        </p>
                        <div className="modal-actions">
                            <button
                                className="modal-button modal-button-secondary"
                                onClick={() => setShowDeleteModal(false)}
                                disabled={isDeleting}
                            >
                                Cancelar
                            </button>
                            <button
                                className="modal-button modal-button-danger"
                                onClick={handleDeleteConfirm}
                                disabled={isDeleting}
                            >
                                {isDeleting ? "Eliminando..." : "Sí, Eliminar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ListaNotificaciones;