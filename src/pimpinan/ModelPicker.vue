<script setup>
import { ref, useId, onMounted, onBeforeUnmount } from "vue";
import { Check, ChevronDown } from "lucide-vue-next";

const model = defineModel({ type:String, required:true });
const levels = ["High", "Medium", "Low"];
const listId = useId();
const root = ref(null);
const trigger = ref(null);
const open = ref(false);
const cursor = ref(0);

function toggle() {
  cursor.value = levels.indexOf(model.value);
  open.value = !open.value;
  trigger.value.focus({ preventScroll:true });
}

function choose(index) {
  model.value = levels[index];
  open.value = false;
  trigger.value.focus({ preventScroll:true });
}

function onKey(event) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const key = event.key;
  if (key === "Escape" && open.value) {
    event.preventDefault();
    open.value = false;
    return;
  }
  if (key === "Enter" || key === " ") {
    event.preventDefault();
    if (!event.repeat) open.value ? choose(cursor.value) : toggle();
    return;
  }
  const match = levels.findIndex(level => level[0].toLowerCase() === key.toLowerCase());
  if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(key) && match < 0) return;
  event.preventDefault();
  if (!open.value) {
    toggle();
    if (key.startsWith("Arrow")) return;
  }
  if (match >= 0) cursor.value = match;
  else if (key === "Home") cursor.value = 0;
  else if (key === "End") cursor.value = levels.length - 1;
  else cursor.value = (cursor.value + (key === "ArrowUp" ? -1 : 1) + levels.length) % levels.length;
}

function dismiss(event) {
  if (!root.value.contains(event.target)) open.value = false;
}
onMounted(() => document.addEventListener("pointerdown", dismiss));
onBeforeUnmount(() => document.removeEventListener("pointerdown", dismiss));
</script>

<template>
  <div ref="root" class="picker">
    <button ref="trigger" type="button" role="combobox" class="model-trigger"
      aria-label="Model AI" :aria-expanded="open" :aria-controls="listId"
      :aria-activedescendant="open ? listId+'-'+cursor : undefined"
      @keydown="onKey" @click="toggle" @blur="open=false">
      <span>Model AI</span><strong>{{model}}</strong><ChevronDown :size="16" aria-hidden="true"/>
    </button>
    <Transition name="model-pop">
      <ul v-show="open" :id="listId" class="model-list" role="listbox" aria-label="Model AI"
        :inert="!open" @mousedown.prevent>
        <li v-for="(level,i) in levels" :id="listId+'-'+i" :key="level" role="option"
          :aria-selected="level===model" :class="{current:cursor===i}"
          @pointermove="cursor=i" @click="choose(i)">
          {{level}}<Check v-if="level===model" :size="17" aria-hidden="true"/>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<style scoped>
.picker { position:relative; font-size:.855rem; }
.picker .model-trigger {
  display:flex; align-items:center; gap:10px; width:182px; white-space:nowrap; height:44px; padding:0 12px;
  border:1px solid var(--edge); border-radius:11px; background:var(--pale); color:var(--deep);
  transition:background-color .18s,border-color .18s;
}
.model-trigger span { color:var(--muted); font-weight:500; }
.model-trigger strong { font-weight:620; }
.model-trigger svg { margin-left:auto; transition:transform .22s var(--ease); }
.model-trigger[aria-expanded=true] svg { transform:rotate(180deg); }
.picker .model-trigger:is(:hover,[aria-expanded=true]) { background:#edf5ff; border-color:#98b8e2; }
.model-list {
  position:absolute; bottom:calc(100% + 8px); left:0; z-index:2; width:100%;
  margin:0; padding:5px; list-style:none; background:white; border:1px solid var(--edge);
  border-radius:14px; transform-origin:bottom left;
  box-shadow:0 12px 36px #0a1f3d14,0 2px 6px #0a1f3d0a;
}
.model-list li {
  display:flex; align-items:center; justify-content:space-between; min-height:44px;
  padding:0 12px; color:var(--ink); font-weight:510; cursor:pointer; border-radius:9px;
  transition:background-color .14s,color .14s;
}
.model-list .current { background:var(--pale); }
.model-list [aria-selected=true] { color:var(--deep); font-weight:630; }
.model-list [aria-selected=true].current { background:#eaf3ff; }
.model-list svg { color:var(--blue); stroke-width:2.4; }
.model-pop-enter-active { transition:opacity .16s,transform .24s var(--ease); }
.model-pop-leave-active { transition:opacity .14s,transform .17s ease-in; }
.model-pop-enter-from,.model-pop-leave-to { opacity:0; transform:translateY(6px) scale(.97); }
@media(max-width:360px) {
  .picker .model-trigger { width:174px; gap:7px; padding-inline:10px; }
}
</style>
