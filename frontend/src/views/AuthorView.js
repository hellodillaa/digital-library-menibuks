/*
|--------------------------------------------------------------------------
| Halaman Data Author (data dari Laravel: GET /api/authors)
|--------------------------------------------------------------------------
*/
import AppHeader from '../components/AppHeader.js';
import { getAuthor } from '../services/authorService.js';
import { toArray, pesanError } from '../services/api.js';

export default {
  name: 'AuthorView',

  components: { AppHeader },

  data() {
    return {
      author: [],
      loading: false,
      error: '',
    };
  },

  methods: {
    async fetchAuthor() {
      this.loading = true;
      this.error = '';

      try {
        const response = await getAuthor();
        this.author = toArray(response);
      } catch (error) {
        console.error('Error mengambil author:', error);
        this.error = pesanError(error, 'author');
      } finally {
        this.loading = false;
      }
    },
  },

  mounted() {
    this.fetchAuthor();
  },

  template: `
    <div class="dashboard-page">
      <AppHeader />

      <main class="content">
        <h1>Data Author</h1>
        <p class="welcome">Data penulis buku diperoleh dari Laravel REST API.</p>

        <section class="panel">
          <div class="table-header">
            <h2>Daftar Author</h2>
            <div class="table-actions">
              <button class="btn-refresh" @click="fetchAuthor" :disabled="loading">
                {{ loading ? 'Memuat...' : 'Refresh Data' }}
              </button>
            </div>
          </div>

          <div v-if="loading" class="loading">Sedang mengambil data author...</div>

          <div v-else-if="error" class="error-message">{{ error }}</div>

          <div v-else-if="author.length === 0" class="empty-message">Belum ada data author.</div>

          <div v-else class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama Author</th>
                  <th>Bio</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in author" :key="item.id">
                  <td>{{ index + 1 }}</td>
                  <td>{{ item.name ?? '-' }}</td>
                  <td>{{ item.bio ?? '-' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  `,
};
