<?php

/*
|--------------------------------------------------------------------------
| CORS (Cross-Origin Resource Sharing) - konfigurasi untuk DEVELOPMENT
|--------------------------------------------------------------------------
| Frontend (Live Server) jalan di port 5500, backend Laravel di port 8000.
| Browser menganggap keduanya beda origin, jadi Laravel harus mengizinkan.
| Saat hosting, ganti allowed_origins dengan domain frontend yang asli.
| Setelah mengubah file ini, jalankan: php artisan config:clear
*/

return [

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => [
        'http://localhost:5500',
        'http://127.0.0.1:5500',
    ],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    // Minggu 10 belum pakai cookie Sanctum. Tinjau lagi di minggu 11.
    'supports_credentials' => false,

];
