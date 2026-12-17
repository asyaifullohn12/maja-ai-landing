<script setup>
import { clearSessionHint, sessionRequest } from "../session";
import { ref, nextTick, onMounted, onBeforeUnmount } from "vue";
import { ChevronDown, UserRound, LogOut } from "lucide-vue-next";

import { profile, initials } from "./profile";

defineProps({ active: Boolean });
const emit = defineEmits(["profile"]);
const opened = ref(false);
const trigger = ref(null);
const container = ref(null);

const actions = ref(null);
const pending = ref(false);
const failed = ref(false);

async function navigate(event) {
  if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  opened.value = true;
  await nextTick();
  const items = [...actions.value.querySelectorAll("a,button:not(:disabled)")];
  const index = items.indexOf(event.target);
  const direction = event.key === "ArrowDown" ? 1 : -1;
  const next = index < 0 ? (direction > 0 ? 0 : items.length - 1)
    : (index + direction + items.length) % items.length;
  items[next].focus();
}

async function logout() {
  if (pending.value) return;
  pending.value = true;
  failed.value = false;
  try {
    const response = await sessionRequest({ method: "DELETE", headers: { "X-Maja": "demo" } });
    if (response.ok) {
      await response.json();
      clearSessionHint();
      location.replace("/login");
      return;
    }
  } catch { /* Keep the current page if the cookie could not be cleared. */ }
  pending.value = false;
  failed.value = true;
}
function dismiss(e) {
  if (!container.value.contains(e.target)) opened.value = false;
}
function close() {
  opened.value = false;
  trigger.value.focus({preventScroll:true});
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
  <div class="profile-menu" ref="container" @keydown.esc="close" @keydown="navigate">
    <button ref="trigger" class="ld-profile" aria-controls="profile-options" :aria-expanded="opened"
      :aria-label="'Menu profil '+profile.name" :class="{active}" @click="opened=!opened">
      <span class="profile-icon" aria-hidden="true">{{initials}}</span>
      <span class="profile-name">{{profile.name}}<small>{{profile.region}} · 2026</small></span>
      <ChevronDown :size="16"/>
    </button>
    <Transition name="pop">
      <div id="profile-options" v-show="opened" :inert="!opened">
        <div class="identity">
          <strong>{{profile.name}}</strong>
          <small>{{profile.email}}</small>
        </div>
        <div class="profile-actions" ref="actions">
          <a class="profile-link" href="/profil" :aria-current="active?'page':null" @click="close();emit('profile',$event)"><UserRound :size="18"/>Profil &amp; Kata Sandi</a>
          <button class="logout" type="button" :disabled="pending" @click="logout"><LogOut :size="18"/>{{pending ? "Keluar…" : "Log Out"}}</button>
          <p v-if="failed" role="alert">Gagal keluar. Periksa koneksi dan coba lagi.</p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.profile-menu :is(button,a) { scroll-margin-top:0; }
.profile-menu { position:relative; margin-left:auto; }
.profile-menu .ld-profile { padding:6px 9px; border-radius:12px; border:1px solid transparent; font-size:.83rem; }
.profile-name { max-width:15vw; text-overflow:ellipsis; overflow:hidden; white-space:nowrap; }
.profile-menu .ld-profile.active,.profile-menu .ld-profile[aria-expanded=true] { background:var(--pale); border-color:var(--edge); }
.ld-profile>svg { transition:transform .2s; color:var(--muted); }
.ld-profile[aria-expanded=true]>svg { transform:rotate(180deg); }
.profile-icon { display:grid; flex:none; place-items:center; background:var(--blue); color:white; font-size:.8rem; font-weight:650; }
.profile-icon { width:36px; height:36px; border-radius:50%; }
#profile-options {
  position:absolute; top:calc(100% + 6px); right:0; width:min(248px,calc(100vw - 24px));
  overflow:auto; max-height:calc(100dvh - var(--bar) - 16px); overscroll-behavior:contain;
  background:white; border:1px solid var(--edge); border-radius:14px;
  box-shadow:0 12px 36px #0a1f3d14,0 2px 6px #0a1f3d0a; transform-origin:top right;
}
.identity { padding:14px 17px 12px; overflow-wrap:anywhere; border-bottom:1px solid var(--edge); }
.identity strong { display:none; font-size:.9rem; font-weight:620; margin-bottom:2px; }
.identity small { display:block; font-size:.8rem; }
.profile-actions { padding:6px; display:grid; gap:2px; }
.profile-actions :is(.profile-link,.logout) {
  display:flex; align-items:center; gap:11px; min-height:44px; padding:9px 11px;
  font-size:.85rem; font-weight:520; transition:background-color .16s,color .16s;
}
.profile-actions :is(.profile-link,.logout):focus-visible { outline-offset:-2px; }
.profile-link:is(:hover,[aria-current],:focus-visible) { background:#eef5ff; color:var(--blue); }
.profile-actions .logout { color:#ad362d; }
.profile-actions .logout:is(:hover,:focus-visible) { background:#fff2ef; }
.profile-actions [role=alert] { color:#992a23; font-size:.8rem; padding:5px 11px; }
.pop-enter-active,.pop-leave-active { transition:transform .18s var(--ease),opacity .15s; }
.pop-enter-from,.pop-leave-to { transform:translateY(-4px) scale(.98); opacity:0; }
@media(max-width:1080px) {
  .identity strong { display:block; }
  .profile-menu .ld-profile { padding:4px; }
  .profile-menu .ld-profile>svg { display:none; }
}
</style>
