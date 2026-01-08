import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import EvolutionChart from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <EvolutionChart />
  </StrictMode>
);
