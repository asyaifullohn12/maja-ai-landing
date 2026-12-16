<script setup>
import { ref } from "vue";
import {
  ArrowLeft, ArrowUpRight, CircleCheck, Eye, EyeOff, LockKeyhole, Mail, PanelsTopLeft,
} from "lucide-vue-next";
import { login, access } from "./content";

const props = defineProps({ isLogin: Boolean });
const showHelp = ref(false);
const visible = ref(false);
const complete = ref(false);
const feedback = ref("");
const example = { email: "demo@example.com", password: "demo123" };
const length = ref({ email: 0, password: 0 });

// Only keep progress through the two example strings, never arbitrary credentials.
function editExample(field, event) {
  const input = event.target;
  const sample = example[field];
  const value = field === "email" ? input.value.toLowerCase() : input.value;
  complete.value = false;
  if (!sample.startsWith(value)) {
    input.value = sample.slice(0, length.value[field]);
    feedback.value = "Gunakan akun contoh di atas atau pilih Isi Otomatis.";
    return;
  }
  length.value[field] = value.length;
  input.value = value;
  feedback.value = "";
}

function fillExample() {
  length.value = { email: example.email.length, password: example.password.length };
  feedback.value = "";
  complete.value = false;
  visible.value = false;
}

function simulate() {
  if (length.value.email !== example.email.length || length.value.password !== example.password.length) {
    feedback.value = "Lengkapi email dan password contoh untuk mencoba simulasi.";
    return;
  }
  visible.value = false;
  complete.value = true;
  feedback.value = "Login contoh berhasil. Tidak ada data yang disimpan.";
}

document.title = props.isLogin ? "Simulasi Masuk · AI MAJA" : "Ajukan Akses · AI MAJA";
document.querySelector('meta[name="description"]').content = props.isLogin
  ? "Simulasi login AI MAJA dengan akun contoh tanpa koneksi ke server autentikasi."
  : "Informasi pengajuan akses AI MAJA untuk OPD dan Pelaksana Layanan.";
</script>

