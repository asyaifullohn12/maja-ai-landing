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

export function sessionRequest(options = {}) {
  return fetch("/api/session", {
    ...options, cache: "no-store", redirect: "error", credentials: "same-origin",
    signal: AbortSignal.timeout?.(20000),
  });
}

export function retryMessage(response) {
  const seconds = Number(response.headers.get("Retry-After"));
  return seconds > 0
    ? `Terlalu banyak percobaan. Coba lagi dalam ${seconds} detik.`
    : "Layanan sedang sibuk. Silakan coba lagi.";
}

let pending;
export function readSession() {
  // Focus, storage and page restoration can fire together.
  pending ??= verifySession().finally(() => { pending = undefined; });
  return pending;
}

async function verifySession() {
  const response = await sessionRequest();
  if (response.ok && response.headers.get("content-type")?.includes("application/json")) {
    const session = await response.json();
    if (session.email && session.expires > Date.now()) {
      rememberExpiry(session.expires);
      return session;
    }
  }
  if (response.status === 401) {
    await response.text();
    clearSessionHint();
    return null;
  }
  throw new Error("Session service unavailable");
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
    try {
      const session = await readSession();
      if (request === revision) displayUntil(session?.expires ?? 0);
    } catch {
      // Keep public pages usable during a temporary authentication outage.
    }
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
