import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

//selecting element
const root = createRoot(document.getElementById("root"));

//render
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
