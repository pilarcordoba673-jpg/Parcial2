import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  crearLista,
  crearTarjeta,
  obtenerTableroCompleto,
  eliminarLista,
} from "../services/api";
import CardDetails from "./CardDetails";
import "./ProjectBoard.css"; 

function extractTitleText(obj) {
  if (typeof obj === "string") return obj;
  if (typeof obj === "object" && obj !== null) {
    if (obj.title) return extractTitleText(obj.title);
    if (typeof obj.description === "string") return obj.description;
    try {
      return JSON.stringify(obj);
    } catch {
      return "Título inválido";
    }
  }
  return "Título desconocido";
}

export default function ProjectBoard() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [listTitle, setListTitle] = useState("");
  const [newCardTitle, setNewCardTitle] = useState("");
  const [newCardDesc, setNewCardDesc] = useState("");
  const [activeListIdForNewCard, setActiveListIdForNewCard] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const fetchProject = async () => {
    const data = await obtenerTableroCompleto(id);
    if (data.lists) {
      data.lists = data.lists.map((list) => ({
        ...list,
        cards: list.cards?.map((card) => ({
          ...card,
          title: extractTitleText(card.title),
        })),
      }));
    }
    setProject(data);
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  const handleCreateList = async () => {
    if (!listTitle) return;
    await crearLista(id, { title: listTitle, order: 0 });
    setListTitle("");
    fetchProject();
  };

  const handleCreateCard = async () => {
    if (!newCardTitle || !activeListIdForNewCard) return;
    await crearTarjeta(id, activeListIdForNewCard, newCardTitle, newCardDesc);
    setNewCardTitle("");
    setNewCardDesc("");
    setActiveListIdForNewCard(null);
    fetchProject();
  };

  const handleDeleteList = async (listaId) => {
    await eliminarLista(id, listaId);
    fetchProject();
  };

  if (!project) return <div className="project-board-container">Cargando...</div>;

  return (
    <div className="project-board-container">
      <h2>{project.title}</h2>

      <div className="lists-container">
        {project.lists?.map((list) => (
          <div className="list" key={list.id}>
            <h4>
              {list.title}
              <button onClick={() => handleDeleteList(list.id)}>🗑️</button>
            </h4>

            <ul className="card-list">
              {list.cards?.map((card) => (
                <li
                  key={card.id}
                  onClick={() =>
                    setSelectedCard({ ...card, title: extractTitleText(card.title), listId: list.id })
                  }
                >
                  {extractTitleText(card.title)}
                </li>
              ))}
            </ul>

            {activeListIdForNewCard === list.id ? (
              <div className="card-form">
                <input
                  placeholder="Título tarjeta"
                  value={newCardTitle}
                  onChange={(e) => setNewCardTitle(e.target.value)}
                />
                <textarea
                  placeholder="Descripción"
                  value={newCardDesc}
                  onChange={(e) => setNewCardDesc(e.target.value)}
                />
                <button onClick={handleCreateCard}>Crear Tarjeta</button>
                <button onClick={() => setActiveListIdForNewCard(null)}>Cancelar</button>
              </div>
            ) : (
              <button onClick={() => setActiveListIdForNewCard(list.id)}>+ Nueva Tarjeta</button>
            )}
          </div>
        ))}
      </div>

      <div className="new-list-section">
        <h3>Agregar nueva lista</h3>
        <input
          className="list-form"
          placeholder="Título lista"
          value={listTitle}
          onChange={(e) => setListTitle(e.target.value)}
        />
        <button onClick={handleCreateList}>Crear Lista</button>
      </div>

      {selectedCard && (
        <CardDetails
          card={selectedCard}
          projectId={id}
          onClose={() => setSelectedCard(null)}
          onUpdate={fetchProject}
        />
      )}
    </div>
  );
}
