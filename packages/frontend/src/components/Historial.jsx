// Historial.jsx
import { useParams } from 'react-router-dom';
import HistorialDePedidosVendedor from './HistorialDePedidosVendedor';
import HistorialDePedidosComprador from './HistorialDePedidosComprador';
import { pedidosMock } from './mockData/pedidosMocked.js'; // Ajusta la ruta
import {useSesion} from "./context/SesionContext.jsx";

function Historial() {
  const { id } = useParams();
  const { usuario } = useSesion();
  
  // verificar el rolm(aca esta con los mocks)
  const esComprador = usuario.tipo === 'COMPRADOR' && usuario.id === id;
  const esVendedor = usuario.tipo === 'VENDEDOR' && usuario.id === id;
  
  // validacion de roles
  if (!esComprador && !esVendedor) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Usuario no encontrado</h2>
        <p>No se encontraron pedidos para el usuario: {id}</p>
      </div>
    );
  }
  
  if (esVendedor) {
    return <HistorialDePedidosVendedor />;
  } else {
    return <HistorialDePedidosComprador />;
  }
}

export default Historial;