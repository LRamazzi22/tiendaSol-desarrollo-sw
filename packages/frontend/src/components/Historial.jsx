// Historial.jsx
import { useParams } from 'react-router-dom';
import HistorialDePedidosVendedor from './HistorialDePedidosVendedor';
import HistorialDePedidosComprador from './HistorialDePedidosComprador';
import { pedidosMock } from './mockData/pedidosMocked.js'; // Ajusta la ruta

function Historial() {
  const { id } = useParams();
  
  // verificar el rolm(aca esta con los mocks)
  const esComprador = pedidosMock.some(pedido => pedido.comprador.id === id);
  const esVendedor = pedidosMock.some(pedido => pedido.vendedor.id === id);
  
  // validacion de roles
  if (!esComprador && !esVendedor) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Usuario no encontrado</h2>
        <p>No se encontraron pedidos para el usuario: {id}</p>
      </div>
    );
  }
  
  //renderizado condicional segun rol (dsps hay que cambiarlo con las sesiones)
  if (esVendedor) {
    return <HistorialDePedidosVendedor />;
  } else {
    return <HistorialDePedidosComprador />;
  }
}

export default Historial;