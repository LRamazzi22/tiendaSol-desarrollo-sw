import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ProductoCard from '../productoCard/productoCard';
import ProductoSkeleton from '../productoSkeleton/productoSkeleton';
import { getProductos } from '../../api/productoApi';
import Filters from '../filtros/filtros';
import Paginacion from '../paginacion/paginacion';
import './homePage.css';
import ModalReutilizable from '../modalReutilizable/ModalReutilizable';

export default function HomePage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [paginaActual, setPaginaActual] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [mostrarFiltros, setMostrarFiltros] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [modalConfig, setModalConfig] = useState({type: "success",
        title: "",
        message:"",
        actions: [],
        extraMessage: null
  });

  const buildParamsFromQuery = () => {
    const query = new URLSearchParams(location.search);
    const params = {};
    for (const [key, value] of query.entries()) {
      if (value !== '') params[key] = value;
    }
    if (!params.page) params.page = 1;
    if (!params.limit) params.limit = 12;
    return params;
  };

  const handlePageChange = (page) => {
    const query = new URLSearchParams(location.search);
    query.set('page', page);
    navigate(`?${query.toString()}`);
  };

  const construirMensajeSinResultados = () => {
    const query = new URLSearchParams(location.search);
    const mensajes = [];

    // Verificar búsqueda por título
    const titulo = query.get('titulo');
    if (titulo) {
      mensajes.push(`con el título "${titulo}"`);
    }

    // Verificar filtro por categoría
    const categoria = query.get('categoria');
    if (categoria) {
      mensajes.push(`en la categoría "${categoria}"`);
    }

    // Verificar filtro por rango de precio
    const minPrice = query.get('minPrice');
    const maxPrice = query.get('maxPrice');
    if (minPrice || maxPrice) {
      if (minPrice && maxPrice) {
        mensajes.push(`en el rango de precio $${minPrice} - $${maxPrice}`);
      } else if (minPrice) {
        mensajes.push(`con precio mínimo de $${minPrice}`);
      } else if (maxPrice) {
        mensajes.push(`con precio máximo de $${maxPrice}`);
      }
    }

    // Verificar otros filtros
    const descripcion = query.get('descripcion');
    if (descripcion) {
      mensajes.push(`con la descripción "${descripcion}"`);
    }

    if (mensajes.length === 0) {
      return 'No se encontraron productos.';
    }

    return `No se encontraron productos ${mensajes.join(', ')}.`;
  };

  useEffect(() => {
        setCargando(true);
        const params = buildParamsFromQuery();

        getProductos(params)
          .then(res => {
            const productos = Array.isArray(res.data) ? res.data : res.data?.data || [];
            setProductos(productos);
            setPaginaActual(Number(res.page) || 1);
            setTotalPaginas(Math.ceil(res.total / res.limit));
          })
          .catch(err => {
            console.error('Error al traer productos', err);
            setProductos([]);
          })
          .finally(() => setTimeout(() => setCargando(false), 300));
    }, [location.search]);

    useEffect(() => {
        if( location.state?.pedidoExitoso )
        {
          setModalConfig({
            title: location.state.mensaje,
            message: "Recibirás una notificación cuando el vendedor confirme el envío.",
            actions: [
                {
                  label: "Entendido",
                  onClick: () => { 
                      setShowModal(false);
                  },
                  variant: "success"
                }
            ]
          })
          setShowModal(true);
        }
        
    }, [location.state])

  return (
    <div className="home-container">
      <div className="main-layout">
        {/* Boton solo visible en mobile */}
        <button className="toggle-filtros-btn" onClick={() => setMostrarFiltros(!mostrarFiltros)}>
          {mostrarFiltros ? 'Ocultar filtros' : 'Mostrar filtros'}
        </button>

        {/* Filtros visibles solo si mostrarFiltros es true o en desktop */}
        <aside className={`sidebar ${mostrarFiltros ? 'visible' : ''}`}>
          <Filters />
        </aside>

        <section className="content">
          <div className="productos-wrapper">
            {cargando ? (
              <ProductoSkeleton />
            ) : productos.length === 0 ? (
            <p className="no-results">{construirMensajeSinResultados()}</p>
            ) : (
            <>
         <div className="productos-grid">
            {productos.map(p => (
              <ProductoCard key={p._id || p.id} producto={p} />
            ))}
          </div>
          <Paginacion
            currentPage={paginaActual}
            totalPaginas={totalPaginas}
            onPageChange={handlePageChange}
          />
         </>
        )}
        </div>
        </section>
      </div>

      <ModalReutilizable
        show={showModal}
        onClose={() => setShowModal(false)}
        type={modalConfig.type}
        title={modalConfig.title}
        message = {modalConfig.message}
        actions={modalConfig.actions}
      />
    </div>
  );
}

