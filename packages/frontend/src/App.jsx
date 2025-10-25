
import './App.css';

import Historial from './components/Historial.jsx';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import React from 'react';
import ProductoCard from './components/productoCard/productoCard';
import ProductoSkeleton from './components/productoSkeleton/productoSkeleton'
import HomePage from './components/homePage/homePage.jsx';
import MiPerfil from "./components/MiPerfil";



function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Layout envuelve todas las rutas */}
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="productos" element={<HomePage />} />
            <Route path="historial/:id" element={<Historial />} />
            <Route path="perfil/:userId" element={<MiPerfil />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}


export default App;

