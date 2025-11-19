import React from 'react';

const Nosotros = () => (
  <section id="nosotros" className="nosotros-section">
    <div className="nosotros-container">
      <div className="nosotros-content">
        <div className="nosotros-text">
          <h2>Sobre Nosotros</h2>
          <p className="nosotros-intro">
            En <span className="highlight">Amora Project</span> creemos que cada coleccionable cuenta una historia y conecta personas.
          </p>
          <div className="nosotros-mission">
            <h3>Nuestra Misión</h3>
            <p>
              Ofrecer productos únicos y originales, como Labubus, y expandir el mundo de los coleccionables con creatividad y calidad. Nos apasiona crear comunidad y compartir la emoción de coleccionar.
            </p>
          </div>
          <div className="nosotros-vision">
            <h3>Nuestra Visión</h3>
            <p>
              Ser la comunidad líder de coleccionistas, donde cada pieza tiene un significado especial y cada persona encuentra su pasión por coleccionar.
            </p>
          </div>
          <div className="nosotros-cta">
            <p className="nosotros-invitation">¡Únete a nosotros y vive la experiencia Amora Project!</p>
            <button className="nosotros-btn">Conoce Más</button>
          </div>
        </div>
        <div className="nosotros-stats">
          <div className="stat-card">
            <div className="stat-number">500+</div>
            <div className="stat-label">Productos Únicos</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Clientes Satisfechos</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">50+</div>
            <div className="stat-label">Colecciones Especiales</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Nosotros;
