
import './App.css';

import Historial from './components/Historial.jsx';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Layout envuelve todas las rutas */}
          <Route path="/" element={<Layout />}>
            <Route index element={<div>Pagina de productos</div>} />
            <Route path="historial/:id" element={<Historial />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
