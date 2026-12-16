<script setup>
import { computed, ref } from "vue";
import { ChartLine, ClipboardList } from "lucide-vue-next";
import DetailDialog from "./DetailDialog.vue";

const modal = ref(null);
const service = ref(null);
const history = computed(() => service.value?.audit ?? []);
const rows = computed(() => [...history.value].reverse());
const x = i => history.value.length === 1 ? 50 : 15 + i * 70 / (history.value.length - 1);
const value = item => Number(item.score.replace(",", "."));
const indicator = ref(null);
function open(item, selected = null) {
  indicator.value = selected;
  service.value = item;
  modal.value.open();
}
defineExpose({open});
</script>

<template>
  <DetailDialog ref="modal" :title="'Detail ' + (service?.name ?? '')" :subtitle="service?.opd">
    <template v-if="service">
      <div v-if="indicator" class="selected-score">
        <div>
          <p>Indikator {{indicator.id}} · {{indicator.domain}}</p>
          <h3>{{indicator.name}}</h3>
        </div>
        <div class="score-value">Skor indikator<strong>{{service.scores[indicator.id]}}</strong></div>
      </div>
      <h3>Perkembangan Skor Audit Layanan</h3>
      <dl class="numbers">
        <div><dt>Skor audit terkini</dt><dd>{{service.total ?? '—'}}<small>Skala 5,00</small></dd></div>
        <div><dt>Skor audit sebelumnya</dt><dd>{{rows[1]?.score ?? '—'}}<small v-if="service.previousDate">{{service.previousDate}}</small></dd></div>
        <div><dt>Perubahan bersih</dt><dd>{{service.change ?? '—'}}</dd></div>
      </dl>
      <div v-if="history.length" class="plot" role="img" :aria-label="'Grafik skor audit '+service.name+'. Rincian tersedia di riwayat audit.'">
        <div class="scale"><span v-for="n in [5,4,3,2,1,0]" :key="n">{{n}}</span></div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line v-for="y in [0,20,40,60,80,100]" :key="y" x1="0" x2="100" :y1="y" :y2="y"/>
          <polyline v-if="history.length>1" :points="history.map((item,i)=>x(i)+','+(100-20*value(item))).join(' ')"/>
        </svg>
        <div v-for="(item,i) in history" :key="item.date" class="point" :style="{left:x(i)+'%',bottom:value(item)*20+'%'}">
          <b>{{item.score}}</b><span>{{item.month}}</span>
        </div>
      </div>
      <h3 class="history-title">Riwayat Audit</h3>
      <ul v-if="rows.length" class="history">
        <li v-for="row in rows" :key="row.date">
          <time :datetime="row.date">{{row.date}}</time><strong>Skor {{row.score}}</strong>
          <span>{{row.trend}}</span><span>{{row.count}}× audit</span>
        </li>
      </ul>
      <div v-else class="blank-data"><ChartLine/>Belum ada riwayat audit.</div>
      <div class="follow"><h3><ClipboardList :size="18"/>Tindak Lanjut</h3><p>{{service.follow ?? 'Belum ada tindak lanjut.'}}</p></div>
    </template>
  </DetailDialog>
</template>

<style scoped>
.selected-score { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:14px; padding-bottom:20px; margin-bottom:20px; border-bottom:1px solid var(--edge); }
.selected-score > div:first-child { flex:1 1 200px; }
.selected-score p { margin-bottom:5px; font-size:.82rem; color:var(--muted); }
.score-value { color:var(--deep); background:var(--pale); padding:10px 16px; font-size:.8rem; font-weight:520; text-align:center; border-radius:12px; }
.score-value strong { display:block; font-size:1.65rem; line-height:1.3; color:var(--blue); }
@media(max-width:420px) {
  .score-value { display:flex; align-items:center; justify-content:space-between; width:100%; }
}
.plot { position:relative; height:120px; margin:30px 8px 48px 30px; font-size:.76rem; color:var(--muted); }
.scale { position:absolute; inset:-9px auto -9px -26px; display:flex; flex-direction:column; justify-content:space-between; }
.plot svg { width:100%; height:100%; overflow:visible; }
.plot line,.plot polyline { stroke:var(--edge); stroke-width:1; vector-effect:non-scaling-stroke; }
.plot polyline { stroke:var(--blue); stroke-width:2.5; fill:none; }
.point { position:absolute; width:10px; height:10px; translate:-50% 50%; background:var(--blue); border-radius:50%; }
.point span,.point b { position:absolute; left:50%; translate:-50% 0; white-space:nowrap; }
.point span { top:19px; }
.point b { bottom:15px; color:var(--deep); background:white; padding:1px 5px; }
.history-title { margin:20px 0 8px; }
.history { padding:0; margin:0; list-style:none; }
.history li { display:grid; grid-template-columns:1fr 1fr 1.45fr auto; gap:6px; padding:13px 0; border-bottom:1px solid var(--edge); color:var(--muted); font-size:.84rem; }
.history strong { color:var(--deep); }
.follow { margin-top:22px; }
.follow h3 { display:flex; align-items:center; gap:8px; margin-bottom:7px; }
.follow svg { color:var(--blue); }
@media(max-width:540px) {
  .history li { grid-template-columns:1fr auto; }
  .history li :nth-child(even) { text-align:right; }
}
</style>
