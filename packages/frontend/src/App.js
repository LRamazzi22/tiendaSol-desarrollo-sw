
import './App.css';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

function App() {
  const [carrito, setCarrito] = useState([]);

  const actualizarCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const limpiarCarrito = () => {
    setCarrito([]);
  };
  return (
    <div className="App">
      <Navbar />
      <Footer />
    </div>
  );
}

export default App;
