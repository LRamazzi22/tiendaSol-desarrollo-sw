import React from 'react';
import './productoCard.css';

export default function ProductoCard({ producto }) {
  const imagen = producto.fotos?.[0] || '/images/camisetaLakers.jpg';

  return (
    <div className="product-card">
      <img
        className="product-media"
        src={imagen}
        alt={producto.titulo}
      />
      <div className="product-content">
        <h3 className="product-title">{producto.titulo}</h3>
        <p className="product-desc">{producto.descripcion || 'Sin descripción disponible'}</p>
        <div className="product-footer">
          <span className="price">${producto.precio}</span>
        </div>
      </div>
    </div>
  );
}
