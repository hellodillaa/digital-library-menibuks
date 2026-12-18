/*
|--------------------------------------------------------------------------
| Transaksi Service  ->  /api/loans dan /api/returns
|--------------------------------------------------------------------------
| Dipakai Dashboard untuk menghitung jumlah peminjaman & pengembalian.
| (Modul minggu 10 boleh dummy, tapi endpoint-nya sudah ada di backend kita.)
*/
import api from './api.js';

// GET /api/loans
export async function getPeminjaman() {
  const response = await api.get('/loans');
  return response.data;
}

// GET /api/returns
export async function getPengembalian() {
  const response = await api.get('/returns');
  return response.data;
}
