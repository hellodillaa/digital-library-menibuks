/*
|--------------------------------------------------------------------------
| Halaman Data Buku (data dari Laravel: GET /api/books)
|--------------------------------------------------------------------------
*/
import AppHeader from '../components/AppHeader.js';
import { getBuku } from '../services/bukuService.js';
import { toArray, pesanError } from '../services/api.js';

export default {
  name: 'BukuView',

  components: { AppHeader },

  data() {
    return {
      buku: [],
      loading: false,
      error: '',
      keyword: '',
    };
  },

  computed: {
    // Tantangan 6: pencarian sederhana di frontend (judul / ISBN / author / kategori)
    bukuTersaring() {
      const kata = this.keyword.trim().toLowerCase();
      if (!kata) return this.buku;
      return this.buku.filter((item) =>
        [item.title, item.isbn, item.author?.name, item.category]
          .filter(Boolean)
          .some((teks) => String(teks).toLowerCase().includes(kata))
      );
    },

    // Tantangan 1: total stok seluruh buku memakai reduce()
    totalStok() {
      return this.buku.reduce((total, item) => total + Number(item.stock || 0), 0);
    },
  },

  methods: {
    async fetchBuku() {
      this.loading = true;
      this.error = '';

      try {
        const response = await getBuku();
        this.buku = toArray(response);
      } catch (error) {
        console.error('Error mengambil buku:', error);
        this.error = pesanError(error, 'buku');
      } finally {
        this.loading = false;
      }
    },
  },

  mounted() {
    this.fetchBuku();
  },

  template: `
    <div class="dashboard-page">
      <AppHeader />

      <main class="content">
        <h1>Data Buku</h1>
        <p class="welcome">Data buku diperoleh dari Laravel REST API.</p>

        <section class="panel">
          <div class="table-header">
            <div>
              <h2>Daftar Buku</h2>
              <small v-if="!loading && !error && buku.length > 0" class="table-info">
                {{ buku.length }} judul &bull; total stok {{ totalStok }} eksemplar
              </small>
            </div>
            <div class="table-actions">
              <input
                v-model="keyword"
                class="search-input"
                type="search"
                placeholder="Cari judul, ISBN, author..."
              />
              <button class="btn-refresh" @click="fetchBuku" :disabled="loading">
                {{ loading ? 'Memuat...' : 'Refresh Data' }}
              </button>
            </div>
          </div>

          <!-- Loading -->
          <div v-if="loading" class="loading">Sedang mengambil data buku...</div>

          <!-- Error -->
          <div v-else-if="error" class="error-message">{{ error }}</div>

          <!-- Data kosong -->
          <div v-else-if="buku.length === 0" class="empty-message">Belum ada data buku.</div>

          <!-- Hasil pencarian kosong -->
          <div v-else-if="bukuTersaring.length === 0" class="empty-message">
            Tidak ada buku yang cocok dengan "{{ keyword }}".
          </div>

          <!-- Data tersedia -->
          <div v-else class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Judul Buku</th>
                  <th>ISBN</th>
                  <th>Author</th>
                  <th>Penerbit</th>
                  <th>Kategori</th>
                  <th>Stok (tersedia/total)</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in bukuTersaring" :key="item.id">
                  <td>{{ index + 1 }}</td>
                  <td>{{ item.title ?? '-' }}</td>
                  <td>{{ item.isbn ?? '-' }}</td>
                  <td>{{ item.author?.name ?? '-' }}</td>
                  <td>{{ item.publisher?.name ?? '-' }}</td>
                  <td>{{ item.category ?? '-' }}</td>
                  <td>{{ item.available_stock ?? '-' }} / {{ item.stock ?? '-' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  `,
};
