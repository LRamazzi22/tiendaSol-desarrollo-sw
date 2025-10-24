import React from 'react';
import './productoCard.css';

export default function ProductoCard({ producto }) {
  return (
    <div className="product-card">
      <img
        className="product-media"
        src={producto.imagen}
        alt={producto.titulo}
      />
      <div className="product-content">
        <h3 className="product-title">{producto.titulo}</h3>
        <p className="product-desc">{producto.descripcion || 'Sin descripción disponible'}</p>
        <div className="product-footer">
          <span className="price">${producto.precio}</span>
          <button className="ver-mas-btn">Ver más</button>
        </div>
      </div>
    </div>
  );
}
