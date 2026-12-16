<script setup>
import { ref, computed } from "vue";
import {
  BookOpen, BookText, ChartNoAxesColumnIncreasing, Layers3, ListChecks,
  FileText, Download, ChevronDown, FolderOpen, MessageSquareText, CircleHelp,
  Lightbulb, Eye, EyeOff, Copy, Check, ArrowUp, Files as FilesIcon,
} from "lucide-vue-next";
import { introduction, glossary, levels, steps, guides, templates, report, questions, reminders, faqs } from "./literacy";

const shortcuts = [
  ["pemdi", "Apa itu PEMDI?"], ["level", "Level Kematangan"], ["panduan", "Panduan PDF"],
  ["template", "Template Dokumen"], ["laporan", "Contoh Laporan"], ["tanya", "Cara Bertanya"], ["faq", "FAQ"],
];
const guide = ref(0);
const current = computed(() => guides[guide.value]);
const preview = ref(false);
const expanded = ref(0);
const copied = ref(-1);
const message = ref("");
function jumpFromSelect(event) {
  jump(event.target.value);
  event.target.value = "";
}
function jump(id) {
  const target = document.getElementById(id);
  target.focus({preventScroll:true});
  target.scrollIntoView({block:"start"});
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
  <div class="literacy">
    <div class="page-title" id="awal" tabindex="-1"><h1>Literasi Digital</h1></div>
    <section class="reading-cover">
      <h2>Siap menghadapi penilaian PEMDI?</h2>
      <p>Panduan singkat untuk membantu OPD memahami PEMDI, menyiapkan bukti dukung, dan memanfaatkan MAJA AI — tanpa perlu latar belakang teknis.</p>
      <div class="facts">
        <span><Layers3/>7 Aspek</span><span><ListChecks/>20 Indikator</span><span><ChartNoAxesColumnIncreasing/>5 Level Kematangan</span>
      </div>
    </section>
    <div class="jump-list" role="group" aria-label="Daftar isi">
      <button v-for="[id,label] in shortcuts" :key="id" @click="jump(id)">{{label}}</button>
    </div>
    <span class="jump-select ld-select"><select aria-label="Daftar isi" @change="jumpFromSelect">
      <option disabled selected value="">Daftar isi</option>
      <option v-for="[id,label] in shortcuts" :key="id" :value="id">{{label}}</option>
    </select><ChevronDown :size="17"/></span>
    <div class="reading-pair">
      <section id="pemdi" tabindex="-1" class="ld-panel">
        <h2><BookOpen/>Apa itu PEMDI?</h2>
        <p>PEMDI (Pemerintah Digital) adalah cara pemerintah memakai teknologi digital agar layanan publik lebih cepat, mudah, dan transparan. Indeks PEMDI adalah “rapor” yang mengukur seberapa matang sebuah instansi dalam menyelenggarakannya.</p>
        <dl><div v-for="[q,a] in introduction" :key="q"><dt>{{q}}</dt><dd>{{a}}</dd></div></dl>
      </section>
      <section class="ld-panel">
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
      <section class="ld-panel">
        <h2><ListChecks/>Mulai dari mana?</h2>
        <ol class="how"><li v-for="(text,i) in steps" :key="i"><span class="n">{{i+1}}</span>{{text}}</li></ol>
      </section>
      <section class="ld-panel">
        <h2><FilesIcon/>Dokumen Sosialisasi</h2>
        <p>Materi sosialisasi PEMDI yang dapat diunduh.</p>
        <div class="absent"><FolderOpen/>Dokumen sosialisasi belum tersedia.</div>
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
    <section class="ld-panel">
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
    <section class="credit">
      <h2>Ajakan Industri 2026</h2>
      <p>MAJA AI lahir dari kolaborasi perguruan tinggi dan industri untuk membantu pemerintah daerah menyiapkan penilaian PEMDI dengan lebih mudah.</p>
      <dl>
        <div><dt>Perguruan tinggi</dt><dd>Universitas Brawijaya</dd></div>
        <div><dt>Mitra industri</dt><dd>PT Link Apisindo Media</dd></div>
        <div><dt>Ketua tim</dt><dd>Prof. Eko Ganis Sukoharsono, S.E., M.Com.Hons., Ph.D.</dd></div>
      </dl>
      <p>Didanai oleh <strong>Hilirriset</strong>.</p>
    </section>
    <button class="ld-link back-start" @click="jump('awal')"><ArrowUp/>Kembali ke atas</button>
  </div>
</template>

<style scoped>
.literacy { display:grid; gap:var(--gap); grid-template-columns:minmax(0,1fr); }
.literacy [tabindex] { scroll-margin-top:calc(var(--bar) + 18px); }
.literacy h2, .facts, .facts span, .guide-row, .guide-row div, .guide-row a, .example, .faq-row button, .how li {
  display:flex; gap:10px; align-items:center;
}
.literacy h2 { text-wrap:pretty; align-items:flex-start; }
.literacy svg { width:21px; height:21px; }
.ld-panel h2 svg, .templates svg { color:var(--blue); margin-top:2px; }
.literacy h2+p { margin-top:10px; }
.literacy :is(p,dd,li) { font-size:.895rem; line-height:1.64; }
.literacy :is(dt,strong) { font-weight:610; }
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
.jump-select { display:none; }
.jump-list { display:flex; gap:3px 7px; flex-wrap:wrap; border-bottom:1px solid var(--edge); padding-bottom:10px; }
.jump-list button { color:var(--deep); font-weight:540; padding:9px 10px; font-size:.82rem; }
.jump-list button:hover { background:var(--tint); }
.guide-row button { min-height:44px; }
.reading-pair { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:var(--gap); }
dl { margin-top:14px; }
dl>div { padding:10px 0; border-top:1px solid var(--edge); }
dl>div:last-child { padding-bottom:0; }
.glossary>div { display:grid; grid-template-columns:98px 1fr; gap:10px; }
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
.how li { margin-bottom:14px; }
.absent { padding:34px 10px; margin-top:18px; background:var(--pale); border-radius:10px; color:var(--sub); display:grid; justify-items:center; gap:12px; text-align:center; }
.guide-switch { margin:18px 0; }
.guide-switch button { flex:1; justify-content:center; min-height:42px; text-align:center; line-height:1.45; }
.guide-row, .example, .faq-row button { justify-content:space-between; }
.guide-row div { gap:20px; flex:none; }
.guide-row a { padding:10px 14px; color:white; background:var(--blue); font-size:.825rem; font-weight:570; }
.guide-row a:hover { background:var(--deep); }
.guide-row svg,.example svg,.back-start svg { width:17px; height:17px; }
iframe { width:100%; height:min(75vh,760px); border:1px solid var(--edge); border-radius:10px; margin-top:16px; }
.templates { display:grid; grid-template-columns:1fr 1fr; gap:0 24px; margin:18px 0; }
.templates>div { display:grid; grid-template-columns:auto 1fr; align-items:start; column-gap:10px; padding:15px 0; border-top:1px solid var(--edge); }
.templates small { grid-column:2; margin-top:4px; }
.example { padding:14px 0; border-bottom:1px solid var(--edge); }
.example button { color:var(--blue); background:var(--pale); }
ul { padding-left:20px; margin-bottom:0; color:var(--sub); }
li::marker { color:var(--blue); }
.faq-row { border-bottom:1px solid var(--edge); }
.faq-row:last-child { border:none; }
.faq-row button { width:100%; padding:16px 0; font-weight:560; }
.faq-row button:hover, .faq-row button[aria-expanded=true] { color:var(--blue); }
.faq-row svg { transition:transform .2s; width:18px; height:18px; }
.faq-row button[aria-expanded=true] svg { transform:rotate(180deg); }
.faq-row p { max-width:76ch; margin-bottom:18px; animation:ld-in .2s; }
.credit { padding:var(--pad); }
.credit dl { display:flex; gap:20px; justify-content:space-between; flex-wrap:wrap; margin:18px 0; }
.credit dl div { border:none; padding:0; }
.credit dt { font-size:.8rem; color:var(--muted); }
.credit dd { font-weight:550; color:var(--ink); }
.back-start { justify-self:end; padding:10px; }
@media(max-width:960px) {
  .reading-pair { grid-template-columns:minmax(0,1fr); }
  .guide-row { flex-direction:column; align-items:flex-start; }
  .levels li { grid-template-columns:auto 1fr auto; gap:5px 10px; }
  .levels p { grid-column:2/-1; }
  .levels .n { width:36px; height:36px; border-radius:10px; }
  .levels small { grid-column:3; grid-row:1; }
}
@media(max-width:620px) {
  .templates { grid-template-columns:1fr; }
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
  .jump-list { display:none; }
  .jump-select { display:block; }
}
</style>
