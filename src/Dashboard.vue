<script setup>
import { ref, nextTick } from "vue";
import { PanelsTopLeft } from "lucide-vue-next";
import SectionTitle from "./SectionTitle.vue";
const selected = defineModel({ type: Number, default: 0 });
const tabs = ref([]);
const trendValues = [2.6, 2.8, 2.9, 3.1, 3.4];
const trendPoints = trendValues.map((value, i) => ({
  x: 50 + i * 80,
  y: 140 - (value - 2) * 60,
}));
const trendPath = "M" + trendPoints.map(({ x, y }) => x + " " + y).join("L");
const panels = [
  {
    name: "Kominfo",
    metrics: [
      ["Maturity Keseluruhan", "3,4 / 5"],
      ["OPD Terhubung", "32"],
      ["Layanan Unggulan", "12"],
      ["Dokumen Belum Lengkap", "18"],
    ],
    chart: "Kelengkapan per OPD",
    bars: [
      ["Diskominfo", 92],
      ["Dinas Kesehatan", 81],
      ["Dinas Pendidikan", 74],
      ["Bappeda", 68],
      ["Dinas Perizinan", 55],
      ["Dinas Sosial", 41],
    ],
    list: "Layanan Unggulan untuk Asesmen",
    rows: [
      ["Perizinan daring", "Siap dinilai"],
      ["Pajak daerah", "Siap dinilai"],
      ["Pengaduan warga", "Perlu dokumen"],
      ["Layanan kependudukan", "Belum lengkap"],
    ],
    noteTitle: "Pengaturan Admin",
    note: [
      "Dokumen Perencanaan",
      "Edit Indikator",
      "Target Nasional",
      "Pengguna",
    ],
  },
  {
    name: "OPD/Penyelenggara",
    metrics: [
      ["Maturity Level OPD", "3,1 / 5"],
      ["Layanan Digital", "6"],
      ["Kelengkapan Rata-Rata", "72%"],
      ["Dokumen Perlu Diunggah", "4"],
    ],
    chart: "Ranking dan Kelengkapan Layanan",
    bars: [
      ["Pendaftaran online", 88],
      ["Informasi stunting", 76],
      ["Sistem rujukan", 64],
      ["Aduan layanan", 45],
    ],
    list: "Yang Perlu Dilengkapi",
    rows: [
      ["SOP layanan aduan", "Belum ada"],
      ["Laporan evaluasi sistem rujukan", "Draf"],
      ["Manual pengguna pendaftaran", "Lengkap"],
    ],
    noteTitle: "Saran Agen Pemetaan Kebutuhan",
    note: [
      "Layanan aduan memerlukan SOP dan bukti tindak lanjut. Unggah dokumennya agar kelengkapan naik.",
    ],
  },
  {
    name: "Eksekutif",
    metrics: [
      ["Maturity Keseluruhan", "3,4 / 5"],
      ["Perubahan dari Periode Lalu", "+0,3"],
      ["OPD di Bawah Target", "7"],
      ["Layanan Belum Siap Dinilai", "3"],
    ],
    chart: "Tren Maturity Daerah",
    bars: [],
    list: "Gap Prioritas",
    rows: [
      ["Layanan kependudukan", "Tinggi"],
      ["Dokumen tata kelola data", "Sedang"],
      ["Literasi pegawai OPD", "Sedang"],
    ],
    noteTitle: "Ringkasan untuk Pimpinan",
    note: [
      "Posisi Pemdi naik. Tiga layanan unggulan belum siap dinilai dan tujuh OPD masih di bawah target. Tindak lanjut disarankan pada layanan kependudukan terlebih dahulu.",
      "Isi dashboard eksekutif masih rancangan awal dan dapat disesuaikan dengan kebutuhan pimpinan.",
    ],
  },
];
async function changeTab(e, index) {
  const next = {
    ArrowRight: (index + 1) % 3,
    ArrowLeft: (index + 2) % 3,
    Home: 0,
    End: 2,
  }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  selected.value = next;
  await nextTick();
  tabs.value[next].focus({ preventScroll: true });
}
</script>
<template>
  <section id="dashboard" class="section wrap">
    <SectionTitle
      :icon="PanelsTopLeft"
      label="Pratinjau Dashboard"
      title="Setiap Peran Melihat Hal"
      accent="yang Relevan Baginya"
      intro="Pilih peran untuk melihat contoh tampilannya. Seluruh angka pada pratinjau adalah data contoh."
    />
    <div class="tabs" role="tablist" aria-label="Peran dashboard">
      <button
        v-for="(p, i) in panels"
        :key="p.name"
        ref="tabs"
        role="tab"
        :id="'tab-' + i"
        :aria-controls="'panel-' + i"
        :aria-selected="selected === i"
        :tabindex="selected === i ? 0 : -1"
        @click="selected = i"
        @keydown="changeTab($event, i)"
      >
        {{ p.name }}
      </button>
    </div>
    <div class="dashboard-window">
      <div class="dashboard-titlebar">
        <span class="window-lights" aria-hidden="true"
          ><i></i><i></i><i></i
        ></span>
        <strong>Dashboard · {{ panels[selected].name }}</strong>
        <small>Data Contoh</small>
      </div>
      <div class="dashboard-panels">
        <div
          v-for="(p, i) in panels"
          :class="{ 'panel-selected': selected === i }"
          :inert="selected !== i"
          :aria-hidden="selected !== i"
          :key="p.name"
          class="dashboard"
          role="tabpanel"
          :tabindex="selected === i ? 0 : -1"
          :id="'panel-' + i"
          :aria-labelledby="'tab-' + i"
        >
          <div class="metrics">
            <div v-for="[k, v] in p.metrics" :key="k">
              <small>{{ k }}</small><strong>{{ v }}</strong>
            </div>
          </div>
          <div class="dash-body">
            <article>
              <h3>{{ p.chart }}</h3>
              <div v-for="[k, v] in p.bars" :key="k" class="bar-row">
                <div>
                  {{ k
                  }}<b
                    ><small v-if="v < 70"
                      >{{ v < 50 ? "Rendah" : "Sedang" }} </small
                    >{{ v }}%</b
                  >
                </div>
                <i><u :style="{ width: v + '%' }"></u></i>
              </div>
              <template v-if="i === 2"
                ><svg
                  viewBox="0 0 390 168"
                  class="trend"
                  role="img"
                  aria-label="Tren Maturity Daerah dalam lima periode, dari 2,6 ke 3,4 (data contoh)"
                >
                  <g v-for="(value, index) in ['4,0', '3,0', '2,0']" :key="value"
                    :transform="'translate(0 ' + (20 + index * 60) + ')'">
                    <line x1="44" x2="382" stroke="var(--line)" />
                    <text x="36" y="4" text-anchor="end" fill="var(--sub)" font-size="13">{{ value }}</text>
                  </g>
                  <path :d="trendPath + 'V140H50Z'" fill="var(--tint)" />
                  <path :d="trendPath" fill="none" stroke="var(--blue)" stroke-width="3"/>
                  <g v-for="({ x, y }, i) in trendPoints" :key="i" :transform="'translate(' + x + ' 0)'">
                    <circle :cy="y" :r="i === 4 ? 7 : 4.5" fill="var(--blue)" stroke="white" stroke-width="1.5"/>
                    <text y="162" text-anchor="middle" fill="var(--sub)" font-size="13">P{{ i + 1 }}</text>
                  </g>
                  <text x="370" y="40" text-anchor="middle" fill="var(--deep)" font-size="14" font-weight="600">3,4</text>
                </svg>
                <p>Lima periode penilaian terakhir, data contoh.</p></template
              >
            </article>
            <article>
              <h3>{{ p.list }}</h3>
              <div v-for="[k, v] in p.rows" :key="k" class="status-row">
                {{ k }}<b>{{ v }}</b>
              </div>
            </article>
          </div>
          <div class="dash-note">
            <small>{{ p.noteTitle }}</small>
            <p v-for="line in p.note" :key="line">{{ line }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