<template>
  <main id="main" tabindex="-1" class="account-page" :class="{ preview: isLogin }">
    <div class="account-sky" aria-hidden="true"></div>

    <template v-if="isLogin">
      <a class="back-link" href="/"><ArrowLeft :size="18" />Kembali ke Beranda</a>
      <section class="sheet login-sheet" aria-labelledby="login-title">
        <img class="account-logo" src="/maja.png" alt="" width="56" height="56" />
        <h1 id="login-title"><span class="access-sr">Simulasi Masuk </span>AI MAJA</h1>
        <p class="tagline">Governance Intelligence</p>

        <div class="preview-note" id="demo-info">
          <strong>Simulasi Login</strong>
          <button type="button" @click="fillExample">Isi Otomatis</button>
          <span>Gunakan akun contoh. Jangan masukkan data pribadi.</span>
          <span class="example">{{ example.email }} · {{ example.password }}</span>
        </div>
        <div class="sample" role="group" aria-label="Simulasi login" aria-describedby="demo-info">
          <div class="sample-row">
            <Mail :size="18" aria-hidden="true" />
            <input type="text" inputmode="email" autocomplete="off" autocapitalize="none" spellcheck="false"
              aria-label="Email simulasi" placeholder="Email" aria-describedby="demo-info"
              :value="example.email.slice(0, length.email)" @input="editExample('email', $event)"
              @keydown.enter.prevent="$refs.demoPassword.focus()" />
          </div>
          <div class="sample-row">
            <LockKeyhole :size="18" aria-hidden="true" />
            <input ref="demoPassword" :type="visible ? 'text' : 'password'" autocomplete="new-password"
              autocapitalize="none" spellcheck="false" aria-label="Password simulasi"
              placeholder="Password" aria-describedby="demo-info" id="demo-password"
              :value="example.password.slice(0, length.password)" @input="editExample('password', $event)"
              @keydown.enter.prevent="simulate" />
            <button class="eye" type="button" aria-controls="demo-password"
              :aria-label="visible ? 'Sembunyikan password' : 'Tampilkan password'"
              @mousedown.prevent @click="visible = !visible">
              <component :is="visible ? EyeOff : Eye" :size="19" aria-hidden="true" />
            </button>
          </div>
          <div class="options">
            <label><input type="checkbox" />Ingat perangkat ini</label>
            <button type="button" :aria-expanded="showHelp" aria-controls="help"
              @click="showHelp = !showHelp">Lupa sandi?</button>
          </div>
          <p v-show="showHelp" id="help">Password contoh adalah <strong>{{ example.password }}</strong>. Simulasi ini tidak menyimpan data perangkat.</p>
          <button class="btn dark sample-login" type="button" @click="simulate">
            <CircleCheck v-if="complete" :size="18" aria-hidden="true" />
            {{ complete ? "Simulasi Berhasil" : "Coba Login" }}
          </button>
          <p role="status" class="feedback" :class="{ success: complete }">{{ feedback }}</p>
        </div>
        <a href="/#dashboard" class="demo-link">
          <PanelsTopLeft :size="17" />Lihat Contoh Dashboard
        </a>
        <p class="access-link">Belum punya akun? <a :href="access">Ajukan Akses</a></p>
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
  padding: clamp(26px, 4vw, 38px) clamp(20px, 4vw, 36px) 26px;
}
.account-logo { display: block; margin: auto; object-fit: contain; }
.login-sheet h1 { font-weight: 750; font-size: 2rem; margin: 10px 0 2px; }
.tagline { font-size: .92rem; }
.sample-row, .options, .options label, .demo-link {
  display: flex;
  align-items: center;
  gap: 9px;
}
.preview-note {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 3px 6px;
  background: #fff5df;
  color: #714302;
  padding: 8px 14px 12px;
  margin: 18px 0 16px;
  border-radius: 12px;
  font-size: .8rem;
  line-height: 1.45;
  text-align: left;
}
.preview-note span { grid-column: 1 / -1; text-wrap: pretty; }
.preview-note .example { font-weight: 600; margin-top: 2px; }
.preview-note button, .options button { background: transparent; padding: 0; min-height: 44px; }
.preview-note button { min-height: 32px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.sample-row {
  min-height: 50px;
  border-radius: 12px;
  padding: 0 4px 0 14px;
  background: var(--pale);
  border: 1px solid #bdcde0;
  color: var(--sub);
  margin-top: 12px;
  transition: background .2s, border-color .2s, box-shadow .2s;
}
.sample-row:focus-within {
  background: white;
  border-color: var(--blue);
  box-shadow: 0 0 0 3px var(--tint);
  color: var(--blue);
}
.sample-row input {
  width: 0;
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  height: 46px;
  background: transparent;
  font: inherit;
  color: var(--ink);
}
.sample-row input::placeholder { color: var(--sub); font-size: .9rem; }
.eye {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: transparent;
}
.eye:hover { color: var(--deep); background: var(--tint); }
.options { justify-content: space-between; flex-wrap: wrap; gap: 0 8px; margin: 6px 0 10px; color: var(--sub); font-size: .81rem; }
.options label { cursor: pointer; gap: 6px; min-height: 44px; }
.options input { accent-color: var(--blue); margin: 0; width: 16px; height: 16px; }
.options button, .demo-link, .access-link a { color: var(--deep); font-weight: 600; }
#help, .feedback { text-align: left; font-size: .84rem; }
#help { margin-bottom: 14px; }
.sample-login { width: 100%; }
.feedback:not(:empty) { margin-top: 12px; color: #a33222; }
.feedback.success { color: #186446; }
.demo-link { justify-content: center; margin: 10px 0 12px; min-height: 44px; font-size: .88rem; }
.access-link { border-top: 1px solid var(--line); padding-top: 18px; font-size: .86rem; text-wrap: balance; }
.access-link a { white-space: nowrap; }
.preview a:hover, .options button:hover { text-decoration: underline; text-underline-offset: 4px; }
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
