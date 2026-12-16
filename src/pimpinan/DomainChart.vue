<script setup>
import { ref } from "vue";
import { ChartBar } from "lucide-vue-next";
import { domains, indicators, summary } from "./data";

const mode = defineModel({type:String});
defineEmits(["open"]);
const hover = ref(null);
const max = Math.max(...domains.map(d => d.labels.length));
const axes = domains.map((domain, i) => {
  const angle = 2 * Math.PI * i / domains.length;
  const point = radius => [Math.sin(angle) * radius, -Math.cos(angle) * radius];
  return { ...domain, point, sector:[point(0), ...[-.5,0,.5].map(offset=>{
    const t = angle + offset * 2*Math.PI/domains.length;
    const r = offset ? Math.cos(Math.PI/domains.length)*100 : 100;
    return [Math.sin(t)*r,-Math.cos(t)*r];
  })].join(" ") };
});
const boundary = r => axes.map(a => a.point(r).join(",")).join(" ");
</script>

<template>
  <section class="ld-panel ld-chart">
    <div class="ld-panelhead">
      <h2>{{mode==='Radar'?'Indeks PEMDI':'Indikator per Domain'}}</h2>
      <div class="ld-switch" role="group" aria-label="Jenis grafik">
        <button v-for="name in ['Radar','Batang']" :key="name"
          :aria-label="'Grafik '+name" :title="name" :aria-pressed="mode===name" @click="mode=name;hover=null">
          <svg v-if="name==='Radar'" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round">
            <path d="M12 2 22 9 18 21H6L2 9Z M12 7 17 10.5 15 16H9L7 10.5Z"/>
          </svg>
          <ChartBar v-else :size="18"/><span>{{name}}</span>
        </button>
      </div>
    </div>
    <div class="radar" v-if="mode==='Radar'" @mouseleave="hover=null">
      <svg viewBox="-104 -104 208 208" aria-hidden="true">
        <polygon v-for="n in 5" :key="n" :points="boundary(20*n)" fill="none" stroke="#c4d7ee"/>
        <g v-for="a in axes" :key="a.name" :class="{lit:hover===a.name}"
          @mouseenter="hover=a.name" @mouseleave="hover=null" @click="$emit('open',a.name)">
          <polygon :points="a.sector" class="sector"/>
          <line x1="0" y1="0" :x2="a.point(100)[0]" :y2="a.point(100)[1]"/>
          <circle :cx="a.point(100)[0]" :cy="a.point(100)[1]" r="3"/>
        </g>
      </svg>
      <div class="index"><strong>{{summary[0].value}}</strong>{{summary[0].note}}</div>
      <button v-for="(a,i) in axes" :key="a.name" :class="['axis','axis-'+i,{lit:hover===a.name}]"
        :aria-label="a.name+', '+a.labels.length+' indikator'"
        @mouseenter="hover=a.name" @mouseleave="hover=null" @focus="hover=a.name" @blur="hover=null"
        @click="$emit('open',a.name)">{{a.name}}</button>
    </div>
    <template v-else>
      <p class="bar-caption">{{indicators.length}} indikator di {{domains.length}} domain</p>
      <div class="ld-plot bars">
        <button v-for="a in axes" :key="a.name" @click="$emit('open',a.name)">
          <span>{{a.name}}</span><i><i :style="{width:(100*a.labels.length/max)+'%'}"></i></i>
          <strong>{{a.labels.length}}</strong>
        </button>
      </div>
    </template>
  </section>
</template>

