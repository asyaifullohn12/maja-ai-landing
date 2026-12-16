<script setup>
import { ref, computed } from "vue";
import { ArrowUpDown, ArrowDown, ArrowUp, ChevronRight, Search, SearchX, Building2, List, Grid3X3, ChevronDown, Layers, RotateCcw } from "lucide-vue-next";
import { indicators, domains, services } from "./data";

import ServiceAudit from "./ServiceAudit.vue";
import DetailDialog from "./DetailDialog.vue";
const audit = ref(null);
const comparison = ref(null);
const indicator = ref(null);
function compare(item) {
  indicator.value = item;
  comparison.value.open();
}
const view = defineModel({type:String});

const query = ref(""), opd = ref(""), domain = ref("");
const direction = ref(0);
const offices = [...new Set(services.map(s => s.opd))];
const matrix = computed(()=>view.value==="Matriks");
const columns = computed(()=>indicators.filter(i => !domain.value || i.domain===domain.value));
const filtered = computed(()=>{
  const term=query.value.trim().toLowerCase().replaceAll("_"," ");
  const rows=services.filter(s=>(!opd.value||s.opd===opd.value) &&
    s.name.toLowerCase().replaceAll("_"," ").includes(term));
  if (direction.value) rows.sort((a,b)=>{
    if (!a.total || !b.total) return Number(!a.total)-Number(!b.total);
    return direction.value*a.total.localeCompare(b.total,"id",{numeric:true});
  });
  return rows;
});
function reset(){
  query.value=opd.value=domain.value="";
  direction.value=0;
}
</script>

