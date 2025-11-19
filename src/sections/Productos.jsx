
import React from 'react';
import labubu1 from '../assets/labubu_1.jpg';
import labubu2 from '../assets/labubu_2.jpg';
import playeraAmora from '../assets/persona_con_playera_amora.png';
import { useNavigate } from 'react-router-dom';

const Productos = () => {
  const navigate = useNavigate();
  return (
    <section id="productos" className="productos-section">
      <div className="productos-container">
        <h2>Nuestro Catálogo</h2>
        <p className="productos-subtitle">Descubre nuestra colección exclusiva de Labubus y productos únicos</p>
        <div className="productos-grid">
          <div className="producto-card">
            <div className="producto-image-container">
              <span className="badge badge-nuevo">Nuevo</span>
              <img src={labubu1} alt="Labubu 1" />
              <div className="producto-overlay">
                <button className="producto-btn" onClick={() => navigate('/login')}>Ver Detalles</button>
              </div>
            </div>
            <div className="producto-info">
              <h3>Labubus Original</h3>
              <p>El coleccionable favorito, único y original que conquistó el mundo.</p>
              <span className="producto-precio">$299 MXN</span>
            </div>
          </div>
          <div className="producto-card">
            <div className="producto-image-container">
              <span className="badge badge-oferta">Oferta</span>
              <img src={labubu2} alt="Labubu 2" />
              <div className="producto-overlay">
                <button className="producto-btn" onClick={() => navigate('/login')}>Ver Detalles</button>
              </div>
            </div>
            <div className="producto-info">
              <h3>Labubus Edición Especial</h3>
              <p>Versiones exclusivas y limitadas de Labubus para coleccionistas.</p>
              <span className="producto-precio">$399 MXN</span>
            </div>
          </div>
          <div className="producto-card">
            <div className="producto-image-container">
              <img src={playeraAmora} alt="Playera Amora" />
              <div className="producto-overlay">
                <button className="producto-btn" onClick={() => navigate('/login')}>Ver Detalles</button>
              </div>
            </div>
            <div className="producto-info">
              <h3>Playera Amora Project</h3>
              <p>Accesorios y ropa exclusiva para fans de Amora Project.</p>
              <span className="producto-precio">$199 MXN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Productos;
