<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import {
  BookOpen, BookText, Handshake, ChartNoAxesColumnIncreasing, Layers3, ListChecks,
  FileText, Download, ChevronDown, ChevronLeft, ChevronRight, FolderOpen, MessageSquareText, CircleHelp,
  Lightbulb, Eye, EyeOff, Copy, Check, ArrowUp, Files as FilesIcon,
} from "lucide-vue-next";
import { introduction, glossary, levels, steps, guides, templates, report, questions, reminders, faqs } from "./literacy";

const shortcuts = [
  ["pemdi", "Apa itu PEMDI?"], ["kamus", "Kamus Istilah"], ["level", "Level Kematangan"],
  ["mulai", "Mulai dari Mana?"], ["sosialisasi", "Dokumen Sosialisasi"], ["panduan", "Panduan PDF"],
  ["template", "Template Dokumen"], ["laporan", "Contoh Laporan"], ["tanya", "Cara Bertanya"],
  ["ingat", "Yang Perlu Diingat"], ["faq", "FAQ"], ["industri", "Ajakan Industri"],
];
const contents = ref(null);
const track = ref(null);
const active = ref("pemdi");
const showBack = ref(false);
const atStart = ref(true);
const atEnd = ref(false);
let sections = [];
let frame = 0;
let observer;
let preferred = "";

function updateEdges() {
  const el = track.value;
  atStart.value = el.scrollLeft < 2;
  atEnd.value = el.scrollWidth - el.clientWidth - el.scrollLeft < 2;
}
function slide(direction) {
  const el = track.value;
  el.scrollBy({ left:direction * el.clientWidth * .8 });
}
function reveal(id) {
  const el = track.value;
  const button = el.querySelector('[aria-controls="' + id + '"]');
  el.scrollTo({ left:button.offsetLeft - (el.clientWidth - button.offsetWidth) / 2 });
}
function syncReading() {
  frame = 0;
  showBack.value = window.scrollY > 8;
  const nav = contents.value;
  const offset = parseFloat(getComputedStyle(nav).top) + nav.offsetHeight;
  const line = offset + Math.min(112, Math.max(24, (window.innerHeight - offset) * .16));
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const positions = sections.map(section => section.getBoundingClientRect().top);
  let index = 0;
  for (let i = 1; i < positions.length; i++) {
    if (positions[i] > line) break;
    if (positions[i] > positions[index] + 1) index = i;
  }
  // Side-by-side sections share a reading position. Respect the chosen column.
  const choice = sections.findIndex(section => section.id === preferred);
  if (bottom) {
    index = choice >= 0 && positions[choice] >= offset - 2 && positions[choice] < window.innerHeight
      ? choice : sections.length - 1;
  } else if (choice >= 0 && Math.abs(positions[choice] - positions[index]) < 2) {
    index = choice;
  }
  const id = sections[index].id;
  if (active.value !== id) {
    active.value = id;
    reveal(id);
  }
}
function scheduleReading() {
  if (!frame) frame = requestAnimationFrame(syncReading);
}
function preferPanel(event) {
  const section = event.target.closest("section[id]");
  if (section) {
    preferred = section.id;
    scheduleReading();
  }
}
onMounted(() => {
  sections = shortcuts.map(([id]) => document.getElementById(id));
  observer = new ResizeObserver(() => {
    updateEdges();
    reveal(active.value);
    scheduleReading();
  });
  observer.observe(track.value);
  observer.observe(contents.value.parentElement);
  window.addEventListener("scroll", scheduleReading, {passive:true});
  window.addEventListener("resize", scheduleReading);
});
onBeforeUnmount(() => {
  observer.disconnect();
  cancelAnimationFrame(frame);
  window.removeEventListener("scroll", scheduleReading);
  window.removeEventListener("resize", scheduleReading);
});
const guide = ref(0);
const current = computed(() => guides[guide.value]);
const preview = ref(false);
const expanded = ref(0);
const copied = ref(-1);
const message = ref("");
function backToTop() {
  preferred = "";
  document.getElementById("awal").focus({ preventScroll:true });
  window.scrollTo({ top:0 });
  track.value.scrollTo({ left:0 });
}
function jump(id) {
  preferred = id;
  const target = document.getElementById(id);
  target.focus({ preventScroll:true });
  target.scrollIntoView({ block:"start" });
  scheduleReading();
}
async function copyExample(i) {
  try {
    await navigator.clipboard.writeText(questions[i][1]);
    message.value = "Pertanyaan disalin.";
    copied.value = i;
  } catch {
    message.value = "Pilih teks pertanyaan untuk menyalinnya secara manual.";
  }
}
</script>

