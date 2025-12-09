import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

// Hook personalizado para usar el contexto de autenticación
// Esto simplifica mucho el uso del login, logout, etc.
export default function useAuth() {
  return useContext(AuthContext);
}
