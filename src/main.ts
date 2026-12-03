import { ViteSSG } from "vite-ssg";
import "@vanduo-oss/vd3/css";
import "./shell/styles/shell.css";
import "./shell/styles/layout.css";
import App from "./App.vue";
import { buildRoutes } from "./router";
import { docsScrollBehavior, setupDocsShell } from "./shell/bootstrap";

const routes = buildRoutes();

export const createApp = ViteSSG(
  App,
  {
    base: import.meta.env.BASE_URL,
    routes,
    scrollBehavior: docsScrollBehavior,
  },
  setupDocsShell,
);
