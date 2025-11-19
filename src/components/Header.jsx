import React from 'react';
import logoAmora from '../assets/logo-amora.png';

const Header = () => (
  <header className="landing-header">
    <img src={logoAmora} alt="Logo Amora Project" className="logo-amora" />
    <h1>Amora Project</h1>
    <p>Bienvenido a Amora Project, tu tienda de coleccionables donde Labubus es el protagonista, pero encontrarás mucho más.</p>
    <nav>
      <a href="#productos">Productos</a>
      <a href="#nosotros">Nosotros</a>
      <a href="#contacto">Contacto</a>
    </nav>
  </header>
);

export default Header;
