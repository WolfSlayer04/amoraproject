

import './styles/landing.css';

import HeroSection from './sections/HeroSection';
import Footer from './components/Footer';
import Productos from './sections/Productos';
import Nosotros from './sections/Nosotros';
import Contacto from './sections/Contacto';
import Login from './sections/Login';
import Home from './sections/Home';
import Landing from './sections/Landing';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
