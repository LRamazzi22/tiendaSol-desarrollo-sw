import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductoCard from '../productoCard/productoCard';
import ProductoSkeleton from '../productoSkeleton/productoSkeleton';
import { getProductos } from '../../api/productoApi';
import Filters from '../filtros/filtros';
import './homePage.css';

export default function HomePage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mostrarFiltros, setMostrarFiltros] = useState(false);
  const location = useLocation();

  const buildParamsFromQuery = () => {
    const query = new URLSearchParams(location.search);
    const params = {};
    for (const [key, value] of query.entries()) {
      if (value !== '') params[key] = value;
    }
    if (!params.page) params.page = 1;
    if (!params.limit) params.limit = 10;
    return params;
  };

  useEffect(() => {
    setCargando(true);
    const params = buildParamsFromQuery();

    getProductos(params)
      .then(res => {
        const productos = Array.isArray(res.data) ? res.data : res.data?.data || [];
        setProductos(productos);
      })
      .catch(err => {
        console.error('Error al traer productos', err);
        setProductos([]);
      })
      .finally(() => setTimeout(() => setCargando(false), 300));
  }, [location.search]);

  return (
    <div className="home-container">
      <div className="filtros-toggle-container">
        <button className="filtros-toggle-btn" onClick={() => setMostrarFiltros(prev => !prev)}>
          {mostrarFiltros ? 'Ocultar filtros' : 'Mostrar filtros'}
        </button>
      </div>

      {mostrarFiltros && (
        <div className="filtros-panel-wrapper">
          <Filters onClose={() => setMostrarFiltros(false)} />
        </div>
      )}

      {cargando ? (
        <ProductoSkeleton />
      ) : productos.length === 0 ? (
        <p className="no-results">No se encontraron productos.</p>
      ) : (
        <div className="productos-grid">
          {productos.map(p => (
            <ProductoCard key={p._id || p.id} producto={p} />
          ))}
        </div>
      )}
    </div>
  );
}
