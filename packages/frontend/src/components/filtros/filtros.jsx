import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Filters({ initial = {}, onClose }) {

  const navigate = useNavigate();
  const location = useLocation();
  const [categoria, setCategoria] = useState(initial.categoria || '');
  const [precioMin, setPrecioMin] = useState(initial.precioMin || '');
  const [precioMax, setPrecioMax] = useState(initial.precioMax || '');
  const [orden, setOrden] = useState(initial.orden || '');

  const applyFilters = () => {
    const params = {};
    if (categoria) params.categoria = categoria;
    if (precioMin) params.minPrice = precioMin;
    if (precioMax) params.maxPrice = precioMax;
    if (orden) params.orden = orden;
    navigate(`/productos?${new URLSearchParams(params).toString()}`);
    if (onClose) onClose(); // cerrar panel
  };

  const clearFilters = () => {
    navigate('/productos');
    if (onClose) onClose(); // cerrar panel
  };


  return (
    <div className="filters-panel">
      <h4>Filtros</h4>
      <div>
        <label>Categoria</label>
        <input value={categoria} onChange={e => setCategoria(e.target.value)} placeholder="ej: zapatillas" />
      </div>
      <div>
        <label>Precio mínimo</label>
        <input type="number" value={precioMin} onChange={e => setPrecioMin(e.target.value)} />
      </div>
      <div>
        <label>Precio máximo</label>
        <input type="number" value={precioMax} onChange={e => setPrecioMax(e.target.value)} />
      </div>
      <div>
        <label>Orden</label>
        <select value={orden} onChange={e => setOrden(e.target.value)}>
          <option value="">--</option>
          <option value="ventas">Más vendidos</option>
          <option value="asc">Menor precio</option>
          <option value="desc">Mayor precio</option>
        </select>
      </div>
      <button onClick={applyFilters}>Aplicar</button>
      <button onClick={clearFilters}>Limpiar</button>
    </div>
  );
}
