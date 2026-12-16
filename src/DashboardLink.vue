<script setup>
import { LayoutDashboard } from "lucide-vue-next";
</script>

<template>
  <a class="dashboard-link" href="/dashboard" aria-label="Buka Dashboard" title="Buka Dashboard">
    <LayoutDashboard :size="18" aria-hidden="true" /> Dashboard
  </a>
</template>
