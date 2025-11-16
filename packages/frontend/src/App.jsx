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
import { ProtectedRoute } from './components/protectedRoute.jsx'; 
import Checkout from './components/checkout/Checkout.jsx';
import NotFoundPage from './components/NotFoundPage/NotFoundPage.jsx';
import { NotificacionesProvider } from './components/context/NotificacionesContext.jsx';
import EditarProducto from "./components/editarProducto/editarProducto.jsx";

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
          <NotificacionesProvider>
          <CarritoProvider>
            <div className="App">
              <Routes>
                {/* Públicas */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* Protegidas */}
                <Route path="/" element={<Layout />}>
                  <Route index element={
                    <ProtectedRoute>
                      <HomePage />
                    </ProtectedRoute>
                  } />
                  <Route path="/crear-producto" element={
                    <ProtectedRoute> 
                      <CrearProducto />
                    </ProtectedRoute>} />
                  
                  <Route path="productos" element={
                    <ProtectedRoute>
                      <HomePage />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="historial/:id" element={
                    <ProtectedRoute>
                      <Historial />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="perfil/:userId" element={
                    <ProtectedRoute>
                      <MiPerfil />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="productos/:id" element={
                    <ProtectedRoute>
                      <ProductoDetail />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="carrito" element={
                    <ProtectedRoute>
                      <Carrito />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="informacion/:seccion" element={
                    <ProtectedRoute>
                      <Informacion />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="checkout" element={
                    <ProtectedRoute>
                      <Checkout/>
                    </ProtectedRoute>} 
                    />

                  <Route path="productos/:id/editar" element={
                    <ProtectedRoute>
                      <EditarProducto/>
                    </ProtectedRoute>} 
                    />

                  <Route path="*" element={<NotFoundPage />} />  

                  <Route path="notificaciones" element={
                    <ProtectedRoute>
                      <ListaNotificaciones />
                    </ProtectedRoute>
                  } />
                </Route>
              </Routes>
            </div>
          </CarritoProvider>
          </NotificacionesProvider>
        </SessionContextProvider>  
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;