// src/pages/SeleccionarMedico.jsx
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import useMedicos from "../hooks/useMedicos";
import "../styles/turnos.css"; 

export default function SeleccionarMedico() {
  const { medicos } = useMedicos();
  const navigate = useNavigate();
  const location = useLocation();
  const [filtrados, setFiltrados] = useState([]);
  const [busquedaActiva, setBusquedaActiva] = useState("");

  const normalizarTexto = (texto) => {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const busqueda = params.get("q");

    if (busqueda) {
      setBusquedaActiva(busqueda);
      const termino = normalizarTexto(busqueda);
      const resultado = medicos.filter((m) => {
        const nombreNorm = normalizarTexto(m.nombre);
        const especialidadNorm = normalizarTexto(m.especialidad);
        return nombreNorm.includes(termino) || especialidadNorm.includes(termino);
      });
      setFiltrados(resultado);
    } else {
      setBusquedaActiva("");
      setFiltrados(medicos);
    }
  }, [location.search, medicos]);

  // Renderizamos la tarjeta usando SOLO clases CSS
  const renderMedicoCard = (m) => (
    <button
      key={m.id}
      onClick={() => navigate(`/seleccionar-turno?medico=${m.id}`)}
      className="card-medico"
    >
      <div className="card-avatar">👨‍⚕️</div>
      <div className="card-nombre">{m.nombre}</div>
      <div className="card-especialidad">{m.especialidad}</div>
      <div className="card-matricula">Matrícula: {m.matricula}</div>
    </button>
  );

  return (
    <div className="contenedor">
      {/* Header con botón limpiar */}
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h2>Seleccione un Profesional</h2>
        {busquedaActiva && (
           <button 
             onClick={() => navigate("/seleccionar-medico")} 
             style={{
               padding: '8px 16px', background: '#fee2e2', color: '#991b1b', 
               border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold'
             }}
           >
             ✖ Limpiar búsqueda
           </button>
        )}
      </div>

      {busquedaActiva && filtrados.length === 0 ? (
        // --- CASO: NO HAY RESULTADOS ---
        <div className="no-results-container">
          <div className="no-results-box">
            <div style={{fontSize: '3rem', marginBottom: '0.5rem'}}>🤷‍♂️</div>
            <h3 style={{margin: '0 0 0.5rem 0', color: '#9a3412'}}>
              No encontramos especialistas para "{busquedaActiva}"
            </h3>
            <p style={{color: '#4b5563'}}>
              Aquí tienes otros profesionales disponibles:
            </p>
          </div>
          
          {/* Aquí reutilizamos la grilla para mostrar TODOS */}
          <h3 style={{marginBottom: '1rem'}}>Nuestros especialistas destacados:</h3>
          <div className="lista-medicos">
            {medicos.map(renderMedicoCard)}
          </div>
        </div>
      ) : (
        // --- CASO: LISTA NORMAL ---
        <div className="lista-medicos">
           {filtrados.map(renderMedicoCard)}
        </div>
      )}
    </div>
  );
}