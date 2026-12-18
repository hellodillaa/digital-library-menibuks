/*
|--------------------------------------------------------------------------
| Buku Service  ->  endpoint backend: /api/books
|--------------------------------------------------------------------------
*/
import api from './api.js';

// GET /api/books  (sudah termasuk relasi author & publisher)
export async function getBuku() {
  const response = await api.get('/books');
  return response.data;
}

// GET /api/books/{id}
export async function getBukuById(id) {
  const response = await api.get(`/books/${id}`);
  return response.data;
}

// --- Disiapkan untuk CRUD minggu 12 (belum dipakai di UI) ---
export async function createBuku(data) {
  const response = await api.post('/books', data);
  return response.data;
}

export async function updateBuku(id, data) {
  const response = await api.put(`/books/${id}`, data);
  return response.data;
}

export async function deleteBuku(id) {
  const response = await api.delete(`/books/${id}`);
  return response.data;
}
