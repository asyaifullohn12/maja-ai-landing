<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { ChevronDown, UserRound, LogOut } from "lucide-vue-next";

import { profile, initials } from "./profile";

defineProps({ active: Boolean });
const emit = defineEmits(["profile"]);
const opened = ref(false);
const trigger = ref(null);
const container = ref(null);

async function logout() {
  try {
    const response = await fetch("/api/session", { method: "DELETE", headers: { "X-Maja": "demo" } });
    if (response.ok) {
      location.replace("/login");
      return;
    }
  } catch { /* Keep the current page if the cookie could not be cleared. */ }
  window.alert("Gagal keluar. Periksa koneksi dan coba lagi.");
}
function dismiss(e) {
  if (!container.value.contains(e.target)) opened.value = false;
}
function close() {
  opened.value = false;
  trigger.value.focus();
}
onMounted(() => {
  document.addEventListener("pointerdown", dismiss);
  document.addEventListener("focusin", dismiss);
});
onBeforeUnmount(() => {
  document.removeEventListener("pointerdown", dismiss);
  document.removeEventListener("focusin", dismiss);
});
</script>

<template>
  <div class="profile-menu" ref="container" @keydown.esc="close">
    <button ref="trigger" class="ld-profile" aria-controls="profile-options" :aria-expanded="opened"
      :aria-label="'Menu profil '+profile.name" :class="{active}" @click="opened=!opened">
      <span class="profile-icon" aria-hidden="true">{{initials}}</span>
      <span class="profile-name">{{profile.name}}<small>{{profile.region}} · 2026</small></span>
      <ChevronDown :size="16"/>
    </button>
    <Transition name="pop">
      <div id="profile-options" v-show="opened">
        <div class="identity">
          <span class="profile-icon" aria-hidden="true">{{initials}}</span>
          <span>{{profile.name}}<small>{{profile.email}}</small></span>
        </div>
        <div class="profile-actions">
          <a class="profile-link" href="/profil" :aria-current="active?'page':null" @click="close();emit('profile',$event)"><UserRound :size="18"/>Profil &amp; Kata Sandi</a>
          <button class="logout" type="button" @click="logout"><LogOut :size="18"/>Log Out</button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.profile-menu { position:relative; margin-left:auto; }
.profile-menu .ld-profile { padding:6px 9px; border-radius:12px; border:1px solid transparent; font-size:.83rem; }
.profile-name { max-width:15vw; text-overflow:ellipsis; overflow:hidden; white-space:nowrap; }
.identity span:last-child { min-width:0; overflow-wrap:anywhere; }
.profile-menu .ld-profile.active,.profile-menu .ld-profile[aria-expanded=true] { background:var(--pale); border-color:#9ab6dc; }
.ld-profile>svg { transition:transform .2s; color:var(--muted); }
.ld-profile[aria-expanded=true]>svg { transform:rotate(180deg); }
.profile-icon { display:grid; flex:none; place-items:center; background:var(--blue); color:white; font-size:.8rem; font-weight:650; }
.profile-icon { width:36px; height:36px; border-radius:50%; }
#profile-options {
  width:min(282px,calc(100vw - 24px)); position:absolute; top:calc(100% + 7px); right:0;
  border-radius:13px; background:white; box-shadow:0 10px 30px #0a1f3d21;
  border:1px solid #bacbe1; font-size:.83rem; font-weight:610;
}
.identity,.profile-actions .profile-link,.profile-actions .logout { display:flex; gap:10px; align-items:center; }
.identity { padding:20px 21px 15px; border-bottom:1px solid var(--edge); }
.identity small { display:block; font-size:.74rem; }
.profile-actions { padding:8px; display:grid; gap:2px; }
.profile-actions :is(.profile-link,.logout) { padding:12px 13px; font-size:.865rem; font-weight:540; }
.profile-actions .profile-link:is(:hover,[aria-current]) { background:var(--pale); color:var(--blue); }
.profile-actions .logout { color:#ac352a; }
.profile-actions .logout:hover { background:#fff1ef; }
.pop-enter-active,.pop-leave-active { transition:transform .18s var(--ease),opacity .16s; }
.pop-enter-from,.pop-leave-to { transform:translateY(-5px); opacity:0; }
@media(max-width:1080px) {
  .profile-menu .ld-profile { padding:4px; }
  .profile-menu .ld-profile>svg { display:none; }
}
</style>
