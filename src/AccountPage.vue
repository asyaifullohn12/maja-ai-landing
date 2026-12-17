<script setup>
import { sessionRequest, retryMessage } from "./session";
import { onMounted, ref } from "vue";
import { ArrowLeft, ArrowUpRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-vue-next";
import AccountToast from "./AccountToast.vue";
import { login } from "./content";

const props = defineProps({ isLogin: Boolean, signedIn: Boolean });

const email = ref("");
const password = ref("");
const remember = ref(false);
const visible = ref(false);
const toast = ref(null);
const helpOpen = ref(false);
const pending = ref(false);
const error = ref("");

onMounted(() => {
  if (props.isLogin && new URLSearchParams(location.search).get("changed") === "1") {
    history.replaceState(null, "", "/login");
    error.value = "Kata sandi berhasil diubah. Silakan masuk dengan kata sandi baru.";
    toast.value.show();
  }
});

async function signIn() {
  if (pending.value) return;
  visible.value = false;
  helpOpen.value = false;
  pending.value = true;
  let navigating = false;
  try {
    // Keep unrelated credentials on the device. The server independently verifies the account.
    const address = email.value.trim().toLowerCase();
    const fingerprint = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(address));
    if (btoa(String.fromCharCode(...new Uint8Array(fingerprint))) !== "tvOIRb9CeKgUu/vP/s6b70nX7ltd+04mlx6Ln54/Vag=") {
      error.value = "Gunakan akun demo Pimpinan.";
    } else {
      const response = await sessionRequest({
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Maja": "demo" },
        body: JSON.stringify({ email: address, password: password.value, remember: remember.value }),
      });
      if (response.ok && response.headers.get("content-type")?.includes("application/json")) {
        await response.json();
        location.replace("/dashboard");
        navigating = true;
        return;
      }
      if (response.status >= 500) return window.showServiceError();
      error.value = response.status === 401 ? "Email atau kata sandi salah."
        : response.status === 429 ? retryMessage(response)
        : "Login belum tersedia. Silakan coba lagi nanti.";
    }
  } catch (cause) {
    if (cause.name === "TimeoutError" || cause.name === "AbortError") {
      error.value = "Login belum terkonfirmasi. Periksa koneksi Anda dan coba lagi.";
    } else {
      return window.showServiceError();
    }
  } finally {
    password.value = "";
    if (!navigating) pending.value = false;
  }
  toast.value.show();
}

document.title = props.isLogin ? "Login · AI MAJA" : "Ajukan Akses · AI MAJA";
document.querySelector('meta[name="description"]').content = props.isLogin
  ? "Login demo Dashboard Pimpinan."
  : "Informasi pengajuan akses AI MAJA untuk OPD dan Pelaksana Layanan.";
</script>

<template>
  <main id="main" tabindex="-1" class="account-page" :class="{ preview: isLogin }">
    <div class="account-sky" aria-hidden="true"></div>

    <template v-if="isLogin">
      <a class="back-link" href="/"><ArrowLeft :size="18" />Kembali ke Beranda</a>
      <section class="sheet login-sheet" aria-labelledby="login-title">
        <img class="account-logo" src="/maja.png" alt="" width="56" height="56" />
        <h1 id="login-title"><span class="access-sr">Login </span>AI MAJA</h1>
        <p class="tagline">Demo Dashboard Pimpinan</p>

        <p class="field-note">Gunakan akun demo khusus situs ini. Jangan masukkan kata sandi akun resmi MAJA AI.</p>
        <form class="login-fields" aria-label="Login" @submit.prevent="signIn">
          <div class="login-row">
            <Mail :size="18" aria-hidden="true" />
            <input v-model.trim="email" type="email" autocomplete="off" required maxlength="254"
              aria-label="Email" placeholder="Email akun demo" />
          </div>
          <div class="login-row">
            <LockKeyhole :size="18" aria-hidden="true" />
            <input v-model="password" id="example-password" :type="visible ? 'text' : 'password'"
              autocomplete="new-password" required maxlength="128" spellcheck="false"
              aria-label="Password" placeholder="Kata sandi akun demo" />
            <button class="eye" type="button" aria-controls="example-password"
              :aria-label="visible ? 'Sembunyikan password' : 'Tampilkan password'"
              @mousedown.prevent @click="visible = !visible">
              <component :is="visible ? Eye : EyeOff" :size="19" aria-hidden="true" />
            </button>
          </div>
          <div class="options">
            <label><input v-model="remember" type="checkbox" autocomplete="off" />Ingat perangkat ini</label>
            <button type="button" aria-controls="help" :aria-expanded="helpOpen"
              @click="helpOpen = !helpOpen">Lupa sandi?</button>
          </div>
          <p v-show="helpOpen" id="help" class="field-note">Hubungi pengelola demo untuk bantuan akses.</p>
          <button class="btn dark login-button" type="submit" :disabled="pending">{{ pending ? "Memeriksa…" : "Login" }}</button>
        </form>
      </section>
      <AccountToast ref="toast">{{ error }}</AccountToast>
    </template>

    <section v-else class="sheet request-sheet" aria-labelledby="request-title">
      <svg class="document-art" aria-hidden="true" viewBox="0 0 184 126" fill="none">
        <ellipse cx="91" cy="111" rx="65" ry="8" fill="#dceaf8"/>
        <g stroke-linecap="round" stroke-linejoin="round">
          <rect x="42" y="24" width="70" height="85" rx="10" fill="#dceaf8" stroke="#9cbee5" transform="rotate(-12 77 66)"/>
          <rect x="60" y="10" width="71" height="99" rx="11" fill="white" stroke="#84afdf" stroke-width="2"/>
          <path d="M79 34l16-9 16 9H79Zm2 18h28M79 56h32M84 38v10m7-10v10m8-10v10m7-10v10" stroke="#0f55b5" stroke-width="2.6"/>
          <path d="M76 70h37m-37 9h26m-26 9h17" stroke="#b6d1ed" stroke-width="4"/>
          <circle cx="130" cy="88" r="26" fill="#0a3f94" stroke="white" stroke-width="4"/>
          <path d="M130 75v13l9 6" stroke="white" stroke-width="3.5"/>
          <path d="M32 41v10m-5-5h10m117-22v14m-7-7h14" stroke="#5dade2" stroke-width="2.5"/>
        </g>
      </svg>
      <span class="label">Ajukan Akses</span>
      <h1 id="request-title">Sedang dalam <em>Pengembangan</em></h1>
      <p>Pengajuan akses mandiri untuk OPD dan Pelaksana Layanan belum tersedia di platform.</p>
      <p>Untuk saat ini, akun dibuat dan diaktifkan oleh <strong>Dinas Kominfo daerah Anda</strong>. Silakan hubungi mereka untuk pendaftaran.</p>
      <div class="actions">
        <a class="btn dark" href="/"><ArrowLeft />Kembali ke Beranda</a>
        <a class="btn outline" :href="signedIn ? '/dashboard' : login">{{ signedIn ? "Dashboard" : "Masuk" }} <ArrowUpRight /></a>
      </div>
    </section>
  </main>
