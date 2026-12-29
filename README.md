# SakuAjar v1.0 — by OkHa

Aplikasi Android administrasi kelas dan pembelajaran untuk guru berbasis **Capacitor (100% Offline-First)** dengan ekspor **Excel (`.xlsx`) Multi-Sheet**, **Laporan Resmi PDF (`.pdf`)**, **Template Input Murid & Nilai**, serta **Auto-Build APK melalui GitHub Actions** tanpa perlu menginstal Android Studio.

---

## Cara Menghasilkan File APK Otomatis di GitHub (Gratis, 3 Menit)

1. **Buat Repositori Baru di GitHub**
   - Masuk ke [github.com](https://github.com) lalu klik **New repository** (beri nama misalnya `sakuajar-android`).
2. **Unggah Isi Proyek Ini**
   - Ekstrak file ZIP ini di komputer/HP Anda.
   - Unggah seluruh isi folder `sakuajar-capacitor/` (termasuk folder tersembunyi `.github/workflows/build-apk.yml`) ke repositori GitHub Anda.
   - *Tips:* Jika mengunggah lewat web GitHub, pastikan file `.github/workflows/build-apk.yml` ikut terunggah.
3. **Jalankan Auto-Build APK**
   - Buka tab **Actions** di repositori GitHub Anda.
   - Workflow **Build SakuAjar v1.0 Android APK** akan berjalan otomatis (atau klik **Run workflow** secara manual).
   - Tunggu sekitar **3–4 menit** hingga tanda centang hijau muncul.
4. **Unduh dan Pasang APK**
   - Klik hasil workflow yang berhasil, gulir ke bawah ke bagian **Artifacts**, lalu klik **`SakuAjar-v1.0-by-OkHa-APK`** untuk mengunduh file ZIP berisi `SakuAjar-v1.0-by-OkHa.apk`.
   - Ekstrak, kirim ke HP Android Anda, lalu pasang!

---

## Cara Build Lokal (Jika Punya Node.js & Android Studio)

```bash
npm install
npm run prepare:assets
npx cap add android
npx capacitor-assets generate --android --iconBackgroundColor '#3730a3' --splashBackgroundColor '#3730a3'
npm run configure:android
npx cap sync android
npx cap open android
```

---

## Fitur Utama SakuAjar v1.0

- **Manajemen Multi-Kelas** lengkap dengan identitas sekolah, kepala sekolah, NIP, tahun ajaran, dan KKTP/KKM.
- **Data Murid & Template Excel (`.xlsx`)**: Unduh template kosong, isi di Excel/Google Sheets, lalu impor langsung ke dalam kelas.
- **Absensi Harian & Rekap Otomatis**: Tombol *Hadir Semua*, status H/S/I/A, indikator status simpan, tombol **Simpan Absensi**, dan kalkulasi persentase kehadiran otomatis.
- **Penilaian Berbobot, Template Nilai & Rapor Otomatis**: Pisahkan asesmen SLM, SAS, dan Formatif, unduh/impor template nilai `.xlsx`, hitung 4 interval ketuntasan serta deskripsi capaian kompetensi rapor otomatis.
- **Jurnal Pembelajaran & Observasi 8 Dimensi Karakter**: Catat pertemuan, refleksi pembelajaran, dan observasi karakter murid secara terstruktur.
- **Ekspor Native Android (Excel 5-Sheet & PDF Resmi)**: Terintegrasi langsung dengan plugin `@capacitor/filesystem` dan `@capacitor/share` agar file hasil unduhan dapat langsung disimpan ke folder `Documents/SakuAjar` atau dibagikan ke WhatsApp/Google Drive secara offline.
- **Backup & Restore JSON** serta **Log Aksi (Audit Trail)** untuk setiap penyimpanan data.

---
*SakuAjar Versi 1.0 • by OkHa*
