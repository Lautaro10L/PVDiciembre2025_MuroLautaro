// src/hooks/useTurnos.js
import { useState, useEffect } from "react";
import {
  getHorariosDisponibles,
  registrarTurno,
  getTurnoById,
  getTurnos,
  estaReservado,
  eliminarTurno // <--- IMPORTANTE: Importamos la nueva función
} from "../services/turnosService.js";

export default function useTurnos() {
  const [horarios, setHorarios] = useState([]);
  const [turnos, setTurnos] = useState(() => getTurnos());

  const cargarHorarios = (medicoId) => {
    const disponibles = getHorariosDisponibles(medicoId);
    setHorarios(disponibles);
    return disponibles.length > 0;
  };

  const crearTurno = (turnoData) => {
    if (estaReservado(turnoData.medico.id, turnoData.horario)) {
      return null;
    }
    registrarTurno(turnoData);
    setTurnos(getTurnos()); // Actualizamos estado local
    return turnoData;
  };

  // NUEVA FUNCIÓN: Cancelar turno
  const cancelarTurno = (id) => {
    eliminarTurno(id);      // 1. Borra del storage
    setTurnos(getTurnos()); // 2. Actualiza el estado para que desaparezca de la pantalla
  };

  const obtenerTurno = (turnoId) => {
    return getTurnoById(turnoId);
  };

  const obtenerTodos = () => {
    return turnos;
  };

  const obtenerTurnosDelMedico = (medicoId) => {
    return turnos.filter((t) => t.medico && t.medico.id.toString() === medicoId.toString());
  };

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "turnos_registrados") {
        setTurnos(getTurnos());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return {
    horarios,
    cargarHorarios,
    crearTurno,
    cancelarTurno, // <--- Exportamos la función para usarla en el Panel
    obtenerTurno,
    obtenerTodos,
    obtenerTurnosDelMedico,
    estaReservado,
  };
}