import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './filtros.css'

export default function Filters({ initial = {}, onClose }) {

  const navigate = useNavigate();
  const location = useLocation();
  const [categoria, setCategoria] = useState(initial.categoria || '');
  const [precioMin, setPrecioMin] = useState(initial.precioMin || '');
  const [precioMax, setPrecioMax] = useState(initial.precioMax || '');
  const [orden, setOrden] = useState(initial.orden || '');

  const applyFilters = () => {
  const query = new URLSearchParams(location.search);

  if (categoria) query.set('categoria', categoria);
  else query.delete('categoria');

  if (precioMin) query.set('minPrice', precioMin);
  else query.delete('minPrice');

  if (precioMax) query.set('maxPrice', precioMax);
  else query.delete('maxPrice');

  if (orden) query.set('orden', orden);
  else query.delete('orden');

  query.set('page', 1);

  navigate(`/productos?${query.toString()}`);
  if (onClose) onClose();
};


  const clearFilters = () => {
    setCategoria('');
    setPrecioMin('');
    setPrecioMax('');
    setOrden('');
    navigate('/productos');
    if (onClose) onClose(); // cerrar panel
  };


  return (
  <div className="filters-panel">
    <h4 className="filters-title">Filtros</h4>
    <div className="filters-row">
      <div className="filter-group">
        <label>Categoría</label>
        <input value={categoria} onChange={e => setCategoria(e.target.value)} placeholder="ej: zapatillas" />
      </div>
      <div className="filter-group">
        <label>Precio mínimo</label>
        <input type="number" value={precioMin} onChange={e => setPrecioMin(e.target.value)} />
      </div>
      <div className="filter-group">
        <label>Precio máximo</label>
        <input type="number" value={precioMax} onChange={e => setPrecioMax(e.target.value)} />
      </div>
      <div className="filter-group">
        <label>Orden</label>
        <select value={orden} onChange={e => setOrden(e.target.value)}>
          <option value="">--</option>
          <option value="ventas">Más vendidos</option>
          <option value="asc">Menor precio</option>
          <option value="desc">Mayor precio</option>
        </select>
      </div>
    </div>
    <div className="filters-buttons">
      <button className="apply-btn" onClick={applyFilters}>Aplicar</button>
      <button className="clear-btn" onClick={clearFilters}>Limpiar</button>
    </div>
  </div>
);

}