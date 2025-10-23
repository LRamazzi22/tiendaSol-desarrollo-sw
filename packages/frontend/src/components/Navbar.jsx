import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="navbar-logo">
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
        <a href="#" className="navbar-icon" aria-label="Usuario">
          <i className="fa-regular fa-user"></i>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;