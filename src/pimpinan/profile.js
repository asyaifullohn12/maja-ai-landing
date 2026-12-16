import { computed, reactive } from "vue";

// Hydrated from the authenticated session before the dashboard mounts.
export const profile = reactive({
  name: "Pimpinan Demo",
  position: "Sekretaris Daerah",
  unit: "Sekretariat Daerah",
  email: "",
  role: "Pimpinan",
  region: "Kabupaten Malang",
});

export const initials = computed(() => profile.name.trim().split(/\s+/)
  .slice(0, 2).map(word => Array.from(word)[0]).join("").toLocaleUpperCase("id-ID"));
