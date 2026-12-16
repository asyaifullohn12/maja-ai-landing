<script setup>
import { ref, useId, nextTick } from "vue";
import { X } from "lucide-vue-next";

defineProps({ title:String, subtitle:String });
const titleId = useId();
const modal = ref(null);
const body = ref(null);
async function open() {
  await nextTick();
  body.value.scrollTop = 0;
  modal.value.showModal();
}
defineExpose({open});
</script>

<template>
  <dialog ref="modal" class="detail-modal" :aria-labelledby="titleId" @click.self="modal.close()">
    <div class="surface">
      <div class="head">
        <div><h2 :id="titleId">{{title}}</h2><p v-if="subtitle">{{subtitle}}</p></div>
        <button class="ld-icon" aria-label="Tutup dialog" autofocus @click="modal.close()"><X/></button>
      </div>
      <div ref="body" class="body"><slot/></div>
      <div class="foot"><button @click="modal.close()">Tutup</button></div>
    </div>
  </dialog>
</template>

<style scoped>
.leader dialog.detail-modal {
  --space:clamp(16px,3vw,26px);
  inset:0; margin:auto; width:min(690px,96vw); height:fit-content;
  border-radius:19px; box-shadow:0 20px 80px #091d422b; overflow:hidden;
}
.leader dialog.detail-modal[open] { animation:appear .22s var(--ease); }
@keyframes appear { from { opacity:0; transform:translateY(12px) scale(.985); } }
.surface { display:flex; flex-direction:column; max-height:94dvh; overflow-wrap:anywhere; }
.head,.foot { display:flex; align-items:center; gap:14px; padding:15px var(--space); }
.head { justify-content:space-between; border-bottom:1px solid var(--edge); }
.head p { margin-top:4px; font-size:.85rem; }
.head .ld-icon { background:var(--pale); }
.body { padding:var(--space); overflow:auto; overscroll-behavior:contain; }
.body :deep(h3) { font-size:1.05rem; letter-spacing:-.015em; line-height:1.4; }
.body :deep(.numbers) { display:grid; grid-template-columns:repeat(auto-fit,minmax(115px,1fr)); gap:16px; background:var(--pale); padding:16px; margin:16px 0 22px; border-radius:12px; }
.body :deep(.numbers > div) { display:grid; grid-row:span 2; grid-template-rows:subgrid; row-gap:0; }
.body :deep(dt) { color:var(--muted); font-size:.805rem; font-weight:500; }
.body :deep(dd) { margin-top:5px; font-weight:590; }
.body :deep(.numbers dd) { color:var(--deep); font-size:1.27rem; font-weight:680; }
.body :deep(dd small) { display:block; font-size:.75rem; }
.foot { justify-content:flex-end; border-top:1px solid var(--edge); padding-block:12px; }
.foot button { background:var(--blue); color:white; padding:11px 25px; font-weight:580; border-radius:10px; }
.foot button:hover { background:var(--deep); }
@media(max-width:540px) {
  .leader dialog.detail-modal { width:100%; margin:auto 0 0; border-radius:18px 18px 0 0; }
  .body :deep(.numbers) { grid-template-columns:1fr 1fr; padding:14px; gap:14px 10px; }
  .body :deep(.numbers>div:nth-child(3):last-child) { grid-column:1/-1; }
  .foot { padding-bottom:calc(12px + env(safe-area-inset-bottom)); }
}
</style>