<style scoped>
.ld-chart { container-type:inline-size; }
.radar {
  --r:min(94px,20cqi);
  position:relative;
  margin:auto;
  width:100%;
  height:calc(var(--r)*2 + 88px);
  animation:ld-in .22s ease-out;
}
.radar svg,.index,.axis { position:absolute; top:50%; left:50%; translate:-50% -50%; }
.radar svg { width:calc(var(--r)*2.08); height:auto; overflow:visible; }
.radar svg * { stroke-width:1.1; vector-effect:non-scaling-stroke; }
.radar g { cursor:pointer; }
.radar line { stroke:#d4e0ef; }
.radar circle { fill:#93aed1; }
.radar .sector { fill:transparent; transition:fill .16s; }
.radar .lit .sector { fill:#dfedff; }
.radar .lit line { stroke:#3a78c6; stroke-width:2; }
.radar .lit circle { fill:var(--blue); r:4.5px; }
.index {
  display:grid; align-content:center; text-align:center; width:76px; aspect-ratio:1; border-radius:50%;
  background:white; color:var(--blue); font-size:.69rem; text-transform:uppercase; font-weight:680; pointer-events:none;
}
.index strong { color:var(--ink); font-size:1.55rem; letter-spacing:-.035em; line-height:1.25; }
.leader .axis {
  font-size:.805rem; font-weight:560; color:var(--muted); padding:5px 6px; line-height:1.3;
  width:max-content; max-width:calc(50% - var(--r)); text-wrap:balance; text-align:center;
}
.leader .axis.lit { background:#eef5ff; color:var(--deep); }
.leader .axis-0 { top:calc(50% - var(--r) - 3px); translate:-50% -100%; max-width:66%; }
.radar :is(.axis-1,.axis-2) { left:calc(50% + var(--r)*.78 + 4px); translate:0 -50%; text-align:left; max-width:calc(50% - var(--r)*.78 - 4px); }
.radar :is(.axis-5,.axis-6) { left:calc(50% - var(--r)*.78 - 4px); translate:-100% -50%; text-align:right; max-width:min(155px,calc(50% - var(--r)*.78 - 4px)); }
.radar :is(.axis-1,.axis-6) { top:calc(50% - var(--r)*.66); }
.radar :is(.axis-2,.axis-5) { top:calc(50% + var(--r)*.24); }
.radar :is(.axis-2,.axis-5) { --offset:calc(var(--r) + 3px); max-width:min(155px,calc(50% - var(--offset))); }
.leader .axis-2 { left:calc(50% + var(--offset)); }
.leader .axis-5 { left:calc(50% - var(--offset)); }
.radar :is(.axis-3,.axis-4) { top:calc(50% + var(--r)*.92 + 4px); max-width:48%; }
.leader .axis-3 { left:calc(50% + 7px); translate:0 0; }
.leader .axis-4 { left:calc(50% - 7px); translate:-100% 0; }
.ld-panelhead { flex-wrap:wrap; }
.bar-caption { padding-top:10px; }
.index { box-shadow:0 0 0 1px #e0ebfa,0 3px 14px #1948840e; }
.radar circle { fill:#5685c3; }
@container (max-width:365px) {
  .ld-panelhead { gap:5px; }
  .ld-switch button span { display:none; }
}
@container (max-width:425px) {
  .radar { --r:min(74px,21cqi); height:310px; }
  .leader .axis { font-size:.75rem; padding:4px 2px; }
  .leader .axis-0 { top:calc(50% - var(--r) - 27px); max-width:98%; }
  .radar :is(.axis-1,.axis-6) { top:calc(50% - var(--r)*.98); max-width:calc(50% - var(--r)*.58); }
  .leader .axis-6 { left:calc(50% - var(--r)*.58); }
  .leader .axis-1 { left:100%; translate:-100% -50%; }
  .leader .axis-5 { top:calc(50% + 19px); }
  .radar :is(.axis-3,.axis-4) { top:calc(50% + var(--r) + 10px); }
  .index { width:60px; font-size:.59rem; }
  .index strong { font-size:1.24rem; }
}
@container (max-width:340px) {
  .radar :is(.axis-1,.axis-6) { top:calc(50% - 79px); }
  .leader .axis-0 { top:calc(50% - 115px); }
  .leader .axis-5 { top:calc(50% + 22px); }
  .radar :is(.axis-3,.axis-4) { top:calc(50% + 87px); }
  .leader .axis { font-size:.71rem; }
}
</style>
