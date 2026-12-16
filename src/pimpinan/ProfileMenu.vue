<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { UserCog, UserRoundCog, LogOut } from "lucide-vue-next";

import { profile } from "./profile";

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
      <span class="profile-icon"><UserCog :size="19"/></span>
      <span>{{profile.name}}<small>{{profile.region}} · 2026</small></span>
    </button>
    <Transition name="pop">
      <div id="profile-options" v-show="opened">
        <div class="identity">
          <span class="profile-icon"><UserCog :size="17"/></span>
          <span>{{profile.name}}<small>{{profile.email}}</small></span>
        </div>
        <div class="profile-actions">
          <a class="profile-link" href="/profil" :aria-current="active?'page':null" @click="close();emit('profile',$event)"><UserRoundCog :size="17"/>Profil &amp; Kata Sandi</a>
          <a class="logout" href="/login" @click.prevent="logout"><LogOut :size="14"/>Log Out</a>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.profile-menu { position:relative; margin-left:auto; }
.profile-menu .ld-profile { padding:6px 10px; border-radius:12px; border:1px solid var(--line); font-size:.83rem; }
.ld-profile>span:last-child { max-width:15vw; text-overflow:ellipsis; overflow:hidden; white-space:nowrap; }
.identity span:last-child { min-width:0; overflow-wrap:anywhere; }
.profile-menu .ld-profile.active,.profile-menu .ld-profile[aria-expanded=true] { background:var(--pale); border-color:#9ab6dc; }
.profile-icon,.profile-actions .logout { display:inline-flex; justify-content:center; align-items:center; background:var(--blue); color:white; }
.profile-icon { width:34px; height:34px; border-radius:9px; }
.identity .profile-icon { height:30px; width:30px; }
#profile-options {
  width:min(262px,calc(100vw - 24px)); position:absolute; top:calc(100% + 7px); right:0;
  border-radius:13px; background:white; box-shadow:0 10px 30px #0a1f3d21;
  border:1px solid #bacbe1; font-size:.83rem; font-weight:610;
}
.identity,.profile-actions .profile-link,.profile-actions .logout { display:flex; gap:10px; align-items:center; }
.identity { padding:20px 21px 15px; border-bottom:1px solid var(--edge); }
.identity small { display:block; font-size:.74rem; }
.profile-actions { padding:16px 18px 19px; display:grid; gap:16px; }
.profile-actions .profile-link { padding:11px 12px; font-size:.8rem; font-weight:540; border:1px solid var(--line); border-radius:10px; }
.profile-actions .profile-link:hover { background:var(--pale); color:var(--blue); }
.profile-actions .logout { justify-self:start; font-size:.77rem; gap:6px; border-radius:20px; padding:7px 13px; }
.profile-actions .logout:hover { background:var(--deep); }
.pop-enter-active,.pop-leave-active { transition:transform .18s var(--ease),opacity .16s; }
.pop-enter-from,.pop-leave-to { transform:translateY(-5px); opacity:0; }
@media(max-width:1080px) {
  .profile-menu .ld-profile { padding:4px; }
}
</style>
