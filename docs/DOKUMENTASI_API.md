# Dokumentasi API — MENIBUKS Digital Library (Tugas 4, Minggu 10)

Base URL (lokal): `http://127.0.0.1:8000/api`
Format: JSON (`Accept: application/json`)

> Status autentikasi saat ini (Minggu 10): endpoint masih terbuka untuk praktik. Mulai Minggu 11 semua endpoint kecuali `/login` dipasang `auth:sanctum` (header `Authorization: Bearer <token>`).

## Auth

| No | Resource | Method | Endpoint | Keterangan | Status sukses |
|----|----------|--------|----------|------------|---------------|
| 1 | Auth | POST | `/login` | Login admin (`username`, `password`) → token Sanctum | 200 (gagal: 401, validasi: 422) |
| 2 | Auth | POST | `/logout` | Hapus token admin (butuh token) | 200 |
| 3 | Auth | GET | `/user` | Data admin yang sedang login (butuh token) | 200 |

## Resource utama (CRUD)

Pola sama untuk `authors`, `publishers`, `members`, `books`, `loans`:

| Method | Endpoint | Keterangan | Status sukses |
|--------|----------|------------|---------------|
| GET | `/{resource}` | Daftar data | 200 |
| POST | `/{resource}` | Tambah data | 201 (validasi gagal: 422) |
| GET | `/{resource}/{id}` | Detail data | 200 (tidak ada: 404) |
| PUT/PATCH | `/{resource}/{id}` | Ubah data | 200 |
| DELETE | `/{resource}/{id}` | Hapus data | 200 |

| Resource | Endpoint dasar | Field (request body) | Catatan response |
|----------|----------------|----------------------|------------------|
| Author | `/authors` | `name` (wajib), `bio` | — |
| Penerbit | `/publishers` | `name` (wajib), `address`, `phone` | — |
| Anggota | `/members` | `member_code` (wajib, unik), `name` (wajib), `email` (wajib, unik), `phone`, `address` | — |
| Buku | `/books` | `title`, `isbn` (unik), `author_id`, `publisher_id`, `stock` (wajib), `category`, `available_stock`, `published_year` | Response berisi relasi `author` dan `publisher`. `available_stock` otomatis = `stock` jika tidak diisi |
| Peminjaman | `/loans` | `book_id`, `member_id`, `loan_date`, `due_date` (≥ `loan_date`) — semua wajib | Response berisi relasi `book`, `member`. Stok buku berkurang 1; ditolak (422) jika stok habis |

## Transaksi

| No | Resource | Method | Endpoint | Keterangan | Status sukses |
|----|----------|--------|----------|------------|---------------|
| 1 | Pengembalian | GET | `/returns` | Daftar pengembalian (+ `loan.book`, `loan.member`, `admin`, `finePayments`) | 200 |
| 2 | Pengembalian | GET | `/returns/{id}` | Detail pengembalian | 200 |
| 3 | Pengembalian | POST | `/returns` | Body: `loan_id` (unik), `return_date`, `book_condition` (`Baik`/`Rusak`/`Hilang`). Denda dihitung otomatis: Rp2.000/hari telat + Rp15.000 (Rusak) / Rp50.000 (Hilang). Butuh admin login | 201 |
| 4 | Denda | GET | `/fine-payments` | Daftar pembayaran denda | 200 |
| 5 | Denda | GET | `/fine-payments/{id}` | Detail pembayaran | 200 |
| 6 | Denda | POST | `/fine-payments` | Body: `book_return_id`, `payment_date`, `amount`, `status` (`Lunas`/`Belum Lunas`), `method` | 201 |

## Endpoint yang dipakai frontend Minggu 10

| Halaman | Service | Request |
|---------|---------|---------|
| Data Buku | `bukuService.getBuku()` | `GET /books` |
| Data Anggota | `anggotaService.getAnggota()` | `GET /members` |
| Data Author | `authorService.getAuthor()` | `GET /authors` |
| Dashboard | `getBuku`, `getAnggota`, `getPeminjaman`, `getPengembalian` (`Promise.all`) | `GET /books`, `/members`, `/loans`, `/returns` |
