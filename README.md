# Priorify-AI

Aplikasi perencana tugas akademik berbasis React dan Vite dengan antarmuka futuristis cyberpunk.

## Fitur

- Prioritas tugas berdasarkan deadline, kesulitan, kepentingan, estimasi waktu, dan status.
- Penyusunan jadwal belajar berdasarkan waktu kosong.
- AI Assistant dengan Google Gemini yang menjawab dari data tugas dan jadwal pengguna.
- Light/dark mode dengan rotasi matahari dan bulan, ornamen 3D, serta pengaturan animasi.
- Penyimpanan tugas, jadwal, dan preferensi tampilan di localStorage.
- Login Google melalui Firebase dan akses demo lokal.

## Jalankan secara lokal

```sh
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan Vite, biasanya http://localhost:5173.

## AI Assistant

Chat memanggil Gemini lewat Firebase AI Logic (`src/services/assistant.js`), jadi tidak ada server atau kunci rahasia di repo ini. App Check menolak permintaan yang bukan dari situs Priorify. Setiap pertanyaan mengirim daftar tugas dan jadwal ke Gemini; di paket gratis, Google dapat memakai data itu untuk mengembangkan produknya.

Penyiapan sekali di Firebase Console:

1. **AI Services > AI Logic > Get started**, lalu pilih **Gemini Developer API**.
2. Buat kunci reCAPTCHA Enterprise tipe Web untuk domain situs (jangan tambahkan `localhost`), daftarkan di **Security > App Check > Apps**, lalu isi `RECAPTCHA_SITE_KEY`.
3. Untuk `npm run dev`, isi `VITE_APPCHECK_DEBUG_TOKEN` di `.env.local` dengan UUID acak, lalu daftarkan UUID yang sama di **App Check > Apps > Manage debug tokens**. Token ini rahasia, jangan di-commit.

## Build

```sh
npm run build
npm run preview
```

## Pengujian browser

```sh
npm run test:e2e
```

Pengujian menggunakan Microsoft Edge yang terpasang di Windows. Pada sistem lain, instal Chromium untuk Playwright terlebih dahulu dengan `npx playwright install chromium`.

Login simulasi hanya untuk demo. Konfigurasi Firebase berada di `src/services/firebase.js`; Google Sign-in perlu diaktifkan dan domain aplikasi perlu terdaftar di Firebase Authentication.
