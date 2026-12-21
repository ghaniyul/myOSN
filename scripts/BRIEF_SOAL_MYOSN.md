> Catatan: brief ini untuk versi lama (bank 15 soal, sesi 10 soal). Aturan sekarang: lihat BRIEF_TAMBAH_SOAL.md dan validate-soal.mjs.

# Brief: bank soal course myOSN (OSK, OSP, OSN IPA SMP)

myOSN adalah website belajar Olimpiade Sains Nasional IPA SMP untuk siswa SMP Pakar Belia (kelas 7-8). Siswa membaca materi satu course (file HTML), lalu mengerjakan sesi soal. Mereka baru boleh lanjut ke course berikutnya jika nilainya minimal 80. Setiap percobaan menampilkan 10 soal acak dari bank 15 soal course itu: 4 OSK, 4 OSP, dan 2 OSN. Urutan opsi diacak oleh website.

Proyek: `C:/Users/user/Documents/myOSN`.
- Daftar course: `src/data/kurikulum.json` (id, bab silabus, judul, mapel).
- Materi tiap course: `public/materi/<id>.html` (HTML besar; baca teksnya dengan grep atau Python, jangan dibuka utuh). Materi ini kadang setara SMA. Soalmu tetap harus dalam cakupan silabus OSN IPA SMP (`C:/Users/user/Documents/myOSN-assets/ref/silabus.txt`).
- Contoh gaya soal OSN SMP asli: `C:/Users/user/Documents/myOSN-assets/ref/bank_osn_smp_2025.txt` (5.900 baris; ambil gaya dan tingkat kesulitannya, jangan menyalin soal).

## Yang dibuat untuk setiap course milikmu
File `src/data/soal/<id>.json`:
```json
{
 "id": "04a",
 "judul": "Gerak Lurus",
 "soal": [
  {"id": "04a-01", "level": "OSK", "teks": "...", "opsi": ["...", "...", "...", "..."], "kunci": 2,
   "pembahasan": "...", "gambar": {"file": "04a-01.png", "alt": "Grafik v-t ..."}}
 ]
}
```
- Tepat 15 soal, urutan level: nomor 1-6 **OSK**, 7-12 **OSP**, 13-15 **OSN**. `id` soal = `<id>-01` sampai `<id>-15`.
- `kunci` = indeks opsi benar (0-3). Sebarkan indeks kunci kira-kira merata.
- **Standar level**:
  - OSK (kabupaten): satu atau dua langkah penalaran, konsep inti dan hitungan sederhana, tetapi tidak sekadar hafalan definisi.
  - OSP (provinsi): dua sampai empat langkah, menggabungkan dua konsep, membaca data/tabel/grafik, pengecoh dari miskonsepsi umum.
  - OSN (nasional): analisis mendalam, soal kontekstual atau eksperimen, penalaran berlapis, tetap bisa dikerjakan siswa SMP tanpa kalkulus.
- Topik soal harus sesuai judul course dan isinya merujuk materi course itu. Jika materi HTML membahas hal di luar SMP (misalnya kalkulus), ambil bagian yang relevan untuk OSN SMP saja.
- Bahasa Indonesia baku dan jelas. Konstanta yang perlu (g, kalor jenis, dst.) dituliskan di soal. Angka desimal pakai koma (2,5), ribuan pakai titik (1.000).
- Teks polos: baris baru dengan `\n`, subskrip/superskrip Unicode (H₂O, m/s², 10⁵), simbol × ÷ √ π ° Δ λ ρ. **Dilarang**: LaTeX ($, \frac), markdown (**), tanda pisah panjang (– —).
- Opsi harus berdiri sendiri karena posisinya diacak: dilarang "semua benar", "A dan B", "jawaban di atas", "tidak ada yang benar". Opsi gabungan pernyataan bernomor seperti "(1) dan (3)" boleh.
- Satu jawaban benar yang pasti. Pengecoh masuk akal dan berasal dari kesalahan umum.
- `pembahasan` 2-5 kalimat: langkah penyelesaian dan alasan pengecoh utama salah. Jangan menyebut huruf opsi (A/B/C/D) karena opsi diacak; sebut isinya.
- **Gambar (opsional, dianjurkan 1-3 per course)** untuk soal grafik, diagram, rangkaian, skema: buat dengan matplotlib memakai gaya bersama:
  ```python
  import sys; sys.path.insert(0, r"C:/Users/user/Documents/myOSN/scripts")
  from gaya_gambar import *   # plt, palet, simpan(fig, nama) -> public/soal/gambar/<nama>.png
  ```
  Nama gambar = id soal (misalnya `simpan(fig, "04a-08")` lalu `"gambar": {"file": "04a-08.png", "alt": "..."}`). Taruh skripmu di `scripts/gambar/<namamu>.py`. Buka setiap PNG dengan Read, pastikan tidak ada teks bertumpuk/terpotong dan gambar tidak membocorkan jawaban. Teks di gambar minimal 10 pt, lebar figure 4-6 inci.

## Wajib dicek sebelum selesai
1. Hitung ulang **setiap** soal hitungan dengan Python dan pastikan kunci benar.
2. Periksa sekali lagi semua soal konsep terhadap buku/pengetahuan baku. Jika ragu tentang suatu fakta, ganti soalnya dengan yang pasti.
3. `node C:/Users/user/Documents/myOSN/scripts/validate-soal.mjs src/data/soal/<id>.json ...` (jalankan dari folder proyek) sampai OK.

## Batasan
- Tulis hanya `src/data/soal/<id>.json` untuk course milikmu, gambar berawalan id milikmu, dan skrip di `scripts/gambar/`. Jangan ubah file lain.
- Laporan akhir singkat: course yang selesai, jumlah gambar, hasil validasi, dan soal yang menurutmu perlu dicek pembina.
