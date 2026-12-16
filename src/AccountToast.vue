<script setup>
import { onBeforeUnmount, ref } from "vue";
import { Info, X } from "lucide-vue-next";

const notice = ref(false);
let timer;

function closeNotice() {
  clearTimeout(timer);
  document.removeEventListener("keydown", onKey);
  notice.value = false;
}

function onKey(event) {
  if (event.key === "Escape") closeNotice();
}

function show() {
  clearTimeout(timer);
  notice.value = true;
  document.addEventListener("keydown", onKey);
  timer = setTimeout(closeNotice, 5000);
}

onBeforeUnmount(closeNotice);
defineExpose({ show, close: closeNotice });
</script>

<template>
  <div class="toast-region" role="status" aria-live="polite">
    <Transition name="toast">
      <div v-if="notice" class="notice">
        <Info :size="19" aria-hidden="true" />
        <span><slot /></span>
        <button type="button" aria-label="Tutup pemberitahuan" @click="closeNotice">
          <X :size="17" aria-hidden="true" />
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.notice { display:flex; align-items:center; gap:9px; }
.notice button {
  display:grid;
  place-items:center;
  width:44px;
  height:44px;
  flex:none;
  background:transparent;
  padding:0;
  border-radius:6px;
}
.notice button:hover { background:var(--tint); color:var(--deep); }
.toast-region {
  position: fixed;
  z-index: 20;
  top: max(calc(var(--bar, 4px) + 16px), env(safe-area-inset-top));
  right: max(20px, env(safe-area-inset-right));
  width: min(348px, 100% - 32px);
  pointer-events: none;
}
.notice {
  pointer-events: auto;
  padding: 10px 6px 10px 16px;
  border: 1px solid var(--line);
  border-radius: 16px;
  box-shadow: 0 10px 32px #0a1f3d2b;
  background: white;
  color: var(--deep);
  text-align: left;
  font-size: .84rem;
  line-height: 1.5;
}
@media (prefers-reduced-motion: no-preference) {
  .toast-enter-active, .toast-leave-active { transition: opacity .18s, transform .24s var(--ease); }
  .toast-enter-from, .toast-leave-to { transform: translateY(-10px); opacity: 0; }
}
@media (max-width: 660px) {
  .toast-region { top: max(calc(var(--bar, 52px) + 12px), env(safe-area-inset-top)); right: 16px; }
}
.notice span { flex: 1; }
</style>
