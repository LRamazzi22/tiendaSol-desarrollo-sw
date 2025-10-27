import React, { useState } from "react";
import "../mockData/notificacionesMocked";
import notificacionesMocked from "../mockData/notificacionesMocked";
import "./ListaNotificaciones.css";

const ListaNotificaciones = () => {
    const [notificaciones, setNotificaciones] = useState(notificacionesMocked);
    const [showRead, setShowRead] = useState(true);

    const toggleRead = (id) => {
        setNotificaciones((prev) =>
            prev.map((n) => (n.id === id ? { ...n, read: true } : n))
        );
    };

    const eliminar = (id) => {
        // modal de confirmacion antes de eliminar una notificacion
        if (!window.confirm("¿Eliminar esta notificación?")) return;
        setNotificaciones((prev) => prev.filter((n) => n.id !== id));
    };

    const marcarNoLeida = (id) => {
        setNotificaciones((prev) => prev.map((n) => (n.id === id ? { ...n, read: false } : n)));
    }

    const visibles = notificaciones.filter((n) => (showRead ? true : !n.read));

    return (
        <div className="mis-notificaciones-page">
            <div className="page-header">
                <h2>Mis Notificaciones</h2>
                <div className="controls">
                    <label className="toggle-read">
                        <input
                            type="checkbox"
                            checked={showRead}
                            onChange={() => setShowRead((v) => !v)}
                        />
                        Mostrar leídas
                    </label>
                </div>
            </div>

            <div className="notif-list-wrapper">
                {visibles.length === 0 && (
                    <div className="no-items">No hay notificaciones para mostrar.</div>
                )}

                {visibles.map((n) => (
                    <div key={n.id} className={`notif-card ${n.read ? "read" : "unread"}`}>
                        <div className="notif-content">
                            <div className="notif-title-row">
                                <div className="notif-title">{n.title}</div>
                                {!n.read && <span className="badge-unread">SIN LEER</span>}
                            </div>

                            <div className="notif-time">{n.time}</div>
                            <div className="notif-message">{n.message}</div>
                        </div>

                        <div className="notif-actions">
                            {!n.read ? (
                                <button
                                    className="btn btn-outline"
                                    onClick={() => toggleRead(n.id)}
                                >
                                    <i className="fa-regular fa-eye" style={{marginRight: 6}}></i>
                                    Marcar como leído
                                </button>
                            ) : (
                                <button
                                    className="btn btn-outline"
                                    onClick={() => marcarNoLeida(n.id)}
                                >
                                    <i className="fa-regular fa-eye-slash" style={{marginRight: 6}}></i>
                                    Marcar como no leído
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
