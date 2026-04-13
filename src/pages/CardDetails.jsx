import React, { useEffect, useState } from "react";
import {
  obtenerTarjeta,
  editarTarjeta,
  comentarTarjeta,
  asignarTarjeta,
  marcarPrioridad,
} from "../services/api";
import "./CardDetails.css"; 

export default function CardDetails({ card, projectId, onClose, onUpdate }) {
  const { id: cardId, listId } = card;
  const [cardData, setCardData] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);
  const [priority, setPriority] = useState(null);
  const [priorityLocal, setPriorityLocal] = useState("");
  const [assignedUserId, setAssignedUserId] = useState(null);
  const [msgPrioridad, setMsgPrioridad] = useState("");

  useEffect(() => {
    obtenerTarjeta(projectId, listId, cardId).then((res) => {
      setCardData(res.card);
      setEditTitle(
        typeof res.card.title === "string"
          ? res.card.title
          : res.card.title?.title || ""
      );
      setEditDescription(
        typeof res.card.description === "string"
          ? res.card.description
          : res.card.description?.description || ""
      );
      setComments(res.card.comments || []);
      setPriority(res.card.priority || null);
      setPriorityLocal(res.card.priority || "");
      setAssignedUserId(res.card.assignedTo || "");
    });
  }, [cardId, listId, projectId]);

  const handleSave = async () => {
    await editarTarjeta(projectId, listId, cardId, {
      title: editTitle,
      description: editDescription,
    });
    onUpdate();
  };

  const handleAddComment = async () => {
    if (!commentText) return;
    const userId = localStorage.getItem("userId");
    await comentarTarjeta(projectId, listId, cardId, userId, commentText);
    setCommentText("");
    const res = await obtenerTarjeta(projectId, listId, cardId);
    setComments(res.card.comments || []);
  };

  const handleAssignUser = async () => {
    if (!assignedUserId) return;
    try {
      await asignarTarjeta(projectId, listId, cardId, assignedUserId);
      const res = await obtenerTarjeta(projectId, listId, cardId);
      setAssignedUserId(res.card.assignedTo || "");
      setCardData(res.card);
      onUpdate();
    } catch (error) {
      console.error("Error asignando usuario:", error);
    }
  };

  const handleGuardarPrioridad = async () => {
    const prioridadCapitalizada =
      priorityLocal.charAt(0).toUpperCase() + priorityLocal.slice(1).toLowerCase();

    if (!["Alta", "Media", "Baja", ""].includes(prioridadCapitalizada)) {
      setMsgPrioridad("Prioridad no válida.");
      return;
    }

    try {
      await marcarPrioridad(projectId, listId, cardId, prioridadCapitalizada);
      setPriority(prioridadCapitalizada);
      setMsgPrioridad("Prioridad guardada ✅");
      onUpdate();
    } catch (error) {
      console.error("Error al guardar prioridad", error);
      setMsgPrioridad("Error guardando prioridad ❌");
    }
  };

  if (!cardData) return <div className="card-details-container">Cargando tarjeta...</div>;

  return (
    <div className="card-details-container">
      <button className="close-button" onClick={onClose}>Cerrar</button>

      <h3>Editar Tarjeta</h3>
      <input
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
        placeholder="Título"
      />
      <textarea
        value={editDescription}
        onChange={(e) => setEditDescription(e.target.value)}
        placeholder="Descripción"
      />
      <button onClick={handleSave}>Guardar</button>

      <h4>Comentarios</h4>
      <ul>
        {comments.map((c, i) => (
          <li key={i}>
            {(() => {
              if (typeof c === "string") return c;
              if (c.text)
                return typeof c.text === "string"
                  ? c.text
                  : JSON.stringify(c.text);
              if (c.comments)
                return typeof c.comments === "string"
                  ? c.comments
                  : JSON.stringify(c.comments);
              return JSON.stringify(c);
            })()}
          </li>
        ))}
      </ul>

      <input
        placeholder="Agregar comentario"
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
      />
      <button onClick={handleAddComment}>Agregar</button>

      <h4>Asignar usuario (ID)</h4>
      <input
        value={assignedUserId || ""}
        onChange={(e) => setAssignedUserId(e.target.value)}
        placeholder="ID usuario"
      />
      <button onClick={handleAssignUser}>Asignar</button>

      <h4>Prioridad</h4>
      <select
        value={priorityLocal}
        onChange={(e) => {
          setPriorityLocal(e.target.value);
          setMsgPrioridad("");
        }}
      >
        <option value="">Sin prioridad</option>
        <option value="Baja">Baja</option>
        <option value="Media">Media</option>
        <option value="Alta">Alta</option>
      </select>
      <button onClick={handleGuardarPrioridad}>Guardar prioridad</button>
      <p>{msgPrioridad}</p>
    </div>
  );
}
