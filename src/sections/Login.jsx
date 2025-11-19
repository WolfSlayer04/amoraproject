import React from "react";
import logoAmora from "../assets/logo-amora.png";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/home");
  };
  return (
    <section className="login-section">
      <div className="login-bg" />
      <div className="login-center">
        <div className="login-card">
          <div className="login-logo-title">
            <img src={logoAmora} alt="Logo Amora Project" className="login-logo" />
            <span className="login-brand">Amora Project</span>
          </div>
          <h2 className="login-title">Iniciar Sesión</h2>
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-group">
              <label htmlFor="email">Correo electrónico</label>
              <input id="email" type="email" placeholder="tu@email.com" required />
            </div>
            <div className="login-group">
              <label htmlFor="password">Contraseña</label>
              <input id="password" type="password" placeholder="Contraseña" required />
            </div>
            <button type="submit" className="login-btn">Entrar</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;
