// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import "./Home.css";

export default function Home() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:3333/api/usuarios", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.message || "Error al obtener usuarios");
        }

        const data = await response.json();
        setUsuarios(data);
      } catch (error) {
        console.error("Error:", error.message);
        setUsuarios([]);
      }
    };

    fetchUsuarios();
  }, []);

  return (
    <div className="home-container">
      <h2>Usuarios registrados</h2>
      <ul className="user-list">
        {usuarios.map((usuario) => (
          <li key={usuario._id}>
            <strong>{usuario.nombre}</strong> - {usuario.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
