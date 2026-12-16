import { reactive } from "vue";

// Shared only for the lifetime of the local dashboard. No storage or API.
export const profile = reactive({
  name: "Pimpinan Demo",
  position: "Sekretaris Daerah",
  unit: "Sekretariat Daerah",
  email: "",
  role: "Pimpinan",
  region: "Kabupaten Malang",
});
