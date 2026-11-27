// 1. Impor halaman-halaman (ES Modules)
import LoginView from "./views/LoginView.js";
import DashboardView from "./views/DashboardView.js";
import BukuView from "./views/BukuView.js";
import AnggotaView from "./views/AnggotaView.js";
import AuthorView from "./views/AuthorView.js";

// 2. Ambil fungsi Vue dari CDN (objek global window.Vue)
const { createApp } = window.Vue;

// 3. Ambil fungsi Vue Router dari CDN
const { createRouter, createWebHashHistory } = window.VueRouter;

// 4. Daftar route: alamat URL -> komponen halaman
const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", component: LoginView },
  { path: "/dashboard", component: DashboardView },
  { path: "/buku", component: BukuView },
  { path: "/anggota", component: AnggotaView },
  { path: "/author", component: AuthorView },
];

// 5. Buat router (mode hash, jadi URL berbentuk #/dashboard)
const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

// 6. Buat aplikasi Vue; router-view = tempat halaman ditampilkan
const app = createApp({
  name: "PerpustakaanApp",
  template: `<router-view></router-view>`,
});

// 7. Aktifkan router
app.use(router);

// 8. Pasang aplikasi ke <div id="app">
app.mount("#app");