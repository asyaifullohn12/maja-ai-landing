<script setup>
import DashboardLink from "./DashboardLink.vue";
import { ArrowUpRight } from "lucide-vue-next";
import { access, login } from "./content";
defineProps({ signedIn: Boolean });
</script>

<template>
  <div class="head-actions">
    <a v-if="!signedIn" class="request" :href="access">Ajukan Akses</a>
    <DashboardLink v-if="signedIn" class="head-login" />
    <a v-else class="head-login" :href="login">
      Masuk <ArrowUpRight :size="16" aria-hidden="true" />
    </a>
  </div>
</template>
