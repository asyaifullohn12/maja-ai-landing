import { onMounted, onBeforeUnmount, ref } from "vue";

export async function readSession() {
  try {
    const response = await fetch("/api/session", { cache: "no-store" });
    if (response.ok && response.headers.get("content-type")?.includes("application/json")) {
      const session = await response.json();
      if (session.email && session.expires > Date.now()) return session;
    }
  } catch { /* A network failure cannot confirm a session. */ }
  return null;
}

export function useSignedIn() {
  const signedIn = ref(false);
  let revision = 0;
  let expiry;
  async function refresh() {
    if (document.hidden) return;
    const request = ++revision;
    const session = await readSession();
    if (request !== revision) return;
    clearTimeout(expiry);
    signedIn.value = !!session;
    if (session) expiry = setTimeout(() => { signedIn.value = false; }, session.expires - Date.now());
  }
  function restored(event) {
    if (event.persisted) refresh();
  }
  onMounted(() => {
    refresh();
    window.addEventListener("pageshow", restored);
    document.addEventListener("visibilitychange", refresh);
  });
  onBeforeUnmount(() => {
    revision++;
    clearTimeout(expiry);
    window.removeEventListener("pageshow", restored);
    document.removeEventListener("visibilitychange", refresh);
  });
  return signedIn;
}
