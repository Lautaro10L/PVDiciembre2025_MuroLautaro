// src/pages/ConfirmacionTurno.jsx
import { useNavigate } from "react-router-dom";
import { generarComprobante } from "../utils/pdfGenerator"; // <--- IMPORTANTE
import "../styles/turnos.css"; 

export default function ConfirmacionTurno() {
  const navigate = useNavigate();

  // Lectura directa (gracias a la navegación forzada anterior)
  const turno = JSON.parse(localStorage.getItem("turno_confirmado"));

  if (!turno) {
    return (
        <div className="contenedor-centrado">
            <div className="card-exito" style={{borderColor: 'red'}}>
                <h2>⚠️ Error</h2>
                <p>No se encontraron los datos.</p>
                <button onClick={() => navigate("/")} className="btn-ticket-secondary">Volver al Inicio</button>
            </div>
        </div>
    );
  }

  return (
    <div className="contenedor-centrado">
      <div className="ticket-exito">
        <div className="ticket-header">
            <div className="icon-check">✓</div>
            <h1>¡Reserva Exitosa!</h1>
            <p>Tu turno ha sido confirmado.</p>
        </div>

        <div className="ticket-body">
            <div className="dato-fila">
                <span className="label">Profesional</span>
                <span className="valor">{turno.medico.nombre}</span>
            </div>
            <div className="dato-fila">
                <span className="label">Especialidad</span>
                <span className="valor highlight">{turno.medico.especialidad}</span>
            </div>
            <div className="divisor-ticket"></div>
            <div className="dato-fila grande">
                <span className="label">Horario</span>
                <span className="valor hora">{turno.horario} hs</span>
            </div>
            <div className="dato-fila">
                <span className="label">Paciente</span>
                <span className="valor">{turno.paciente.nombre}</span>
            </div>
        </div>

        <div className="ticket-footer">
            {/* BOTÓN DESCARGAR (NUEVO) */}
            <button 
                onClick={() => generarComprobante(turno)} 
                className="btn-ticket-download"
            >
                ⬇ Descargar Comprobante PDF
            </button>

            <button onClick={() => navigate("/paciente")} className="btn-ticket-primary">
                Ver en mi Panel
            </button>
            <button onClick={() => navigate("/")} className="btn-ticket-secondary">
                Volver al Inicio
            </button>
        </div>
      </div>
    </div>
  );
}