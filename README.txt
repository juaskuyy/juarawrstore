CARA PASANG VERSI WORKER
1. Upload semua isi folder ini ke repository GitHub (folder functions lama boleh dihapus).
2. Di wrangler.jsonc, samakan "name" dengan nama Worker di Cloudflare.
3. Di Worker: Build command kosong, Deploy command: npx wrangler deploy
4. Binding DB dan database juarawr-db dibuat otomatis saat deploy.
5. Setelah deploy: Settings > Variables and Secrets > Add, tipe Secret,
   nama ADMIN_PASSWORD, isi password panjang, lalu Deploy.
Halaman admin: alamat-worker-kamu/admin

Jika deploy gagal karena database juarawr-db sudah ada: salin Database ID
dari menu D1, lalu ubah barisnya menjadi
{ "binding": "DB", "database_name": "juarawr-db", "database_id": "ID-KAMU" }
