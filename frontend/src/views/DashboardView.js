/*
|--------------------------------------------------------------------------
| Dashboard Admin
| Statistik diambil dari Laravel: /api/books, /api/members, /api/loans, /api/returns
|--------------------------------------------------------------------------
*/
import AppHeader from '../components/AppHeader.js';
import { getBuku } from '../services/bukuService.js';
import { getAnggota } from '../services/anggotaService.js';
import { getPeminjaman, getPengembalian } from '../services/transaksiService.js';
import { toArray } from '../services/api.js';

export default {
  name: 'DashboardView',

  components: { AppHeader },

  data() {
    return {
      totalBuku: 0,
      totalAnggota: 0,
      totalPeminjaman: 0,
      totalPengembalian: 0,
      loading: false,
      error: '',
    };
  },

  methods: {
    async fetchDashboard() {
      this.loading = true;
      this.error = '';

      try {
        // Promise.all: keempat request jalan bersamaan, bukan satu-satu
        const [buku, anggota, peminjaman, pengembalian] = await Promise.all([
          getBuku(),
          getAnggota(),
          getPeminjaman(),
          getPengembalian(),
        ]);

        this.totalBuku = toArray(buku).length;
        this.totalAnggota = toArray(anggota).length;
        this.totalPeminjaman = toArray(peminjaman).length;
        this.totalPengembalian = toArray(pengembalian).length;
      } catch (error) {
        console.error('Error Dashboard:', error);
        this.error = error.response
          ? `Dashboard gagal mengambil data API (HTTP ${error.response.status}).`
          : 'Dashboard tidak bisa terhubung ke API. Pastikan "php artisan serve" berjalan.';
      } finally {
        this.loading = false;
      }
    },
  },

  mounted() {
    this.fetchDashboard();
  },

  template: `
    <div class="dashboard-page">
      <AppHeader />

      <main class="content">
        <h1>Dashboard Admin</h1>
        <p class="welcome">Selamat datang di Menibuks (Perpustakaan Digital).</p>
        <p>Sistem Informasi Perpustakaan Digital Menibuks berbasis Web.</p>
        
        <div v-if="loading" class="loading">Memuat statistik Dashboard...</div>
        <div v-if="error" class="error-message">{{ error }}</div>

        <div class="stat-grid">
          <div class="stat-card">
            <h3>Total Buku</h3>
            <h2>{{ totalBuku }}</h2>
          </div>
          <div class="stat-card">
            <h3>Total Anggota</h3>
            <h2>{{ totalAnggota }}</h2>
          </div>
          <div class="stat-card">
            <h3>Peminjaman</h3>
            <h2>{{ totalPeminjaman }}</h2>
          </div>
          <div class="stat-card">
            <h3>Pengembalian</h3>
            <h2>{{ totalPengembalian }}</h2>
          </div>
        </div>

        <section class="panel">
          <h2>Informasi Aplikasi</h2>
          <p>Sistem Informasi Perpustakaan Digital berbasis Web.</p>
          <p>Frontend menggunakan Vue.js 3 dan Backend menggunakan Laravel.</p>
        </section>
      </main>
    </div>
  `,
};
