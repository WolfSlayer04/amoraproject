import React from "react";
import Productos from "./Productos";
import Footer from "../components/Footer";
import logoAmora from "../assets/logo-amora.png";

const Home = () => (
  <div className="landing-container fade-in">
    <header className="home-header">
      <img src={logoAmora} alt="Logo Amora Project" className="home-logo" />
      <span className="home-title">Amora Project Tienda</span>
    </header>
    <div className="home-welcome">
      <h2>¡Bienvenido a la tienda exclusiva de Amora Project!</h2>
      <p>Descubre productos únicos, ofertas y novedades para coleccionistas y fans.</p>
    </div>
    <Productos />
    <Footer />
  </div>
);

export default Home;
