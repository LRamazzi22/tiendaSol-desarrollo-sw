import React from 'react';
import './productoCard.css';
import { useNavigate } from 'react-router-dom';  

export default function ProductoCard({ producto }) {
  const imagen = producto.fotos?.[0] || '/images/camisetaLakers.jpg';
  const navegar = useNavigate();

  const handleVerDetalle = () =>{
    navegar(`/productos/${producto._id}`)
  }
  const simbolosMoneda = {
  PESO_ARG: '$',
  DOLAR_USA: 'US$',
  REAL: 'R$'
};

const simbolo = simbolosMoneda[producto.moneda] || '$';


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
          <span className="price">{simbolo}{producto.precio.toLocaleString('es-AR')}</span>
        </div>
        <button className="ver-detalles" onClick={handleVerDetalle}> Ver detalles</button>
      </div>
    </div>
  );
}
