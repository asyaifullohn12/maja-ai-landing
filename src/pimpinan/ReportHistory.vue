<script setup>
import { ref } from "vue";
import { FileSearch, Search, ChevronDown } from "lucide-vue-next";
import { domains } from "./data";
const aspect = ref(0);
const query = ref("");
</script>

<template>
  <div class="page-title">
    <h1>Riwayat</h1>
    <p>Riwayat hasil generate laporan indikator.</p>
  </div>
  <div class="fields">
    <label>Pilih aspek
      <span class="ld-select"><select v-model="aspect" @change="query=''">
        <option v-for="(d,i) in domains" :key="d.name" :value="i">Aspek {{i+1}} — {{d.name}} (0)</option>
      </select><ChevronDown :size="17"/></span>
    </label>
    <label>Tahun
      <span class="ld-select"><select><option>Semua tahun</option></select><ChevronDown :size="17"/></span>
    </label>
  </div>
  <article class="ld-panel section-body">
    <div class="tool-row">
      <div class="section-label">
        <component :is="domains[aspect].icon" :size="23"/>
        <div><h2>Aspek {{aspect+1}}</h2><p>{{domains[aspect].name}}</p></div>
      </div>
      <label class="ld-input">
        <Search :size="17"/><input v-model="query" type="search" placeholder="Cari laporan…"
          :aria-label="'Cari laporan pada '+domains[aspect].name"/>
      </label>
    </div>
    <div class="blank-data" role="status">
      <FileSearch :size="36"/>
      <template v-if="query.trim()">
        <strong>Laporan tidak ditemukan.</strong>
        <button class="ld-link" @click="query=''">Hapus pencarian</button>
      </template>
      <template v-else>
        <strong>Belum ada laporan.</strong>
        <p>Buat lewat tombol Generate di halaman indikator.</p>
      </template>
    </div>
  </article>
</template>
