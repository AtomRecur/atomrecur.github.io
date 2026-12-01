/** Entry of the server build: renders the page once, at build time (scripts/prerender.mjs). */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

export const render = () => renderToString(<StrictMode><App /></StrictMode>);
