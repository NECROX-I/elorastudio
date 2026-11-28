import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { registerServiceWorker } from "./app/pwa";
import { setRouteLoader } from "./app/router";
import { preloadRoute } from "./app/routes";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/shell.css";
import "./styles/components.css";
import "./styles/pages.css";
import "./styles/ui-base.css";
import "./styles/ui-mobile.css";
import "./styles/ui-desktop.css";
import "./styles/home-biz.css";

document.documentElement.classList.add("js");
setRouteLoader(preloadRoute);

// Load the first page's code, then paint it in one go (no loading screen on a deep link), then drop the splash.
const start = () => {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  requestAnimationFrame(() => {
    const boot = document.getElementById("boot");
    if (!boot) return;
    boot.classList.add("gone");
    setTimeout(() => boot.remove(), 400);
  });
};
preloadRoute(window.location.pathname.replace(/\/+$/, "") || "/").then(start, start);

if (import.meta.env.PROD) registerServiceWorker();
