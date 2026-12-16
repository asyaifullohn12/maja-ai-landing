<script setup>
import { ref, computed, nextTick } from "vue";
import { profile } from "./profile";
import { Bot, Send, ChevronDown } from "lucide-vue-next";

const props = defineProps({ indicator: Object });
const text = ref("");
const input = ref(null);
const notice = ref(false);
const suggestion = computed(() => props.indicator
  ? "Dokumen apa saja yang dibutuhkan untuk Level 1?"
  : "Layanan paling bagus saya apa ya?");

async function suggest() {
  notice.value = false;
  text.value = suggestion.value;
  await nextTick();
  input.value.focus();
}

function submit() {
  if (text.value.trim()) notice.value = true;
}
</script>

<template>
  <section class="chat" aria-label="Percakapan AI">
    <div v-if="indicator" class="context"><Bot :size="20"/>Agent Indikator</div>
    <div class="welcome">
      <img src="/maja.png" alt="AI MAJA" width="58" height="58">
      <h1>Selamat datang, {{profile.name}}</h1>
      <p>{{indicator?'Tanyakan apa pun tentang indikator ini.':'Tanyakan apa pun tentang capaian Indeks Pemdi di wilayah Anda.'}}</p>
    </div>
    <div class="composer">
      <p role="status" v-if="notice">Pesan belum dikirim. Layanan AI belum terhubung.</p>
      <button class="suggestion" @click="suggest">{{suggestion}}</button>
      <div class="write">
        <textarea ref="input" v-model="text" rows="3" placeholder="Silahkan tanya apapun kepada kami…"
          aria-label="Pesan untuk MAJA AI" @input="notice=false" @keydown.enter.exact.prevent="submit"></textarea>
        <div class="toolbar">
          <label>Model AI · <select aria-label="Model AI"><option>medium</option></select><ChevronDown :size="16"/></label>
          <button aria-label="Kirim pesan" :disabled="!text.trim()" @click="submit"><Send :size="18"/></button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.chat {
  position:relative; isolation:isolate; overflow:hidden; padding:24px clamp(16px,3vw,42px) 30px;
  display:flex; flex-direction:column; min-height:calc(100dvh - var(--bar)); background:#f9fafc;
  animation:ld-in .2s ease-out;
}
.chat::before,.chat::after {
  content:""; position:absolute; z-index:-1; width:min(500px,50%); aspect-ratio:1;
  background:url("/maja.png") center/contain no-repeat; opacity:.029; pointer-events:none;
}
.chat::before { top:0; left:0; transform:translate(-16%,-38%) rotate(-12deg); }
.chat::after { bottom:0; right:0; transform:translate(5%,37%) rotate(15deg); }
.context,.toolbar,.toolbar label,.composer button { display:flex; gap:8px; align-items:center; }
.context { font-weight:550; border-bottom:1px solid var(--line); padding:5px 2px 16px; }
.context svg { color:var(--blue); }
.welcome { text-align:center; padding:clamp(46px,12vh,132px) 0 48px; }
.welcome h1 { font-size:2rem; font-weight:700; line-height:1.18; letter-spacing:-.035em; margin:16px auto 12px; }
.composer { margin-top:auto; }
.composer p { margin:0 0 12px; }
.composer .suggestion { font-size:.79rem; border-radius:22px; padding:8px 13px; margin-bottom:9px; font-weight:510; }
.suggestion::before { content:""; background:#8c9bb0; width:6px; height:6px; border-radius:50%; flex:none; }
.composer .suggestion:hover { background:#eef5ff; color:var(--blue); }
.write,.composer .suggestion,.toolbar label { border:1px solid var(--edge); background:white; }
.write { border-radius:15px; padding:16px; }
.write:focus-within { border-color:#85afe4; box-shadow:0 0 0 3px #0f55b511; }
.write textarea { display:block; width:100%; color:var(--ink); border:none; padding:0; font:inherit; outline:0; resize:none; }
.toolbar { justify-content:flex-end; margin-top:10px; }
.toolbar label { position:relative; font-size:.85rem; font-weight:610; height:39px; padding:0 12px; border-radius:9px; }
.toolbar select { appearance:none; background:none; font-weight:450; color:var(--sub); cursor:pointer; padding:0 20px 0 0; height:100%; border:none; }
.toolbar label svg { pointer-events:none; position:absolute; right:10px; }
.toolbar button { justify-content:center; width:40px; height:40px; background:var(--blue); color:white; }
.toolbar button:disabled { opacity:.45; cursor:default; }
.toolbar button:enabled:hover { background:var(--deep); }
@media(max-width:600px) {
  .chat { padding:16px; }
  .welcome h1 { font-size:1.5rem; }
  .welcome { padding:8vh 0 30px; }
  .write { padding:12px; }
  .write textarea { font-size:1rem; }
  .toolbar label { padding:0 9px; font-size:.8rem; }
}
@media(max-height:600px) {
  .welcome { padding:20px 0; }
  .welcome img { width:36px; height:36px; }
  .welcome h1 { margin:6px 0; font-size:1.4rem; }
}
</style>
