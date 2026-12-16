<script setup>
import { computed, ref } from "vue";
import { FileSearch, FileClock, Search, ChevronDown } from "lucide-vue-next";
import { domains } from "./data";

const aspect = ref(0);
const selected = computed(() => domains[aspect.value]);
const query = ref("");
const search = ref(null);

function clearSearch() {
  query.value = "";
  search.value.focus({ preventScroll:true });
}
</script>

<template>
  <div class="page-title">
    <h1>Riwayat</h1>
    <p>Riwayat hasil generate laporan indikator.</p>
  </div>
  <article class="ld-panel section-body report-history" aria-labelledby="report-title">
    <div class="section-label" aria-live="polite" aria-atomic="true">
      <component :is="selected.icon" :size="21" aria-hidden="true"/>
      <div>
        <h2 id="report-title">{{selected.name}}</h2>
        <p>Aspek {{aspect+1}} dari {{domains.length}}</p>
      </div>
      <span class="report-count">0 laporan</span>
    </div>
    <div class="fields report-filters" role="search" aria-label="Filter laporan">
      <label>Pilih aspek
        <span class="ld-select">
          <select v-model="aspect" @change="query=''">
            <option v-for="(d,i) in domains" :key="d.name" :value="i">Aspek {{i+1}} — {{d.name}}</option>
          </select>
          <ChevronDown :size="17"/>
        </span>
      </label>
      <label>Tahun
        <span class="ld-select">
          <select><option>Semua tahun</option></select>
          <ChevronDown :size="17"/>
        </span>
      </label>
      <label>Cari laporan
        <span class="ld-input">
          <Search :size="17"/>
          <input ref="search" v-model="query" type="search" placeholder="Cari laporan…"/>
        </span>
      </label>
    </div>
    <div class="blank-data" role="status">
      <template v-if="query.trim()">
        <FileSearch aria-hidden="true"/>
        <strong>Laporan tidak ditemukan.</strong>
        <button class="ld-link" @click="clearSearch">Hapus pencarian</button>
      </template>
      <template v-else>
        <FileClock aria-hidden="true"/>
        <strong>Belum ada laporan.</strong>
        <p>Buat lewat tombol Generate di halaman indikator.</p>
      </template>
    </div>
  </article>
</template>

<style scoped>
.report-history .section-label {
  display:grid;
  grid-template-columns:auto minmax(0,1fr) auto;
  align-items:start;
}
.report-history h2 { text-wrap:pretty; }
.report-count {
  align-self:center; color:var(--deep); background:#eaf3ff;
  font-size:.8rem; font-weight:580; border-radius:8px; padding:6px 11px;
}
.report-history .report-filters {
  display:grid;
  grid-template-columns:minmax(0,1.55fr) minmax(154px,.68fr) minmax(0,1fr);
}
.report-history .report-filters label { width:100%; grid-column:auto; }
.report-history .blank-data { min-height:clamp(240px,34vh,360px); }
@media(max-width:900px) {
  .report-history .report-filters { grid-template-columns:minmax(0,1fr) minmax(150px,32%); }
  .report-history .report-filters label:last-child { grid-column:1/-1; }
}
@media(max-width:660px) {
  .report-history .report-filters { grid-template-columns:minmax(0,1fr); gap:14px; }
  .report-history .section-label { grid-template-columns:auto minmax(0,1fr) auto; gap:5px 9px; }
  .report-history .section-label>div { display:contents; }
  .report-history h2 { grid-column:2/-1; }
  .report-history .section-label p { grid-column:2; align-self:center; margin:0; font-size:.8rem; }
  .report-count { font-size:.76rem; padding:3px 8px; }
  .report-history .blank-data { min-height:210px; }
}
</style>
