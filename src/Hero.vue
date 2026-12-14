<script setup>
import {
  Landmark,
  ArrowUpRight,
  Files,
  FileText,
  Sparkles,
  Gauge,
  CheckCheck,
  Activity,
} from "lucide-vue-next";
import { login } from "./content";
function lightGrid(event) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const panel = event.currentTarget;
  const bounds = panel.getBoundingClientRect();
  panel.style.setProperty("--pointer-x", event.clientX - bounds.left + "px");
  panel.style.setProperty("--pointer-y", event.clientY - bounds.top + "px");
}
const indicators = [
  ["Kebijakan", 78],
  ["Tata kelola", 64],
  ["Layanan digital", 57],
];
</script>
<template>
  <section class="hero" @pointermove="lightGrid" aria-labelledby="hero-title">
    <div class="hero-copy">
      <span class="hero-label"
        ><Landmark :size="16" /> Indeks Pemerintahan Digital</span
      >
      <h1 id="hero-title">Pantau kematangan<br />digital daerah Anda.</h1>
      <p>
        Satukan dokumen, ukur capaian Pemdi, dan temukan prioritas perbaikan
        bersama AI MAJA.
      </p>
      <div class="actions">
        <a class="btn dark" :href="login">Masuk ke platform <ArrowUpRight /></a
        ><a class="btn white" href="#dashboard">Lihat contoh dashboard</a>
      </div>
    </div>
    <div class="showcase" aria-hidden="true">
      <div class="stack side">
        <div class="mini"><Files /> Dokumen daerah <CheckCheck /></div>
        <div class="face">
          <small>SUMBER DATA</small>
          <h3>Dokumen perencanaan</h3>
          <div
            v-for="d in ['RPJMD daerah', 'Rencana strategis', 'Rencana kerja']"
            :key="d"
            class="doc"
          >
            <FileText />{{ d }}
          </div>
        </div>
      </div>
      <div class="stack middle">
        <div class="face gauge-face">
          <div class="card-cap">
            <span><Gauge /> Maturity daerah</span><small>ILUSTRASI</small>
          </div>
          <div class="gauge">
            <div class="gauge-track"></div>
            <div class="needle"></div>
            <div class="gauge-num">3,4 <small>/ 5</small></div>
          </div>
          <div class="scale"><span>Level 1</span><span>Level 5</span></div>
          <div v-for="[name, value] in indicators" :key="name" class="bar-row">
            <div>
              {{ name }} <b>{{ value }}%</b>
            </div>
            <i><u :style="{ width: value + '%' }"></u></i>
          </div>
        </div>
      </div>
      <div class="stack side">
        <div class="mini"><Activity /> Governance Intelligence</div>
        <div class="face">
          <small>KECERDASAN AI</small>
          <h3>Sintesis perencanaan</h3>
          <div class="ai-note">
            <Sparkles />
            <p>Menyelaraskan rencana daerah dengan tujuan Pemdi.</p>
          </div>
          <div class="doc"><FileText /> Rujukan dokumen</div>
        </div>
      </div>
    </div>
    <svg class="hero-divider" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M0 0 Q50 200 100 0 V100 H0 Z" />
      
    </svg>
  </section>
</template>
