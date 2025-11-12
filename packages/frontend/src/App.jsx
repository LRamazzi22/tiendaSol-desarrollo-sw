import './App.css';
import Historial from './components/Historial.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import HomePage from './components/homePage/homePage.jsx';
import MiPerfil from "./components/MiPerfil";
import ProductoDetail from './productoDetail/ProductoDetail.jsx';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Carrito from './components/Carrito.jsx';
import { CarritoProvider } from './components/context/CarritoContext.jsx';
import Informacion from './components/footer_elements/Informacion.jsx';
import ListaNotificaciones from './components/notificacion/ListaNotificaciones.jsx';
import Checkout from './components/checkout/Checkout.jsx';
import NotFoundPage from './components/NotFoundPage/NotFoundPage.jsx';

const theme = createTheme({
  palette: {
    mode: 'light', // Puedes cambiarlo a 'dark' si quieres
  },
});


function App() {
return (
    <ThemeProvider theme={theme}>
      <CarritoProvider>
      <CssBaseline /> 
      <div className="App">
        <head>
          <title>TiendaSol</title>
        </head>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="productos" element={<HomePage />} />
              <Route path="historial/:id" element={<Historial />} />
              <Route path="perfil/:userId" element={<MiPerfil />} />
              <Route path="productos/:id" element={<ProductoDetail />} />
              <Route path="/carrito" element={<Carrito />} />
              <Route path="/informacion/:seccion" element={<Informacion />} />
              <Route path="/notificaciones" element={<ListaNotificaciones />} />
              <Route path="checkout" element={<Checkout/>} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
      </CarritoProvider>
    </ThemeProvider>
  );
}

export default App;

