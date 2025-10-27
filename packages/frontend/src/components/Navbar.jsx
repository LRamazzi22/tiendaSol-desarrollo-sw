import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import NotificacionNav from "./notificacion/NotificacionNav";
import { useCart } from "./context/CarritoContext";

const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // Información mockeada del usuario: después tenemos que obtenerla del contexto o estado global cuando implementemos la autenticación y sesiones
  const userId = "u-1001"; // Cambia esto por el ID real del usuario logueado
  const userName = "Catalina"; // Nombre del usuario

 const [busqueda, setBusqueda] = useState('');

const manejarBusqueda = (e) => {
  if (e.key === 'Enter' && busqueda.trim()) {
    const query = new URLSearchParams(window.location.search);
    query.set('titulo', busqueda.trim());
    query.set('page', 1); // Reiniciar paginación
    navigate(`/productos?${query.toString()}`);
  }
};

const { carrito } = useCart();

  // Cerrar menú al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuAbierto(false);
      }
    };

    if (menuAbierto) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuAbierto]);

  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  const irAHome = () => {
    navigate("/");
  };

  const irAMisPedidos = () => {
    navigate(`/historial/${userId}`);
    setMenuAbierto(false);
  };

  const irAMiPerfil = () => { navigate(`/perfil/${userId}`); setMenuAbierto(false); };

  const cerrarSesion = () => {
    // Aquí puedes agregar lógica para limpiar tokens, localStorage, etc.
    localStorage.removeItem("userToken");
    localStorage.removeItem("userId");
    
    console.log("Sesión cerrada");
    setMenuAbierto(false);
    
    // Redirigir al login o home
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="navbar-logo" onClick={irAHome}>
          <img src="../../images/tiendaSolLogo.png" alt="tiendaSolLogo" />
        </div>
      </div>

      <div className="navbar-center">
        <div className="search-bar">
          <i className="fa-solid fa-magnifying-glass search-icon"></i>
          <input 
            type="text" 
            placeholder="Buscar productos..." 
            className="search-input"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            onKeyDown={manejarBusqueda}
          />
        </div>
        
      </div>

      <div className="navbar-right">
        <NotificacionNav/>

        <Link to="/carrito" className="navbar-icon" aria-label="Carrito">
          <i className="fa-solid fa-cart-shopping"></i>
          <span className="cantidad_carrito">{carrito.length}</span> 
        </Link>
        
        {/* Menú desplegable del usuario */}
        <div className="user-menu-container" ref={menuRef}>
          <button 
            className="user-button" 
            onClick={toggleMenu}
          >
            <div className="user-avatar">
              {userName.charAt(0).toUpperCase()}
            </div>
            <span className="user-name">{userName}</span>
            <i className={`fa-solid fa-chevron-${menuAbierto ? 'up' : 'down'} chevron-icon`}></i>
          </button>
          
          {menuAbierto && (
            <div className="dropdown-menu-ml">
              <div className="dropdown-header">
                <div className="user-avatar-large">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div className="user-info">
                  <span className="user-fullname">{userName}</span>
                  <button className="user-profile-link" onClick={irAMiPerfil}>Mi perfil</button>
                </div>
              </div>

              <div className="dropdown-divider"></div>
              
              <button className="dropdown-item-ml" onClick={irAMisPedidos}>
                <span>Mis Pedidos</span>
              </button>
              
              <div className="dropdown-divider"></div>
              
              <button className="dropdown-item-ml logout-item" onClick={cerrarSesion}>
                <span>Salir</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;