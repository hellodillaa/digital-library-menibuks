import AppHeader from "../components/AppHeader.js";

export default {
  name: "AuthorView",

  components: {
    AppHeader,
  },

  template: `
    <div class="dashboard-page">
      <AppHeader />

      <main class="content">
        <h1>Data Author</h1>
        <p class="welcome">Halaman pengelolaan data penulis buku.</p>

        <section class="panel">
          <h2>Daftar Author</h2>
          <p>Data author akan diambil dari Laravel API pada minggu ke-10.</p>
          <p>Fitur CRUD author akan dibuat pada minggu ke-12.</p>
        </section>
      </main>
    </div>
  `,
};