</template>

<style scoped>
.account-page {
  min-height: calc(100svh - 92px);
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  padding: 110px 20px 42px;
}
.account-sky {
  position: absolute;
  z-index: -1;
  inset: 0 0 18%;
  isolation: isolate;
  clip-path: ellipse(112% 100% at 50% 0);
}
.sheet {
  width: 100%;
  background: white;
  text-align: center;
  border-radius: 26px;
  box-shadow: 0 24px 64px -28px #0a1f3d55, 0 0 0 1px #0a3f9414;
  animation: enter .5s var(--ease) both;
}
.sheet h1 {
  letter-spacing: -.045em;
  line-height: 1.06;
}
.request-sheet {
  max-width: 650px;
  padding: clamp(22px, 4vw, 44px) clamp(24px, 5vw, 64px);
}
.document-art { width: clamp(120px, 17vw, 168px); display: block; margin: 0 auto 14px; }
.request-sheet h1 { margin: 16px 0 20px; font-size: clamp(1.9rem, 4.3vw, 3.35rem); }
.request-sheet h1 em { display: block; }
.request-sheet p { max-width: 48ch; margin-inline: auto; text-wrap: balance; }
.request-sheet p + p { margin-top: 12px; }
.request-sheet strong { color: var(--ink); font-weight: 600; }
.outline { color: var(--deep); border: 1px solid #94b5da; }
.outline:hover { background: var(--pale); }
.preview { padding-block: 84px 56px; min-height: 100svh; }
.preview .account-sky { bottom: 0; clip-path: none; }
.back-link {
  position: absolute;
  top: 18px;
  left: max(var(--content-gutter), (100% - var(--content-width)) / 2);
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: white;
  font-weight: 550;
  font-size: .9rem;
}
.login-sheet {
  min-width: 0;
  max-width: 438px;
  padding: clamp(26px, 4vw, 38px) clamp(20px, 4vw, 36px);
}
.account-logo { display: block; margin: auto; object-fit: contain; }
.login-sheet h1 { font-weight: 750; font-size: 2rem; margin: 10px 0 2px; }
.tagline { font-size: .92rem; }
.login-fields { margin-top: 28px; }
.options button, .eye {
  background: transparent;
  padding: 0;
  border-radius: 6px;
}
.options button { color: var(--deep); font-weight: 600; }
.options button:hover { text-decoration: underline; text-underline-offset: 3px; }
.field-note { margin: 10px 0; font-size: .82rem; text-align: left; }
.login-row, .options, .options label {
  display: flex;
  align-items: center;
  gap: 9px;
}
.login-row {
  min-height: 50px;
  padding: 0 4px 0 14px;
  border-radius: 12px;
  background: var(--pale);
  border: 1px solid #bdcde0;
  color: var(--sub);
  transition: background-color .18s, border-color .18s, box-shadow .18s;
}
.login-row:focus-within {
  color: var(--blue);
  background: white;
  border-color: var(--blue);
  box-shadow: 0 0 0 3px var(--tint);
}
.login-row input {
  flex: 1;
  min-width: 0;
  height: 46px;
  border: 0;
  outline: none;
  font: inherit;
  color: var(--ink);
  background: transparent;
}
.login-row input::placeholder { color: var(--sub); font-size: .9rem; }
.login-row + .login-row { margin-top: 14px; }
.eye { display: grid; place-items: center; width: 44px; height: 44px; flex: none; }
.eye:hover { background: var(--tint); color: var(--deep); }
.options {
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0 8px;
  margin: 5px 0 12px;
  color: var(--sub);
  font-size: .81rem;
}
.options label { gap: 6px; cursor: pointer; }
.options label, .options button { min-height: 44px; }
.options input { width: 16px; height: 16px; margin: 0; accent-color: var(--blue); }
.login-button { width: 100%; }
.back-link:hover { text-decoration: underline; text-underline-offset: 4px; }
@media (max-width: 520px) {
  .account-page { padding-inline: 16px; }
  .request-sheet { padding-inline: 18px; }
  .request-sheet p { font-size: .92rem; }
  .request-sheet .btn { width: 100%; }
  .login-sheet { padding-inline: 18px; }
  .preview { padding-block: 72px 24px; }
  .back-link { top: 12px; left: 20px; }
}
</style>
