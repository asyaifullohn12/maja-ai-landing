<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const chart = ref(null);
const revealed = ref(false);
const colors = ["#e9f1fa", "#dceaf8", "#5dade2", "#0f55b5", "#0a3f94"];
let observer;

onMounted(() => {
  if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealed.value = true;
    return;
  }
  observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.intersectionRatio >= 0.55)) {
      revealed.value = true;
      observer.disconnect();
    }
  }, { threshold: 0.55 });
  observer.observe(chart.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <svg ref="chart" class="maturity-chart" :class="{ revealed }"
    viewBox="0 0 360 212" width="360" height="212" role="img"
    aria-label="Ilustrasi Maturity Level yang naik dari Level 1 ke Level 5"
    stroke-linejoin="round" stroke-linecap="round">
    <path d="M8 190H352" stroke="#0a1f3d" stroke-opacity=".14" stroke-width="1.5"/>
    <g v-for="(color, i) in colors" :key="color" :transform="'translate(' + (44 + 68 * i) + ' 190)'"
      :style="{ '--delay': i * 160 + 'ms' }">
      <rect class="bar" x="-24" :y="-30 * (i + 1)" width="48" :height="30 * (i + 1)" rx="8" :fill="color"/>
      <g v-if="i < 3" class="check" :transform="'translate(0 ' + (-15 * (i + 1)) + ')'" stroke="#0f55b5">
        <circle r="9" fill="white" stroke-width="1.5"/>
        <path d="M-4 0l3 3 5-6" fill="none" stroke-width="2"/>
      </g>
      <text y="16" fill="#4a5f7a" font-family="monospace" letter-spacing=".08em" font-size="10" text-anchor="middle">L{{ i + 1 }}</text>
    </g>
    <g class="arrow" fill="none" stroke="#0f55b5" stroke-width="2">
      <path d="M44 146L272 45" stroke-dasharray="5 6"/>
      <path d="M262 44L272 45L266 53"/>
    </g>
    <g class="flag">
      <path d="M316 40V6" stroke="#0a1f3d" stroke-width="2"/>
      <path d="M316 6L342 13L316 20Z" fill="#5dade2"/>
    </g>
  </svg>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .bar {
    transform-origin: center bottom;
    transform-box: fill-box;
    transform: scaleY(0);
    transition: transform 480ms var(--ease) var(--delay);
  }
  .revealed .bar { transform: scaleY(1); }
  .check, .arrow, .flag {
    opacity: 0;
    transition: opacity 240ms ease-out calc(var(--delay, 0ms) + 210ms);
  }
  .arrow { transition-delay: 520ms; }
  .flag { transition-delay: 940ms; }
  .revealed :is(.check, .arrow, .flag) { opacity: 1; }
}
</style>
