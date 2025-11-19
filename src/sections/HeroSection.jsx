import React from 'react';
import logoAmora from '../assets/logo-amora.png';
import personaAmora from '../assets/persona_con_playera_amora.png';


import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="hero-section">
      <div className="hero-header-bar">
        <div className="hero-header-left">
          <img src={logoAmora} alt="Logo Amora Project" className="hero-logo" />
          <span className="hero-title">Amora Project</span>
        </div>
        <nav className="hero-nav">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Sobre Nosotros</a>
          <a href="#catalogo">Catalogo</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </div>
      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-text">
            <h4>Colecciona con estilo</h4>
            <h1>Labubus exclusivos<br/>para fans de verdad</h1>
            <p>
              Explora nuestra tienda online y encuentra las figuras que completarán tu colección. Envíos seguros, atención confiable y productos totalmente originales.
            </p>
            <button className="hero-btn" onClick={() => navigate('/login')}>
              Iniciar Sesion <span className="arrow">→</span>
            </button>
          </div>
        </div>
        <div className="hero-right">
          <img src={personaAmora} alt="Amora Project" className="hero-img" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
