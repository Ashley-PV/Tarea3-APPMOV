import logo from './logo.svg';
import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Sumadora from './pages/Sumadora';
import Traductor from './pages/Traductor';
import Multiplicar from './pages/Multiplicar';
import Experiencia from './pages/Experiencia';

const App = () => {
  return (
    <Router>
      <div style={{ display: 'flex'}}>
     
      {/* Menu lateral */}
      <nav style={{ width: '200px', background: '#eee', padding: '20px'}}>
        <ul style={{ listStyle: 'none', padding: 0}}>
          <li><Link to="/">Página Inicial</Link></li>
          <li><Link to="/sumadora">Sumadora</Link></li>
          <li><Link to="/traductor">Traductor</Link></li>
          <li><Link to="/multiplicar">Tabla de Multiplicar</Link></li>
          <li><Link to="/experiencia">Experiencia Personal</Link></li>

        </ul>
      </nav>

      {/* Contenido principal */}
      <main style={{ flex: 1, padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sumadora" element={<Sumadora />} />
          <Route path="/traductor" element={<Traductor />} />
          <Route path="/multiplicar" element={<Multiplicar />} />
          <Route path="/experiencia" element={<Experiencia />} />
        </Routes>
      </main>
    </div>
    </Router>
  );
};

export default App;
