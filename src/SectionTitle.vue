<script setup>
defineProps(["label", "title", "accent", "intro", "icon"]);
</script>
<template>
  <div class="section-title">
    <span class="label"><component :is="icon" :size="15" />{{ label }}</span>
    <h2>
      {{ title }} <em>{{ accent }}</em>
    </h2>
    <p v-if="intro">{{ intro }}</p>
  </div>
</template>
