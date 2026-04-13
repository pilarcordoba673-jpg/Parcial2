import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import UserProjects from "./pages/UserProjects";
import ProjectBoard from "./pages/ProjectBoard";
import CardDetails from "./pages/CardDetails";
import ListarProyectos from "./pages/ListarProyectos";

function App() {
  return (
    <Routes>
    
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

     
      <Route element={<Layout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/userProjects" element={<UserProjects />} />
        <Route path="/ListarProyectos" element={<ListarProyectos />} />
        <Route path="/tablero/:id" element={<ProjectBoard />} />
        <Route
          path="/tablero/:id/lista/:listaId/tarjeta/:tarjetaId"
          element={<CardDetails />}
        />
      </Route>
    </Routes>
  );
}

export default App;
