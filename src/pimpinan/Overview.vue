<script setup>
import { ref, nextTick, computed, onBeforeUnmount } from "vue";
import {
  PanelLeftClose, PanelLeftOpen, Menu, X, ArrowLeft, ArrowRight,
  Sparkles, Plus, Search, CalendarDays, MapPin, Gauge, Target, FileCheck2,
  ClipboardCheck, CircleAlert, FileClock, MessageSquareText, ChevronRight,
} from "lucide-vue-next";
import { navigation, domains, indicators, services, summary } from "./data";
import DomainChart from "./DomainChart.vue";
import ProfilePage from "./ProfilePage.vue";
import ProfileMenu from "./ProfileMenu.vue";
import AgentChat from "./AgentChat.vue";
import Monitoring from "./Monitoring.vue";
import SettingsPage from "./SettingsPage.vue";
import ReportHistory from "./ReportHistory.vue";
import LiteracyPage from "./LiteracyPage.vue";
import "./overview.css";
import "./pages.css";

const currentPath = ref(location.pathname.replace(/\/$/, ""));
const currentView = computed(() => ({
  "/profil": ProfilePage,
  "/pengaturan": SettingsPage,
  "/riwayat": ReportHistory,
  "/literasi": LiteracyPage,
})[currentPath.value]);
const collapsed = ref(false);
const expanded = ref(new Set());
const dialog = ref(null);
const closeButton = ref(null);
const panel = ref("");
const previous = ref([]);
const agent = ref(null);
const chatKey = ref(0);
const model = ref("Medium");
const chart = ref("Radar");
const view = ref("Ringkasan");
const historySearch = ref("");
const page = ref(null);
const selectedService = computed(() => services.find(s => s.name === panel.value));
const selectedMetric = computed(() => summary.find(s => s.label === panel.value));
const selectedDomain = computed(() => domains.find(s => s.name === panel.value));
const selectedIndicator = computed(() => indicators.find(s => s.name === panel.value));
const icons = [Gauge, Target, FileCheck2, ClipboardCheck];
function toggleDomain(name) {
  if (expanded.value.has(name)) expanded.value.delete(name);
  else expanded.value.add(name);
}

// Keep the local demo navigable with the browser's back button.
function syncPage() {
  currentPath.value = location.pathname.replace(/\/$/, "");
  const hash = window.location.hash;
  agent.value = hash === "#super-agent" ? "super"
    : indicators.find(i => hash === "#agent-" + i.id) ?? null;
  if (agent.value?.domain) expanded.value.add(agent.value.domain);
  const label = currentPath.value === "/profil" ? "Profil & Kata Sandi" : navigation.find(item => item[2] === currentPath.value)?.[0];
  document.title = (agent.value ? agent.value.agent || "Super Agent AI" : label === "Beranda" ? "Dashboard Pimpinan" : label) + " · AI MAJA";
  dialog.value?.close();
  if (page.value) {
    page.value.focus({preventScroll:true});
    window.scrollTo({top:0, behavior:"instant"});
  }
}
syncPage();
window.addEventListener("popstate", syncPage);
onBeforeUnmount(() => window.removeEventListener("popstate", syncPage));

function go(event, path) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  if (location.pathname !== path || location.hash) history.pushState(null, "", path);
  syncPage();
}

function openChat(item = null) {
  const hash = item ? "#agent-" + item.id : "#super-agent";
  if (location.hash === hash) chatKey.value++;
  else history.pushState(null, "", hash);
  syncPage();
}

async function show(name, back = false) {
  if (!dialog.value.open) previous.value = [];
  else if (!back) previous.value.push(panel.value);
  panel.value = name;
  await nextTick();
  if (!dialog.value.open) dialog.value.showModal();
  closeButton.value.focus({preventScroll:true});
  dialog.value.scrollTop = 0;
}
</script>

