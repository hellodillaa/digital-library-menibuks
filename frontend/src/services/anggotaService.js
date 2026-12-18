/*
|--------------------------------------------------------------------------
| Anggota Service  ->  endpoint backend: /api/members
|--------------------------------------------------------------------------
*/
import api from './api.js';

// GET /api/members
export async function getAnggota() {
  const response = await api.get('/members');
  return response.data;
}

// GET /api/members/{id}
export async function getAnggotaById(id) {
  const response = await api.get(`/members/${id}`);
  return response.data;
}

// --- Disiapkan untuk CRUD minggu 12 ---
export async function createAnggota(data) {
  const response = await api.post('/members', data);
  return response.data;
}

export async function updateAnggota(id, data) {
  const response = await api.put(`/members/${id}`, data);
  return response.data;
}

export async function deleteAnggota(id) {
  const response = await api.delete(`/members/${id}`);
  return response.data;
}
