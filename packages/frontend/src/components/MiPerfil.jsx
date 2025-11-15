import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import "./MiPerfil.css";
import { useSesion } from "./context/SesionContext";

const MiPerfil = () => {
    const navigate = useNavigate();
    
    const {usuario} = useSesion();

    const userImage = null;
    const initial = usuario.nombre ? usuario.nombre.charAt(0).toUpperCase() : "";
    const handleSubmit = (e) => {
    };

    return (
        <main className="profile-edit">
            <div className="profile-card">
                <div className="profile-header">
                    <h1 className="profile-title">Editar perfil</h1>
                </div>

                <div className="profile-content">
                    <aside className="profile-left">
                        <div className="avatar-wrapper">
                            {userImage ? (
                                <img src={userImage}  className="avatar-img"/>
                            ) : (
                                <div className="avatar-fallback">{initial}</div>
                            )}

                            <button type="button" className="avatar-edit-btn" aria-label="Editar imagen"
                                    title="Editar imagen">
                                <i className="fa-solid fa-pen"/>
                            </button>
                        </div>
                    </aside>

                    <section className="profile-right">
                        <form className="profile-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Nombre</label>
                                <input type="text" value={usuario.nombre}/>
                            </div>

                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" value={usuario.email}/>
                            </div>

                           
                            {/*}
                            <div className="form-group form-group-full">
                                <label>Sobre vos</label>
                                <textarea value={bio} onChange={(e) => setBio(e.target.value)}/>
                            </div>
                            */}

                            <div className="form-actions">
                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() => navigate("/")}
                                >
                                    Volver
                                </button>
                                <button type="submit" className="save-btn">Guardar</button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </main>
    );
};

export default MiPerfil;