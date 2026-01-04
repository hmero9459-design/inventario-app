// frontend/src/main.jsx
// ✅ Punto de entrada del Frontend.
// Aquí envolvemos la app con BrowserRouter para que funcionen las rutas.

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

// Si usas Bootstrap, asegúrate de tenerlo instalado y este import (opcional):
import "bootstrap/dist/css/bootstrap.min.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
