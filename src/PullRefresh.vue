<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { RefreshCw } from "lucide-vue-next";

const props = defineProps({ disabled: Boolean });
const progress = ref(0);
const refreshing = ref(false);
const label = computed(() => {
  if (refreshing.value) return "Memuat ulang…";
  if (progress.value >= 1) return "Lepaskan untuk memuat ulang";
  return progress.value ? "Tarik untuk memuat ulang" : "";
});
let start;
let timer;

function reset() {
  start = null;
  progress.value = 0;
  document.documentElement.classList.remove("pulling");
}

function begin(event) {
  if (event.touches && event.touches.length !== 1) return reset();
  if (refreshing.value || props.disabled || scrollY > 0 || event.defaultPrevented) return;
  const target = event.target;
  if (!target.closest("main") || target.closest("a, button, input, summary, [contenteditable]")) return;
  const touch = event.touches?.[0];
  if (!touch && (event.button !== 0 || target.closest("h1, h2, h3, p, span, small, img, .showcase"))) return;
  const point = touch || event;
  start = { x: point.clientX, y: point.clientY, touch: !!touch };
}

function move(event) {
  if (!start || !!event.touches !== start.touch) return;
  if (props.disabled || scrollY > 0 || (!start.touch && !(event.buttons & 1))) return reset();
  const point = event.touches?.[0] || event;
  const dy = point.clientY - start.y;
  const dx = Math.abs(point.clientX - start.x);
  if (Math.max(dx, Math.abs(dy)) < 6 && !progress.value) return;
  if (dy <= dx || !window.getSelection()?.isCollapsed) return reset();
  if (!start.touch) {
    event.preventDefault();
    document.documentElement.classList.add("pulling");
  }
  progress.value = Math.min(1, dy / 112);
}

function release(event) {
  if (!start || !!event.touches !== start.touch) return;
  const ready = progress.value >= 1 && scrollY <= 0 && !props.disabled;
  reset();
  if (!ready) return;
  refreshing.value = true;
  timer = setTimeout(() => {
    // A previous section link would otherwise jump back to that section on load.
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    location.reload();
  }, 240);
}

const events = {
  touchstart: begin, touchmove: move, touchend: release, touchcancel: reset,
  mousedown: begin, mousemove: move, mouseup: release, blur: reset,
};
onMounted(() => {
  for (const [name, fn] of Object.entries(events)) {
    window.addEventListener(name, fn, { passive: name.startsWith("touch") });
  }
});
onBeforeUnmount(() => {
  clearTimeout(timer);
  reset();
  for (const [name, fn] of Object.entries(events)) window.removeEventListener(name, fn);
});
</script>

<template>
  <div class="refresh-status" role="status" :class="{ visible: label, loading: refreshing }"
    :style="{ '--pull': refreshing ? 1 : progress }">
    <RefreshCw :size="17" aria-hidden="true" />{{ label }}
  </div>
</template>

<style>
html { overscroll-behavior-y: none; }
html.pulling { user-select: none; cursor: grabbing; }
.refresh-status {
  position: fixed;
  z-index: 11;
  top: 84px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 9px;
  align-items: center;
  padding: 11px 16px;
  color: var(--deep);
  background: white;
  border: 1px solid var(--line);
  border-radius: 24px;
  box-shadow: 0 5px 16px #0a1f3d22;
  width: max-content;
  max-width: 92vw;
  font-size: .84rem;
  font-weight: 600;
  pointer-events: none;
  opacity: 0;
}
.refresh-status.visible { opacity: 1; }
@media (prefers-reduced-motion: no-preference) {
  .refresh-status {
    translate: 0 calc((var(--pull) - 1) * 18px);
    transition: opacity .15s, translate .15s var(--ease);
  }
  .refresh-status svg { transform: rotate(calc(var(--pull) * 270deg)); }
  .refresh-status.loading svg { animation: reload-spin .72s linear infinite; }
  @keyframes reload-spin { to { transform: rotate(630deg); } }
}
</style>
