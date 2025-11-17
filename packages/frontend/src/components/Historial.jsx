// Historial.jsx
import { useParams } from 'react-router-dom';
import HistorialDePedidosVendedor from './HistorialDePedidosVendedor';
import HistorialDePedidosComprador from './HistorialDePedidosComprador';
import {useSesion} from "./context/SesionContext.jsx";

function Historial() {
 
  const { usuario } = useSesion();

   const id = usuario?.id || usuario?.sub;
 
  const esComprador = usuario.tipo === 'COMPRADOR' && usuario.id === id;
  const esVendedor = usuario.tipo === 'VENDEDOR' && usuario.id === id;
 
  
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