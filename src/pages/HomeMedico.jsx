// src/pages/HomeMedico.jsx
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import useTurnos from "../hooks/useTurnos"; 
import "../styles/turnos.css"; // Usa los estilos globales

export default function HomeMedico() {
  const { user, logoutUser } = useAuth();
  // Reutilizamos hooks existentes
  const { obtenerTurnosDelMedico, cancelarTurno } = useTurnos();
  
  const [misPacientes, setMisPacientes] = useState([]);

  // Cargar agenda
  const cargarAgenda = () => {
    if (user) {
      // Obtenemos los turnos donde el médico soy YO
      const turnos = obtenerTurnosDelMedico(user.id);
      // Los ordenamos por hora para que sea una agenda real
      turnos.sort((a, b) => a.horario.localeCompare(b.horario));
      setMisPacientes(turnos);
    }
  };

  useEffect(() => {
    cargarAgenda();
  }, [user]);

  // Acción: Dar por finalizada la consulta
  const finalizarConsulta = (turnoId, pacienteNombre) => {
    if(window.confirm(`¿Confirmar que atendiste a ${pacienteNombre}? \nEl turno se archivará.`)) {
        cancelarTurno(turnoId); // En un sistema real se movería a "historial", aquí lo borramos de la agenda
        cargarAgenda();
    }
  };

  return (
    <div className="dashboard-container">
      {/* HEADER MÉDICO (Color Azul Profundo para diferenciar del paciente) */}
      <header className="dashboard-header" style={{background: '#1e3a8a'}}> 
        <div className="header-content">
          <h1 style={{margin:0}}>Consultorio Digital</h1>
          <div className="user-info-header">
             <span>{user.nombre}</span>
             <span style={{background:'rgba(255,255,255,0.2)', padding:'2px 8px', borderRadius:'4px', fontSize:'0.8rem'}}>
                Mat: {user.matricula}
             </span>
             <button onClick={logoutUser} className="btn-logout">Salir</button>
          </div>
        </div>
      </header>

      <div className="contenedor" style={{maxWidth:'1000px'}}>
        
        {/* RESUMEN DEL DÍA */}
        <div style={{display:'flex', gap:'20px', marginBottom:'2rem'}}>
            <div style={{background:'white', padding:'1.5rem', borderRadius:'8px', flex:1, boxShadow:'0 2px 5px rgba(0,0,0,0.05)', borderLeft:'5px solid #1e3a8a'}}>
                <h3 style={{margin:0, color:'#666', fontSize:'0.9rem'}}>PACIENTES HOY</h3>
                <div style={{fontSize:'2.5rem', fontWeight:'bold', color:'#1e3a8a'}}>{misPacientes.length}</div>
            </div>
            <div style={{background:'white', padding:'1.5rem', borderRadius:'8px', flex:1, boxShadow:'0 2px 5px rgba(0,0,0,0.05)', borderLeft:'5px solid #00d3a6'}}>
                <h3 style={{margin:0, color:'#666', fontSize:'0.9rem'}}>PRÓXIMO TURNO</h3>
                <div style={{fontSize:'1.5rem', fontWeight:'bold', color:'#333', marginTop:'10px'}}>
                    {misPacientes.length > 0 ? misPacientes[0].horario + " hs" : "--:--"}
                </div>
            </div>
        </div>

        <h2 style={{color:'#111827'}}>Agenda del Día</h2>

        {misPacientes.length === 0 ? (
          <div style={{background:'white', padding:'3rem', borderRadius:'8px', textAlign:'center', color:'#666'}}>
            <div style={{fontSize:'3rem', marginBottom:'1rem'}}>☕</div>
            <p>No tienes pacientes agendados para hoy.</p>
            <p style={{fontSize:'0.9rem'}}>Tu perfil ya aparece visible en la búsqueda de pacientes.</p>
          </div>
        ) : (
          /* TABLA DE PACIENTES (Estilo Agenda) */
          <div style={{background:'white', borderRadius:'8px', overflow:'hidden', boxShadow:'0 2px 10px rgba(0,0,0,0.05)'}}>
            {misPacientes.map((turno) => (
              <div key={turno.id} style={{
                  display:'flex', 
                  alignItems:'center', 
                  padding:'1.5rem', 
                  borderBottom:'1px solid #f3f4f6',
                  gap:'20px'
              }}>
                {/* HORA */}
                <div style={{
                    background:'#eff6ff', color:'#1e3a8a', padding:'10px 15px', 
                    borderRadius:'8px', fontWeight:'bold', fontSize:'1.2rem', minWidth:'80px', textAlign:'center'
                }}>
                    {turno.horario}
                </div>

                {/* DATOS PACIENTE */}
                <div style={{flex:1}}>
                    <h3 style={{margin:'0 0 5px 0', color:'#111827'}}>{turno.paciente.nombre}</h3>
                    <div style={{color:'#666', fontSize:'0.9rem'}}>📧 {turno.paciente.email}</div>
                </div>

                {/* ACCIONES */}
                <button 
                    onClick={() => finalizarConsulta(turno.id, turno.paciente.nombre)}
                    style={{
                        background:'#059669', color:'white', border:'none', 
                        padding:'10px 20px', borderRadius:'6px', cursor:'pointer', fontWeight:'bold',
                        display:'flex', alignItems:'center', gap:'5px'
                    }}
                >
                    ✅ Atendido
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}