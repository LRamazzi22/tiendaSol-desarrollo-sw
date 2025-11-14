import { Navigate } from 'react-router-dom';
import { useSesion } from './context/SesionContext';
import PropTypes from 'prop-types';

export const ProtectedRoute = ({ children, roleRequired }) => {
    const { usuario, estaAutenticado, cargando } = useSesion();

    if (cargando) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                fontSize: '1.5rem',
                color: '#666'
            }}>
                Cargando...
            </div>
        );
    }

    if (!estaAutenticado()) {
        console.log("Usuario no autenticado, redirigiendo a login");
        return <Navigate to="/login" replace />;
    }

    if (roleRequired && usuario?.tipo !== roleRequired) {
        console.log(`Usuario no tiene rol ${roleRequired}, denegando acceso`);
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                gap: '1rem'
            }}>
                <h1>Acceso Denegado</h1>
                <p>No tienes permisos para acceder a esta página.</p>
                <button 
                    onClick={() => window.history.back()}
                    style={{
                        padding: '10px 20px',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        borderRadius: '5px',
                        border: '1px solid #ddd',
                        backgroundColor: '#007bff',
                        color: 'white'
                    }}
                >
                    Volver
                </button>
            </div>
        );
    }

    console.log("Usuario autenticado, mostrando contenido");
    return children;
};

ProtectedRoute.propTypes = {
    children: PropTypes.node.isRequired,
    roleRequired: PropTypes.string
};