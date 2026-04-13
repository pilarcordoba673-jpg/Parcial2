import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../utils/auth";
import "./Profile.css";

export default function Profile() {
  const [usuario, setUsuario] = useState(null);
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const id = auth.getUserId();

  useEffect(() => {
    if (!auth.isAuthenticated()) return navigate("/");
    fetch(`http://localhost:3333/api/usuarios/${id}`, {
      headers: { Authorization: `Bearer ${auth.getToken()}` }
    })
      .then(res => res.json())
      .then(data => {
        setUsuario(data);
        setNombre(data.nombre);
      });
  }, []);

  const actualizar = async () => {
    const body = {};
    if (nombre) body.nombre = nombre;
    if (password) body.password = password;
    const res = await fetch(`http://localhost:3333/api/usuarios/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${auth.getToken()}`
      },
      body: JSON.stringify(body)
    });
    if (res.ok) alert("Perfil actualizado");
    else alert("Error");
  };

  const eliminar = async () => {
    if (!confirm("¿Seguro que querés eliminar tu cuenta?")) return;
    const res = await fetch(`http://localhost:3333/api/usuarios/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${auth.getToken()}` }
    });
    if (res.status === 204) {
      auth.removeToken();
      navigate("/");
    } else {
      alert("Error al eliminar");
    }
  };

  if (!usuario) return <p>Cargando...</p>;

  return (
    <form className="form-container" onSubmit={(e) => e.preventDefault()}>
      <h2>Perfil</h2>
      <p>Email: {usuario.email}</p>
      <input
        className="form-input"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        placeholder="Nuevo nombre"
      />
      <input
        type="password"
        className="form-input"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="Nueva contraseña"
      />
      <button className="form-button" onClick={actualizar}>Actualizar</button>
      <button
        type="button"
        className="form-button danger"
        onClick={eliminar}
      >
        Eliminar cuenta
      </button>
    </form>
  );
}
