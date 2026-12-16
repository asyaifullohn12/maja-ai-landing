<script setup>
import { ArrowUpRight, LayoutDashboard } from "lucide-vue-next";
import { access, login } from "./content";
defineProps({ signedIn: Boolean });
</script>

<template>
  <div class="head-actions">
    <a v-if="!signedIn" class="request" :href="access">Ajukan Akses</a>
    <a v-if="signedIn" class="head-login dashboard-link" href="/dashboard"
      aria-label="Buka Dashboard" title="Buka Dashboard">
      <LayoutDashboard :size="18" aria-hidden="true" /> Dashboard
    </a>
    <a v-else class="head-login" :href="login">
      Masuk <ArrowUpRight :size="16" aria-hidden="true" />
    </a>
  </div>
</template>
