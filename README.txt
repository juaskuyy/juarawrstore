CARA PASANG (GitHub + Cloudflare Pages + D1, paket gratis)

1. GitHub: buat repository baru, lalu upload semua isi folder ini.
   Susunannya harus tetap: public/ dan functions/api/store.js
   Di HP: pakai "Add file > Create new file", ketik nama lengkap
   (contoh: functions/api/store.js) lalu tempel isinya.

2. Cloudflare: Workers & Pages > buat aplikasi Pages > Connect to Git >
   pilih repository tadi.
   Framework preset: None | Build command: kosongkan
   Build output directory: public

3. Buat database D1 (menu Storage & Databases > D1), misalnya juarawr-db.
   Tabel dibuat otomatis, tidak perlu menulis SQL.

4. Project Pages > Settings > Bindings > Add > D1 database
   Variable name: DB   (harus huruf besar)
   Database: juarawr-db

5. Project Pages > Settings > Variables and Secrets > tambah Secret
   Nama: ADMIN_PASSWORD
   Isi: password panjang (minimal 12 karakter), jangan dibagikan.

6. Deployments > Retry deployment (deploy ulang) supaya setting aktif.

Halaman customer : https://NAMA-PROJECT.pages.dev
Halaman admin    : https://NAMA-PROJECT.pages.dev/admin

Jangan menulis password di file GitHub.
