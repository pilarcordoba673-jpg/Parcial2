const API_URL = "http://localhost:3333/api";
const getToken = () => localStorage.getItem("token");

const fetchWithToken = (url, options = {}) => {
  const token = getToken();
  return fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  }).then(async (res) => {
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || "Error desconocido");
    }
    return res.json();
  });
};
export const getUserProjects = async (userId) => {
  return await fetchWithToken(`/proyectos/usuario/${userId}`);
};
export const createProject = (data) =>
  fetchWithToken(`/proyectos/tableros`, {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateProjectState = (id, state) =>
  fetchWithToken(`/proyectos/tableros/${id}/estado`, {
    method: "PUT",
    body: JSON.stringify({ state }),
  });

export const inviteUser = (id, userId) =>
  fetchWithToken(`/proyectos/tableros/${id}/miembros`, {
    method: "POST",
    body: JSON.stringify({ userId }),
  });

export const removeUser = (id, userId) =>
  fetchWithToken(`/proyectos/tableros/${id}/miembros/${userId}`, {
    method: "DELETE",
  });
export const crearLista = (id, { title, order }) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas`, {
    method: "POST",
    body: JSON.stringify({ title, order }),
  });

export const modificarLista = (id, listaId, { title, order }) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas/${listaId}`, {
    method: "PUT",
    body: JSON.stringify({ title, order }),
  });

export const eliminarLista = (id, listaId) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas/${listaId}`, {
    method: "DELETE",
  });

// Tarjetas
export const crearTarjeta = (id, listaId, title, description) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas/${listaId}/tarjetas`, {
    method: "POST",
    body: JSON.stringify({ title, description }),
  });

export const editarTarjeta = (id, listaId, tarjetaId, { title, description }) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas/${listaId}/tarjetas/${tarjetaId}`, {
    method: "PUT",
    body: JSON.stringify({ title, description }),
  });

export const moverTarjeta = (id, listaId, tarjetaId, targetListId) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas/${listaId}/tarjetas/${tarjetaId}/mover`, {
    method: "PUT",
    body: JSON.stringify({ targetListId }),
  });

export const eliminarTarjeta = (id, listaId, tarjetaId) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas/${listaId}/tarjetas/${tarjetaId}`, {
    method: "DELETE",
  });

export const comentarTarjeta = (id, listaId, tarjetaId, userId, comment) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas/${listaId}/tarjetas/${tarjetaId}/comentarios`, {
    method: "POST",
    body: JSON.stringify({ userId, comment }),
  });

export const asignarTarjeta = (id, listaId, tarjetaId, userId) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas/${listaId}/tarjetas/${tarjetaId}/asignar`, {
    method: "PUT",
    body: JSON.stringify({ userId }),
  });

export async function marcarPrioridad(projectId, listId, cardId, prioridad) {
  const data = await fetchWithToken(
    `/proyectos/tableros/${projectId}/listas/${listId}/tarjetas/${cardId}/prioridad`,
    {
      method: "PUT",
      body: JSON.stringify({ priority: prioridad }),
      headers: {
        "Content-Type": "application/json",
      },
      
    }
  );

  return data;
}
export const establecerFechaVencimiento = (id, listaId, tarjetaId, dueDate) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas/${listaId}/tarjetas/${tarjetaId}/fecha`, {
    method: "PUT",
    body: JSON.stringify({ dueDate }),
  });

export const buscarTarjetas = (id, filters) => {
  const query = new URLSearchParams(filters).toString();
  return fetchWithToken(`/proyectos/tableros/${id}/tarjetas?${query}`);
};

export const obtenerTarjeta = (id, listaId, tarjetaId) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas/${listaId}/tarjetas/${tarjetaId}`);

export const cambiarOrdenTarjeta = (id, listaId, tarjetaId, newIndex) =>
  fetchWithToken(`/proyectos/tableros/${id}/listas/${listaId}/tarjetas/${tarjetaId}/orden`, {
    method: "PUT",
    body: JSON.stringify({ newIndex }),
  });

export const obtenerTableroCompleto = (id) =>
  fetchWithToken(`/proyectos/tableros/${id}`);
export const filtrarProyectos = (filtros) => {
  const query = new URLSearchParams(filtros).toString();
  return fetchWithToken(`/proyectos/tableros/filtrar?${query}`);
};
