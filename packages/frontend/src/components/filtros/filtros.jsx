import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './filtros.css'
import { getVendedores } from '../../api/productoApi';
import { getCategorias } from '../../api/productoApi';

export default function Filters({ initial = {}, onClose }) {

  const navigate = useNavigate();
  //const location = useLocation();
  const [vendedor, setVendedor] = useState(initial.vendedor || '');
  const [descripcion, setDescripcion] = useState(initial.descripcion || '');
  const [categoria, setCategoria] = useState(initial.categoria || '');
  const [precioMin, setPrecioMin] = useState(initial.precioMin || '');
  const [precioMax, setPrecioMax] = useState(initial.precioMax || '');
  const [orden, setOrden] = useState(initial.orden || '');
  const [vendedores, setVendedores] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    const fetchData = async () => {
        try {
          const vendedoresBack = await getVendedores();
          setVendedores(vendedoresBack);
          console.log(vendedores);
          const categoriasBack = await getCategorias();
          setCategorias(categoriasBack); 
        } catch (error) {
          console.error("Error al obtener vendedores", error);
        }
      };
      fetchData();
  }, []);

  const obtenerVendedor = (vendedorName) => {
      const vendedorToRet = vendedores.filter(v => v.nombre.toLowerCase().includes(vendedorName.toLowerCase()))[0];
      if( !vendedorToRet )
      {
        return " ";
      }
      return vendedorToRet._id;
  }

  const validarFiltros = () => {
    const nuevosErrores = {};

    // Validar que los precios no sean negativos
    if (precioMin && parseFloat(precioMin) < 0) {
      nuevosErrores.precioMin = 'El precio mínimo no puede ser negativo';
    }

    if (precioMax && parseFloat(precioMax) < 0) {
      nuevosErrores.precioMax = 'El precio máximo no puede ser negativo';
    }

    // Validar que precio mínimo no sea mayor al precio máximo
    if (precioMin && precioMax) {
      const min = parseFloat(precioMin);
      const max = parseFloat(precioMax);
      if (!isNaN(min) && !isNaN(max) && min > max) {
        nuevosErrores.precioMin = 'El precio mínimo no puede ser mayor al precio máximo';
      }
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const applyFilters = () => {
    if (!validarFiltros()) {
      return; 
    }

    const query = new URLSearchParams(window.location.search);

    if(vendedor) {
      try{
        const identificador = obtenerVendedor(vendedor);
        console.log(identificador);
        query.set("idVendedor", identificador);
      } catch(error){
        console.error("Error al buscar al vendedor", error)
      }
    }

    if (descripcion) query.set('descripcion', descripcion);
    else query.delete('descripcion');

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
    setVendedor('');
    setDescripcion('');
    setCategoria('');
    setPrecioMin('');
    setPrecioMax('');
    setOrden('');
    setErrores({});
    navigate('/productos');
    if (onClose) onClose(); // cerrar panel
  };


  return (
  <div className="filters-panel">
    <h4 className="filters-title">Filtros</h4>
    <div className="filters-row">
      <div className="filter-group">
        <label>Vendedor</label>
        <input value={vendedor} onChange={e => setVendedor(e.target.value)} placeholder="ej: Juan Perez" />
      </div>
      <div className="filter-group">
        <label>Descripcion</label>
        <input value={descripcion} onChange={e => setDescripcion(e.target.value)} placeholder="ej: zapatillas" />
      </div>
      <div className="filter-group">
        <label>Categoría</label>
        <select value={categoria} onChange={e => setCategoria(e.target.value)}>
          <option value="">Todas</option>
          {categorias.map(cat => (
          <option key={cat._id} value={cat.nombre}>{cat.nombre}</option>
        ))}
        </select>
      </div>
      <div className="filter-group">
        <label>Precio mínimo</label>
        <input 
          type="number" 
          min="0"
          value={precioMin} 
          onChange={e => {
            setPrecioMin(e.target.value);
            // Limpiar error cuando el usuario empiece a escribir
            if (errores.precioMin) {
              setErrores(prev => ({ ...prev, precioMin: undefined }));
            }
            
    
          }}

          onKeyDown={e => {
              // Bloquear el signo menos
              if (e.key === '-' || e.key === 'e') {
                e.preventDefault();
              }}}

          className={errores.precioMin ? 'error-input' : ''}
        />
        {errores.precioMin && <span className="error-message">{errores.precioMin}</span>}
      </div>
      <div className="filter-group">
        <label>Precio máximo</label>
        <input 
          type="number" 
          min="0"
          value={precioMax} 
          onChange={e => {
            setPrecioMax(e.target.value);
            // Limpiar error cuando el usuario empiece a escribir
            if (errores.precioMax) {
              setErrores(prev => ({ ...prev, precioMax: undefined }));
            }
            // También limpiar error de precioMin si existe (porque puede que ahora sean válidos)
            if (errores.precioMin && precioMin) {
              setErrores(prev => ({ ...prev, precioMin: undefined }));
            }
          }}
          onKeyDown={e => {
              // Bloquear el signo menos
              if (e.key === '-' || e.key === 'e') {
                e.preventDefault();
              }}}
              
          className={errores.precioMax ? 'error-input' : ''}
        />
        {errores.precioMax && <span className="error-message">{errores.precioMax}</span>}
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