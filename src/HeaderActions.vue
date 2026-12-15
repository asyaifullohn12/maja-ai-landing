<script setup>
import { ArrowUpRight } from "lucide-vue-next";
import { access, login } from "./content";
</script>

<template>
  <div class="head-actions">
    <a class="request" :href="access">Ajukan Akses</a>
    <a class="head-login" :href="login">
      Masuk <ArrowUpRight :size="16" aria-hidden="true" />
    </a>
  </div>
</template>
