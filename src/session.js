import { onMounted, onBeforeUnmount, ref } from "vue";

// Presentation only. Dashboard access still requires a successful server check.
const hintKey = "maja.ui.signedInUntil";
function hintedExpiry() {
  try { return Number(localStorage.getItem(hintKey)) || 0; }
  catch { return 0; }
}

export function clearSessionHint() {
  try { localStorage.removeItem(hintKey); }
  catch { /* Storage may be disabled. */ }
}

function rememberExpiry(expires) {
  try { localStorage.setItem(hintKey, String(expires)); }
  catch { /* Fall back to server verification. */ }
}

export async function readSession() {
  try {
    const response = await fetch("/api/session", { cache: "no-store" });
    if (response.ok && response.headers.get("content-type")?.includes("application/json")) {
      const session = await response.json();
      if (session.email && session.expires > Date.now()) {
        rememberExpiry(session.expires);
        return session;
      }
    }
    if (response.status === 401) clearSessionHint();
  } catch { /* A network failure cannot confirm a session. */ }
  return null;
}

export function useSignedIn({ useHint = true } = {}) {
  const signedIn = ref(false);
  let revision = 0;
  let expiry;
  function displayUntil(expires) {
    clearTimeout(expiry);
    const remaining = expires - Date.now();
    signedIn.value = remaining > 0;
    if (signedIn.value) expiry = setTimeout(() => { signedIn.value = false; }, remaining);
  }
  if (useHint) displayUntil(hintedExpiry());

  async function refresh() {
    if (document.hidden) return;
    const request = ++revision;
    const session = await readSession();
    if (request === revision) displayUntil(session?.expires ?? 0);
  }
  function restored(event) {
    if (!event.persisted) return;
    if (useHint) displayUntil(hintedExpiry());
    refresh();
  }
  function storageChanged(event) {
    if (event.key !== hintKey) return;
    if (useHint) displayUntil(hintedExpiry());
    refresh();
  }
  onMounted(() => {
    refresh();
    window.addEventListener("storage", storageChanged);
    window.addEventListener("pageshow", restored);
    document.addEventListener("visibilitychange", refresh);
  });
  onBeforeUnmount(() => {
    revision++;
    clearTimeout(expiry);
    window.removeEventListener("storage", storageChanged);
    window.removeEventListener("pageshow", restored);
    document.removeEventListener("visibilitychange", refresh);
  });
  return signedIn;
}
