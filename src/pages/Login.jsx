import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../utils/auth";
import { Link } from "react-router-dom";
import "./Login.css"; 

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:3333/api/usuarios/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      auth.saveToken(data.token);
      auth.saveUserId(data.usuario.id);
      navigate("/home");
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-form">
        <h2>Iniciar sesión</h2>
        <input
          className="login-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <input
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Contraseña"
        />
        <button className="login-button" type="submit">Ingresar</button>
        <p className="login-text">
          ¿No tenés una cuenta? <Link to="/register">Registrate</Link>
        </p>
      </form>
    </div>
  );
}
