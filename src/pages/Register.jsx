import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Register() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleRegister = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:3333/api/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email, password }),
    });
    if (res.ok) {
      alert("Registro exitoso");
      navigate("/");
    } else {
      const data = await res.json();
      alert(data.message);
    }
  };
  return (
    <form onSubmit={handleRegister}>
      <h2>Registrarse</h2>
      <input value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Nombre" />
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Contraseña" />
      <button type="submit">Crear cuenta</button>
    </form>
  );
}