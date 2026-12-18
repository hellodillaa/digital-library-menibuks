# Digital Library - MENIBUKS by Dilla Salsabila [240212020]

Sistem perpustakaan digital (praktikum Full Stack Web Development).

- `backend/`  : Laravel REST API (Sanctum; pengujian lokal menggunakan SQLite di Laragon)
- `design/`   : ERD, DFD, mockup Figma, dan prototipe HTML
- `docs/`     : Dokumentasi API (`DOKUMENTASI_API.md`) dan koleksi Postman (`MENIBUKS.postman_collection.json`)
- `frontend/` : Vue.js 3.5.13 (CDN), Vue Router 4.5.0 (CDN, mode hash), JavaScript ES Modules, HTML dan CSS

## Pengujian API (Postman)
- Hasil Collection Runner (`lokal`): **44/52 Passed**, **Failed: 8**, **Errors: 0**.
- Perbaikan minor: penambahan guard `null` pada `AuthController@logout` dan `BookReturnController@store` (setelah rerun `POST /api/logout` berubah dari `500` ke `401`).
- Catatan lanjutan: modul pengembalian (`returns`), pembayaran denda (`fine-payments`), sinkronisasi variabel ID/token di Runner, dan `logout` dicatat sebagai perbaikan lanjutan.

IDE, RANCANGAN, DESAIN DAN PROTOTIPE BY DILLA SALSABILA:
- Desain Figma: https://www.figma.com/design/dadSus7YMKKLKZWo1DSKS8/MENIBUKS-DIGITAL-LIBRARY-DYLA
- Prototype Link Figma: https://www.figma.com/proto/dadSus7YMKKLKZWo1DSKS8/MENIBUKS-DIGITAL-LIBRARY-DYLA?node-id=0-1&t=NdVXOAf03HYqXqQZ-1
