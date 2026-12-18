/*
|--------------------------------------------------------------------------
| Halaman Data Anggota (data dari Laravel: GET /api/members)
|--------------------------------------------------------------------------
*/
import AppHeader from '../components/AppHeader.js';
import { getAnggota } from '../services/anggotaService.js';
import { toArray, pesanError } from '../services/api.js';

export default {
  name: 'AnggotaView',

  components: { AppHeader },

  data() {
    return {
      anggota: [],
      loading: false,
      error: '',
      keyword: '',
    };
  },

  computed: {
    anggotaTersaring() {
      const kata = this.keyword.trim().toLowerCase();
      if (!kata) return this.anggota;
      return this.anggota.filter((item) =>
        [item.name, item.member_code, item.email]
          .filter(Boolean)
          .some((teks) => String(teks).toLowerCase().includes(kata))
      );
    },
  },

  methods: {
    async fetchAnggota() {
      this.loading = true;
      this.error = '';

      try {
        const response = await getAnggota();
        this.anggota = toArray(response);
      } catch (error) {
        console.error('Error mengambil anggota:', error);
        this.error = pesanError(error, 'anggota');
      } finally {
        this.loading = false;
      }
    },
  },

  mounted() {
    this.fetchAnggota();
  },

  template: `
    <div class="dashboard-page">
      <AppHeader />

      <main class="content">
        <h1>Data Anggota</h1>
        <p class="welcome">Data anggota diperoleh dari Laravel REST API.</p>

        <section class="panel">
          <div class="table-header">
            <div>
              <h2>Daftar Anggota</h2>
              <small v-if="!loading && !error && anggota.length > 0" class="table-info">
                {{ anggota.length }} anggota terdaftar
              </small>
            </div>
            <div class="table-actions">
              <input
                v-model="keyword"
                class="search-input"
                type="search"
                placeholder="Cari nama, kode, email..."
              />
              <button class="btn-refresh" @click="fetchAnggota" :disabled="loading">
                {{ loading ? 'Memuat...' : 'Refresh Data' }}
              </button>
            </div>
          </div>

          <div v-if="loading" class="loading">Sedang mengambil data anggota...</div>

          <div v-else-if="error" class="error-message">{{ error }}</div>

          <div v-else-if="anggota.length === 0" class="empty-message">Belum ada data anggota.</div>

          <div v-else-if="anggotaTersaring.length === 0" class="empty-message">
            Tidak ada anggota yang cocok dengan "{{ keyword }}".
          </div>

          <div v-else class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Kode Anggota</th>
                  <th>Nama</th>
                  <th>Email</th>
                  <th>No. HP</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in anggotaTersaring" :key="item.id">
                  <td>{{ index + 1 }}</td>
                  <td>{{ item.member_code ?? '-' }}</td>
                  <td>{{ item.name ?? '-' }}</td>
                  <td>{{ item.email ?? '-' }}</td>
                  <td>{{ item.phone ?? '-' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  `,
};
