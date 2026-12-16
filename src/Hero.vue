<script setup>
import DashboardLink from "./DashboardLink.vue";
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
  ["Tata Kelola", 64],
  ["Layanan Digital", 57],
];
defineProps({ signedIn: Boolean });
</script>
<template>
  <section class="hero" @pointermove="lightGrid" aria-labelledby="hero-title">
    <div class="hero-copy">
      <span class="hero-label"
        ><Landmark :size="16" /> Indeks Pemerintahan Digital</span
      >
      <h1 id="hero-title">Pantau Kematangan<br />Digital Daerah Anda</h1>
      <p>
        Satukan dokumen, ukur capaian PEMDI, dan temukan prioritas perbaikan
        bersama AI MAJA.
      </p>
      <div class="actions">
        <DashboardLink v-if="signedIn" class="btn dark" />
        <a v-else class="btn dark" :href="login">Masuk ke Platform <ArrowUpRight /></a>
        <a class="btn white" href="#dashboard">Lihat Contoh Dashboard</a>
      </div>
    </div>
    <div class="showcase" aria-hidden="true">
      <div class="stack side">
        <div class="mini"><Files /> Dokumen Daerah <CheckCheck /></div>
        <div class="face">
          <small>Sumber Data</small>
          <h3>Dokumen Perencanaan</h3>
          <div
            v-for="d in ['RPJMD Daerah', 'Rencana Strategis', 'Rencana Kerja']"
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
            <span><Gauge /> Maturity Daerah</span><small>Ilustrasi</small>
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
          <small>Kecerdasan AI</small>
          <h3>Sintesis Perencanaan</h3>
          <div class="ai-note">
            <Sparkles />
            <p>Menyelaraskan rencana daerah dengan tujuan PEMDI.</p>
          </div>
          <div class="doc"><FileText /> Rujukan Dokumen</div>
        </div>
      </div>
    </div>
    <svg class="hero-divider" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M0 0 Q50 200 100 0 V100 H0 Z" />
      
    </svg>
  </section>
</template>
