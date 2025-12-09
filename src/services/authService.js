// src/services/authService.js

const USERS_KEY = "usuarios_sistema";
const ACTIVE_USER_KEY = "usuario_activo";

// Obtener todos los usuarios
export function getUsuarios() {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

// OBTENER USUARIO ACTIVO (Para persistencia de sesión)
export function getUsuarioActivo() {
  const active = localStorage.getItem(ACTIVE_USER_KEY);
  return active ? JSON.parse(active) : null;
}

// LOGOUT
export function logout() {
  localStorage.removeItem(ACTIVE_USER_KEY);
}

// LOGIN
export function login(email, password) {
  const usuarios = getUsuarios();
  const usuario = usuarios.find(u => u.email === email && u.password === password);

  if (!usuario) {
    return { ok: false, error: "Credenciales inválidas" };
  }

  // Guardamos al usuario en la sesión activa
  localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(usuario));
  return { ok: true, usuario };
}

// REGISTRO
export function registrarUsuario(nuevoUsuario) {
  const usuarios = getUsuarios();

  // Verifico si el correo ya está registrado
  const existe = usuarios.some(u => u.email === nuevoUsuario.email);
  if (existe) {
    return { ok: false, mensaje: "El correo ya está registrado." };
  }

  // Agregar ID y campos por defecto si faltan
  const usuarioFinal = { 
    ...nuevoUsuario, 
    id: Date.now().toString() 
  }; 

  if (usuarioFinal.rol === "medico") {
    usuarioFinal.especialidad = usuarioFinal.especialidad || "General";
    usuarioFinal.matricula = usuarioFinal.matricula || "Sin matrícula";
    usuarioFinal.horario = "mañana";
  } else {
    // Si es paciente, inicializamos array de turnos vacíos
    usuarioFinal.turnos = [];
  }

  usuarios.push(usuarioFinal);
  localStorage.setItem(USERS_KEY, JSON.stringify(usuarios));

  return { ok: true };
}