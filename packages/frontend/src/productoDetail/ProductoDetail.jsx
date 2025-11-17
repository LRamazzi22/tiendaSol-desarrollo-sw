import { useNavigate, useParams } from "react-router-dom";
import React, { useState, useEffect } from 'react';
import { ButtonGroup, Button } from '@mui/material';
import "./ProductoDetail.css";
import { fetchOneProducto, getProductos } from "../api/productoApi";
import { useCart } from "../components/context/CarritoContext.jsx";
import ProductoCard from "../components/productoCard/productoCard.jsx";
import { Typography } from "@mui/material";
import { getImage } from '../api/mediaApi';
import ProductoCardSkeleton from "../components/productoCard/productoCardSkeleton.jsx";
import ProductoDetailSkeleton from "./productoDetailSkeleton.jsx";
import { useSesion } from "../components/context/SesionContext.jsx";

const ProductoDetail = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState();
  const [sugeridos, setSugeridos] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [totalSugeridos, setTotalSugeridos] = useState(0);
  const [loadingProducto, setLoadingProducto] = useState(true);
  const [loadingSugeridos, setLoadingSugeridos] = useState(true);
  const [error, setError] = useState(null);
  const [productoPropio, setProductoPropio] = useState(false);

  // verificamos que el usuario sea dueño del producto
  const { usuario } = useSesion();
  const userId = usuario?.id || usuario?.sub;

  const navigate = useNavigate();
 
  const [imagenActual, setImagenActual] = useState(0);
  useEffect(() => {
      setLoadingProducto(true);
      setLoadingSugeridos(true);
      setError(null);
      setProducto(null);
      setSugeridos([]);
      setPagina(1);

      const cargarProductoPrincipal = async () => {
        try {
          const data = await fetchOneProducto(id);
          if (!data) {
            setError("Producto no encontrado");
            return;
          }     
          data.fotos = data.fotos.map(path => getImage(path));
          setProducto(data); 
          setImagenActual(0);

        } catch (err) {
          console.error("Error cargando producto:", err);
          setError("No se pudo cargar el producto.");
        } finally {
          setLoadingProducto(false); 
        }
      };
      
      cargarProductoPrincipal();
    }, [id]); 
  const [imagenActual, setImagenActual] = useState(0);
  const [items, setItems] = useState(1);

  const { carrito, agregarAlCarrito } = useCart();
  const { usuario } = useSesion();
  const esVendedor = usuario?.tipo === 'VENDEDOR';
  const cantPagsProdsSug = Math.ceil(totalSugeridos / 4);

  useEffect(() => {
    setLoadingProducto(true);
    setLoadingSugeridos(true);
    setError(null);
    setProducto(null);
    setSugeridos([]);
    setPagina(1);
    setItems(1);

    const cargarProductoPrincipal = async () => {
      try {
        const data = await fetchOneProducto(id);
        if (!data) {
          setError("Producto no encontrado");
          return;
        }
        data.fotos = data.fotos.map(path => getImage(path));
        setProducto(data);
        setImagenActual(0);
      } catch (err) {
        console.error("Error cargando producto:", err);
        setError("No se pudo cargar el producto.");
      } finally {
        setLoadingProducto(false);
      }
    };

    cargarProductoPrincipal();
  }, [id]);

  useEffect(() => {
    if (!producto) return;
    const cargarSugeridos = async () => {
      setLoadingSugeridos(true);

      try {
        const categoriaNombre = producto.categorias[0].nombre;
        const productoActualId = producto._id;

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
        setTotalSugeridos(resultadoSugeridos.total);
      } catch (err) {
        console.error("Error cargando sugeridos:", err);
      } finally {
        setLoadingSugeridos(false);
      }
    };
    const productoPropioValue = producto.vendedor === userId;
    setProductoPropio(productoPropioValue);
    cargarSugeridos();
  }, [producto, pagina]);

  const incrementarItems = () => {
    if (items < producto.stock) {
      setItems(items + 1);
    }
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

  if (error) {
    return (
      <div className="producto-detail-container">
        <div className="producto-header">
          <h1>{error}</h1>
          <p>Lo sentimos, no pudimos cargar la información. Inténtalo de nuevo.</p>
        </div>
      </div>
    );
  }

  if (loadingProducto) {
    return <ProductoDetailSkeleton />;
  }

  const fotos = producto.fotos || ['/images/tiendaSolLogo.png'];

  const handleEdit = () => {
    navigate(`/productos/${producto._id}/editar`);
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
            {producto.categorias?.length > 0 ? (
              producto.categorias.map((cat, index) => (
                <span key={index} className="text_categoria">
                  {cat.nombre}
                </span>
              ))
            ) : (
              <span className="text_categoria">Sin categoría</span>
            )}
          </div>
        </div>

        <div className="producto-content">
          <div className="producto-image-section">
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
          {productoPropio && (
            <button className="editar" onClick={handleEdit}> 
              Editar Producto 
            </button>
          )}
          {carrito.some(item => item._id === producto._id) ? (
            <button className="en_carrito">En carrito.</button>
          ) : (
            <button className="comprar" onClick={comprar}>Añadir al carrito</button>
          )}
        </div>
        {!esVendedor && (
          <div className="comprar-container">
            <ButtonGroup variant="outlined" aria-label="outlined button group">
              <Button onClick={decrementarItems} disabled={items === 1}>-</Button>
              <Button disabled>{items}</Button>
              <Button
                onClick={incrementarItems}
                disabled={items >= producto.stock}
              >
                +
              </Button>
            </ButtonGroup>
            {carrito.some(item => item._id === producto._id) ? (
              <button className="en_carrito">En carrito.</button>
            ) : (
              <button className="comprar" onClick={comprar}>Añadir al carrito</button>
            )}
          </div>
        )}
      </div>

      {sugeridos.length > 0 && (
        <div className="carousel-container sugeridos-section">
          <h2 className="carousel-title">También te podría interesar</h2>

          <div className="carousel-wrapper">
            <div className="carousel-viewport">
              <div className="carousel-track">
                {loadingSugeridos ? (
                  [...Array(4)].map((_, i) => (
                    <div className="carousel-card" key={i}>
                      <ProductoCardSkeleton />
                    </div>
                  ))
                ) : (
                  sugeridos.map((prod) => (
                    <div className="carousel-card" key={prod._id}>
                      <ProductoCard producto={prod} />
                    </div>
                  ))
                )}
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