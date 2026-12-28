import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Base styles come before App so component styles can override them.
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
