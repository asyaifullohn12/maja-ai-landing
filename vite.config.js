import { readFileSync } from "node:fs";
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
  const statusPage = state => readFileSync("public/status.html", "utf8")
    .replace('data-state=""', 'data-state="' + state + '"');
  const maintenance = loadEnv(mode, process.cwd(), "MAJA_MAINTENANCE").MAJA_MAINTENANCE === "1";
  return { plugins: [vue(), {
    name: "maja-status",
    transformIndexHtml: {
      order: "post",
      handler(html) { return maintenance ? statusPage("maintenance") : html; },
    },
    generateBundle() {
      this.emitFile({type:"asset", fileName:"404.html", source:statusPage("404")});
    },
  }, {
    name: "maja-session",
    configureServer: setup,
    configurePreviewServer: setup,
  }] };
});
