<script setup>
import { LayoutDashboard } from "lucide-vue-next";

function showProgress(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  document.getElementById("dashboard-loading").className = "active entering";
}
</script>

<template>
  <a class="dashboard-link" href="/dashboard" @click="showProgress" aria-label="Buka Dashboard" title="Buka Dashboard">
    <LayoutDashboard :size="18" aria-hidden="true" /> Dashboard
  </a>
</template>
