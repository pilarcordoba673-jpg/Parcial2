import React, { useEffect, useState } from "react";
import { getUserProjects, createProject } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./UserProjects.css"; 

export default function UserProjects() {
  const [projects, setProjects] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {
    if (userId) {
      getUserProjects(userId).then((data) => setProjects(data));
    }
  }, [userId]);

  const handleCreate = async () => {
    if (!newTitle || !userId) return;

    await createProject({
      title: newTitle,
      description: newDesc,
      userId: userId,
    });

    const updated = await getUserProjects(userId);
    setProjects(updated);
    setNewTitle("");
    setNewDesc("");
  };

  return (
    <div className="user-projects-container">
      <h2>Mis Tableros</h2>
      <ul className="project-list">
        {projects.map((proj) => (
          <li key={proj._id}>
            <strong>{proj.titulo}</strong>
            <button onClick={() => navigate(`/tablero/${proj._id}`)}>Ver</button>
          </li>
        ))}
      </ul>

      <h3>Crear Nuevo</h3>
      <input
        type="text"
        placeholder="Título"
        value={newTitle}
        onChange={(e) => setNewTitle(e.target.value)}
      />
      <textarea
        placeholder="Descripción"
        value={newDesc}
        onChange={(e) => setNewDesc(e.target.value)}
      />
      <button onClick={handleCreate}>Crear</button>
    </div>
  );
}
