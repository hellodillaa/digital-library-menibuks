# Frontend Perpustakaan Digital (MENIBUKS)

Aplikasi SPA Perpustakaan Digital menggunakan Vue.js 3 melalui CDN dan JavaScript ES Modules, tanpa Node.js dan npm.

## Teknologi

- Vue.js 3.5.13 (CDN)
- Vue Router 4.5.0 (CDN, mode hash)
- JavaScript ES Modules
- HTML dan CSS

## Struktur Folder

frontend/
├── index.html
├── assets/css/style.css
└── src/
├── main.js
├── components/AppHeader.js
└── views/
├── LoginView.js
├── DashboardView.js
├── BukuView.js
├── AnggotaView.js
└── AuthorView.js

## Cara Menjalankan

1. Buka folder project di VS Code.
2. Klik kanan `frontend/index.html`, lalu pilih **Open with Live Server**.
3. Buka `http://127.0.0.1:5500/frontend/index.html`.

Jangan membuka `index.html` langsung (file://), karena ES Modules membutuhkan HTTP server.

## Halaman

| Route         | Halaman                |
| ------------- | ---------------------- |
| `#/login`     | Login Admin (simulasi) |
| `#/dashboard` | Dashboard (data dummy) |
| `#/buku`      | Data Buku              |
| `#/anggota`   | Data Anggota           |
| `#/author`    | Data Author            |

## Catatan

Login masih simulasi dan data dashboard masih statis. Integrasi dengan Laravel API dilakukan pada minggu berikutnya.
