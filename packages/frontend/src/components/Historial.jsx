// Historial.jsx
import { useParams } from 'react-router-dom';
import HistorialDePedidosVendedor from './HistorialDePedidosVendedor';
import HistorialDePedidosComprador from './HistorialDePedidosComprador';
import { pedidosMock } from './mockData/pedidosMocked.js'; // Ajusta la ruta

function Historial() {
  const { id } = useParams();
  
  // Verificar en qué lista de pedidos aparece el usuario
  const esComprador = pedidosMock.some(pedido => pedido.comprador.id === id);
  const esVendedor = pedidosMock.some(pedido => pedido.vendedor.id === id);
  
  // Validaciones
  if (!esComprador && !esVendedor) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Usuario no encontrado</h2>
        <p>No se encontraron pedidos para el usuario: {id}</p>
      </div>
    );
  }
  
  // Renderizar según el rol
  if (esVendedor) {
    return <HistorialDePedidosVendedor />;
  } else {
    return <HistorialDePedidosComprador />;
  }
}

export default Historial;