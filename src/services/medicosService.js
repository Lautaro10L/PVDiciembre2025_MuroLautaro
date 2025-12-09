// src/services/medicosService.js
const KEY = "medicos_sistema";

// Lista BASE (solo se carga si no hay nada guardado)
const MEDICOS_BASE = [
  { id: "1", nombre: "Dr. Juan Pérez", especialidad: "Cardiología", matricula: "MP-1001" },
  { id: "2", nombre: "Dra. Laura Gómez", especialidad: "Dermatología", matricula: "MP-1002" },
  { id: "3", nombre: "Dr. Martín Chávez", especialidad: "Pediatría", matricula: "MP-1003" },
  { id: "4", nombre: "Dra. Ana Martínez", especialidad: "Odontología", matricula: "MP-2050" },
  { id: "5", nombre: "Dr. Carlos Ruiz", especialidad: "Traumatología", matricula: "MP-3021" },
  { id: "6", nombre: "Dra. Sofía López", especialidad: "Ginecología", matricula: "MP-4100" },
  { id: "7", nombre: "Dr. Miguel Ángel Torres", especialidad: "Oftalmología", matricula: "MP-5500" },
  { id: "8", nombre: "Dra. Lucía Fernández", especialidad: "Nutrición", matricula: "MP-6010" },
  { id: "9", nombre: "Dr. Roberto Díaz", especialidad: "Clínica Médica", matricula: "MP-7020" },
  { id: "10", nombre: "Dra. Valentina Hoz", especialidad: "Odontología", matricula: "MP-2055" }
];

// Inicializa médicos
export function inicializarMedicos() {
  const existentes = localStorage.getItem(KEY);
  if (!existentes) {
    localStorage.setItem(KEY, JSON.stringify(MEDICOS_BASE));
  }
}

// Devuelve la lista de médicos (pública)
export function getMedicos() {
  const data = localStorage.getItem(KEY);
  if (!data) {
    localStorage.setItem(KEY, JSON.stringify(MEDICOS_BASE));
    return MEDICOS_BASE;
  }
  return JSON.parse(data);
}

// Obtener médico por ID
export function getMedicoById(id) {
  const medicos = getMedicos();
  return medicos.find(m => m.id === id);
}

// --- ESTA ES LA FUNCIÓN CLAVE QUE FALTABA O FALLABA ---
export function agregarMedicoNuevo(datosUsuario) {
  const medicos = getMedicos();
  
  // Evitamos duplicados
  if (medicos.some(m => m.id === datosUsuario.id)) return;

  const nuevoMedico = {
    id: datosUsuario.id,
    nombre: datosUsuario.nombre, // Ya viene con el "Dr." si lo pusimos en el registro
    especialidad: datosUsuario.especialidad,
    matricula: datosUsuario.matricula
  };

  medicos.push(nuevoMedico);
  
  // GUARDAMOS EN LOCALSTORAGE PARA QUE LAUTARO LO VEA
  localStorage.setItem(KEY, JSON.stringify(medicos));
}