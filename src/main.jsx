import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Components/Home.jsx";
import Employee from "./Components/Employee.jsx"
import Client from "./Components/Client.jsx";
import PrincipalClient from "./Components/PrincipalClient.jsx";
import "./index.css"
import "./app.css"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home></Home>,
  },
  {
    path: "/empleado",
    element: <Employee></Employee>
  },
  {
    path: "/cliente",
    element: <Client></Client>
  },
  {
    path: "/cliente/principal",
    element: <PrincipalClient></PrincipalClient>
  }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
