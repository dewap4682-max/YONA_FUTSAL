# YONA FUTSAL — GitHub Pages untuk Pengguna Android & iOS

Folder ini siap di-upload ke GitHub. **APK tetap hanya untuk Android. Pengguna iPhone/iPad pakai web app/PWA melalui GitHub Pages.**

## Cara upload

1. Buka repo GitHub kosong atau baru.
2. Copy seluruh isi folder `github-ios-webapp` ke repo.
3. Commit dan push:

```bash
git add .
git commit -m "YONA FUTSAL web app untuk iOS dan Android"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

4. Di GitHub: **Settings → Pages → Source → main branch /root → Save**.
5. Tunggu beberapa menit, lalu buka URL seperti:

```text
https://USERNAME.github.io/REPO/
```

## Pengguna iPhone/iPad

- Buka URL GitHub Pages di **Safari**.
- Klik tombol **Share** → **Add to Home Screen**.
- Buka dari layar utama sebagai aplikasi.

APK tidak bisa dipasang di iOS. iOS memakai web app ini saja.

## Pengguna Android

- APK tetap bisa dipasang dari:

```text
release/YONA_FUTSAL-v1.2.apk
```

- Web app juga bisa dipakai di Android melalui Chrome/browser.

## Catatan

- Data aplikasi disimpan di `localStorage` browser/device masing-masing. Data tidak pindah otomatis antara APK dan web app.
- Kirim gambar nota/laporan ke WhatsApp di web iOS: aplikasi akan coba sistem share; bila tidak tersedia, gambar terunduh dulu, lalu buka WhatsApp dan lampirkan gambarnya.
- Untuk update, ganti version di manifest/service worker jika perlu, lalu push ke GitHub.
