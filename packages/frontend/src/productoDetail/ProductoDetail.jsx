import { useParams } from "react-router-dom";

import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { ButtonGroup, Button } from '@mui/material';
import "./productoDetailPage.css"
import { fetchOneProducto } from "../api/productoApi";

const conItems = (cantidadItems, producto) => ({...producto, cantidadItems})
const productoDetailPage = ({ carrito, actualizarCarrito }) => {
  const navigate = useNavigate()
  const { id } = useParams();
  
  const [producto, setProducto] = useState(null);
  useEffect(() => {
    const cargarProducto = async () => {
        const data = await fetchOneProducto(id); 
        setProducto(data);
    };
    cargarProducto();
  }, [id]);


  const [items, setItems] = useState(0);

  useEffect(() => {
    setItems(0);
  }, [id, carrito]);
  
  const incrementarItems = () => {
    const nuevasHabitaciones = habitaciones + 1;
    setItems(nuevasHabitaciones);
  };
  
  const decrementarItems = () => {
    if (habitaciones > 0) {
      const nuevasHabitaciones = habitaciones - 1;
      setItems(nuevasHabitaciones);
    }
  };

  const comprar = () => {
    actualizarCarrito(conHabitaciones(habitaciones, producto))  
    navigate("/")
  }

  if (!producto) {
    return (
      <div className="producto-detail-container">
        <div className="producto-header">
          <h1>Producto no encontrado</h1>
          <p>Lo sentimos, el producto que buscas no esta disponible</p>
        </div>
      </div>
    );
  } 

  return (
    <div className="producto-detail-container">
      <div className="producto-header">
        <h1 className="producto-nombre">{producto.nombre}</h1>
        <div className="producto-ubicacion">{producto.ubicacion}</div>
      </div>

      <div className="producto-content">
        <div className="producto-image-section">
          <img 
            src={producto.imagen} 
            alt={producto.nombre} 
            className="producto-imagen"
          />
        </div>

        <div className="producto-info-section">
          <div className="producto-description">
            {producto.descripcion}
          </div>

          <div className="producto-price-section">
            <div className="producto-precio">$ {producto.precio?.toLocaleString()}</div>
            <div className="price-details">Impuestos incluidos</div>        
          </div>

          <div className="producto-rating-section">
            <div className="producto-puntaje">{producto.puntaje}</div>
            <div className="rating-text">Excelente</div>
          </div>
        </div>
      </div>

      <div className="comprar-container">
        <ButtonGroup variant="outlined" aria-label="outlined button group">
          <Button onClick={decrementarItems} disabled={habitaciones === 0}>-</Button>
          <Button disabled>{items}</Button>
          <Button onClick={incrementarItems}>+</Button>
        </ButtonGroup>
        <button className="comprar" onClick={comprar}>comprar</button>
      </div>
    </div>
  );
};
export default productoDetailPage;