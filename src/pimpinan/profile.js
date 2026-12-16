import { reactive } from "vue";

// Hydrated from the authenticated session before the dashboard mounts.
export const profile = reactive({
  name: "Pimpinan Demo",
  position: "Sekretaris Daerah",
  unit: "Sekretariat Daerah",
  email: "",
  role: "Pimpinan",
  region: "Kabupaten Malang",
});
