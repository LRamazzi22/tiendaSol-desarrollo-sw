import React, { useState, useRef, useEffect } from "react";
import "./NotificacionNav.css";
import {useNavigate} from "react-router-dom";
import { marcarNotificacionLeida } from "../../api/notificacionesApi.js";
import { useNotificaciones } from "../context/NotificacionesContext.jsx";

const ANIM_MS = 260;

const NotificacionNav = () => {
    const navigate = useNavigate();
    
    // ✅ Mover esto al principio, antes de usarlo
    const { notificacionesLeidas, notificacionesNoLeidas, obtenerNotificaciones } = useNotificaciones();
    
    const [notifsOpen, setNotifsOpen] = useState(false);
    const [bellActive, setBellActive] = useState(false);
    const [viewRead, setViewRead] = useState(false);
    const [removingIds, setRemovingIds] = useState([]);
    const timersRef = useRef({});
    
    // ✅ Cambiar .length() por .length (es una propiedad, no una función)
    const unreadCount = notificacionesNoLeidas.length;
    const notifsRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notifsRef.current && !notifsRef.current.contains(event.target)) {
                setNotifsOpen(false);
            }
        };

        if (notifsOpen) document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [notifsOpen]);

    useEffect(() => {
        return () => {
            Object.values(timersRef.current).forEach(clearTimeout);
            timersRef.current = {};
        };
    }, []);

    const toggleNotifs = () => setNotifsOpen((v) => !v);
    const onBellClick = () => {
        setBellActive(true);
        toggleNotifs();
    };
    const attentionClass =
        unreadCount > 0 && !notifsOpen && !bellActive ? "bell-attention" : "";

    const markAsRead = async (id) => {
        if (removingIds.includes(id)) return;

        setRemovingIds((prev) => [...prev, id]);

        const timer = setTimeout(async () => {
            setRemovingIds((prev) => prev.filter((x) => x !== id));

            try {
                await marcarNotificacionLeida(id);
                // Refrescar notificaciones después de marcar como leída
                obtenerNotificaciones();
            } catch (err) {
                console.error("Error marcando notificación como leída", err);
            } finally {
                delete timersRef.current[id];
            }
        }, ANIM_MS);
        timersRef.current[id] = timer;
    };

 
    const notificacionesMostradas = viewRead ? notificacionesLeidas : notificacionesNoLeidas;

    return (
        <div className="notifs-container" ref={notifsRef}>
            {unreadCount > 0 && (
                <span className="notif-badge" aria-hidden="true">
                    {unreadCount}
                </span>
            )}
            <button
                className={`navbar-icon btn-bell ${bellActive ? "bell-anim" : ""} ${attentionClass}`}
                aria-label={`Notificaciones (${unreadCount} sin leer)`}
                onClick={onBellClick}
                onAnimationEnd={() => setBellActive(false)}
            >
                <i className="fa-regular fa-bell"></i>
            </button>

            {notifsOpen && (
                <div className="notifs-dropdown open" role="dialog" aria-label="Panel de notificaciones">
                    <div className="notifs-header">
                        <strong>{viewRead ? "Notificaciones leídas" : "Notificaciones sin leer"}</strong>

                        <div className="view-toggle" role="tablist" aria-label="Toggle notificaciones">
                            <button
                                className={`toggle-btn ${!viewRead ? "active" : ""}`}
                                onClick={() => setViewRead(false)}
                                aria-pressed={!viewRead}
                            >
                                Sin leer
                            </button>
                            <button
                                className={`toggle-btn ${viewRead ? "active" : ""}`}
                                onClick={() => setViewRead(true)}
                                aria-pressed={viewRead}
                            >
                                Leídas
                            </button>
                        </div>
                    </div>

                    <div className="notifs-list" aria-live="polite">
                        {notificacionesMostradas.map((n) => {
                            const isRemoving = removingIds.includes(n.id);
                            return (
                                <div
                                    key={n.id}
                                    className={`notifs-item ${isRemoving ? "removing" : ""}`}
                                >
                                    <div className="notifs-item-left">
                                        <div className="notif-title">{n.titulo}</div>
                                    </div>

                                    <div className="notifs-right">
                                        <div className="notifs-time">{n.tiempo}</div>

                                        {/* Mostrar botón de ojo solo en la vista de sin leer */}
                                        {!viewRead && (
                                            <button
                                                className="mark-read-btn"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    markAsRead(n.id);
                                                }}
                                                aria-label="Marcar como leída"
                                                title="Marcar como leída"
                                                disabled={isRemoving}
                                            >
                                                <i className="fa-solid fa-eye"></i>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                        {notificacionesMostradas.length === 0 && (
                            <div className="notifs-empty">
                                {viewRead ? "No hay notificaciones leídas" : "No tienes notificaciones sin leer"}
                            </div>
                        )}
                    </div>

                    <div className="notifs-footer">
                        <button
                            className="see-all-btn"
                            onClick={() => {
                                setNotifsOpen(false);
                                navigate("/notificaciones");
                            }}
                        >
                            Ver más
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificacionNav;