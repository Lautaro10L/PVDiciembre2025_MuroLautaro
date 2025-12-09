// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import useAuth from "./hooks/useAuth";

// Páginas
import Landing from "./pages/Landing"; //
import Login from "./pages/Login";
import Register from "./pages/Register";

// Rutas protegidas y componentes
import ProtectedRoute from "./components/ProtectedRoute";
import HomePaciente from "./pages/HomePaciente";
import HomeMedico from "./pages/HomeMedico";
import SeleccionarMedico from "./pages/SeleccionarMedico";
import SeleccionarTurno from "./pages/SeleccionarTurno";
import ConfirmacionTurno from "./pages/ConfirmacionTurno";

export default function App() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* RUTA PRINCIPAL: Muestra la Landing Page */}
      <Route path="/" element={<Landing />} />

      {/* Públicas */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Rutas Protegidas de Paciente */}
      <Route
        path="/paciente"
        element={
          <ProtectedRoute>
            <HomePaciente />
          </ProtectedRoute>
        }
      />
      <Route
        path="/seleccionar-medico"
        element={
          <ProtectedRoute>
            <SeleccionarMedico />
          </ProtectedRoute>
        }
      />
      <Route
        path="/seleccionar-turno"
        element={
          <ProtectedRoute>
            <SeleccionarTurno />
          </ProtectedRoute>
        }
      />
      <Route
        path="/confirmacion-turno"
        element={
          <ProtectedRoute>
            <ConfirmacionTurno />
          </ProtectedRoute>
        }
      />

      {/* Rutas Protegidas de Médico */}
      <Route
        path="/medico"
        element={
          <ProtectedRoute>
            <HomeMedico />
          </ProtectedRoute>
        }
      />

      {/* Cualquier ruta desconocida vuelve al inicio */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}