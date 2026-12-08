import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AdminApp from "./admin/AdminApp";
import App from "./App";
import { ContentProvider } from "./lib/content";
import "./index.css";

const isAdmin = window.location.pathname.replace(/\/+$/, "") === "/admin";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ContentProvider>{isAdmin ? <AdminApp /> : <App />}</ContentProvider>
  </StrictMode>,
);
