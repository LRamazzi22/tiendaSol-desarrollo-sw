/* import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ProductoCard from '../productoCard/productoCard';
import ProductoSkeleton from '../productoSkeleton/productoSkeleton';
import { getProductos } from '../../api/productoApi';
import Filters from '../filtros/filtros';
import './homePage.css';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function HomePage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const location = useLocation();
  const query = useQuery();
  const navigate = useNavigate();
  const [mostrarFiltros, setMostrarFiltros] = useState(false);

  // leer params que usará el backend (ej: titulo, categoria, orden, page, limit, precioMin, precioMax)
  const buildParamsFromQuery = () => {
    const params = {};
    for (const [k, v] of location.search.replace('?', '').split('&').filter(Boolean).map(s => s.split('='))) {
      const key = decodeURIComponent(k);
      const value = decodeURIComponent(v || '');
      if (value !== '') params[key] = value;
    }
    return params;
  };

  useEffect(() => {
    setCargando(true);
    const params = buildParamsFromQuery();
    // opcional: set defaults page/limit
    if (!params.page) params.page = 1;
    if (!params.limit) params.limit = 10;
    getProductos(params)
      .then(res => {
        // si tu backend devuelve { total, page, limit, data }
        if (res && res.data) {
          setProductos(res.data);
        } else if (Array.isArray(res)) {
          setProductos(res);
        } else if (res && res.data === undefined && res.data === null) {
          setProductos([]);
        } else if (res && res.data === undefined && res.data !== undefined) {
          setProductos(res);
        } else {
          // fallback
          setProductos(res.data || res);
        }
      })
      .catch(err => {
        console.error('Error al traer productos', err);
        setProductos([]);
      })
      .finally(() => setTimeout(() => setCargando(false), 300)); // deja el skeleton visible un rato
  }, [location.search]); // se re-ejecuta cuando cambian los query params

  return (
    <div className="home-container">
      {/* Aqui podés incluir el botón para abrir el panel de filtros }
      {cargando ? (
        <div className="filtros-toggle-container">
  <button className="filtros-toggle-btn" onClick={() => setMostrarFiltros(prev => !prev)}>
    {mostrarFiltros ? 'Ocultar filtros' : 'Mostrar filtros'}
  </button>
</div>

{mostrarFiltros && (
  <div className="filtros-panel-wrapper">
    <Filters />
  </div>
)}
        <ProductoSkeleton />
      ) : productos && productos.length === 0 ? (
        <p className="no-results">No se encontraron productos.</p>
      ) : (
        <div className="productos-grid">
          {productos.map(p => <ProductoCard key={p._id || p.id} producto={p} />)}
        </div>
      )}
    </div>
    
  );
}
 */

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ProductoCard from '../productoCard/productoCard';
import ProductoSkeleton from '../productoSkeleton/productoSkeleton';
import { getProductos } from '../../api/productoApi';
import Filters from '../filtros/filtros';
import './homePage.css';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function HomePage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const location = useLocation();
  const query = useQuery();
  const navigate = useNavigate();
  const [mostrarFiltros, setMostrarFiltros] = useState(false);

  const buildParamsFromQuery = () => {
    const params = {};
    for (const [k, v] of location.search.replace('?', '').split('&').filter(Boolean).map(s => s.split('='))) {
      const key = decodeURIComponent(k);
      const value = decodeURIComponent(v || '');
      if (value !== '') params[key] = value;
    }
    return params;
  };

  useEffect(() => {
    setCargando(true);
    const params = buildParamsFromQuery();
    if (!params.page) params.page = 1;
    if (!params.limit) params.limit = 10;

    getProductos(params)
      .then(res => {
        if (res && res.data) {
          setProductos(res.data);
        } else if (Array.isArray(res)) {
          setProductos(res);
        } else {
          setProductos(res?.data || res || []);
        }
      })
      .catch(err => {
        console.error('Error al traer productos', err);
        setProductos([]);
      })
      .finally(() => setTimeout(() => setCargando(false), 300));
  }, [location.search]);

  return (
    <div className="home-container">
      {/* Botón y panel de filtros SIEMPRE visibles */}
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

      {/* Productos o Skeleton */}
      {cargando ? (
        <ProductoSkeleton />
      ) : productos && productos.length === 0 ? (
        <p className="no-results">No se encontraron productos.</p>
      ) : (
        <div className="productos-grid">
          {productos.map(p => <ProductoCard key={p._id || p.id} producto={p} />)}
        </div>
      )}
    </div>
  );
}
