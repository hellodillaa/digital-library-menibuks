/*
|--------------------------------------------------------------------------
| Author Service  ->  endpoint backend: /api/authors
|--------------------------------------------------------------------------
*/
import api from './api.js';

// GET /api/authors
export async function getAuthor() {
  const response = await api.get('/authors');
  return response.data;
}

// --- Disiapkan untuk CRUD minggu 12 ---
export async function createAuthor(data) {
  const response = await api.post('/authors', data);
  return response.data;
}

export async function updateAuthor(id, data) {
  const response = await api.put(`/authors/${id}`, data);
  return response.data;
}

export async function deleteAuthor(id) {
  const response = await api.delete(`/authors/${id}`);
  return response.data;
}
