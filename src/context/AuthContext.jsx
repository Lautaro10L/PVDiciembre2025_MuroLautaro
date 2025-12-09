// src/context/AuthContext.jsx
import { createContext, useState } from "react";
import { 
  getUsuarioActivo, 
  login, 
  logout, 
  registrarUsuario 
} from "../services/authService.js";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Inicializamos leyendo directamente del servicio para mantener la sesión
  const [user, setUser] = useState(() => getUsuarioActivo() || null);

  // Registrar usuario nuevo
  const registerUser = (data) => {
    return registrarUsuario(data);
  };

  // Iniciar sesión
  const loginUser = (email, password) => {
    const res = login(email, password);
    if (res.ok) setUser(res.usuario);
    return res;
  };

  // Cerrar sesión
  const logoutUser = () => {
    logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        registerUser,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}