<template>
  <div class="literacy" @focusin="preferPanel" @pointerdown="preferPanel">
    <div class="page-title" id="awal" tabindex="-1"><h1>Literasi Digital</h1></div>
    <section class="reading-cover">
      <h2>Siap menghadapi penilaian PEMDI?</h2>
      <p>Panduan singkat untuk membantu OPD memahami PEMDI, menyiapkan bukti dukung, dan memanfaatkan MAJA AI — tanpa perlu latar belakang teknis.</p>
      <div class="facts">
        <span><Layers3/>7 Aspek</span><span><ListChecks/>20 Indikator</span><span><ChartNoAxesColumnIncreasing/>5 Level Kematangan</span>
      </div>
    </section>
    <nav class="contents" ref="contents" aria-label="Daftar isi">
      <button class="ld-icon" aria-label="Geser daftar isi ke kiri" :disabled="atStart" @click="slide(-1)"><ChevronLeft/></button>
      <div class="jump-list" ref="track" @scroll.passive="updateEdges">
        <button v-for="[id,label] in shortcuts" :key="id" :aria-controls="id"
          :aria-current="active===id?'location':null" @click="jump(id)">{{label}}</button>
      </div>
      <button class="ld-icon" aria-label="Geser daftar isi ke kanan" :disabled="atEnd" @click="slide(1)"><ChevronRight/></button>
      <button v-show="showBack" class="back-start" aria-label="Kembali ke atas" title="Kembali ke atas" @click="backToTop">
        <ArrowUp aria-hidden="true"/><span>Kembali ke atas</span>
      </button>
    </nav>
    <div class="reading-pair">
      <section id="pemdi" tabindex="-1" class="ld-panel">
        <h2><BookOpen/>Apa itu PEMDI?</h2>
        <p>PEMDI (Pemerintah Digital) adalah cara pemerintah memakai teknologi digital agar layanan publik lebih cepat, mudah, dan transparan. Indeks PEMDI adalah “rapor” yang mengukur seberapa matang sebuah instansi dalam menyelenggarakannya.</p>
        <dl><div v-for="[q,a] in introduction" :key="q"><dt>{{q}}</dt><dd>{{a}}</dd></div></dl>
      </section>
      <section id="kamus" tabindex="-1" class="ld-panel">
        <h2><BookText/>Kamus Istilah</h2>
        <dl class="glossary"><div v-for="[name,meaning] in glossary" :key="name"><dt>{{name}}</dt><dd>{{meaning}}</dd></div></dl>
      </section>
    </div>

    <section id="level" tabindex="-1" class="ld-panel">
      <h2><ChartNoAxesColumnIncreasing/>Lima Level Kematangan</h2>
      <p>Semakin tinggi levelnya, semakin teratur dan terukur penyelenggaraannya.</p>
      <ol class="levels">
        <li v-for="([name,desc,score],i) in levels" :key="name">
          <span class="n">L{{i+1}}</span>
          <strong>{{name}}</strong>
          <p>{{desc}}</p>
          <small>Skor {{score}}</small>
        </li>
      </ol>
    </section>
    <div class="reading-pair">
      <section id="mulai" tabindex="-1" class="ld-panel">
        <h2><ListChecks/>Mulai dari mana?</h2>
        <ol class="how"><li v-for="(text,i) in steps" :key="i"><span class="n">{{i+1}}</span>{{text}}</li></ol>
      </section>
      <section id="sosialisasi" tabindex="-1" class="ld-panel">
        <h2><FilesIcon/>Dokumen Sosialisasi</h2>
        <p>Materi sosialisasi PEMDI yang dapat diunduh.</p>
        <div class="blank-data"><FolderOpen/><strong>Dokumen sosialisasi belum tersedia.</strong></div>
      </section>
    </div>

    <section class="ld-panel" id="panduan" tabindex="-1">
      <h2><FileText/>Panduan PDF</h2>
      <p>Baca langsung di sini atau unduh untuk dibagikan ke tim OPD Anda.</p>
      <div class="guide-switch ld-switch" role="group" aria-label="Panduan PDF">
        <button v-for="(g,i) in guides" :key="g.url" :aria-pressed="i===guide" @click="guide=i">{{g.name}}</button>
      </div>
      <div class="guide-row">
        <p>{{current.description}}</p>
        <div>
          <button class="ld-link" :aria-expanded="preview" @click="preview=!preview"><EyeOff v-if="preview"/><Eye v-else/>{{preview?'Tutup pratinjau':'Pratinjau'}}</button>
          <a :href="current.url" target="_blank" rel="noopener noreferrer" download><Download/>Unduh PDF</a>
        </div>
      </div>
      <iframe v-if="preview" :key="current.url" :src="current.url" :title="'Pratinjau '+current.name" referrerpolicy="no-referrer"></iframe>
    </section>

    <section class="ld-panel" id="template" tabindex="-1">
      <h2><FolderOpen/>Template Dokumen</h2>
      <p>Dokumen yang paling sering diminta sebagai bukti dukung.</p>
      <div class="templates">
        <div v-for="[name,desc,group] in templates" :key="name">
          <FileText/><div><strong>{{name}}</strong><p>{{desc}}</p></div><small>Aspek {{group}}</small>
        </div>
      </div>
      <p>Tidak punya contoh dokumennya? Minta MAJA AI membuatkan draf, lalu sesuaikan dengan kondisi OPD Anda.</p>
    </section>

    <div class="reading-pair">
      <section id="laporan" tabindex="-1" class="ld-panel">
        <h2><FileText/>Contoh Isi Laporan Hasil Analisis</h2>
        <ol class="how"><li v-for="([label,desc],i) in report" :key="label">
          <span class="n">0{{i+1}}</span><div><strong>{{label}}</strong><p>{{desc}}</p></div>
        </li></ol>
        <p>Laporan dibuat otomatis di tiap halaman indikator dan tersimpan di menu <a href="/riwayat">Riwayat</a>, sehingga dapat dibuka kembali kapan saja.</p>
      </section>
      <section id="tanya" tabindex="-1" class="ld-panel">
        <h2><MessageSquareText/>Cara Bertanya ke MAJA AI</h2>
        <div v-for="([label,text],i) in questions" :key="label" class="example">
          <div><strong>{{label}}</strong><p>“{{text}}”</p></div>
          <button class="ld-icon" title="Salin pertanyaan" :aria-label="'Salin pertanyaan '+(i+1)" @click="copyExample(i)">
            <Check v-if="copied===i"/><Copy v-else/>
          </button>
        </div>
        <p role="status">{{message}}</p>
      </section>
    </div>
    <section id="ingat" tabindex="-1" class="ld-panel">
      <h2><Lightbulb/>Yang Perlu Diingat</h2>
      <ul><li v-for="r in reminders" :key="r">{{r}}</li></ul>
    </section>
    <section id="faq" tabindex="-1" class="ld-panel">
      <h2><CircleHelp/>Pertanyaan yang Sering Diajukan</h2>
      <div class="faq-row" v-for="([q,a],i) in faqs" :key="q">
        <button :aria-expanded="expanded===i" :aria-controls="'answer-'+i" @click="expanded=expanded===i?-1:i">
          {{q}} <ChevronDown/>
        </button>
        <p :id="'answer-'+i" v-show="expanded===i">{{a}}</p>
      </div>
    </section>
    <section id="industri" tabindex="-1" class="ld-panel credit" aria-labelledby="credit-title">
      <h2 id="credit-title"><Handshake/>Ajakan Industri 2026</h2>
      <p>MAJA AI lahir dari kolaborasi perguruan tinggi dan industri untuk membantu pemerintah daerah menyiapkan penilaian PEMDI dengan lebih mudah.</p>
      <dl>
        <div><dt>Perguruan tinggi</dt><dd>Universitas Brawijaya</dd></div>
        <div><dt>Mitra industri</dt><dd>PT Link Apisindo Media</dd></div>
        <div><dt>Ketua tim</dt><dd>Prof. Eko Ganis Sukoharsono, S.E., M.Com.Hons., Ph.D.</dd></div>
      </dl>
      <p>Didanai oleh <strong>Hilirriset</strong>.</p>
    </section>
  </div>
