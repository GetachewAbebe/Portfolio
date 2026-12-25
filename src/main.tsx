import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The build prerenders the page; on the dev server #root holds only the <!--app--> placeholder.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
