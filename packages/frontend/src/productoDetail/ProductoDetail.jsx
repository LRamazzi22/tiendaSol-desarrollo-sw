import { useParams } from "react-router-dom";

import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { ButtonGroup, Button } from '@mui/material';
import "./ProductoDetail.css";
import { fetchOneProducto, getProductos } from "../api/productoApi";
import { useCart } from "../components/context/CarritoContext.jsx";
import ProductoCard from "../components/productoCard/productoCard.jsx";

//const conItems = (cantidadItems, producto) => ({...producto, cantidadItems})
const ProductoDetail = ({}) => {
  const navigate = useNavigate()
  const { id } = useParams();
  const [producto, setProducto] = useState();
  const [sugeridos, setSugeridos] = useState([]);

  useEffect(() => {
    const cargarProducto = async () => {
        const data = await fetchOneProducto(id); 
        setProducto(data);

       if (producto && producto.categorias?.length > 0) {
        const categoriaNombre = producto.categorias[0].nombre;
        const productoActualId = producto._id;

        const params = {
          limit: 4,
          categoria: categoriaNombre,
          excluirId: productoActualId,
          activo: true
        };
        console.log("los sugeridos", params);
        const resultadoSugeridos = await getProductos(params);
        console.log("result", resultadoSugeridos);
        setSugeridos(resultadoSugeridos.data);
      }
    };
    cargarProducto();
  }, [id]);

  const [items, setItems] = useState(1);

  useEffect(() => {
    setItems(1);
  }, [id]);

  const { carrito, agregarAlCarrito } = useCart()
  
  const incrementarItems = () => {
    const nuevosItems = items + 1;
    setItems(nuevosItems);
  };
  
  const decrementarItems = () => {
    if (items > 0) {
      const nuevosItems = items - 1;
      setItems(nuevosItems);
    }
  };

  const comprar = () => {
    agregarAlCarrito(producto, items)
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
    <>
      <div className="producto-detail-container">
        <div className="producto-header">
          {/* CORRECCIÓN 1: Usa .titulo en lugar de .nombre */}
          <h1 className="producto-nombre">{producto.titulo}</h1>

          {/* CORRECCIÓN 2: Usa .categorias[0]?.nombre (o el campo correcto) */}
          <div className="producto-ubicacion">
            {producto.categorias?.[0]?.nombre || 'Sin categoría'}
          </div>
        </div>

        <div className="producto-content">
          <div className="producto-image-section">
            {/* CORRECCIÓN 3: Usa .fotos[0] en lugar de .imagen */}
            <img
              src={producto.fotos?.[0] || '/images/tiendaSolLogo.png'} // Usa la primera foto o una imagen por defecto
              alt={producto.titulo}
              className="producto-imagen"
            />
          </div>
        </div>

        <div className="producto-info-section">
            <div className="producto-description">
              {producto.descripcion}
            </div>

            <div className="producto-price-section">
              <div className="producto-precio">$ {producto.precio?.toLocaleString()}</div>
              <div className="price-details">Impuestos incluidos</div>        
            </div>
          </div>
        <div className="comprar-container">
          <ButtonGroup variant="outlined" aria-label="outlined button group">
            <Button onClick={decrementarItems} disabled={items === 1}>-</Button>
            <Button disabled>{items}</Button>
            <Button onClick={incrementarItems}>+</Button>
          </ButtonGroup>
          { carrito.some(item => item._id === producto._id) ? (
          <button className="en_carrito" >En carrito.</button>
          ) : (
          <button className="comprar" onClick={comprar}>Añadir al carrito</button>
          )}
        </div>
      </div>
      {sugeridos.length > 0 && (
        <div className="sugeridos-section">
          <h2>También te podría interesar</h2>
          <div className="sugeridos-grid">
            {sugeridos.map((prod) => (
              <ProductoCard key={prod._id} producto={prod} />
            ))}
          </div>
        </div>
      )}
    
    </>
  );
};
export default ProductoDetail;