<script setup>
import { computed, ref, onMounted, onBeforeUnmount, nextTick } from "vue";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowUp,
  Layers,
  Users,
  Network,
  Target,
  Sparkles,
  Waypoints,
  LayoutGrid,
  ChevronDown,
  Check,
  Files,
  BookOpen,
  Landmark,
} from "lucide-vue-next";
import {
  nav,
  login,
  access,
  benefits,
  roles,
  modules,
  permissions,
  agents,
  goals,
  ecosystem,
} from "./content";
import ScrollLayer from "./ScrollLayer.vue";
import Hero from "./Hero.vue";
import Dashboard from "./Dashboard.vue";
import SectionTitle from "./SectionTitle.vue";
const open = ref(false),
  trigger = ref(null),
  header = ref(null),
  scrolled = ref(false),
  current = ref("");
const accessRoles = ["Lead sector", "Perangkat Daerah", "Pelaksana Layanan", "Pimpinan"];
const selectedRole = ref(-1);
const expandedAgents = ref([]);
const permissionLegend = [
  ["Kelola", "Buat, ubah, dan hapus"],
  ["Tambah", "Buat dan hapus, tanpa ubah"],
  ["Pakai", "Buat atau jalankan, tanpa hapus"],
  ["Lihat", "Hanya membaca"],
];
const logo = import.meta.env.BASE_URL + "maja.png";
const flowDiagram = ref(null);
const flowVisible = ref(false);
let flowObserver;
let featureObserver;
let landmarks = [];
let frame = 0;
const readingStep = ref(0);
const goalList = ref(null);
const hoveredGoal = ref(null);
const selectedGoal = ref(null);
const displayedGoal = computed(() => hoveredGoal.value ?? selectedGoal.value);

function selectGoal(index) {
  cancelGoalScroll();
  hoveredGoal.value = null;
  selectedGoal.value = index;
}

function previewGoal(event, index) {
  if (event.pointerType === "mouse" && !goalScrolling) hoveredGoal.value = index;
}
let pipelineSteps = [];
let goalScrollFrame = 0;
let goalScrolling = false;

function cancelGoalScroll() {
  if (!goalScrolling) return;
  cancelAnimationFrame(goalScrollFrame);
  goalScrolling = false;
  scheduleUpdate();
}

function chooseGoal(event, index) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  cancelGoalScroll();
  const row = goalList.value.children[index];
  const from = window.scrollY;
  const to = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight,
    from + row.getBoundingClientRect().top - innerHeight * .52 + 10));
  const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 :
    Math.min(340, 150 + Math.abs(to - from) * .22);
  const start = performance.now();
  hoveredGoal.value = null;
  selectedGoal.value = index;
  goalScrolling = true;
  if (location.hash !== "#" + row.id) history.pushState(null, "", "#" + row.id);
  function move(now) {
    const progress = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
    window.scrollTo({ top: from + (to - from) * (1 - (1 - progress) ** 3), behavior: "instant" });
    if (progress < 1) goalScrollFrame = requestAnimationFrame(move);
    else {
      goalScrolling = false;
      if (event.detail === 0) row.querySelector(".goal-choice").focus({ preventScroll: true });
      scheduleUpdate();
    }
  }
  move(start);
}

function update() {
  frame = 0;
  scrolled.value = window.scrollY > 24;
  const readingPoint = window.innerHeight * 0.52;
  readingStep.value = Math.max(0, pipelineSteps.findLastIndex(
    step => step.getBoundingClientRect().top <= readingPoint
  ));
  // Switch as a navigation heading enters the upper reading area.
  const readingLine = Math.max(220, window.innerHeight * 0.36);
  current.value =
    landmarks.findLast(
      ({ heading }) => heading.getBoundingClientRect().top <= readingLine,
    )?.id ?? "";
}

