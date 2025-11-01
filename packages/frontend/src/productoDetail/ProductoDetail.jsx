import { useParams } from "react-router-dom";

import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { ButtonGroup, Button } from '@mui/material';
import "./ProductoDetail.css";
import { fetchOneProducto, getProductos } from "../api/productoApi";
import { useCart } from "../components/context/CarritoContext.jsx";
import ProductoCard from "../components/productoCard/productoCard.jsx";
import { Typography } from "@mui/material";


const ProductoDetail = ({}) => {
  const navigate = useNavigate()
  const { id } = useParams();
  const [producto, setProducto] = useState();
  const [sugeridos, setSugeridos] = useState([]);
  const [pagina, setPagina] = useState(2);

  useEffect(() => {
    const cargarProducto = async () => {
        const data = await fetchOneProducto(id); 
        setProducto(data);

       if (data && data.categorias?.length > 0) {
        const categoriaNombre = data.categorias[0].nombre;
        const productoActualId = data._id;

        const params = {
          page: pagina,
          limit: 4,
          categoria: categoriaNombre,
          excluirId: productoActualId,
          activo: true
        };
      
        const resultadoSugeridos = await getProductos(params);
        setSugeridos(resultadoSugeridos.data);
      }
    };
    cargarProducto();
  }, [id]);

  const [items, setItems] = useState(1);

  useEffect(() => {
    setItems(1);
  }, [id]);

  const { carrito, agregarAlCarrito, verificarVendedor } = useCart()
  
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
    if( verificarVendedor(producto.vendedor) )
    {
      agregarAlCarrito(producto, items)
      navigate("/")
      alert('¡Producto añadido al carrito correctamente!');
    }
    else
    {
      alert('¡No puedes añadir al carrito productos de vendedores distintos!');
    }
    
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
        <h1 className="producto-nombre">{producto.titulo}</h1>
        <Typography 
            variant="body2" 
            sx={{ 
              mt: -1, 
              color: 'text.secondary'
            }}
        >
          Vendido por {producto.nombreVendedor}
        </Typography>
        <div className="producto-categoria">
          <span className="text_categoria">{producto.categorias?.[0]?.nombre || 'Sin categoría'}</span>
        </div>
      </div>

      <div className="producto-content">
        <div className="producto-image-section">
          <img
            src={producto.fotos?.[0] || '/images/tiendaSolLogo.png'} 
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