<template>
  <div class="leader" :class="{ folded:collapsed }">
    <a class="skip" href="#overview" @click.prevent="page.focus()">Lewati ke konten utama</a>
    <div class="ld-top" role="banner">
      <button class="ld-icon ld-mobile" aria-haspopup="dialog" aria-label="Buka menu" @click="show('Menu')"><Menu/></button>
      <a class="ld-brand" href="/">
        <img alt="" src="/maja.png" width="37" height="37">
        <span>AI MAJA<small>Governance Intelligence</small></span>
      </a>
      <button :title="collapsed ? 'Buka panel kiri' : 'Tutup panel kiri'" class="ld-icon ld-fold" :aria-expanded="!collapsed" aria-controls="agents"
        :aria-label="collapsed ? 'Buka panel kiri' : 'Tutup panel kiri'" @click="collapsed=!collapsed">
        <PanelLeftOpen v-if="collapsed"/><PanelLeftClose v-else/>
      </button>
      <nav aria-label="Navigasi utama">
        <a v-for="[label,icon,path] in navigation" :key="path" :href="path" :aria-current="path===currentPath && !agent?'page':null" @click="go($event,path)">
          <component :is="icon" :size="18"/>{{label}}
        </a>
      </nav>
      <ProfileMenu :active="currentPath==='/profil' && !agent" @profile="go($event,'/profil')"/>
    </div>

    <aside id="agents" v-if="!collapsed" class="ld-rail" aria-label="Agen AI">
      <div id="ld-sidebar"></div>
    </aside>
    <dialog ref="dialog" @close="panel=''" :class="{'ld-menu':panel==='Menu'}" aria-labelledby="ld-dialog-title"
      @click.self="dialog.close()">
      <div class="ld-inner">
        <div class="ld-dialog-head">
          <button class="ld-icon" v-if="previous.length" aria-label="Kembali" @click="show(previous.pop(),true)"><ArrowLeft/></button>
          <h2 id="ld-dialog-title">{{panel}}</h2>
          <button ref="closeButton" class="ld-icon" aria-label="Tutup" @click="dialog.close()"><X/></button>
        </div>
        <div v-if="panel==='Menu'">
          <nav aria-label="Navigasi utama seluler">
            <a v-for="[label,icon,path] in navigation" :key="path" :href="path" :aria-current="path===currentPath && !agent?'page':null" @click="go($event,path)">
              <component :is="icon" :size="18"/>{{label}}
            </a>
          </nav>
        </div>
        <div id="ld-mobile-sidebar"></div>
        <div v-if="selectedMetric" class="ld-details">
          <p>{{selectedMetric.detail}}</p>
          <div class="ld-large">{{selectedMetric.value}}{{selectedMetric.suffix}}</div>
          <p v-if="selectedMetric.note!==selectedMetric.meta">{{selectedMetric.note}}</p>
          <p>{{selectedMetric.meta}}</p>
          <button @click="openChat()">Tanya MAJA AI <Sparkles/></button>
        </div>
        <div v-else-if="selectedIndicator" class="ld-details">
          <p>Indikator {{selectedIndicator.id}} · {{selectedIndicator.domain}}</p>
          <div class="ld-item" v-for="service in services" :key="service.id">
            {{service.name}} <strong>{{service.scores[selectedIndicator.id] ?? '—'}}</strong>
          </div>
          <p>— Skor tidak tersedia</p>
        </div>
        <div v-else-if="selectedDomain || selectedService" class="ld-details">
          <template v-if="selectedService">
            <p>{{selectedService.opd}}</p>
            <div class="ld-item">Skor total <strong>{{selectedService.total ?? '—'}}</strong></div>
            <p>— Skor tidak tersedia</p>
          </template>
          <h3>{{selectedDomain ? 'Indikator' : 'Skor Indikator'}}</h3>
          <button v-for="item in indicators.filter(i=>!selectedDomain || i.domain===panel)" :key="item.id" @click="show(item.name)">
            {{item.id}}. {{item.name}}
            <strong v-if="selectedService">{{selectedService.scores[item.id] ?? '—'}}</strong><ChevronRight v-else/>
          </button>
        </div>
      </div>
    </dialog>

    <Teleport defer v-if="!collapsed || panel==='Menu'" :to="panel==='Menu'?'#ld-mobile-sidebar':'#ld-sidebar'">
      <div class="ld-tools">
        <button class="ld-super" :aria-current="agent==='super'?'page':null" @click="openChat()">
          <Sparkles :size="20"/><span>Super Agent AI<small>Pusat layanan AI lintas sektor</small></span>
        </button>
        <h2 class="ld-agents-title">Sub Agent Skill</h2>
        <div v-for="d in domains" :key="d.name" class="ld-group">
          <button :aria-expanded="expanded.has(d.name)" :class="{chosen:agent?.domain===d.name}" @click="toggleDomain(d.name)">
            <component :is="d.icon" :size="18"/>
            <span>{{d.name}}<small v-if="agent?.domain===d.name && !expanded.has(d.name)">{{agent.agent}}</small></span>
            <ChevronRight :size="16"/>
          </button>
          <div v-if="expanded.has(d.name)" class="ld-nested" role="group" :aria-label="d.name">
            <button v-for="item in indicators.filter(i=>i.domain===d.name)" :key="item.id"
              :aria-current="agent?.id===item.id?'page':null" @click="openChat(item)">
              <span class="ld-agent-number">{{item.id}}</span>
              <span class="ld-agent-title">{{item.agent}}</span>
            </button>
          </div>
        </div>
        <div class="ld-history">
          <h2>Riwayat Chat <button aria-label="Percakapan baru" @click="openChat()"><Plus :size="16"/>Baru</button></h2>
          <label class="ld-input"><Search :size="16"/><input type="search" v-model="historySearch" aria-label="Cari percakapan" placeholder="Cari percakapan…"></label>
          <p>{{historySearch?'Tidak ada percakapan yang cocok.':'Riwayat tidak tersedia untuk akun ini.'}}</p>
        </div>
      </div>
    </Teleport>

    <main id="overview" tabindex="-1" ref="page" :class="{'chat-mode':agent}">
      <AgentChat v-if="agent" v-model:model="model" :key="(agent.id || 'super') + ':' + chatKey" :indicator="agent==='super'?undefined:agent"/>
      <component :is="currentView" v-else-if="currentView"/>
      <template v-else>
      <div class="ld-heading">
        <h1>Ringkasan Pemerintahan Digital</h1>
        <div><MapPin :size="16"/> Kabupaten Malang <i></i> <CalendarDays :size="16"/>2026</div>
      </div>
      <div class="ld-metrics">
        <button v-for="(m,i) in summary" :key="m.label" class="ld-panel" aria-haspopup="dialog" @click="show(m.label)">
          <span class="ld-label"><component :is="icons[i]" :size="19"/>{{m.label}}<ChevronRight :size="16"/></span>
          <span class="ld-number">{{m.value}}<span v-if="m.suffix">{{m.suffix}}</span></span>
          <span class="ld-note" :class="{status:i<2}">{{m.note}}</span>
        </button>
      </div>
      <div class="ld-middle">
        <DomainChart v-model="chart" @open="show"/>
        <section class="ld-insight">
          <h2><Sparkles :size="24"/> Ringkasan MAJA AI</h2>
          <p>Indeks PEMDI Kabupaten Malang sebesar <strong>0,09</strong> masih di bawah target nasional <strong>3,00</strong> untuk predikat “Baik”.</p>
          <div class="ld-alerts">
            <button @click="show('Dokumen Lengkap')"><CircleAlert :size="18"/>19 indikator masih kurang berkas<ChevronRight :size="16"/></button>
            <button @click="show('Audit Terakhir')"><FileClock :size="18"/>1 indikator perlu audit ulang<ChevronRight :size="16"/></button>
          </div>
          <button class="ld-ask" @click="openChat()"><MessageSquareText :size="18"/> Tanya MAJA AI <ArrowRight :size="17"/></button>
        </section>
      </div>
      <Monitoring v-model="view" @open="show"/>
      </template>
    </main>
  </div>
</template>
