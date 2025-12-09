// turnosService.js
// CORREGIDO: Se agregó la exportación de obtenerTurnosDelMedico

const TURNOS_KEY = "turnos_registrados";

// Genero horarios de un solo día (mañana)
const HORARIOS = [
  "08:00", "08:30",
  "09:00", "09:30",
  "10:00", "10:30",
  "11:00", "11:30"
];

// Obtener todos los turnos
export function getTurnos() {
  return JSON.parse(localStorage.getItem(TURNOS_KEY)) || [];
}

// Guardar array de turnos
function saveTurnos(turnos) {
  localStorage.setItem(TURNOS_KEY, JSON.stringify(turnos));
}

// Ver si un horario está reservado
export function estaReservado(medicoId, horario) {
  const turnos = getTurnos();
  // Comparamos IDs como strings para evitar errores de tipo
  return turnos.some(
    t => t.medico.id.toString() === medicoId.toString() && t.horario === horario
  );
}

// Devuelve horarios disponibles
export function getHorariosDisponibles(medicoId) {
  return HORARIOS.filter(h => !estaReservado(medicoId, h));
}

// Registrar un turno nuevo
export function registrarTurno(turnoData) {
  const turnos = getTurnos();
  turnos.push(turnoData);
  saveTurnos(turnos);
}

// Obtener turno por ID
export function getTurnoById(id) {
  const turnos = getTurnos();
  return turnos.find(t => t.id === id);
}

//Filtrar turnos por médico
export function obtenerTurnosDelMedico(medicoId) {
    const turnos = getTurnos();
    return turnos.filter(t => t.medico && t.medico.id.toString() === medicoId.toString());
}


// Eliminar un turno por ID
export function eliminarTurno(id) {
  const turnos = getTurnos();
  // Filtramos: Dejamos todos MENOS el que tiene ese ID
  const actualizados = turnos.filter(t => t.id !== id);
  saveTurnos(actualizados);
}
