import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";
import "./header.css";
// The sandbox's styles belong to the first view, so they ship with the page instead of its lazy chunk.
import "./components/FrameworkDock.css";
import "./components/SandboxPresentation.css";

const root = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;
// The published page is pre-rendered (scripts/prerender.mjs): React attaches to it instead of rebuilding it.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
