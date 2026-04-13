import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import UserProjects from "../pages/UserProjects";
import ProjectBoard from "../pages/ProjectBoard";
import CardDetails from "./pages/CardDetails";
import ListarProyectos from "./pages/ListarProyectos";
const router = createBrowserRouter([
  { path: "/", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/home", element: <Home /> },
  { path: "/profile", element: <Profile /> },
  { path: "/usuario/:id/proyectos", element: <UserProjects /> },
  {path: "/tablero/:id", element: <ProjectBoard />},
  {path: "/tablero/:id", element: <ProjectBoard />},
  { path: "/tablero/:id/lista/:listaId/tarjeta/:tarjetaId", element: <CardDetails /> },
   { path: "/proyectos", element: <ListarProyectos /> },
]);
export default function AppRouter() {
  return <RouterProvider router={router} />;
}