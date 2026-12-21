# Brief: menambah 35 soal per bank (15 menjadi 50)

Proyek: `C:\Users\user\Documents\myOSN` (website belajar OSN IPA SMP, Bahasa Indonesia). Satu sesi kuis sekarang berisi 50 soal (20 OSK, 20 OSP, 10 OSN), jadi setiap bank `src/data/soal/<id>.json` harus berisi tepat 50 soal. Kamu hanya mengerjakan course yang ditugaskan. Jangan menyentuh file lain, termasuk file kode, validator, dan bank course lain. Agen lain menulis course lain secara paralel.

## Yang dikerjakan per course
1. Baca materi `public/materi/<id>.html`. File ini besar karena memuat gambar base64, jadi ambil teksnya dengan Python (hapus `<script>`, `<style>`, tag, dan data base64). Soal harus tetap di dalam topik materi course itu (boleh memakai prasyarat dari bab sebelumnya).
2. Baca 15 soal yang sudah ada (`<id>-01` sampai `<id>-15`). Jangan diubah, dan jangan membuat soal yang sama atau mirip.
3. Tambahkan 35 soal di akhir array `soal` dengan id `<id>-16` sampai `<id>-50` (dua digit, berurutan).
   - Level: 14 OSK, 14 OSP, 7 OSN. Urutkan: 16 sampai 29 OSK, 30 sampai 43 OSP, 44 sampai 50 OSN.
   - Tipe: minimal 5 soal `kompleks` dan minimal 5 soal `sebab`, tersebar di ketiga level (misalnya kompleks 2 OSK, 2 OSP, 1 OSN, dan sebab sama). Sisanya `pg`.
4. Tulis JSON dengan Python (`json.dump(..., ensure_ascii=False, indent=2)`, UTF-8) supaya 15 soal lama tetap utuh.
5. Jalankan `node scripts/validate-soal.mjs src/data/soal/<id>.json` dari folder proyek sampai hasilnya `OK`.

## Format tiap tipe

Pilihan ganda biasa (`pg`, boleh tanpa field `tipe`): 4 opsi teks, `kunci` 0 sampai 3. Aplikasi mengacak urutan opsi.
```json
{ "id": "04a-16", "level": "OSK", "tipe": "pg", "teks": "Soal ....", "opsi": ["...", "...", "...", "..."], "kunci": 2, "pembahasan": "..." }
```

Pilihan ganda kompleks (`kompleks`): `teks` berisi pengantar yang diakhiri misalnya "Pernyataan yang benar adalah ....". Ada tepat 4 `pernyataan` tanpa nomor (aplikasi yang menomori (1) sampai (4)). TIDAK ADA field `opsi`, karena opsinya baku dan urutannya tetap:
- 0: (1), (2), dan (3) benar
- 1: (1) dan (3) benar
- 2: (2) dan (4) benar
- 3: Hanya (4) yang benar
- 4: Semua pernyataan benar

Himpunan pernyataan yang benar harus PERSIS sama dengan salah satu opsi itu. Contoh: kalau kunci 1, maka (1) dan (3) benar, sedangkan (2) dan (4) salah. Variasikan kunci antarsoal, jangan selalu 0 atau 4. Di pembahasan, nilai setiap pernyataan satu per satu.
```json
{ "id": "04a-20", "level": "OSK", "tipe": "kompleks", "teks": "Perhatikan pernyataan tentang gerak lurus berikut. Pernyataan yang benar adalah ....", "pernyataan": ["...", "...", "...", "..."], "kunci": 1, "pembahasan": "Pernyataan (1) benar karena .... Pernyataan (2) salah karena .... (3) benar .... (4) salah ...." }
```

Sebab-akibat (`sebab`): `teks` berisi PERNYATAAN berupa satu kalimat deklaratif lengkap, dan `alasan` berisi kalimat lengkap. Jangan menulis kata "SEBAB", karena aplikasi yang menampilkannya. TIDAK ADA field `opsi`. Opsi baku, urutannya tetap:
- 0: Pernyataan benar, alasan benar, dan keduanya berhubungan sebab akibat
- 1: Pernyataan benar, alasan benar, tetapi keduanya tidak berhubungan sebab akibat
- 2: Pernyataan benar, alasan salah
- 3: Pernyataan salah, alasan benar
- 4: Pernyataan dan alasan keduanya salah

Variasikan kunci (gunakan juga 1, 2, 3, dan 4). Untuk kunci 1, kedua kalimat harus benar tetapi alasannya memang tidak menjelaskan pernyataan. Pembahasan menilai pernyataan, alasan, dan hubungan sebab akibatnya.
```json
{ "id": "04a-25", "level": "OSP", "tipe": "sebab", "teks": "Bola yang dilempar vertikal ke atas memiliki percepatan nol di titik tertinggi.", "alasan": "Kecepatan bola di titik tertinggi sama dengan nol.", "kunci": 3, "pembahasan": "Pernyataan salah karena .... Alasan benar karena .... " }
```

## Standar mutu
- Tingkat soal:
  - OSK (kabupaten/kota): penerapan konsep, satu sampai dua langkah.
  - OSP (provinsi): beberapa langkah, membaca data atau tabel, menggabungkan dua konsep.
  - OSN (nasional): penalaran dalam, konteks baru, menggabungkan beberapa konsep, analisis data atau eksperimen.
- Sains harus akurat dan sesuai untuk SMP. Hitung ulang setiap soal hitungan dengan Python sebelum menulis kunci. Angka sebaiknya menghasilkan jawaban yang rapi.
- Pengecoh pg harus masuk akal, diambil dari miskonsepsi umum atau kesalahan hitung yang khas. Opsi benar TIDAK boleh cenderung paling panjang: samakan panjang opsi. Sebar kunci pg secara merata di indeks 0 sampai 3.
- Pembahasan minimal dua kalimat: kenapa jawaban benar, dan kenapa pengecoh utama salah. Tulis langkah hitung singkat.
- Tabel atau data boleh ditulis di `teks` dengan baris baru `\n`. Soal baru tidak memakai gambar.
- Bahasa Indonesia baku yang ramah.
  - Pakai koma desimal (2,5).
  - Pakai karakter × dan ÷, satuan SI, dan pangkat seperti m/s² atau 10⁵.
  - Tanpa LaTeX, tanpa markdown, tanpa tanda pisah panjang atau tanda pisah pendek (— –).
  - Tanpa opsi "semua benar", "tidak ada yang benar", atau "A dan B" di soal pg.
  - Akhiri kalimat tanya isian dengan " ....".

## Laporan akhir (singkat)
Per course: jumlah per level dan per tipe, sebaran kunci, hasil validator, dan soal yang kamu ragukan beserta alasannya.
