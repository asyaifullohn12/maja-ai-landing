<script setup>
import { clearSessionHint, sessionRequest } from "../session";
import { computed, ref } from "vue";
import { UserRound, KeyRound, LockKeyhole, Save, Eye, EyeOff, MapPin, Info } from "lucide-vue-next";
import AccountToast from "../AccountToast.vue";
import { profile, initials } from "./profile";

const sections = [["Profil", UserRound], ["Ubah Kata Sandi", KeyRound]];
const active = ref(0);
const tabs = ref([]);
const editable = [["name", "Nama lengkap"], ["position", "Jabatan"], ["unit", "Unit kerja"]];
const locked = [["role", "Peran"], ["region", "Wilayah"], ["email", "Email"]];
const draft = ref({...profile});
const dirty = computed(() => editable.some(([key]) => draft.value[key].trim() !== profile[key]));

const feedback = ref("");

const pending = ref(false);
const passwords = ref(["", "", ""]);
const visible = ref([]);
const toast = ref(null);
const passwordFields = ["Kata sandi lama", "Kata sandi baru (minimal 8 karakter)", "Konfirmasi kata sandi baru"];

function notify(message) {
  feedback.value = message;
  toast.value.show();
}

async function update(payload) {
  pending.value = true;
  try {
    const response = await sessionRequest({
      method: "PATCH",
      headers: { "Content-Type": "application/json", "X-Maja": "demo" },
      body: JSON.stringify(payload),
    });
    if (response.status === 401) return location.replace("/login");
    if (!response.ok) {
      notify({
        400: "Periksa kembali isian Anda.",
        403: "Kata sandi lama tidak sesuai.",
        409: "Data telah berubah. Muat ulang halaman lalu coba lagi.",
        429: "Terlalu banyak percobaan. Coba lagi dalam satu menit.",
      }[response.status] || "Perubahan belum tersimpan. Coba lagi nanti.");
      return;
    }
    const result = await response.json();
    if (payload.action === "profile") {
      Object.assign(profile, result.profile);
      draft.value = { ...profile };
      notify("Perubahan profil tersimpan.");
    } else {
      passwords.value = ["", "", ""];
      clearSessionHint();
      location.replace("/login?changed=1");
    }
  } catch {
    notify("Periksa koneksi dan muat ulang untuk memastikan perubahan tersimpan.");
  } finally {
    pending.value = false;
  }
}

function save() {
  if (pending.value || !dirty.value || !draft.value.name.trim()) return;
  const { name, position, unit } = draft.value;
  update({ action: "profile", name, position, unit });
}

function changePassword() {
  if (pending.value) return;
  visible.value = [];
  const [password, newPassword, confirm] = passwords.value;
  if (newPassword.trim().length < 8) return notify("Gunakan minimal 8 karakter.");
  if (newPassword !== confirm) return notify("Konfirmasi kata sandi tidak cocok.");
  if (password === newPassword) return notify("Pilih kata sandi yang berbeda dari sebelumnya.");
  update({ action: "password", password, newPassword });
}

function selectTab(index) {
  if (pending.value || index === active.value) return;
  passwords.value = ["", "", ""];
  active.value = index;
  visible.value = [];
  feedback.value = "";
  toast.value.close();
  tabs.value[index].focus();
}
</script>

