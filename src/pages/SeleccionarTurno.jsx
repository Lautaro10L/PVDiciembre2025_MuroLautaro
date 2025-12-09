import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useTurnos from "../hooks/useTurnos";
import useAuth from "../hooks/useAuth";
import useMedicos from "../hooks/useMedicos";

export default function SeleccionarTurno() {
  const { horarios, cargarHorarios, crearTurno } = useTurnos();
  const { user } = useAuth();
  const { getMedicoById } = useMedicos();

  const location = useLocation();
  const navigate = useNavigate(); // Lo dejamos por si acaso, aunque usaremos window

  const [modalAbierto, setModalAbierto] = useState(false);
  const [horarioElegido, setHorarioElegido] = useState(null);

  // Recuperar Médico
  let medico = location.state?.medico;
  if (!medico) {
    const params = new URLSearchParams(location.search);
    const medicoId = params.get("medico");
    if (medicoId) medico = getMedicoById(medicoId);
  }

  useEffect(() => {
    if (!medico) navigate("/seleccionar-medico");
    else cargarHorarios(medico.id);
  }, [medico]);

  const iniciarReserva = (horario) => {
    if (!user) { navigate("/login"); return; }
    setHorarioElegido(horario);
    setModalAbierto(true);
  };

  const confirmarReserva = () => {
    // 1. Crear el turno
    const nuevoTurno = {
      id: Date.now().toString(),
      paciente: { id: user.id, nombre: user.nombre, email: user.email },
      medico,
      horario: horarioElegido,
    };

    // 2. Guardar en todas partes
    crearTurno(nuevoTurno);
    localStorage.setItem("turno_confirmado", JSON.stringify(nuevoTurno));

    // 3. SOLUCIÓN NUCLEAR: Forzamos la carga de la página.
    // Esto es igual a que el usuario navegue y recargue al mismo tiempo.
    // Garantiza que los datos se lean correctamente.
    window.location.href = "/confirmacion-turno";
  };

  const cancelarReserva = () => {
    setModalAbierto(false);
    setHorarioElegido(null);
  };

  if (!medico) return null;

  return (
    <div className="contenedor">
      {/* HEADER MÉDICO */}
      <div style={{
          background:'white', padding:'1.5rem', borderRadius:'10px', 
          display:'flex', alignItems:'center', gap:'1rem', 
          boxShadow:'0 2px 5px rgba(0,0,0,0.05)', marginBottom: '2rem'
      }}>
        <div style={{fontSize:'2.5rem', background:'#f3f4f6', width:'60px', height:'60px', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center'}}>👨‍⚕️</div>
        <div>
           <h2 style={{margin:0, fontSize:'1.2rem'}}>Dr. {medico.nombre}</h2>
           <span style={{
               background:'#00d3a6', color:'white', padding:'4px 10px', 
               borderRadius:'20px', fontSize:'0.8rem', fontWeight:'bold', 
               marginTop:'5px', display:'inline-block'
           }}>
             {medico.especialidad}
           </span>
        </div>
      </div>

      <h3>Seleccione un horario:</h3>

      {/* GRILLA */}
      <div className="grid-horarios">
        {horarios.map((h) => (
          <button
            key={h}
            onClick={() => iniciarReserva(h)}
            className={`btn-horario ${horarioElegido === h ? "seleccionado" : ""}`}
          >
            {h}
          </button>
        ))}
      </div>

      {/* MODAL */}
      {modalAbierto && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{marginTop:0}}>¿Confirmar Turno?</h3>
            <p style={{fontSize:'1.1rem', color:'#555', margin:'20px 0'}}>
              Con <strong>{medico.nombre}</strong> <br/> 
              a las <strong style={{color:'#2563eb', fontSize:'1.3rem'}}>{horarioElegido} hs</strong>
            </p>
            <div style={{display:'flex', gap:'10px', justifyContent:'center'}}>
              <button onClick={cancelarReserva} className="btn-cancelar">Cancelar</button>
              <button onClick={confirmarReserva} className="btn-confirmar">✅ Confirmar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}