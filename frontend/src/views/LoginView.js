export default {
  name: "LoginView",

  // Data yang dipakai halaman ini
  data() {
    return {
      email: "",
      password: "",
    };
  },

  methods: {
    // Simulasi login: langsung pindah ke Dashboard (belum cek ke Laravel)
    loginDemo() {
      this.$router.push("/dashboard");
    },
  },

  template: `
    <div class="login-container">
      <div class="login-card">
        <h1>Menibuks</h1>
        <p class="subtitle">Perpustakaan Digital by Dilla Salsabila — Admin</p>

        <form @submit.prevent="loginDemo">
          <div class="form-group">
            <label>Email</label>
            <input
              type="email"
              v-model="email"
              placeholder="Masukkan email"
              required
            />
          </div>

          <div class="form-group">
            <label>Password</label>
            <input
              type="password"
              v-model="password"
              placeholder="Masukkan password"
              required
            />
          </div>

          <button type="submit">Login</button>
        </form>

        <p class="login-info">Demo Frontend Vue.js</p>
      </div>
    </div>
  `,
};