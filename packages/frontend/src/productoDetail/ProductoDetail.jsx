import { useParams } from "react-router-dom";
import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { ButtonGroup, Button } from '@mui/material';
import "./ProductoDetail.css";
import { fetchOneProducto, getProductos } from "../api/productoApi";
import { useCart } from "../components/context/CarritoContext.jsx";
import ProductoCard from "../components/productoCard/productoCard.jsx";
import { Typography } from "@mui/material";
import { getImage } from '../api/mediaApi';

const ProductoDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [producto, setProducto] = useState();
  const [sugeridos, setSugeridos] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  
  // Estado para el carrusel de imágenes del producto
  const [imagenActual, setImagenActual] = useState(0);

  useEffect(() => {
    const cargarProducto = async () => {
      const data = await fetchOneProducto(id); 
      console.log("datos desde el back:", data)
      data.fotos = data.fotos.map(path => getImage(path)); 
      console.log(data.fotos)
      setProducto(data);
      setImagenActual(0); // Resetear al cargar nuevo producto

      if (data && data.categorias?.length > 0) {
        const categoriaNombre = data.categorias[0].nombre;
        const productoActualId = data._id;

        const params = {
          page: pagina,
          limit: 4,
          total: 0,
          categoria: categoriaNombre,
          excluirId: productoActualId,
          activo: true
        };
      
        const resultadoSugeridos = await getProductos(params);
        setSugeridos(resultadoSugeridos.data);
      }
    };
    cargarProducto();
  }, [id, pagina]);

  const [items, setItems] = useState(1);
  const totalProductos = 0;
  const cantPagsProdsSug = Math.floor(totalProductos / 4);

  useEffect(() => {
    setItems(1);
  }, [id]);

  const { carrito, agregarAlCarrito } = useCart();
  
  const incrementarItems = () => {
    setItems(items + 1);
  };
  
  const decrementarItems = () => {
    if (items > 1) {
      setItems(items - 1);
    }
  };

  const siguientePagina = () => {
    setPagina(pagina + 1);
  };

  const anteriorPagina = () => {
    setPagina(pagina - 1);
  };

  // Funciones para el carrusel de imágenes
  const siguienteImagen = () => {
    if (producto?.fotos) {
      setImagenActual((prev) => (prev + 1) % producto.fotos.length);
    }
  };

  const anteriorImagen = () => {
    if (producto?.fotos) {
      setImagenActual((prev) => (prev - 1 + producto.fotos.length) % producto.fotos.length);
    }
  };

  const irAImagen = (index) => {
    setImagenActual(index);
  };

  const comprar = () => {
    agregarAlCarrito(producto, items);
    setSuccessMessage(`¡"${producto.titulo}" se agregó al carrito!`);
    setShowSuccessModal(true);
  };
  
  if (!producto) {
    return (
      <div className="producto-detail-container">
        <div className="producto-header">
          <h1>Producto no encontrado</h1>
          <p>Lo sentimos, el producto que buscas no está disponible</p>
        </div>
      </div>
    );
  } 

  const fotos = producto.fotos || ['/images/tiendaSolLogo.png'];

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
              {producto.categorias?.length > 0 ? (
                producto.categorias.map((cat, index) => (
                  <span key={index} className="text_categoria">
                    {cat.nombre}
                    {index < producto.categorias.length - 1}
                  </span>
                ))
              ) : (
                <span className="text_categoria">Sin categoría</span>
              )}
            </div>

        </div>

        <div className="producto-content">
          <div className="producto-image-section">
            {/* Carrusel de imágenes del producto */}
            <div className="imagen-carrusel-container">
              <img
                src={fotos[imagenActual]}
                alt={`${producto.titulo} - imagen ${imagenActual + 1}`}
                className="producto-imagen"
              />
              
              {fotos.length > 1 && (
                <>
                  <button 
                    className="imagen-btn imagen-btn-left"
                    onClick={anteriorImagen}
                    aria-label="Imagen anterior"
                  >
                    ◀
                  </button>
                  <button 
                    className="imagen-btn imagen-btn-right"
                    onClick={siguienteImagen}
                    aria-label="Siguiente imagen"
                  >
                    ▶
                  </button>
                  
                  {/* Indicadores de imagen */}
                  <div className="imagen-indicadores">
                    {fotos.map((_, index) => (
                      <button
                        key={index}
                        className={`indicador ${index === imagenActual ? 'activo' : ''}`}
                        onClick={() => irAImagen(index)}
                        aria-label={`Ir a imagen ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="producto-info-section">
            <div className="producto-description">
              {producto.descripcion}
            </div>
            <div className="producto-price-section">
              <div className="producto-precio">$ {producto.precio?.toLocaleString()}</div>
              <div className="price-details">Impuestos incluidos</div>
              <div className="stock-info">Últimos {producto.stock} disponibles</div>        
            </div>
          </div>
        </div>

        <div className="comprar-container">
          <ButtonGroup variant="outlined" aria-label="outlined button group">
            <Button onClick={decrementarItems} disabled={items === 1}>-</Button>
            <Button disabled>{items}</Button>
            <Button onClick={incrementarItems}>+</Button>
          </ButtonGroup>
          {carrito.some(item => item._id === producto._id) ? (
            <button className="en_carrito">En carrito.</button>
          ) : (
            <button className="comprar" onClick={comprar}>Añadir al carrito</button>
          )}
        </div>
      </div>

      {/* Productos sugeridos */}
      {sugeridos.length > 0 && (
        <div className="carousel-container sugeridos-section"> 
          <h2 className="carousel-title">También te podría interesar</h2>
    
          <div className="carousel-wrapper">
            <div className="carousel-viewport">
              <div className="carousel-track"> 
                {sugeridos.map((prod) => (
                  <div className="carousel-card" key={prod._id}>
                    <ProductoCard producto={prod} />
                  </div>
                ))}
              </div>
            </div>
            {cantPagsProdsSug > 1 && (
              <>
                <button
                  onClick={anteriorPagina}
                  disabled={pagina === 1}
                  className={`carousel-btn left-btn ${pagina === 1 ? "disabled" : ""}`}
                >
                  ◀
                </button>
                <button
                  onClick={siguientePagina}
                  disabled={pagina >= cantPagsProdsSug}
                  className={`carousel-btn right-btn ${pagina >= cantPagsProdsSug ? "disabled" : ""}`}
                >
                  ▶
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Modal de éxito */}
      {showSuccessModal && (
        <div className="modal-overlay" onClick={() => setShowSuccessModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <i className="fa-solid fa-circle-check modal-icon-success"></i>
              <h2>Operación Exitosa</h2>
            </div>
            <p className="modal-text">
              {successMessage}
            </p>
            <div className="modal-actions">
              <button 
                className="modal-button modal-button-primary"
                onClick={() => setShowSuccessModal(false)}
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductoDetail;