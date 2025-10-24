import React, { useEffect, useState } from 'react';
import ProductoCard from '../productoCard/productoCard';
import ProductoSkeleton from '../productoSkeleton/productoSkeleton';
import { getProductos } from '../../api/productoApi';
import './homePage.css'

export default function HomePage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
  getProductos()
    .then(data => {
      setTimeout(() => {
        setProductos(data);
        setCargando(false);
      }, 2000);
    })
    .catch(err => {
      console.error('Error al cargar productos:', err);
      setCargando(false);
    });
}, []);


  return (
    <div className="productos-container">
      <h2 className="productos-title">Productos disponibles</h2>
      {cargando ? (
        <ProductoSkeleton />
      ) : productos.length === 0 ? (
        <p className="no-results">No se encontraron productos.</p>
      ) : (
        <div className="productos-grid">
  {productos.map(p => (
    <ProductoCard key={p._id} producto={p} />
  ))}
</div>

      )}
    </div>
  );
}


