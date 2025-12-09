// Servicio para manejar información adicional del paciente

const PACIENTES_KEY = "pacientes_data";

export function getPacientes() {
  return JSON.parse(localStorage.getItem(PACIENTES_KEY)) || [];
}

export function guardarPaciente(paciente) {
  const pacientes = getPacientes();

  // Evito duplicados por email
  const existe = pacientes.some(p => p.email === paciente.email);
  if (!existe) {
    pacientes.push(paciente);
    localStorage.setItem(PACIENTES_KEY, JSON.stringify(pacientes));
  }
}

export function buscarPaciente(email) {
  const pacientes = getPacientes();
  return pacientes.find(p => p.email === email);
}
