// src/hooks/useMedicos.js
// Hook para obtener la lista de médicos desde medicosService

import { useEffect, useState } from "react";
import { getMedicos, inicializarMedicos } from "../services/medicosService";

export default function useMedicos() {
  const [medicos, setMedicos] = useState([]);

  useEffect(() => {
    inicializarMedicos(); // solo carga si no existen
    setMedicos(getMedicos());
  }, []);

  // Buscar un médico por ID (lo usa SeleccionarTurno.jsx)
  const getMedicoById = (id) => {
    const lista = getMedicos();
    return lista.find((m) => m.id.toString() === id.toString());
  };

  return { medicos, getMedicoById };
}
