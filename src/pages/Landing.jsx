// src/pages/Landing.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../styles/landing.css"; // Importamos los estilos nuevos

// Asegúrate de que tu logo esté en esta ruta
import logoImg from "../assets/img/logo.png"; 

export default function Landing() {
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();
  const [busqueda, setBusqueda] = useState("");

  const handleBuscar = () => {
    if (!busqueda.trim()) {
      if (user) navigate("/seleccionar-medico");
      else navigate("/login");
      return;
    }
    navigate(`/seleccionar-medico?q=${encodeURIComponent(busqueda.trim())}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleBuscar();
  };

  return (
    <div className="landing-page">
      <nav className="landing-nav">
        
        {/* LOGO + MARCA EN MAYÚSCULAS */}
        <div className="logo-container" onClick={() => navigate("/")} style={{cursor:'pointer'}}>
            <img 
                src={logoImg} 
                alt="Logo Vitalis" 
                style={{
                    width: '50px',     // Un poquito más grande el logo
                    height: '50px',    
                    objectFit: 'contain',
                    background: 'white', 
                    borderRadius: '50%',
                    padding: '6px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }} 
            />
            {/* El estilo de mayúsculas y tamaño está en el CSS (.brand-name) */}
            <span className="brand-name">VITALIS</span>
        </div>

        <div className="menu-items">
          {user ? (
            <>
              <span className="user-welcome">Hola, {user.nombre.split(" ")[0]}</span>
              <button onClick={() => navigate(user.rol === 'medico' ? '/medico' : '/paciente')} className="btn-nav">Mi Panel</button>
              <button onClick={logoutUser} className="btn-nav outline">Salir</button>
            </>
          ) : (
            <>
              <button onClick={() => navigate("/login")} className="btn-nav outline">Iniciar sesión</button>
              <button onClick={() => navigate("/register")} className="btn-nav solid">Registrarse</button>
            </>
          )}
        </div>
      </nav>

      <header className="hero-section">
        <div className="hero-content">
          <h1>Tu salud en las mejores manos</h1>
          <p>Conectamos pacientes con los mejores especialistas al instante.</p>

          <div className="search-box">
            <div className="search-label">
                Busque a su especialista aquí:
            </div>
            
            <div className="search-inputs">
              <input 
                type="text" 
                placeholder="Especialidad o nombre del médico" 
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button className="btn-search" onClick={handleBuscar}>
                🔍 Buscar
              </button>
            </div>
          </div>
        </div>
      </header>

      <section className="info-section">
        <div className="feature">
            <div className="feature-icon">💊</div>
            <h3>Buscá</h3>
            <p>Encontrá al especialista cerca de ti.</p>
        </div>
        <div className="feature">
            <div className="feature-icon">📅</div>
            <h3>Elegí</h3>
            <p>Seleccioná el horario que mejor te convenga.</p>
        </div>
        <div className="feature">
            <div className="feature-icon">✅</div>
            <h3>Reservá</h3>
            <p>Confirmá tu turno al instante.</p>
        </div>
      </section>
    </div>
  );
}
