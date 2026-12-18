/*
|--------------------------------------------------------------------------
| API Configuration
|--------------------------------------------------------------------------
| Pengaturan koneksi HTTP ke backend Laravel (MENIBUKS).
| Semua service (buku, anggota, author, dst) memakai instance ini.
*/

// 1. Alamat dasar API (php artisan serve -> http://127.0.0.1:8000)
//    Saat hosting nanti, ganti ke URL backend yang sudah di-deploy.
const API_BASE_URL = "http://127.0.0.1:8000/api";

// 2. Axios instance (axios dipanggil lewat CDN, jadi lewat window.axios)
const api = window.axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 detik
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// 3. Helper kecil: API kita mengembalikan array langsung,
//    tapi kalau suatu saat dibungkus { data: [...] } tetap aman.
export function toArray(response) {
  if (Array.isArray(response)) return response;
  if (response && Array.isArray(response.data)) return response.data;
  return [];
}

// 4. Helper pesan error: bedakan "API tidak terjangkau" vs "API membalas error"
export function pesanError(error, namaData) {
  if (error.response) {
    // Server menjawab, tapi dengan status error (404, 422, 500, dst)
    return `Gagal mengambil data ${namaData} (HTTP ${error.response.status}).`;
  }
  // Tidak ada response sama sekali: server mati, URL salah, atau CORS
  return `Tidak bisa terhubung ke API. Pastikan "php artisan serve" berjalan dan CORS sudah diatur.`;
}

export default api;
