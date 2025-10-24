import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // ID del usuario (ajusta según cómo obtienes el ID)
  const userId = "u-1001"; // Cambia esto por el ID real del usuario logueado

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
          />
        </div>
      </div>

      <div className="navbar-right">
        <a href="#" className="navbar-icon" aria-label="Notificaciones">
          <i className="fa-regular fa-bell"></i>
        </a>
        <a href="#" className="navbar-icon" aria-label="Carrito">
          <i className="fa-solid fa-cart-shopping"></i>
        </a>
        
        {/* Menú desplegable del usuario */}
        <div className="user-menu-container" ref={menuRef}>
          <button 
            className="navbar-icon user-icon-btn" 
            aria-label="Usuario"
            onClick={toggleMenu}
          >
            <i className="fa-regular fa-user"></i>
          </button>
          
          {menuAbierto && (
            <div className="dropdown-menu">
              <button className="dropdown-item" onClick={irAMisPedidos}>
                <i className="fa-solid fa-box"></i>
                <span>Mis Pedidos</span>
              </button>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item logout" onClick={cerrarSesion}>
                <i className="fa-solid fa-right-from-bracket"></i>
                <span>Cerrar Sesión</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;