<template>
  <section class="ld-panel ld-monitor">
    <div class="ld-panelhead">
      <div>
        <h2>Tabel Monitoring Kominfo (Lead Sector)</h2>
        <p>Monitoring domain, layanan, aplikasi, dan capaian indikator Kominfo.</p>
      </div>
      <div class="ld-switch" role="group" aria-label="Tampilan tabel">
        <button v-for="([name,icon]) in [['Ringkasan',List],['Matriks',Grid3X3]]" :key="name"
          :aria-pressed="view===name" @click="view=name"><component :is="icon" :size="16"/>{{name}}</button>
      </div>
    </div>
    <div class="ld-filters">
      <label class="ld-input"><Search :size="17"/><input type="search" v-model="query" aria-label="Cari nama layanan" placeholder="Cari nama layanan…"></label>
      <label class="ld-input"><Building2 :size="17"/><select aria-label="Filter OPD" v-model="opd">
        <option value="">Semua OPD</option><option v-for="office in offices" :key="office">{{office}}</option>
      </select><ChevronDown :size="16"/></label>
      <label v-if="matrix" class="ld-input"><Layers :size="17"/><select aria-label="Filter domain" v-model="domain">
        <option value="">Semua domain</option><option v-for="d in domains" :key="d.name">{{d.name}}</option>
      </select><ChevronDown :size="16"/></label>
      <button v-if="query||opd||(matrix&&domain)" class="ld-link" @click="reset"><RotateCcw :size="16"/>Atur ulang</button>
    </div>
    <p v-if="matrix" class="ld-hint">Pilih nomor indikator untuk membandingkan layanan atau pilih skor untuk melihat detail audit. Geser tabel untuk melihat kolom lainnya.</p>
    <div v-if="filtered.length" class="ld-grid" :key="view+domain" :class="{wide:matrix}"
      tabindex="0" role="region" aria-label="Tabel monitoring layanan">
      <table>
        <thead>
          <tr>
            <th scope="col" class="ld-no">No.</th>
            <th scope="col" class="ld-name">Domain/<wbr>Layanan/<wbr>Apps</th>
            <th scope="col" class="ld-opd">OPD</th>
            <template v-if="matrix">
              <th scope="col" v-for="i in columns" :key="i.id" class="ld-score">
                <button :title="i.name" :aria-label="'Indikator '+i.id+' '+i.name" aria-haspopup="dialog" @click="compare(i)">{{i.id}}</button>
              </th>
            </template>
            <th v-else scope="col" class="ld-score">Skor Indikator</th>
            <th scope="col" class="ld-total" :aria-sort="direction===0?'none':direction===1?'ascending':'descending'">
              <button @click="direction=direction===0?-1:direction===-1?1:0">Skor Total
                <component :is="direction===0?ArrowUpDown:direction===-1?ArrowDown:ArrowUp" :size="14"/>
              </button>
            </th>
            <th scope="col" class="ld-action">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in filtered" :key="s.id">
            <td class="ld-no">{{s.id}}</td>
            <th class="ld-name" scope="row"><template v-for="(part,i) in s.name.split('_')" :key="i"><template v-if="i">_<wbr></template>{{part}}</template><small>{{s.opd}}</small></th>
            <td class="ld-opd">{{s.opd}}</td>
            <template v-if="matrix">
              <td v-for="i in columns" :key="i.id" class="ld-score">
                <button v-if="s.scores[i.id] != null" class="matrix-value" aria-haspopup="dialog"
                  :aria-label="'Skor '+s.scores[i.id]+', indikator '+i.id+', '+i.name+', '+s.name"
                  :title="i.name" @click="audit.open(s,i)">{{s.scores[i.id]}}</button>
                <span v-else>—</span>
              </td>
            </template>
            <td v-else class="ld-score">
              <template v-if="Object.keys(s.scores).length">
                <button v-for="(score,id) in s.scores" :key="id" :title="indicators[id-1].name"
                  :aria-label="'Indikator '+id+', skor '+score" aria-haspopup="dialog" @click="audit.open(s,indicators[id-1])">
                  <span>{{id}}</span> {{score}}
                </button>
              </template>
              <span v-else>—</span>
            </td>
            <td class="ld-total">{{s.total ?? '—'}}</td>
            <td class="ld-action"><button class="ld-link" :aria-label="'Detail '+s.name" aria-haspopup="dialog" @click="audit.open(s)">Detail <ChevronRight :size="15"/></button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else class="blank-data" role="status">
      <SearchX aria-hidden="true"/>
      <strong>Layanan tidak ditemukan.</strong>
      <button class="ld-link" @click="reset">Hapus filter</button>
    </div>
    <div class="ld-count" role="status">
      <span>Menampilkan {{filtered.length}} dari {{services.length}} layanan</span>
      <span>— Skor tidak tersedia</span>
    </div>
    <ServiceAudit ref="audit"/>
    <DetailDialog ref="comparison" :title="indicator?.name" :subtitle="indicator && 'Indikator '+indicator.id+' · '+indicator.domain">
      <template v-if="indicator">
        <h3>Skor Indikator per Layanan</h3>
        <dl class="comparison">
          <div v-for="service in services" :key="service.id">
            <dt>{{service.name}}<small>{{service.opd}}</small></dt>
            <dd>{{service.scores[indicator.id] ?? '—'}}</dd>
          </div>
        </dl>
        <p>— Skor tidak tersedia</p>
      </template>
    </DetailDialog>
  </section>
</template>

<style scoped>
.ld-grid.wide .ld-score .matrix-value { background:var(--pale); min-height:36px; min-width:44px; border-radius:8px; font-weight:600; font-variant-numeric:tabular-nums; }
.ld-grid.wide .ld-score .matrix-value:is(:hover,:focus-visible) { color:white; background:var(--blue); }
.comparison { margin:8px 0 16px; }
.comparison div { display:flex; align-items:center; justify-content:space-between; gap:14px; padding:14px 0; border-bottom:1px solid var(--edge); }
.comparison div dt { color:var(--ink); font-size:.92rem; font-weight:560; }
.comparison small { display:block; margin-top:4px; color:var(--muted); font-weight:400; }
.comparison div dd { margin:0; color:var(--deep); font-variant-numeric:tabular-nums; }
</style>
