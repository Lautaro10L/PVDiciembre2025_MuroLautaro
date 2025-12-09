// src/pages/HomePaciente.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useTurnos from "../hooks/useTurnos";
import { generarComprobante } from "../utils/pdfGenerator"; // <--- IMPORTAMOS LA UTILIDAD

export default function HomePaciente() {
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();
  const { obtenerTodos, cancelarTurno } = useTurnos();
  const [misTurnos, setMisTurnos] = useState([]);

  const cargarMisTurnos = () => {
    const todos = obtenerTodos();
    if (user) {
      const propios = todos.filter(t => t.paciente.id === user.id);
      setMisTurnos(propios);
    }
  };

  useEffect(() => {
    cargarMisTurnos();
  }, [user, obtenerTodos]);

  const handleCancelar = (id) => {
    if (window.confirm("¿Estás seguro que deseas cancelar este turno?")) {
      cancelarTurno(id); 
      cargarMisTurnos(); 
    }
  };

  const irAlInicio = () => {
    window.location.href = "/";
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button onClick={irAlInicio} className="btn-atras">⬅</button>
            <h1 style={{margin: 0}}>Mi Panel de Salud</h1>
          </div>
          <div className="user-info-header">
             <span>Hola, {user.nombre}</span>
             <button onClick={logoutUser} className="btn-logout">Cerrar Sesión</button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <aside className="profile-card">
          <div style={{fontSize:'3rem', textAlign:'center', marginBottom:'10px'}}>👤</div>
          <h2>Mis Datos</h2>
          <div className="data-row"><strong>Email:</strong> <span>{user.email}</span></div>
          <div className="data-row"><strong>DNI:</strong> <span>{user.dni || "No registrado"}</span></div>
          <div className="data-row"><strong>Teléfono:</strong> <span>{user.telefono || "No registrado"}</span></div>
          <div className="data-row"><strong>Obra Social:</strong> <span>{user.obraSocial || "Particular"}</span></div>
        </aside>

        <section>
          <h2 style={{color:'#333', marginTop:0}}>📅 Mis Turnos Programados</h2>
          
          {misTurnos.length === 0 ? (
            <div style={{background:'white', padding:'2rem', borderRadius:'8px', textAlign:'center', boxShadow:'0 2px 5px rgba(0,0,0,0.05)'}}>
              <p style={{color:'#666', margin:0, fontSize: '1.1rem'}}>No tienes turnos agendados por el momento.</p>
            </div>
          ) : (
            <div className="grid-turnos">
              {misTurnos.map((turno) => (
                <div key={turno.id} className="turno-card-dashboard">
                  <div className="turno-header">
                    <span>🕒 {turno.horario} hs</span>
                    <span className="turno-status">Confirmado</span>
                  </div>
                  
                  <div style={{marginBottom:'1rem'}}>
                    <h3 style={{margin:'0 0 5px 0', color:'#111827'}}>{turno.medico.nombre}</h3>
                    <div style={{color:'#2563eb', fontWeight:'bold', fontSize:'0.9rem', textTransform:'uppercase'}}>{turno.medico.especialidad}</div>
                    <div style={{color:'#9ca3af', fontSize:'0.85rem'}}>Mat: {turno.medico.matricula}</div>
                  </div>

                  {/* ACCIONES DEL TURNO */}
                  <div style={{display:'flex', gap:'10px'}}>
                    {/* Botón Descargar PDF */}
                    <button 
                        onClick={() => generarComprobante(turno)}
                        className="btn-descargar-pdf"
                        title="Descargar Comprobante"
                    >
                        📄 Comprobante
                    </button>

                    {/* Botón Cancelar */}
                    <button 
                        onClick={() => handleCancelar(turno.id)} 
                        className="btn-cancelar-turno"
                    >
                        ✖ Cancelar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}