<template>
  <div class="page-title">
    <h1>Profil &amp; Kata Sandi</h1>
    <p>Kelola data diri dan kata sandi akun Anda.</p>
  </div>
  <section class="profile-card ld-panel" aria-label="Akun Pimpinan">
    <div class="cover">
      <span class="initials" aria-hidden="true">{{initials}}</span>
      <div>
        <h2>{{profile.name}}</h2>
        <p>{{profile.role}}<span aria-hidden="true"></span><MapPin :size="15"/>{{profile.region}}</p>
      </div>
    </div>
    <div class="profile-body">
      <div class="ld-switch" role="tablist" aria-label="Bagian profil"
        @keydown.left.prevent="selectTab(1-active)" @keydown.right.prevent="selectTab(1-active)"
        @keydown.home.prevent="selectTab(0)" @keydown.end.prevent="selectTab(1)">
        <button v-for="([label,icon],i) in sections" :key="label" ref="tabs" role="tab"
          :aria-selected="active===i" :id="'profile-tab-'+i" :aria-controls="'profile-panel-'+i"
          :tabindex="active===i?0:-1" @click="selectTab(i)">
          <component :is="icon" :size="17"/>{{label}}
        </button>
      </div>
      <div role="tabpanel" id="profile-panel-0" aria-labelledby="profile-tab-0" v-show="active===0">
        <form autocomplete="off" @submit.prevent="save">
          <div class="profile-fields">
            <div>
              <label v-for="[key,label] in editable" :key="key">
                {{label}}
                <input type="text" v-model="draft[key]" :disabled="pending" :required="key==='name'" maxlength="120"
                  @input="toast.close()" :aria-invalid="key==='name'&&!draft.name.trim()">
                <small v-if="key==='name'&&!draft.name.trim()">Nama lengkap perlu diisi.</small>
              </label>
            </div>
            <div>
              <label v-for="[key,label] in locked" :key="key">
                {{label}}
                <span class="control">
                  <input :value="profile[key]" disabled :aria-describedby="key==='email'?'email-note':null">
                  <LockKeyhole :size="16" aria-hidden="true"/>
                </span>
              </label>
            </div>
          </div>
          <p id="email-note"><Info :size="15"/>Email tidak dapat diubah dari halaman ini.</p>
          <div class="profile-buttons">
            <button class="primary" type="submit" :disabled="pending || !dirty || !draft.name.trim()"><Save :size="17"/>{{ pending ? "Menyimpan…" : "Simpan perubahan" }}</button>
          </div>
        </form>
      </div>
      <div id="profile-panel-1" role="tabpanel" aria-labelledby="profile-tab-1" v-show="active===1">
        <form v-if="active===1" @submit.prevent="changePassword">
        <div class="password-fields">
          <p style="grid-column:1/-1"><Info :size="16"/>Gunakan kata sandi khusus akun demo ini. Setelah disimpan, Anda perlu masuk kembali di semua perangkat.</p>
          <div v-for="(label,i) in passwordFields" :key="label">
            <label :for="'password-'+i">{{label}}</label>
            <div class="control">
              <input :id="'password-'+i" v-model="passwords[i]" :disabled="pending" required maxlength="128" :autocomplete="i ? 'new-password' : 'current-password'" autocapitalize="none" autocorrect="off" spellcheck="false" :type="visible[i]?'text':'password'">
              <button type="button" class="ld-icon" @mousedown.prevent :aria-controls="'password-'+i" :aria-label="(visible[i]?'Sembunyikan ':'Tampilkan ')+label.toLowerCase()"
                @click="visible[i]=!visible[i]"><component :is="visible[i]?Eye:EyeOff" :size="18"/></button>
            </div>
          </div>
        </div>
        <div class="profile-buttons">
          <button class="primary" type="submit" :disabled="pending"><KeyRound :size="17"/>{{ pending ? "Menyimpan…" : "Ubah kata sandi" }}</button>
        </div>
        </form>
      </div>
      <AccountToast ref="toast">{{feedback}}</AccountToast>
    </div>
  </section>
</template>

