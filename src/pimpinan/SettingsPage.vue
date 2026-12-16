<script setup>
import { computed, ref, watch } from "vue";
import {
  Files, Scale, ListChecks, MessageSquareText, Target, Search, SearchX, Eye, RotateCcw, ChevronDown,
  ChevronLeft, ChevronRight, FolderOpen, LockKeyhole,
} from "lucide-vue-next";
import { indicators, summary } from "./data";
import { agents, assessment, aspects } from "./settingsData";

import DetailDialog from "./DetailDialog.vue";

const steps = [
  ["Dokumen Perencanaan", Files, "Dokumen Perencanaan (RPJMN & RPJMD)", "Upload dokumen perencanaan RPJMN dan RPJMD."],
  ["Dasar Hukum Indikator", Scale, "Dasar Hukum", "Upload dokumen dasar hukum untuk indikator."],
  ["Edit Indikator", ListChecks, "Edit Indikator", "Sesuaikan indikator jika ada perubahan."],
  ["Rekomendasi Prompt", MessageSquareText, "Rekomendasi Prompt", "Kelola saran prompt yang dipakai agent saat menyusun rekomendasi tindak lanjut."],
  ["Target Nasional", Target, "Mengatur Nilai Skor Target Nasional", "Target nasional PEMDI 2026"],
];
const step = ref(0);
const section = computed(() => steps[step.value]);
const legal = ref(0);
const agent = ref(0);
const promptSearch = ref("");
const suggestions = computed(() => agents[agent.value].prompts
  .map((text, order) => ({text, order}))
  .filter(p => p.text.toLowerCase().includes(promptSearch.value.trim().toLowerCase())));
const query = ref("");
const aspect = ref("");
const page = ref(1);
const pageSize = 10;
const filtered = computed(() => assessment.filter(a =>
  (!aspect.value || a.aspect === aspect.value) &&
  (a.name + " " + a.code).toLowerCase().includes(query.value.trim().toLowerCase())));
const totalPages = computed(() => Math.ceil(filtered.value.length / pageSize));
const offset = computed(() => (page.value-1)*pageSize);
watch([aspect,query], () => page.value=1);
watch(agent, () => promptSearch.value="");
const selected = ref(null);
const dialog = ref(null);
function detail(item) {
  selected.value = item;
  dialog.value.open();
}
function changePage(by) {
  page.value += by;
  const heading = document.getElementById("assessment-title");
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:"start"});
}
function resetList() {
  if (step.value===2) {
    query.value="";
    aspect.value="";
    page.value=1;
  } else promptSearch.value="";
}
</script>