function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(update);
}
function escape(e) {
  if (open.value && e.key === "Escape") {
    open.value = false;
    trigger.value.focus();
  }
}
function outside(e) {
  if (!header.value?.contains(e.target)) open.value = false;
}
function jump(id) {
  open.value = false;
  nextTick(() => document.getElementById(id)?.focus({ preventScroll: true }));
}
function resize() {
  if (window.innerWidth >= 1000) open.value = false;
  scheduleUpdate();
}
onMounted(() => {
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown", "popstate", "resize"]) {
    window.addEventListener(type, cancelGoalScroll, { passive: true });
  }
  flowObserver = new IntersectionObserver(([entry]) => { flowVisible.value = entry.isIntersecting; });
  flowObserver.observe(flowDiagram.value);
  featureObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        featureObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.2 });
  document.querySelectorAll("#fitur .module-grid article").forEach(card => featureObserver.observe(card));
  pipelineSteps = [...document.querySelectorAll("#ekosistem .pipeline article")];
  landmarks = nav.map(([id]) => ({
    id,
    heading: document.getElementById(id).querySelector("h2"),
  }));
  update();
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", resize);
  document.addEventListener("keydown", escape);
  document.addEventListener("pointerdown", outside);
  if (location.hash)
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
});
onBeforeUnmount(() => {
  cancelGoalScroll();
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown", "popstate", "resize"]) {
    window.removeEventListener(type, cancelGoalScroll);
  }
  flowObserver?.disconnect();
  featureObserver?.disconnect();
  cancelAnimationFrame(frame);
  window.removeEventListener("scroll", scheduleUpdate);
  window.removeEventListener("resize", resize);
  document.removeEventListener("keydown", escape);
  document.removeEventListener("pointerdown", outside);
});
</script>
<template>
  <a class="skip" href="#main">Lewati ke konten</a>
  <header
    ref="header"
    :class="{ scrolled, opened: open }"
    @focusout="
      (e) => {
        if (e.relatedTarget && !header.contains(e.relatedTarget)) open = false;
      }
    "
  >
    <div class="head-in">
      <a
        href="#top"
        class="brand"
        aria-label="AI MAJA, kembali ke atas"
        @click="open = false"
        ><img :src="logo" alt="" />AI MAJA</a
      >
      <nav class="desktop" aria-label="Navigasi utama">
        <a
          v-for="[id, title] in nav"
          :key="id"
          :href="'#' + id"
          :aria-current="current === id ? 'location' : undefined"
          >{{ title }}</a
        >
      </nav>
      <div class="head-actions">
        <a v-if="scrolled" class="nav-back-top" href="#top" aria-label="Kembali ke atas" title="Kembali ke atas" @click="open = false">
          <ArrowUp :size="17" aria-hidden="true" />
        </a>
        <a class="request" :href="access">Ajukan Akses</a
        ><a class="head-login" :href="login"
          >Masuk <ArrowUpRight :size="16" /></a
        ><button
          ref="trigger"
          class="menu"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          @click="open = !open"
        >
          <component :is="open ? X : Menu" :size="18" />{{
            open ? "Tutup" : "Menu"
          }}
        </button>
      </div>
    </div>
    <nav v-show="open" id="mobile-nav" aria-label="Navigasi seluler">
      <a
        v-for="[id, title] in nav"
        :key="id"
        :href="'#' + id"
        :aria-current="current === id ? 'location' : undefined"
        @click="jump(id)"
        >{{ title }}</a><a class="access-action" :href="access">Ajukan Akses</a
      ><a :href="login">Masuk ke platform <ArrowUpRight :size="18" /></a>
    </nav>
  </header>
  <a v-if="scrolled" class="floating-back-top" href="#top" aria-label="Kembali ke atas" title="Kembali ke atas">
    <ArrowUp :size="18" aria-hidden="true" />
  </a>
  <main id="main" tabindex="-1">
    <div id="top"></div>
    <ScrollLayer>
      <Hero />
    </ScrollLayer>
    <ScrollLayer>
      <section id="manfaat" tabindex="-1" class="section wrap blueprint">
        <SectionTitle
          :icon="Network"
          label="YANG ANDA DAPATKAN"
          title="Semua pihak bekerja dari data dan dokumen"
          accent="yang sama."
          intro="Selama ini progres Pemdi tersebar di berbagai berkas dan grup pesan. AI MAJA mengumpulkannya di satu tempat, lengkap dengan hak akses sesuai peran."
        />
        <div class="flow" ref="flowDiagram" :class="{ flowing: flowVisible }">
          <div>
            <span><Landmark />Kominfo</span>
          </div>
          <b><img :src="logo" alt="" />AI MAJA</b>
          <div>
            <span><Users />OPD &amp; pelaksana layanan</span>
          </div>
        </div>
        <p class="flow-caption">
          Perubahan dari satu pihak langsung terlihat oleh pihak lain yang
          berhak.
        </p>
        <div class="benefits">
          <article class="lift-card" v-for="[icon, title, body] in benefits" :key="title">
            <component :is="icon" />
            <h3>{{ title }}</h3>
            <p>{{ body }}</p>
          </article>
        </div>
      </section>
    </ScrollLayer>
    <ScrollLayer>
      <section id="pengguna" tabindex="-1" class="band">
        <div class="section wrap">
          <SectionTitle
            :icon="Users"
            label="Pengguna"
            title="Empat peran, satu platform, dengan"
            accent="akses yang berbeda."
            intro="Setiap OPD dan Pelaksana Layanan memiliki akun sendiri. Tampilan dan hak akses mengikuti peran masing-masing."
          />
          <div class="role-grid">
            <article class="lift-card"
              v-for="[icon, title, tag, body, tasks] in roles"
              :key="title"
            >
              <span class="tile"><component :is="icon" /></span>
              <div>
                <small>{{ tag }}</small>
                <h3>{{ title }}</h3>
                <p>{{ body }}</p>
                <ul class="role-tasks">
                  <li v-for="task in tasks" :key="task">
                    <Check :size="16" aria-hidden="true" />{{ task }}
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>
    </ScrollLayer>
    <ScrollLayer>
      <section id="fitur" tabindex="-1" class="section wrap">
        <SectionTitle
          :icon="LayoutGrid"
          label="FITUR DAN HAK AKSES"
          title="Empat modul yang"
          accent="bekerja bersama."
          intro="Menu di platform mengikuti peran. Setiap peran hanya melihat modul yang menjadi haknya."
        />
        <div class="module-grid">
          <article class="lift-card" v-for="[icon, title, body, tags] in modules" :key="title">
            <component :is="icon" />
            <h3>{{ title }}</h3>
            <p>{{ body }}</p>
            <ul class="module-tags">
              <li v-for="tag in tags" :key="tag">{{ tag }}</li>
            </ul>
          </article>
        </div>
        <details id="hak-akses" class="matrix lift-card" open>
          <summary class="window-title"><span class="window-lights" aria-hidden="true"><i></i><i></i><i></i></span><strong>Usulan hak akses per peran</strong><ChevronDown class="disclosure" :size="18" /></summary>
          <div class="access-window">
          <fieldset class="access-roles">
            <legend class="access-sr">Tampilkan hak akses untuk</legend>
            <label v-for="(name, index) in ['Semua peran', ...accessRoles]" :key="name">
              <input type="radio" name="access-role" v-model="selectedRole" :value="index - 1" />
              <span><component :is="[LayoutGrid, Landmark, Layers, Network, Users][index]" :size="16" aria-hidden="true" />{{ name }}</span>
            </label>
          </fieldset>
          <div class="window-content">
          <p class="window-note">Dapat disesuaikan dengan kebijakan daerah</p>
          <div class="permission-scroll" tabindex="0" role="region" aria-label="Matriks hak akses">
            <table :class="{ 'one-role': selectedRole !== -1 }">
              <thead><tr><th scope="col">Fitur</th>
                <template v-for="(role, index) in accessRoles" :key="role">
                  <th v-if="selectedRole === -1 || selectedRole === index" scope="col">{{ role }}</th>
                </template>
              </tr></thead>
              <tbody><tr v-for="row in permissions" :key="row[0]">
                <th scope="row">{{ row[0] }}</th>
                <template v-for="(value, index) in row.slice(1)" :key="index">
                  <td v-if="selectedRole === -1 || selectedRole === index"><span class="permission-value" :class="{editable:value !== 'Lihat'}">{{ value }}</span></td>
                </template>
              </tr></tbody>
            </table>
          </div>
          <dl class="permission-legend"><div v-for="[name,meaning] in permissionLegend" :key="name">
            <dt>{{ name }}</dt><dd>{{ meaning }}</dd>
          </div></dl>
          </div></div>
        </details>
      </section>
    </ScrollLayer>
      <section id="tujuan" class="band">
        <div class="section wrap split">
          <div class="goal-intro">
          <SectionTitle
            :icon="Target"
            label="TUJUAN PLATFORM"
            title="Lima hal yang ingin dicapai daerah lewat"
            accent="platform ini."
            intro="Tujuan akhirnya satu: maturity level Pemerintahan Digital daerah naik dan dapat dibuktikan."
          />
            <ol class="maturity-stairs" aria-label="Pilih level untuk menyorot poin tujuan">
              <li v-for="level in 5" :key="level" :style="{ '--level': level }" :class="{ lit: level <= (displayedGoal ?? -1) + 1 }" :aria-current="level === (displayedGoal ?? -1) + 1 ? 'step' : undefined"><button type="button" @click="selectGoal(level - 1)" :aria-label="'L'+level+' — '+goals[level-1][0]" :aria-current="level === (displayedGoal ?? -1) + 1 ? 'step' : undefined">L{{ level }}</button></li>
            </ol>
          </div>
          <div>
            <ol ref="goalList" class="goal-list" @pointerleave="hoveredGoal = null">
              <li v-for="([title, by], index) in goals" :key="title" :id="'tujuan-l'+(index+1)" tabindex="-1" @pointermove="previewGoal($event, index)" :aria-current="index === displayedGoal ? 'step' : undefined">
                <Check />
                <div>
                  <h3><a class="goal-choice" :href="'#tujuan-l'+(index+1)" @click="chooseGoal($event, index)">{{ title }}</a></h3>
                  <small class="goal-support"><span>Penopang</span> {{ by }}</small>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

    <ScrollLayer>
      <section id="kecerdasan" tabindex="-1" class="section wrap">
        <SectionTitle
          :icon="Sparkles"
          label="KECERDASAN AI"
          title="Empat agen, masing-masing dengan"
          accent="tugas yang jelas."
          intro="Agen bekerja dari dokumen dan data daerah yang dikelola Kominfo. Manusia tetap memutuskan; agen menyiapkan bahan."
        />
        <div class="agent-grid">
          <article class="lift-card"
            v-for="(
              [icon, title, description, input, output, label, status], i
            ) in agents"
            :key="title"
          >
            <div class="agent-cap">
              <div class="agent-identity"><span class="tile"><component :is="icon" aria-hidden="true" /></span><small>{{ label }}</small></div>
              <small :class="{ state: i === 1 }">{{ status }}</small>
            </div>
            <h3 class="agent-name">{{ title }}</h3>
            <p>{{ description }}</p>
            <div class="agent-disclosure">
              <button type="button" :aria-expanded="!!expandedAgents[i]" :aria-controls="'agent-detail-'+i" :aria-label="'Masuk / Keluar — '+title" @click="expandedAgents[i] = !expandedAgents[i]">
                Masuk / Keluar <ChevronDown :size="16" aria-hidden="true" />
              </button>
              <div class="agent-reveal" :class="{ expanded: expandedAgents[i] }" :id="'agent-detail-'+i" :inert="!expandedAgents[i]" :aria-hidden="!expandedAgents[i]">
                <div><dl class="agent-io">
                  <div><dt>Masuk</dt><dd>{{ input }}</dd></div>
                  <div><dt>Keluar</dt><dd>{{ output }}</dd></div>
                </dl>
                <p v-if="i === 1" class="development-note">Sedang dalam pengembangan dan akan tersedia pada rilis berikutnya.</p></div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </ScrollLayer>
    <ScrollLayer>
      <section id="ekosistem" class="band">
        <div class="section wrap">
          <SectionTitle
            :icon="Waypoints"
            label="EKOSISTEM DATA"
            title="Dari dokumen daerah sampai dashboard"
            accent="yang Anda buka."
            intro="Setiap jawaban dan rekomendasi dapat ditelusuri kembali ke dokumen sumbernya."
          />
          <div class="pipeline">
            <article v-for="([label, name, items], i) in ecosystem" :key="name" :class="{ reading: readingStep === i }">
              <span class="tile" aria-hidden="true">
                <component :is="[Files, Landmark, Sparkles, LayoutGrid][i]" />
              </span>
              <div class="pipeline-copy">
                <small>{{ label }}</small>
                <h3>{{ name }}</h3>
                <ul>
                  <li v-for="item in items" :key="item">{{ item }}</li>
                </ul>
              </div>
            </article>
          </div>
          <p class="flow-caption">
            Jenis dokumen sumber dan batas akses data tiap peran ditetapkan
            bersama Dinas Kominfo saat platform disiapkan untuk daerah.
          </p>
        </div>
      </section>
    </ScrollLayer>
    <ScrollLayer>
      <Dashboard tabindex="-1" />
    </ScrollLayer>
    <ScrollLayer>
      <section class="wrap closing" id="start">
        <h2>Masuk dengan akun Anda atau ajukan akses untuk OPD.</h2>
        <p>
          Akun OPD dan pelaksana layanan dibuat dan diaktifkan oleh Dinas
          Kominfo daerah.
        </p>
        <div class="access-grid">
          <article class="lift-card access-login">
            <h3>Sudah punya akun</h3>
            <p>Masuk untuk membuka dashboard sesuai peran Anda.</p>
            <a class="btn dark" :href="login">Masuk</a>
          </article>
          <article class="lift-card">
            <h3>OPD atau layanan baru</h3>
            <p>
              Ajukan akses agar OPD atau layanan digital Anda terdaftar di
              platform.
            </p>
            <a class="btn white" :href="access">Ajukan Akses</a>
          </article>
        </div>
      </section>
    </ScrollLayer>
  </main>
  <footer class="wrap">
    <div class="foot">
      <div>
        <a
          href="#top"
          class="footer-brand"
          aria-label="AI MAJA, kembali ke atas"
        >
          <img :src="logo" alt="" />
          <span class="footer-brand-copy">
            <strong>AI MAJA</strong>
            <span>· Governance Intelligence</span>
          </span>
        </a>
      </div>
      <p class="institutions">
        Universitas Brawijaya dan PT Link Apisindo Media
      </p>
    </div>
    <div class="wordmark" aria-hidden="true">AI MAJA</div>
  </footer>
</template>
