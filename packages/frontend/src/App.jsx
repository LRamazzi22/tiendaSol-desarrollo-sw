
import './App.css';

import Historial from './components/Historial.jsx';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import React from 'react';
import ProductoCard from './components/productoCard/productoCard';
import ProductoSkeleton from './components/productoSkeleton/productoSkeleton'
import HomePage from './components/homePage/homePage.jsx';
import MiPerfil from "./components/MiPerfil";
import ProductoDetail from './productoDetail/ProductoDetail.jsx';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const theme = createTheme({
  palette: {
    mode: 'light', // Puedes cambiarlo a 'dark' si quieres
  },
});


function App() {
return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> 
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="productos" element={<HomePage />} />
              <Route path="historial/:id" element={<Historial />} />
              <Route path="perfil/:userId" element={<MiPerfil />} />
              <Route path="productos/:id" element={<ProductoDetail />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}

export default App;

