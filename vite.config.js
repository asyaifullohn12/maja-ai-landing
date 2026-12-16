import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import { session } from "./api/session.js";

export default defineConfig(({ mode }) => {
  const account = loadEnv(mode, process.cwd(), "MAJA_ACCOUNT").MAJA_ACCOUNT;
  function setup(server) {
    server.middlewares.use("/api/session", (req, res, next) => {
      session(req, res, account).catch(next);
    });
  }
  return { plugins: [vue(), {
    name: "maja-session",
    configureServer: setup,
    configurePreviewServer: setup,
  }] };
});
