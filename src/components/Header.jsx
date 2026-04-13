import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="header">
      <h1>Mi Proyecto</h1>
      <nav className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/profile">Perfil</Link>
        <Link to="/ListarProyectos">Proyectos</Link>
        <Link to="/UserProjects">Crear Proyecto</Link>
        <button
          onClick={handleLogout}
        >
          Cerrar sesión
        </button>
      </nav>
    </header>
  );
}
