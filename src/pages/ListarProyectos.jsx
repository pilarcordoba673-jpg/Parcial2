import React, { useState, useEffect } from "react";
import { filtrarProyectos } from "../services/api"; 
import "./ListarProyectos.css"; 

export default function ListarProyectos() {
  const [proyectos, setProyectos] = useState([]);
  const [filtros, setFiltros] = useState({ state: "", priority: "" });

  const cargarProyectos = async () => {
    try {
      const data = await filtrarProyectos(filtros);
      console.log("Proyectos recibidos:", data);
      setProyectos(data);
    } catch (error) {
      console.error("Error al cargar proyectos filtrados:", error.message);
    }
  };

  useEffect(() => {
    cargarProyectos();
  }, [filtros]);

  const handleChange = (e) => {
    setFiltros({ ...filtros, [e.target.name]: e.target.value });
  };

  return (
    <div className="listar-container">
      <h2>Filtrar Proyectos</h2>
      <form>
        <label>
          Estado:
          <select name="estado" value={filtros.estado} onChange={handleChange}>
            <option value="">Todos</option>
            <option value="activo">Activo</option>
            <option value="completado">Completado</option>
          </select>
        </label>
        <label>
          Prioridad:
          <select name="prioridad" value={filtros.prioridad} onChange={handleChange}>
            <option value="">Todas</option>
            <option value="alta">Alta</option>
            <option value="media">Media</option>
            <option value="baja">Baja</option>
          </select>
        </label>
      </form>

      <ul>
        {proyectos.map((p) => (
          <li key={p._id}>
            <strong>{p.nombre || p.titulo || "Sin nombre"}</strong> - Estado: {typeof p.state === "object" ? JSON.stringify(p.state) : p.state || "N/A"} - Prioridad: {typeof p.priority === "object" ? JSON.stringify(p.priority) : p.priority || "N/A"}
          </li>
        ))}
      </ul>
    </div>
  );
}
