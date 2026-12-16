import { readSession } from "./session";
import { createApp } from "vue";
import "@fontsource-variable/figtree/index.css";
import "@fontsource-variable/inter/index.css";
import "./style.css";
import App from "./App.vue";

async function mountDashboard() {
  const login = () => location.replace("/login");
  async function check() {
    const session = await readSession();
    if (!session) login();
    return session;
  }
  const session = await check();
  if (!session) return;
  const [{ default: Overview }, { profile }] = await Promise.all([
    import("./pimpinan/Overview.vue"), import("./pimpinan/profile.js")
  ]);
  Object.assign(profile, session.profile, { email: session.email });
  createApp(Overview).mount("#app");
  setTimeout(login, session.expires - Date.now());
  window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) check();
  });
}

if (/^\/(dashboard|pengaturan|riwayat|literasi|profil)\/?$/.test(location.pathname)) {
  mountDashboard();
} else {
  createApp(App).mount("#app");
}