<style scoped>
.leader .profile-card { padding:0; overflow:hidden; }
.cover {
  display:flex; align-items:center; gap:17px; padding:26px 30px;
  background:linear-gradient(103deg,#06377df7,#0c4da9da 48%,#316eb45c),url("../assets/sky.jpg") center 61%/cover;
  color:white;
}
.cover h2 { font-size:1.5rem; letter-spacing:-.02em; overflow-wrap:anywhere; }
.cover p { margin-top:5px; display:flex; align-items:center; color:#eff6ff; gap:5px; font-size:.86rem; }
.cover p span { width:1px; height:14px; background:#ffffff68; margin:0 7px; }
.initials {
  width:62px; height:62px; display:grid; place-items:center; flex:none;
  background:#edf5ff; border:2px solid white; border-radius:50%; color:var(--deep);
  font-weight:670; font-size:1.32rem; letter-spacing:-.03em;
}
.profile-body { padding:24px 30px; }
.ld-switch { width:fit-content; padding:4px; }
.ld-switch button { padding:9px 17px; font-size:.85rem; }
.ld-switch [aria-selected=true] { color:var(--blue); background:white; box-shadow:0 1px 5px #14396622; }
[role=tabpanel] { margin-top:24px; animation:ld-in .2s ease-out; }
.profile-fields { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:30px; }
.profile-fields>div,.password-fields { display:grid; gap:18px; align-content:start; }
.password-fields { grid-template-columns:repeat(2,minmax(0,1fr)); column-gap:30px; }
.password-fields>div:first-of-type { grid-column:1/-1; }
.profile-body label { display:block; font-size:.85rem; font-weight:570; }
.control { display:block; position:relative; }
.profile-body input {
  display:block; margin-top:7px; width:100%; height:45px; border-radius:10px; padding-inline:13px;
  border:1px solid #c8d6e7; background:white; color:var(--ink); font-size:.91rem; font-weight:460;
  transition:box-shadow .17s,border-color .17s;
}
.profile-body input:disabled { color:#536782; background:var(--pale); opacity:1; -webkit-text-fill-color:#536782; border-color:var(--edge); }
.profile-body .control input { padding-right:48px; }
.profile-body input:enabled:hover { border-color:#89a8cd; }
.profile-body input:focus { outline:none; border-color:var(--blue); box-shadow:0 0 0 3px var(--tint); }
.profile-body input[aria-invalid=true] { border-color:#b65139; }
.profile-body small { color:#a63c28; display:block; margin-top:6px; }
.control>svg,.control button { position:absolute; top:50%; transform:translateY(-50%); right:14px; color:#5b7090; }
.control button { right:4px; width:40px; height:40px; }
.control button:active { transform:translateY(-50%); }
.profile-body p { display:flex; align-items:center; gap:7px; font-size:.81rem; }
#email-note { margin:12px 0 0 calc(50% + 15px); }
.profile-buttons {
  display:flex; gap:19px; align-items:center; justify-content:flex-end;
  border-top:1px solid var(--edge); padding-top:20px; margin-top:24px;
}
.profile-buttons .primary {
  display:flex; align-items:center; justify-content:center; gap:8px;
  padding:12px 19px; font-size:.875rem; border-radius:11px; font-weight:600;
  color:white; background:var(--blue); min-height:44px;
}
.primary:hover:enabled { background:var(--deep); }
.profile-buttons .primary:disabled { cursor:default; color:#536782; background:#e5edf7; }
.cover>div { min-width:0; }
.cover p { flex-wrap:wrap; }
@media(max-width:740px) {
  .profile-fields,.password-fields { grid-template-columns:1fr; gap:16px; }
  .profile-fields>div,.password-fields { gap:16px; }
  .profile-body,.cover { padding:20px 17px; }
  .cover { gap:12px; }
  .cover h2 { font-size:1.23rem; }
  .cover p { font-size:.76rem; }
  .initials { width:49px; height:49px; font-size:1.07rem; }
  #email-note { margin-left:0; }
  .profile-body input { font-size:1rem; }
  .ld-switch { width:100%; }
  .ld-switch button { flex:1 0 auto; padding-inline:8px; font-size:.815rem; }
  .profile-buttons { flex-wrap:wrap; gap:15px; }
  .profile-buttons button { flex:auto; justify-content:center; }
}
@media(max-width:370px) {
  .profile-body,.cover { padding:16px 12px; }
  .cover p { font-size:.7rem; }
  .cover p span { margin:0 2px; }
  .ld-switch button { font-size:.76rem; gap:4px; padding-inline:4px; }
}
</style>
