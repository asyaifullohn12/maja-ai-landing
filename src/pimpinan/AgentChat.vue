<script setup>
import { ref, computed, nextTick } from "vue";
import { profile } from "./profile";
import { Sparkles, Send, ArrowUpRight, ChevronDown } from "lucide-vue-next";

const props = defineProps({ indicator: Object });
const model = defineModel("model", { type:String, required:true });
const text = ref("");
const input = ref(null);
const notice = ref(false);
const suggestion = computed(() => props.indicator
  ? "Dokumen apa saja yang dibutuhkan untuk level 1?"
  : "Layanan paling bagus saya apa, ya?");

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
    <div class="context">
      <template v-if="indicator">
        <span class="ld-agent-number">{{indicator.id}}</span>
        <div>
          <small>Agent Indikator · {{indicator.domain}}</small>
          <h2>{{indicator.agent}}</h2>
        </div>
      </template>
      <template v-else><Sparkles :size="20"/>Super Agent AI</template>
    </div>
    <div class="welcome">
      <img src="/maja.png" alt="AI MAJA" width="58" height="58">
      <h1>Selamat datang, {{profile.name}}</h1>
      <p>{{indicator?'Tanyakan apa pun tentang indikator ini.':'Tanyakan apa pun tentang capaian Indeks PEMDI di wilayah Anda.'}}</p>
    </div>
    <div class="composer">
      <p role="status" v-if="notice">Pesan belum dikirim. Layanan AI belum terhubung.</p>
      <button class="suggestion" @click="suggest">{{suggestion}}<ArrowUpRight :size="16"/></button>
      <div class="write">
        <textarea ref="input" v-model="text" rows="3" placeholder="Silakan tanya apa pun kepada kami…"
          aria-label="Pesan untuk MAJA AI" @input="notice=false" @keydown.enter.exact.prevent="submit"></textarea>
        <div class="toolbar">
          <label class="model">
            <span>Model AI</span>
            <select v-model="model">
              <option v-for="level in ['High', 'Medium', 'Low']" :key="level">{{level}}</option>
            </select>
            <ChevronDown :size="16" aria-hidden="true"/>
          </label>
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
.context,.toolbar,.composer button { display:flex; gap:8px; align-items:center; }
.context { font-weight:550; border-bottom:1px solid var(--line); padding:5px 2px 16px; }
.context svg,.suggestion svg { color:var(--blue); }
.context small { display:block; font-size:.78rem; margin-bottom:4px; font-weight:500; }
.context .ld-agent-number {
  width:42px; height:42px; font-size:1rem; background:var(--blue); color:white;
  border:none; flex:none;
}
.context h2 { font-size:clamp(1.05rem,1.45vw,1.3rem); line-height:1.3; text-wrap:balance; }
@media(max-width:600px) {
  .context .ld-agent-number { width:36px; height:36px; font-size:.9rem; }
  .context { align-items:flex-start; }
}
.context { margin-inline:auto; width:min(100%,880px); gap:12px; }
.welcome { overflow-wrap:anywhere; max-width:720px; margin:auto; }
.welcome { text-align:center; padding:40px 0; }
.welcome h1 { font-size:2rem; font-weight:700; line-height:1.18; letter-spacing:-.035em; margin:16px auto 12px; }
.composer { width:min(100%,820px); margin:0 auto clamp(4px,5vh,50px); }
.composer p { margin:0 0 12px; }
.composer .suggestion { font-size:.79rem; border-radius:22px; padding:8px 13px; margin-bottom:9px; font-weight:510; }
.suggestion { min-height:42px; }
.composer .suggestion:hover { background:#eef5ff; color:var(--blue); }
.write,.composer .suggestion { border:1px solid var(--edge); background:white; }
.write { border-radius:18px; padding:16px; box-shadow:0 6px 24px #1439660a; }
.write:focus-within { border-color:#85afe4; box-shadow:0 0 0 3px #0f55b511; }
.write textarea { display:block; width:100%; color:var(--ink); border:none; padding:0; font:inherit; outline:0; resize:none; }
.toolbar { justify-content:space-between; margin-top:10px; }
.model {
  position:relative; display:flex; align-items:center; border:1px solid var(--edge);
  border-radius:10px; background:var(--pale); font-size:.83rem; min-height:42px;
  transition:border-color .18s, background-color .18s;
}
.model span,.model svg { position:absolute; pointer-events:none; }
.model span { left:12px; color:var(--muted); font-weight:500; }
.model svg { right:10px; color:var(--blue); }
.toolbar .model select {
  appearance:none; cursor:pointer; padding:0 33px 0 79px; height:42px;
  border:0; background:transparent; font-weight:620; color:var(--deep); border-radius:10px;
}
.model:hover,.model:focus-within { border-color:#98b8e2; background:#edf5ff; }
.toolbar .model select:focus-visible { outline:2px solid var(--blue); outline-offset:1px; }
@media(max-width:600px) {
  .toolbar .model select { font-size:1rem; padding-inline:77px 28px; }
}
.toolbar button { justify-content:center; width:44px; height:44px; border-radius:12px; background:var(--blue); color:white; }
.toolbar button:disabled { opacity:.45; cursor:default; }
.toolbar button:enabled:hover { background:var(--deep); }
@media(max-width:600px) {
  .chat { padding:16px; }
  .welcome h1 { font-size:1.5rem; }
  .welcome { padding:8vh 0 30px; }
  .write { padding:12px; }
  .write textarea { font-size:1rem; }
  .composer { margin-bottom:0; }
}
@media(max-height:600px) {
  .welcome { padding:20px 0; }
  .welcome img { width:36px; height:36px; }
  .welcome h1 { margin:6px 0; font-size:1.4rem; }
}
</style>
