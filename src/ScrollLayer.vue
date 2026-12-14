<script setup>
import { onMounted, onBeforeUnmount, ref } from "vue";

const stage = ref(null);
const sheet = ref(null);
let sizeObserver;
let visibilityObserver;
let motion;
let frame = 0;
let watching = false;

function draw() {
  frame = 0;
  const stageBottom = stage.value.getBoundingClientRect().bottom;
  const overlap = stage.value.offsetHeight - sheet.value.offsetHeight;
  if (overlap <= 0) return;
  const depth = Math.max(0, Math.min(1, (2 * overlap - stageBottom) / overlap));
  sheet.value.style.setProperty("--depth", depth.toFixed(3));
}

function queueDraw() {
  if (!frame) frame = requestAnimationFrame(draw);
}

function stopWatching() {
  window.removeEventListener("scroll", queueDraw);
  cancelAnimationFrame(frame);
  frame = 0;
  watching = false;
}

function configure() {
  stopWatching();
  visibilityObserver?.disconnect();
  if (motion.matches) {
    sheet.value.style.removeProperty("--depth");
    return;
  }
  visibilityObserver.observe(stage.value);
}

onMounted(() => {
  motion = matchMedia("(prefers-reduced-motion: reduce)");
  sizeObserver = new ResizeObserver(() => {
    stage.value.style.setProperty(
      "--sheet-height",
      sheet.value.offsetHeight + "px",
    );
    if (watching) queueDraw();
  });
  sizeObserver.observe(sheet.value);
  visibilityObserver = new IntersectionObserver(([entry]) => {
    stopWatching();
    if (entry.isIntersecting && !motion.matches) {
      watching = true;
      window.addEventListener("scroll", queueDraw, { passive: true });
      queueDraw();
    }
  });
  motion.addEventListener("change", configure);
  configure();
});

onBeforeUnmount(() => {
  stopWatching();
  sizeObserver?.disconnect();
  visibilityObserver?.disconnect();
  motion?.removeEventListener("change", configure);
});
</script>

<template>
  <div ref="stage" class="scroll-stage">
    <div ref="sheet" class="scroll-sheet"><slot /></div>
  </div>
</template>

<style>
@media (prefers-reduced-motion: no-preference) {
  .scroll-stage {
    --overlap: clamp(100px, 23vh, 216px);
    position: relative;
    isolation: isolate;
    padding-bottom: var(--overlap);
    margin-bottom: calc(-1 * var(--overlap));
  }
  .scroll-sheet {
    position: sticky;
    top: calc(var(--overlap) - var(--sheet-height, 100vh));
    background: white;
  }
  .scroll-sheet > section {
    transform-origin: center bottom;
    transform: translateY(calc(-9px * var(--depth, 0)))
      scale(calc(1 - 0.009 * var(--depth, 0)));
  }
  .scroll-sheet::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 3;
    pointer-events: none;
    background: linear-gradient(to bottom, transparent 55%, #0a1f3d);
    opacity: calc(0.12 * var(--depth, 0));
  }
  /* Let raised hero cards cross the first seam until the next title arrives. */
  .scroll-stage:has(#manfaat) .scroll-sheet {
    background: linear-gradient(to bottom, transparent, white 85px);
    pointer-events: none;
  }
  .scroll-sheet #manfaat > * {
    pointer-events: auto;
  }
  main#main {
    isolation: isolate;
  }
  main + footer {
    position: relative;
    background: white;
  }
}
</style>
