import React, { useEffect, useState } from 'react';

const ProyectosList = () => {
  const [proyectos, setProyectos] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [estado, setEstado] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fetchProyectos = async (filtros = {}) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filtros.titulo) params.append('titulo', filtros.titulo);
      if (filtros.estado) params.append('estado', filtros.estado);

      const res = await fetch(`/api/tableros/filtrar?${params.toString()}`);
      if (!res.ok) throw new Error('Error al cargar proyectos');
      const data = await res.json();
      setProyectos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProyectos();
  }, []);

  const handleBuscar = (e) => {
    e.preventDefault();
    fetchProyectos({ titulo, estado });
  };

  return (
    <div style={{ maxWidth: 800, margin: 'auto', padding: 20 }}>
      <h1>Lista de Proyectos</h1>

      <form onSubmit={handleBuscar} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Buscar por título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          style={{ marginRight: 10, padding: 8, width: 200 }}
        />
        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          style={{ marginRight: 10, padding: 8 }}
        >
          <option value="">Todos los estados</option>
          <option value="activo">Activo</option>
          <option value="completado">Completado</option>
        </select>
        <button type="submit" style={{ padding: '8px 16px' }}>Filtrar</button>
      </form>

      {loading && <p>Cargando proyectos...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ul>
        {proyectos.length === 0 && !loading && <li>No se encontraron proyectos.</li>}
        {proyectos.map((proyecto) => (
          <li key={proyecto._id} style={{ padding: 10, borderBottom: '1px solid #ccc' }}>
            <h3>{proyecto.titulo}</h3>
            <p>Estado: {proyecto.state || 'Sin estado'}</p>
           
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProyectosList;
