import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../styles/login.css"; // tu CSS de estilos para el login

export default function Login() {
  // Estados para el formulario
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Hook personalizado de autenticación
  const { loginUser } = useAuth();

  const navigate = useNavigate();

  // Manejo del formulario de login
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validaciones simples
    if (!email.trim() || !password.trim()) {
      return setError("Por favor, complete todos los campos.");
    }

    // Llamo al login real
    const res = await loginUser(email, password);

    if (!res.ok) {
      // Si falla muestro el error del servicio
      return setError(res.error || "Credenciales incorrectas.");
    }

    // Si todo sale bien redirijo al usuario
    navigate("/");
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Iniciar Sesión</h2>

      {/* Mostrar error si existe */}
      {error && <p className="login-error">{error}</p>}

      <form className="login-form" onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          placeholder="Ingresá tu correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Contraseña</label>
        <input
          type="password"
          placeholder="Ingresá tu contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="login-btn">
          Ingresar
        </button>
      </form>

      <p className="login-register-text">
        ¿No tenés cuenta?  
        <Link className="login-register-link" to="/register">
          Registrate acá
        </Link>
      </p>
    </div>
  );
}
