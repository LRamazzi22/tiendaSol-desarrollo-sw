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
import Login from './components/login/login.jsx';
import Register from './components/login/register.jsx';
import CrearProducto from './components/producto/CrearProducto.jsx';
import React from 'react';
import { SessionContextProvider } from './components/context/SesionContext.jsx';

const theme = createTheme({
  palette: {
    mode: 'light', 
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <SessionContextProvider>
          <CarritoProvider>
            <div className="App">
              <head>
                <title>TiendaSol</title>
              </head>
              <Routes>
                <Route index element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="/" element={<Layout />}>
                  <Route path="productos" element={<HomePage />} />
                  <Route path="historial/:id" element={<Historial />} />
                  <Route path="perfil/:userId" element={<MiPerfil />} />
                  <Route path="productos/:id" element={<ProductoDetail />} />
                  <Route path="/carrito" element={<Carrito />} />
                  <Route path="/informacion/:seccion" element={<Informacion />} />
                  <Route path="/notificaciones" element={<ListaNotificaciones />} />
                  <Route path="/crear-producto" element={<CrearProducto />} />
                </Route>
              </Routes>
            </div>
          </CarritoProvider>
        </SessionContextProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;