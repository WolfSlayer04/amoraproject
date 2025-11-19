import React from 'react';

const Contacto = () => (
  <section id="contacto" className="contacto-section">
    <div className="contacto-container">
      <div className="contacto-header">
        <h2>Ponte en Contacto</h2>
        <p className="contacto-subtitle">¿Tienes dudas, sugerencias o quieres saber más sobre nuestros productos? ¡Escríbenos y te responderemos pronto!</p>
      </div>
      
      <div className="contacto-content">
        <div className="contacto-info">
          <div className="info-card">
            <div className="info-icon">📧</div>
            <div className="info-details">
              <h3>Email</h3>
              <p>contacto@amoraproject.com</p>
              <span>Respuesta en 24 horas</span>
            </div>
          </div>
          
          <div className="info-card">
            <div className="info-icon">📱</div>
            <div className="info-details">
              <h3>WhatsApp</h3>
              <p>+52 55 1234 5678</p>
              <span>Lunes a Sábado 9AM-7PM</span>
            </div>
          </div>
          
          <div className="info-card">
            <div className="info-icon">📍</div>
            <div className="info-details">
              <h3>Ubicación</h3>
              <p>Ciudad de México</p>
              <span>Envíos a toda la República</span>
            </div>
          </div>
          
          <div className="info-card">
            <div className="info-icon">💬</div>
            <div className="info-details">
              <h3>Redes Sociales</h3>
              <p>@AmoraProject</p>
              <span>Síguenos para novedades</span>
            </div>
          </div>
        </div>

        <div className="contacto-form-container">
          <form className="contacto-form">
            <div className="form-group">
              <label htmlFor="nombre">Nombre Completo</label>
              <input id="nombre" type="text" placeholder="Tu nombre completo" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="correo">Correo Electrónico</label>
              <input id="correo" type="email" placeholder="tu.correo@ejemplo.com" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="telefono">Teléfono (Opcional)</label>
              <input id="telefono" type="tel" placeholder="+52 55 1234 5678" />
            </div>
            
            <div className="form-group">
              <label htmlFor="asunto">Asunto</label>
              <select id="asunto" required>
                <option value="">Selecciona un tema</option>
                <option value="producto">Consulta sobre productos</option>
                <option value="pedido">Estado de pedido</option>
                <option value="colaboracion">Colaboración</option>
                <option value="sugerencia">Sugerencia</option>
                <option value="otro">Otro</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea id="mensaje" placeholder="Cuéntanos en qué podemos ayudarte..." required></textarea>
            </div>
            
            <button type="submit" className="contacto-btn">
              <span>Enviar Mensaje</span>
              <div className="btn-arrow">→</div>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

export default Contacto;
