// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { agregarMedicoNuevo } from "../services/medicosService"; // <--- IMPORTANTE

import "../styles/login.css";

export default function Register() {
  const [form, setForm] = useState({ nombre: "", email: "", password: "", rol: "paciente" });
  const [pacienteData, setPacienteData] = useState({ dni: "", telefono: "", obraSocial: "" });
  const [medicoData, setMedicoData] = useState({ especialidad: "", matricula: "" });
  const [error, setError] = useState("");

  const { registerUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handlePacienteChange = (e) => setPacienteData({ ...pacienteData, [e.target.name]: e.target.value });
  const handleMedicoChange = (e) => setMedicoData({ ...medicoData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.nombre.trim() || !form.email.trim() || !form.password.trim()) {
      setError("Todos los campos básicos son obligatorios.");
      return;
    }

    // Preparar el objeto del usuario
    const idUnico = Date.now().toString();
    let nuevoUsuario = { ...form, id: idUnico };

    if (form.rol === "paciente") {
      if (!pacienteData.dni.trim() || !pacienteData.telefono.trim()) {
        setError("DNI y teléfono son obligatorios.");
        return;
      }
      nuevoUsuario = { ...nuevoUsuario, ...pacienteData };
    }

    if (form.rol === "medico") {
      if (!medicoData.especialidad.trim() || !medicoData.matricula.trim()) {
        setError("Especialidad y matrícula son obligatorios.");
        return;
      }
      // Le agregamos "Dr." al nombre automáticamente para que quede bien
      if (!nuevoUsuario.nombre.toLowerCase().startsWith('dr')) {
          nuevoUsuario.nombre = `Dr/a. ${nuevoUsuario.nombre}`;
      }
      nuevoUsuario = { ...nuevoUsuario, ...medicoData };
    }

    // 1. REGISTRAR EN SISTEMA DE LOGIN
    const res = await registerUser(nuevoUsuario);
    if (!res.ok) {
      setError(res.mensaje);
      return;
    }

    // 2. SI ES MÉDICO, AGREGARLO A LA LISTA PÚBLICA (Para que Lautaro lo vea)
    if (nuevoUsuario.rol === "medico") {
      agregarMedicoNuevo(nuevoUsuario);
    }

    alert("Usuario registrado con éxito.");
    navigate("/login");
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Registro de Usuario</h2>
      {error && <p className="login-error">{error}</p>}
      
      <form className="login-form" onSubmit={handleSubmit}>
        <label>Nombre completo:</label>
        <input type="text" name="nombre" value={form.nombre} onChange={handleChange} required />

        <label>Correo electrónico:</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />

        <label>Contraseña:</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required />

        <label>Tipo de usuario:</label>
        <select name="rol" value={form.rol} onChange={handleChange}>
          <option value="paciente">Paciente</option>
          <option value="medico">Médico</option>
        </select>

        {form.rol === "paciente" && (
          <>
            <hr /><h4>Datos del Paciente</h4>
            <label>DNI:</label><input type="text" name="dni" value={pacienteData.dni} onChange={handlePacienteChange} />
            <label>Teléfono:</label><input type="text" name="telefono" value={pacienteData.telefono} onChange={handlePacienteChange} />
            <label>Obra Social:</label><input type="text" name="obraSocial" value={pacienteData.obraSocial} onChange={handlePacienteChange} />
          </>
        )}

        {form.rol === "medico" && (
          <>
            <hr /><h4>Datos del Médico</h4>
            <label>Especialidad:</label><input type="text" name="especialidad" value={medicoData.especialidad} onChange={handleMedicoChange} />
            <label>Matrícula:</label><input type="text" name="matricula" value={medicoData.matricula} onChange={handleMedicoChange} />
          </>
        )}

        <button type="submit" className="login-btn">Registrarse</button>
      </form>
      <p className="login-register-text">
        ¿Ya tenés cuenta? <Link className="login-register-link" to="/login">Iniciá sesión</Link>
      </p>
    </div>
  );
}