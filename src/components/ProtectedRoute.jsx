// src/components/ProtectedRoute.jsx
// Bloquea rutas si el usuario NO está autenticado.

import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  return children;
}