</template>

<style scoped>
.literacy {
  --reading-gap:clamp(16px,1.6vw,24px);
  --reading-pad:clamp(18px,2vw,30px);
  display:grid; gap:var(--reading-gap); grid-template-columns:minmax(0,1fr); }
.literacy { --toc-height:56px; }
.literacy :is(section[tabindex],section button,section a) {
  scroll-margin-top:calc(var(--bar) + var(--toc-height) + 16px);
}
.literacy h2, .facts, .facts span, .guide-row, .guide-row div, .guide-row a, .example, .faq-row button, .how li {
  display:flex; gap:10px; align-items:center;
}
.literacy .ld-panel { padding:var(--reading-pad); min-width:0; }
.literacy h2 { text-wrap:balance; align-items:flex-start; line-height:1.3; }
.literacy .ld-panel h2 { font-size:clamp(1.19rem,1.5vw,1.375rem); font-weight:700; letter-spacing:-.022em; }
.literacy .ld-panel>h2+p { margin-top:12px; max-width:76ch; }
.literacy .ld-panel :is(p,dd) { text-wrap:pretty; }
.literacy .ld-panel dd { color:var(--muted); }
.literacy .ld-panel strong+p, #pemdi dt+dd { margin-top:5px; }
.literacy .ld-panel :is(dt,strong) { font-weight:630; line-height:1.45; }
.literacy .ld-panel :is(.templates,.example) strong, .literacy dt { font-size:.945rem; }
.literacy .ld-panel :is(.how,.templates)+p {
  padding-top:17px; border-top:1px solid var(--edge); max-width:80ch;
}
.literacy svg { width:21px; height:21px; }
.ld-panel h2 svg, .templates svg { color:var(--blue); margin-top:2px; }
.literacy h2+p { margin-top:10px; }
.literacy :is(p,dd,li) { font-size:clamp(.9rem,1.06vw,.96rem); line-height:1.7; }
.literacy p a { color:var(--blue); text-decoration:underline; }
.reading-cover {
  background:linear-gradient(108deg,#06347af7,#124fa9dc 56%,#316dba66),url("../assets/sky.jpg") center 60%/cover;
  padding:30px 32px; border-radius:16px; color:white;
}
.reading-cover h2 { font-size:1.75rem; }
.reading-cover p { max-width:65ch; color:#f2f7ff; font-size:.94rem; }
.facts { margin-top:22px; flex-wrap:wrap; gap:15px 24px; }
.facts span { gap:7px; font-weight:530; }
.facts svg { width:19px; height:19px; }
.literacy .contents {
  display:grid; grid-template-columns:auto minmax(0,1fr) auto auto; gap:4px;
  position:sticky; top:var(--bar); z-index:4; align-self:start;
  height:var(--toc-height); padding:5px; background:white;
  border:1px solid var(--edge); border-radius:14px; box-shadow:0 3px 12px #163e7110;
}
.contents button { scroll-margin-top:0; }
.contents .ld-icon:disabled { opacity:.32; cursor:default; background:none; }
.jump-list {
  display:flex; align-items:center; gap:4px; position:relative; overflow-x:auto;
  scroll-behavior:smooth; scrollbar-width:none; overscroll-behavior-x:contain;
}
.jump-list::-webkit-scrollbar { display:none; }
.jump-list button {
  position:relative; flex:none; white-space:nowrap; padding:0 13px; min-height:42px;
  color:var(--sub); font-size:.855rem; font-weight:560;
}
.jump-list button:hover { background:var(--pale); color:var(--deep); }
.jump-list button[aria-current] { background:#eaf3ff; color:var(--deep); }
.jump-list button[aria-current]::after {
  content:""; position:absolute; bottom:0; left:13px; right:13px;
  height:3px; border-radius:3px; background:var(--blue);
}
.jump-list button:focus-visible { outline-offset:-3px; }
@media(prefers-reduced-motion:reduce) { .jump-list { scroll-behavior:auto; } }
.guide-row button { min-height:44px; }
.reading-pair { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:var(--reading-gap); }
dl { margin-top:20px; }
dl>div { padding:15px 0; border-top:1px solid var(--edge); }
dl>div:last-child { padding-bottom:0; }
.glossary>div { display:grid; grid-template-columns:minmax(64px,22%) 1fr; gap:14px; }
.glossary dt { color:var(--deep); }
ol { list-style:none; padding:0; margin-top:18px; }
.literacy small { color:var(--deep); font-weight:540; }
.n { display:grid; place-items:center; width:31px; height:31px; flex:none; border-radius:50%; background:#ecf4ff; font-size:.85rem; font-weight:630; color:var(--deep); }
.levels li {
  display:grid; align-items:center; grid-template-columns:40px minmax(165px,1fr) minmax(0,2fr) 132px;
  gap:16px; padding:17px 0; border-top:1px solid var(--edge);
}
.levels li:nth-child(1) { --tone:#a32a30; --fill:#feecee; --badge:#c03942; }
.levels li:nth-child(2) { --tone:#9c420c; --fill:#fff0e4; --badge:#bc4d10; }
.levels li:nth-child(3) { --tone:#775202; --fill:#fff6d5; --badge:#926500; }
.levels li:nth-child(4) { --tone:#104ea0; --fill:#eaf3ff; --badge:var(--blue); }
.levels li:nth-child(5) { --tone:#006544; --fill:#e1f7ed; --badge:#087851; }
.levels .n { width:40px; height:40px; border-radius:12px; color:white; background:var(--badge); }
.levels strong { color:var(--tone); font-size:.93rem; line-height:1.45; text-wrap:balance; }
.levels small { justify-self:end; font-size:.805rem; color:var(--tone); background:var(--fill); font-weight:600; white-space:nowrap; min-width:124px; text-align:center; border-radius:7px; padding:5px 9px; }
.levels li:last-child { padding-bottom:0; }
.how { display:grid; gap:17px; margin-top:22px; }
.how li { gap:13px; align-items:baseline; }
.how .n { align-self:start; }
.how+p { margin-top:21px; }
#laporan .how li { align-items:flex-start; }
#laporan .how strong { display:block; padding-top:3px; }
.literacy .blank-data { margin-top:18px; }
.guide-switch { margin:18px 0; }
.guide-switch button { flex:1; justify-content:center; min-height:42px; text-align:center; line-height:1.45; }
.guide-row, .example, .faq-row button { justify-content:space-between; }
.guide-row div { gap:20px; flex:none; }
.guide-row a { padding:10px 14px; color:white; background:var(--blue); font-size:.825rem; font-weight:570; }
.guide-row a:hover { background:var(--deep); }
.guide-row svg,.example svg,.back-start svg { width:17px; height:17px; }
iframe { width:100%; height:min(75vh,760px); border:1px solid var(--edge); border-radius:10px; margin-top:16px; }
.templates { display:grid; grid-template-columns:1fr 1fr; gap:0 32px; margin:22px 0 4px; }
.templates>div { display:grid; grid-template-columns:auto 1fr; align-items:start; column-gap:12px; padding:19px 0; border-top:1px solid var(--edge); }
.templates small { grid-column:2; margin-top:8px; }
.example { padding:18px 0; }
.example+.example { border-top:1px solid var(--edge); }
.example:last-of-type { padding-bottom:0; }
#tanya p[role=status]:not(:empty) { margin-top:16px; color:var(--deep); }
.example button { color:var(--blue); background:var(--pale); }
ul { display:grid; gap:8px; padding-left:21px; margin:18px 0 0; color:var(--sub); }
li::marker { color:var(--blue); }
.faq-row { border-bottom:1px solid var(--edge); }
.faq-row:first-of-type { margin-top:8px; }
.faq-row:last-child { border:none; }
.faq-row button { width:100%; padding:18px 0; font-size:.94rem; line-height:1.55; gap:18px; font-weight:590; }
.faq-row button:hover, .faq-row button[aria-expanded=true] { color:var(--blue); }
.faq-row svg { transition:transform .2s; width:18px; height:18px; }
.faq-row button[aria-expanded=true] svg { transform:rotate(180deg); }
.faq-row p { max-width:76ch; margin:-6px 0 20px; animation:ld-in .2s; }
.credit dl {
  display:grid; grid-template-columns:1fr 1fr 1.55fr; gap:20px;
  margin-block:22px 0; padding-block:20px; border-block:1px solid var(--edge);
}
.credit dl div { min-width:0; padding:0; border:0; }
.credit dl div+div { border-left:1px solid var(--edge); padding-left:20px; }
.literacy .credit dt { color:var(--muted); font-size:.81rem; font-weight:500; }
.literacy .credit dd { margin-top:6px; font-weight:610; color:var(--ink); line-height:1.5; text-wrap:balance; }
.credit p:last-child { margin-top:16px; font-size:.865rem; }
.credit p:last-child strong { color:var(--deep); }
@media(max-width:860px) {
  .credit dl { grid-template-columns:1fr; gap:17px; }
  .credit dl div+div { padding:0; border:0; }
  .literacy .credit dd { margin-top:3px; text-wrap:pretty; }
}
.contents .back-start {
  display:flex; align-items:center; justify-content:center; gap:7px; height:42px;
  padding-inline:13px; border-radius:9px; background:var(--blue); color:white;
  font-size:.815rem; font-weight:580; white-space:nowrap; animation:ld-in .18s ease-out;
}
.contents .back-start:hover { background:var(--deep); }
.contents .back-start:focus-visible { outline-offset:2px; }
@media(max-width:1080px) {
  .contents .back-start { width:42px; padding:0; margin-right:5px; }
  .back-start span { display:none; }
  .back-start svg { width:19px; height:19px; }
}
@media(max-width:960px) {
  .reading-pair { grid-template-columns:minmax(0,1fr); }
  .guide-row { flex-direction:column; align-items:flex-start; }
  .levels li { grid-template-columns:auto 1fr auto; gap:5px 10px; }
  .levels p { grid-column:2/-1; }
  .levels .n { width:36px; height:36px; border-radius:10px; }
  .levels small { grid-column:3; grid-row:1; }
}
@media(max-width:620px) {
  .literacy .ld-panel h2 { font-size:1.15rem; gap:9px; }
  .literacy .ld-panel h2 svg { width:19px; height:19px; }
  .literacy .ld-panel>h2+p { margin-top:10px; }
  .templates { grid-template-columns:1fr; }
  .guide-switch button { padding:10px; }
  .faq-row button { align-items:flex-start; gap:10px; }
  .faq-row button svg { margin-top:3px; }
  .reading-cover { padding:21px 17px; }
  .reading-cover h2 { font-size:1.35rem; }
  .reading-cover p { font-size:.875rem; }
  .facts { font-size:.8rem; gap:10px 16px; }
  .glossary>div { grid-template-columns:1fr; gap:4px; }
  .levels li { grid-template-columns:auto 1fr; }
  .levels small { grid-row:2; grid-column:2; justify-self:start; }
  .levels .n { grid-row:1/3; align-self:start; }
  .levels p { grid-column:1/-1; margin-top:4px; }
  .guide-switch { display:grid; }
  .guide-row div { flex-wrap:wrap; gap:14px; }
  .facts { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
  .facts span { text-align:center; flex-direction:column; align-self:start; gap:5px; text-wrap:balance; }
  .literacy .contents { gap:0; padding-inline:0; }
  .jump-list button { padding-inline:10px; font-size:.81rem; }
}
</style>
