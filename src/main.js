import { readSession } from "./session";
import { createApp } from "vue";
import "@fontsource-variable/figtree/index.css";
import "@fontsource-variable/inter/index.css";
import "./style.css";
import App from "./App.vue";

const loader = document.getElementById("dashboard-loading");

async function mountDashboard() {
  const login = () => location.replace("/login");
  async function check() {
    const session = await readSession();
    if (!session) login();
    return session;
  }
  const [session, { default: Overview }, { profile }] = await Promise.all([
    check(), import("./pimpinan/Overview.vue"), import("./pimpinan/profile.js")
  ]);
  if (!session) return;
  Object.assign(profile, session.profile, { email: session.email });
  createApp(Overview).mount("#app");
  requestAnimationFrame(window.finishLoading);
  setTimeout(login, session.expires - Date.now());
  window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) check().catch(window.showServiceError);
  });
}

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("/status-worker.js").catch(() => {
    // Browsers with storage disabled can still use the online site.
  });
}

if (/^\/(dashboard|pengaturan|riwayat|literasi|profil)\/?$/.test(location.pathname)) {
  mountDashboard().catch(window.showServiceError);
} else if (!/^\/(login|ajukan-akses)?\/?$/.test(location.pathname)) {
  location.replace("/status.html?state=404");
} else {
  // Restore the landing page when the browser brings it back from its cache.
  window.addEventListener("pageshow", event => {
    if (event.persisted) loader.className = "";
  });
  createApp(App).mount("#app");
  window.finishLoading();
}
