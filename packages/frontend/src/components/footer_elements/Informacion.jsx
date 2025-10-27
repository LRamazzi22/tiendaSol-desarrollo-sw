import React, { useEffect, useState } from 'react';
import {preguntasFrecuentes, avisoDePrivacidad, legales, contactos} from "../mockData/mensajes.jsx"
// 1. Importamos nuestro archivo CSS
import './Informacion.css';
import { useNavigate, useParams } from 'react-router-dom';

const Informacion = () => {
    
    const { seccion } = useParams();

    const navigate = useNavigate();

    const [seccionActiva, setSeccionActiva] = useState(seccion || "preguntas_frecuentes");

    useEffect(() => {
        if (seccion) {
            setSeccionActiva(seccion);
        }
    }, [seccion]);

    const cambiarSeccion = (nuevaSeccion) => {
        setSeccionActiva(nuevaSeccion);
        navigate(`/informacion/${nuevaSeccion}`);
    }

    const contenido = {
        preguntas_frecuentes: (
            <div className="preguntas_frecuentes">
                <h5 className="preguntas_title generic_title">Preguntas Frecuentes</h5>
                <p className="generic_text">{preguntasFrecuentes()}</p>
            </div>
        ),
        privacidad: (
            <div className="privacidad">
                <h5 className="acuerdo_title generic_title">Acuerdo de Privacidad</h5>
                <p className="generic_text">{avisoDePrivacidad()}</p>
            </div>
        ),
        legales: (
            <div className="legales">
                <h5 className="legales_title generic_title">Ver Legales</h5>
                <p className="generic_text">
                    {legales()}
                </p>
            </div>
        ),
        contacto: (
            <div className="contacto">
                <h5 className="contacto_title generic_title">Contacto</h5>
                <p className="generic_text">
                    {contactos()}
                </p>
            </div>
        )
    };

    return (
        <div className="informacion_container_css">
            
            <div className="informacion_buttons_css">
                <button 
                    className={seccionActiva === 'preguntas_frecuentes' ? 'boton-info activo' : 'boton-info'}
                    onClick={() => cambiarSeccion('preguntas_frecuentes')}
                >
                    Preguntas Frecuentes
                </button>
                <button 
                    className={seccionActiva === 'privacidad' ? 'boton-info activo' : 'boton-info'}
                    onClick={() => cambiarSeccion('privacidad')}
                >
                    Acuerdo de Privacidad
                </button>
                <button 
                    className={seccionActiva === 'legales' ? 'boton-info activo' : 'boton-info'}
                    onClick={() => cambiarSeccion('legales')}
                >
                    Ver Legales
                </button>
                <button 
                    className={seccionActiva === 'contacto' ? 'boton-info activo' : 'boton-info'}
                    onClick={() => cambiarSeccion('contacto')}
                >
                    Contacto
                </button>
            </div>
            
            <div className="informacion_contenido_css">
                {contenido[seccionActiva]}
            </div>

        </div>
    )
}

export default Informacion;