<script setup>
import { ref } from "vue";
import { ArrowLeft, ArrowUpRight, Eye, EyeOff, LockKeyhole, Mail, Info, X } from "lucide-vue-next";
import { login } from "./content";

const props = defineProps({ isLogin: Boolean });

const example = { email: "demo@example.com", password: "demo123" };
const progress = ref({ email: 0, password: 0 });
const visible = ref(false);
const notice = ref("");
const passwordField = ref(null);

// Store only how much of each fixed example was typed.
function edit(field, event) {
  const input = event.target;
  const sample = example[field];
  const value = field === "email" ? input.value.toLowerCase() : input.value;
  if (!sample.startsWith(value)) {
    input.value = sample.slice(0, progress.value[field]);
    notice.value = "Hanya akun contoh yang bisa digunakan. Pilih akun contoh untuk mengisi otomatis.";
    return;
  }
  notice.value = "";
  progress.value[field] = value.length;
  input.value = value;
}

function fillExample() {
  progress.value = { email: example.email.length, password: example.password.length };
  visible.value = false;
  notice.value = "";
}

function loginNotice() {
  visible.value = false;
  notice.value = "Login masih dalam perbaikan. Silakan coba lagi nanti.";
}

document.title = props.isLogin ? "Login · AI MAJA" : "Ajukan Akses · AI MAJA";
document.querySelector('meta[name="description"]').content = props.isLogin
  ? "Halaman masuk AI MAJA. Login belum aktif."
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
        <p class="tagline">Governance Intelligence</p>

        <div class="login-fields" role="group" aria-label="Login" aria-describedby="account-hint"
          @keydown.esc="notice = ''">
          <p id="account-hint">
            Hanya untuk akun contoh
            <button type="button" class="example" @click="fillExample" title="Isi akun contoh">
              {{ example.email }} · {{ example.password }}
            </button>
          </p>
          <div class="login-row">
            <Mail :size="18" aria-hidden="true" />
            <input type="text" inputmode="email" autocomplete="off" autocapitalize="none" spellcheck="false"
              aria-label="Email" placeholder="Email" aria-describedby="account-hint"
              :value="example.email.slice(0, progress.email)" @input="edit('email', $event)"
              @keydown.enter.prevent="passwordField.focus()" />
          </div>
          <div class="login-row">
            <LockKeyhole :size="18" aria-hidden="true" />
            <input ref="passwordField" id="example-password" :type="visible ? 'text' : 'password'"
              autocomplete="new-password" autocapitalize="none" spellcheck="false"
              aria-label="Password" placeholder="Password" aria-describedby="account-hint"
              :value="example.password.slice(0, progress.password)" @input="edit('password', $event)"
              @keydown.enter.prevent="loginNotice" />
            <button class="eye" type="button" aria-controls="example-password"
              :aria-label="visible ? 'Sembunyikan password' : 'Tampilkan password'"
              @mousedown.prevent @click="visible = !visible">
              <component :is="visible ? Eye : EyeOff" :size="19" aria-hidden="true" />
            </button>
          </div>
          <div class="options">
            <label><input type="checkbox" autocomplete="off"
              @change="notice = $event.target.checked ? 'Pilihan ini hanya berlaku selama halaman terbuka.' : ''" />
              Ingat perangkat ini</label>
            <button type="button" @click="notice = 'Pemulihan sandi masih dalam perbaikan.'">Lupa sandi?</button>
          </div>
          <button class="btn dark login-button" type="button" @click="loginNotice">Login</button>
          <div role="status" aria-live="polite">
            <div v-if="notice" class="notice">
              <Info :size="17" aria-hidden="true" />
              <span>{{ notice }}</span>
              <button type="button" aria-label="Tutup pemberitahuan" @click="notice = ''">
                <X :size="17" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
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
        <a class="btn outline" :href="login">Masuk <ArrowUpRight /></a>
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
.login-fields { margin-top: 18px; }
#account-hint { font-size: .81rem; line-height: 1.5; margin-bottom: 14px; }
.example, .options button, .eye, .notice button {
  background: transparent;
  padding: 0;
  border-radius: 6px;
}
.example { display: block; margin: 0 auto; min-height: 28px; }
.example, .options button { color: var(--deep); font-weight: 600; }
.example:hover, .options button:hover { text-decoration: underline; text-underline-offset: 3px; }
.login-row, .options, .options label, .notice {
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
.eye, .notice button { display: grid; place-items: center; width: 44px; height: 44px; flex: none; }
.eye:hover, .notice button:hover { background: var(--tint); color: var(--deep); }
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
.notice {
  margin-top: 14px;
  padding: 6px 4px 6px 12px;
  border-radius: 12px;
  background: var(--pale);
  color: var(--deep);
  text-align: left;
  font-size: .84rem;
  line-height: 1.5;
  animation: enter .22s var(--ease) both;
}
.notice span { flex: 1; }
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