<template>
  <div class="page-title">
    <h1>Pengaturan</h1>
    <p><LockKeyhole :size="15"/>Anda dapat melihat data pengaturan. Menambah, mengubah, dan menghapus hanya bisa dilakukan administrator.</p>
  </div>
  <div class="steps" role="group" aria-label="Langkah pengaturan">
    <button v-for="([label,icon],i) in steps" :key="label" :aria-pressed="step===i" @click="step=i">
      <component :is="icon" :size="18"/>{{label}}
    </button>
  </div>
  <label class="step-compact">Langkah pengaturan
    <span class="ld-select"><select v-model="step"><option v-for="([label],i) in steps" :key="i" :value="i">{{i+1}}. {{label}}</option></select><ChevronDown :size="17"/></span>
  </label>
  <section class="ld-panel section-body" :key="step" aria-labelledby="setting-name">
    <div class="section-label">
      <component :is="section[1]" :size="23"/>
      <div><h2 id="setting-name">{{section[2]}}</h2><p>{{section[3]}}</p></div>
    </div>
    <template v-if="step<2">
      <div v-if="step===1" class="fields">
        <label>Indikator
          <span class="ld-select"><select v-model="legal">
            <option v-for="(item,i) in indicators" :key="item.id" :value="i">{{item.id}}. {{item.agent}}</option>
          </select><ChevronDown :size="17"/></span>
        </label>
      </div>
      <div class="section-caption" aria-live="polite">
        <h3>{{step===0?'Dokumen yang Sudah Diunggah':'Dasar Hukum Indikator '+indicators[legal].id}}</h3>
        <p v-if="step===1">{{indicators[legal].agent}}</p>
      </div>
      <div class="ld-grid">
        <table>
          <thead><tr><th>Dokumen</th><th>Status</th><th class="end">Action</th></tr></thead>
          <tbody><tr><td colspan="3"><div class="blank-data"><FolderOpen/><strong>Belum ada dokumen.</strong></div></td></tr></tbody>
        </table>
      </div>
    </template>

    <template v-else-if="step===2">
      <div class="fields">
        <label>Cari indikator<span class="ld-input"><Search :size="17"/><input type="search" placeholder="Cari indikator…" v-model="query"></span></label>
        <label>Filter aspek<span class="ld-select"><select v-model="aspect"><option value="">Semua aspek</option><option v-for="a in aspects" :key="a">{{a}}</option></select><ChevronDown :size="17"/></span></label>
        <button class="ld-icon reload" aria-label="Atur ulang filter indikator" title="Atur ulang filter indikator" @click="resetList"><RotateCcw :size="18"/></button>
      </div>
      <h3 id="assessment-title" tabindex="-1">Daftar Indikator Penilaian</h3>
      <div class="ld-grid">
        <table class="indicator-table">
          <thead><tr><th>Indikator</th><th class="aspect">Aspek</th><th>Status</th><th class="end">Action</th></tr></thead>
          <tbody>
            <tr v-for="a in filtered.slice(offset,offset+pageSize)" :key="a.code">
              <th scope="row">{{a.name}}<small>{{a.code}}<span> · {{a.aspect}}</span></small></th>
              <td class="aspect">{{a.aspect}}</td><td><span class="active-status">{{a.status}}</span></td>
              <td class="end"><button class="ld-icon" :aria-label="'Lihat '+a.name" title="Lihat detail indikator" aria-haspopup="dialog" @click="detail(a)"><Eye :size="18"/></button></td>
            </tr>
            <tr v-if="!filtered.length"><td colspan="4">
              <div class="blank-data" role="status"><SearchX/><strong>Indikator tidak ditemukan.</strong><button class="ld-link" @click="resetList">Atur ulang filter</button></div>
            </td></tr>
          </tbody>
        </table>
      </div>
      <div class="pager" v-if="filtered.length">
        <p role="status">Menampilkan {{offset+1}} sampai {{Math.min(filtered.length, offset+pageSize)}} dari {{filtered.length}} indikator</p>
        <div>
          <button class="ld-icon" aria-label="Halaman sebelumnya" :disabled="page===1" @click="changePage(-1)"><ChevronLeft/></button>
          Halaman {{page}} / {{totalPages}}
          <button class="ld-icon" aria-label="Halaman berikutnya" :disabled="page===totalPages" @click="changePage(1)"><ChevronRight/></button>
        </div>
      </div>
    </template>

    <template v-else-if="step===3">
      <div class="fields">
        <label>Agent<span class="ld-select"><select v-model="agent" title="Pilih agent">
          <option v-for="(a,i) in agents" :key="a.name" :value="i">{{a.name}}</option>
        </select><ChevronDown :size="17"/></span></label>
        <label>Cari saran prompt<span class="ld-input"><Search :size="17"/><input type="search" v-model="promptSearch" placeholder="Cari prompt…"></span></label>
        <button class="ld-icon reload" title="Hapus pencarian saran" aria-label="Hapus pencarian saran" @click="resetList"><RotateCcw :size="18"/></button>
      </div>
      <h3>Saran Prompt: {{agents[agent].name}}</h3>
      <div class="ld-grid">
        <table>
          <thead><tr><th>Prompt</th><th class="end">Action</th></tr></thead>
          <tbody>
            <tr v-for="s in suggestions" :key="s.order">
              <th scope="row">{{s.text}}<small>Urutan {{s.order}}</small></th><td class="end">—</td>
            </tr>
            <tr v-if="!suggestions.length"><td colspan="2">
              <div class="blank-data" role="status"><SearchX v-if="promptSearch.trim()"/><MessageSquareText v-else/>
                <strong>{{promptSearch.trim()?'Saran prompt tidak ditemukan.':agents[agent].name+' belum punya saran prompt.'}}</strong>
              </div>
            </td></tr>
          </tbody>
        </table>
      </div>
    </template>

    <div v-else class="target-panel">
      <div><strong>Target Nasional 2026</strong><div>{{summary[1].value}} <small>Min</small></div></div>
      <div>
        <h3>Geser untuk Mengatur Nilai</h3>
        <input type="range" min="1" max="5" step="0.01" :value="Number(summary[1].value.replace(',','.'))"
          disabled aria-label="Nilai skor target nasional">
        <div class="ticks"><span v-for="n in 5" :key="n">{{n}}.0</span></div>
      </div>
    </div>
  </section>
  <DetailDialog ref="dialog" title="Detail Indikator">
    <template v-if="selected">
      <dl class="identity-fields">
        <div><dt>Nama indikator</dt><dd>{{selected.name}}</dd></div>
        <div><dt>Aspek</dt><dd>{{selected.aspect}}</dd></div>
        <div><dt>Kode</dt><dd>{{selected.code}}</dd></div>
        <div><dt>Urutan</dt><dd>{{selected.order}}</dd></div>
        <div><dt>Status</dt><dd><span class="active-status">Indikator {{selected.status.toLowerCase()}}</span></dd></div>
      </dl>
      <dl class="numbers">
        <div><dt>Bobot</dt><dd>{{selected.weight}}</dd></div>
        <div><dt>Skor target</dt><dd>{{selected.target.toLocaleString('id-ID')}}</dd></div>
        <div><dt>Skor minimum</dt><dd>{{selected.min}}</dd></div>
        <div><dt>Skor maksimum</dt><dd>{{selected.max}}</dd></div>
      </dl>
      <dl class="notes">
        <div><dt>Deskripsi</dt><dd>{{selected.description || '—'}}</dd></div>
        <div><dt>Panduan bukti dukung</dt><dd>{{selected.guide || '—'}}</dd></div>
      </dl>
    </template>
  </DetailDialog>
</template>

<style scoped>
.identity-fields { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; margin-bottom:22px; }
.identity-fields div:nth-child(-n+2) { grid-column:1/-1; }
.identity-fields div:first-child dd { font-size:1.12rem; }
.notes div+div { border-top:1px solid var(--edge); padding-top:14px; margin-top:14px; }
@media(max-width:540px) {
  .identity-fields { grid-template-columns:1fr 1fr; }
  .identity-fields div:last-child { grid-column:1/-1; }
}
</style>
