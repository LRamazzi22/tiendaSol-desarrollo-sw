import React, { useState, useRef, useEffect } from "react";
import "./NotificacionNav.css";
import {useNavigate} from "react-router-dom";
import { fetchNotificaciones, marcarNotificacionLeida } from "../../api/notificacionesApi.js";
import { useSesion } from '../context/SesionContext';

const ANIM_MS = 260;

const NotificacionNav = () => {
    const navigate = useNavigate();
    const [notifsOpen, setNotifsOpen] = useState(false);
    const [bellActive, setBellActive] = useState(false);
    const [notifications, setNotifications] = useState([]);

    const {usuario} = useSesion()
    const userId = usuario?.id || usuario?.sub;
    
    useEffect(() => {
        const cargarNotificaciones = async () => {
            try {
                const notificaciones = await fetchNotificaciones(userId, "false");
                console.log("userid", userId);
                console.log("Notificaciones cargadas:", notificaciones);
                
                
                setNotifications(notificaciones);
            } catch (error) {
                console.error("Error cargando notificaciones:", error);
            }
        };
        
        cargarNotificaciones();
    }, [userId]);

    console.log("notificaciones",notifications);

    const [viewRead, setViewRead] = useState(false);
    const [removingIds, setRemovingIds] = useState([]);
    const timersRef = useRef({});
    const unreadCount = notifications.filter((n) => !n.read).length;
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

    /*
    Esto es para marcar una notificacion no leida como leida con animación:
    primero aplica `.removing`, luego  actualiza `read: true` para que pase a la vista de leidas.
    */
    const markAsRead = async (id) => {
        if (removingIds.includes(id)) return;

        setRemovingIds((prev) => [...prev, id]);

        const timer = setTimeout(async () => {
            setNotifications((prev) =>
                prev.map((n) => (n.id === id ? { ...n, read: true } : n))
            );
            setRemovingIds((prev) => prev.filter((x) => x !== id));

            try {
                // Aca hariamos la llamada al backend para marcar como leida una notificacion
                await marcarNotificacionLeida(id);
            } catch (err) {
                console.error("Error marcando notificación como leída", err);
            } finally {
                delete timersRef.current[id];
            }
        }, ANIM_MS);
        timersRef.current[id] = timer;
    };

    // lista a mostrar segun la vista
    const displayed = notifications.filter((n) => (viewRead ? n.read : !n.read));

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
                        {displayed.map((n) => {
                            const isRemoving = removingIds.includes(n.id);
                            return (
                                <div
                                    key={n.id}
                                    className={`notifs-item ${n.read ? "read" : ""} ${isRemoving ? "removing" : ""}`}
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
                                                    if (!n.read) markAsRead(n.id).then(r => {
                                                    });
                                                }}
                                                aria-label={n.read ? "Leída" : "Marcar como leída"}
                                                title={n.read ? "Leída" : "Marcar como leída"}
                                                disabled={n.read || isRemoving}
                                            >
                                                <i className={`fa-solid ${n.read ? "fa-check" : "fa-eye"}`}></i>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                        {displayed.length === 0 && (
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