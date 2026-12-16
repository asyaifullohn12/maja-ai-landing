<script setup>
import { ref } from "vue";
import {
  ArrowLeft, ArrowUpRight, Clock3, LockKeyhole, Mail, PanelsTopLeft, Square,
} from "lucide-vue-next";
import { login, access } from "./content";

const props = defineProps({ isLogin: Boolean });
const showHelp = ref(false);

document.title = props.isLogin ? "Pratinjau Masuk · AI MAJA" : "Ajukan Akses · AI MAJA";
document.querySelector('meta[name="description"]').content = props.isLogin
  ? "Pratinjau halaman masuk AI MAJA. Login belum tersedia."
  : "Informasi pengajuan akses AI MAJA untuk OPD dan Pelaksana Layanan.";
</script>

<template>
  <main id="main" tabindex="-1" class="account-page" :class="{ preview: isLogin }">
    <div class="account-sky" aria-hidden="true"></div>

    <template v-if="isLogin">
      <a class="back-link" href="/"><ArrowLeft :size="18" />Kembali ke Beranda</a>
      <section class="sheet login-sheet" aria-labelledby="login-title">
        <img class="account-logo" src="/maja.png" alt="" width="56" height="56" />
        <h1 id="login-title"><span class="access-sr">Pratinjau Masuk </span>AI MAJA</h1>
        <p class="tagline">Governance Intelligence</p>

        <div class="preview-note">
          <Clock3 :size="17" aria-hidden="true" />
          <span><strong>Pratinjau</strong> · Login masih dalam pengembangan.</span>
        </div>
        <div class="sample" role="group" aria-label="Contoh tampilan login">
          <div class="sample-row"><Mail :size="18" />Email</div>
          <div class="sample-row"><LockKeyhole :size="18" />Password</div>
          <div class="options">
            <span><Square :size="16" />Ingat perangkat ini</span>
            <button type="button" :aria-expanded="showHelp" aria-controls="help"
              @click="showHelp = !showHelp">Lupa sandi?</button>
          </div>
          <p v-show="showHelp" id="help">Pemulihan sandi belum tersedia di pratinjau ini.</p>
          <button class="btn sample-login" type="button" disabled>Login</button>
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
  max-width: 438px;
  padding: clamp(26px, 4vw, 38px) clamp(20px, 4vw, 36px) 26px;
}
.account-logo { display: block; margin: auto; object-fit: contain; }
.login-sheet h1 { font-weight: 750; font-size: 2rem; margin: 10px 0 2px; }
.tagline { font-size: .92rem; }
.preview-note, .sample-row, .options, .options span, .demo-link {
  display: flex;
  align-items: center;
  gap: 9px;
}
.preview-note {
  background: #fff5df;
  color: #754700;
  padding: 10px 12px;
  margin: 22px 0 16px;
  border-radius: 12px;
  font-size: .8rem;
  line-height: 1.5;
  text-align: left;
  text-wrap: balance;
}
.sample-row {
  min-height: 48px;
  border-radius: 12px;
  padding: 0 16px;
  background: var(--pale);
  border: 1px solid var(--line);
  color: var(--sub);
  font-size: .9rem;
  margin-top: 12px;
}
.options { justify-content: space-between; flex-wrap: wrap; gap: 0 8px; margin: 6px 0 10px; color: var(--sub); font-size: .81rem; }
.options span { gap: 6px; }
.options button { background: transparent; padding: 0; min-height: 44px; }
.options button, .demo-link, .access-link a { color: var(--deep); font-weight: 600; }
#help { text-align: left; font-size: .84rem; margin-bottom: 14px; }
.sample-login { width: 100%; color: #425a77; background: #dee8f3; cursor: not-allowed; transform: none; }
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
