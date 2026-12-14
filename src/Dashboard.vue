<script setup>
import { ref, nextTick } from "vue";
import { PanelsTopLeft } from "lucide-vue-next";
import SectionTitle from "./SectionTitle.vue";
const selected = defineModel({ type: Number, default: 0 });
const tabs = ref([]);
const panels = [
  {
    name: "Kominfo",
    metrics: [
      ["Maturity keseluruhan", "3,4 / 5"],
      ["OPD terhubung", "32"],
      ["Layanan unggulan", "12"],
      ["Dokumen belum lengkap", "18"],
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
    list: "Layanan unggulan untuk asesmen",
    rows: [
      ["Perizinan daring", "Siap dinilai"],
      ["Pajak daerah", "Siap dinilai"],
      ["Pengaduan warga", "Perlu dokumen"],
      ["Layanan kependudukan", "Belum lengkap"],
    ],
    noteTitle: "PENGATURAN ADMIN",
    note: [
      "Dokumen Perencanaan",
      "Edit Indikator",
      "Target Nasional",
      "Pengguna",
    ],
  },
  {
    name: "OPD / Penyelenggara",
    metrics: [
      ["Maturity level OPD", "3,1 / 5"],
      ["Layanan digital", "6"],
      ["Kelengkapan rata-rata", "72%"],
      ["Dokumen perlu diunggah", "4"],
    ],
    chart: "Ranking dan kelengkapan layanan",
    bars: [
      ["Pendaftaran online", 88],
      ["Informasi stunting", 76],
      ["Sistem rujukan", 64],
      ["Aduan layanan", 45],
    ],
    list: "Yang perlu dilengkapi",
    rows: [
      ["SOP layanan aduan", "Belum ada"],
      ["Laporan evaluasi sistem rujukan", "Draf"],
      ["Manual pengguna pendaftaran", "Lengkap"],
    ],
    noteTitle: "SARAN AGEN PEMETAAN KEBUTUHAN",
    note: [
      "Layanan aduan memerlukan SOP dan bukti tindak next. Unggah dokumennya agar kelengkapan naik.",
    ],
  },
  {
    name: "Eksekutif",
    metrics: [
      ["Maturity keseluruhan", "3,4 / 5"],
      ["Perubahan dari periode lalu", "+0,3"],
      ["OPD di bawah target", "7"],
      ["Layanan belum siap dinilai", "3"],
    ],
    chart: "Tren maturity daerah",
    bars: [],
    list: "Gap prioritas",
    rows: [
      ["Layanan kependudukan", "Tinggi"],
      ["Dokumen tata kelola data", "Sedang"],
      ["Literasi pegawai OPD", "Sedang"],
    ],
    noteTitle: "RINGKASAN UNTUK PIMPINAN",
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
      label="Pratinjau dashboard"
      title="Setiap peran melihat hal"
      accent="yang relevan baginya."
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
        <small>DATA CONTOH</small>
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
            <div class="lift-card" v-for="[k, v] in p.metrics" :key="k">
              <small>{{ k }}</small><strong>{{ v }}</strong>
            </div>
          </div>
          <div class="dash-body">
            <article class="lift-card">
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
                  viewBox="0 0 350 110"
                  class="trend"
                  role="img"
                  aria-label="Maturity naik dari 2,6 ke 3,4 dalam lima periode"
                >
                  <g fill="currentColor" font-size="9">
                    <text x="0" y="12">4,0</text>
                    <text x="0" y="48">3,0</text>
                    <text x="0" y="83">2,0</text>
                    <text x="322" y="18">3,4</text>
                    <text
                      v-for="n in 5"
                      :key="n"
                      :x="10 + (n - 1) * 80"
                      y="107"
                    >
                      P{{ n }}
                    </text>
                  </g>
                  <path
                    d="M8 86L90 72L175 65L258 51L342 29"
                    fill="none"
                    stroke="#0f55b5"
                    stroke-width="4"
                  />
                </svg>
                <p>Lima periode penilaian terakhir, data contoh.</p></template
              >
            </article>
            <article class="lift-card">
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
