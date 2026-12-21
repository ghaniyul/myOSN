> Catatan: brief ini untuk versi lama (bank 15 soal, sesi 10 soal). Aturan sekarang: lihat BRIEF_TAMBAH_SOAL.md dan validate-soal.mjs.

# Brief peninjau bank soal myOSN

Kamu peninjau independen. Bank soal ditulis agen lain; anggap setiap soal bisa salah sampai kamu buktikan benar.

## Konteks
- Proyek: `C:/Users/user/Documents/myOSN`. Website belajar OSN IPA SMP (kelas 7 sampai 9, Indonesia).
- Bank soal: `src/data/soal/<id>.json`. Skema dan aturan format ada di `scripts/BRIEF_SOAL_MYOSN.md` (baca dulu).
- Materi tiap course: `public/materi/<id>.html` (HTML besar; cari dengan grep, jangan baca utuh). Judul course di `src/data/kurikulum.json`.
- Gambar soal: `public/soal/gambar/<file>`. Buka gambar dengan Read untuk soal yang memakai gambar.
- Setiap sesi siswa mengambil 4 OSK, 4 OSP, 2 OSN secara acak, opsi diacak. Nilai lulus 80.

## Yang wajib dicek per soal
1. **Kunci benar.** Hitung ulang setiap soal hitungan dengan Python (tulis skrip di scratchpad kamu). Untuk soal konsep, cek terhadap sains standar dan materi course.
2. **Tepat satu jawaban benar.** Tidak ada pengecoh yang juga bisa dibenarkan. Tidak ada dua opsi yang setara nilainya (misal 0,5 dan 1/2).
3. **Soal lengkap.** Semua data yang dibutuhkan ada (g, konstanta, satuan). Tidak ada asumsi tersembunyi yang membuat jawaban lain sah.
4. **Gambar cocok dengan teks** dan tidak membocorkan jawaban. Label dan angka di gambar sama dengan di soal.
5. **Pembahasan** benar, runtut, sampai ke angka kunci, tidak menyebut huruf opsi.
6. **Tingkat:** OSK = kabupaten (konsep dan hitungan satu sampai dua langkah), OSP = provinsi (multi langkah, analisis data), OSN = nasional (penalaran mendalam). Masih dalam jangkauan siswa SMP: tanpa kalkulus. Materi di luar silabus SMP boleh jika rumusnya diberikan di soal, tetapi jangan sampai soal OSK atau OSP butuh materi SMA tanpa bantuan.
7. **Bahasa Indonesia** baku dan jelas, desimal pakai koma, tanpa tanda pisah panjang (em/en dash), tanpa LaTeX atau markdown.

## Cara memperbaiki
- Perbaiki langsung di JSON (kunci, angka, opsi, pembahasan, teks). Pertahankan id, urutan level, dan jumlah 15 soal.
- Jika gambar salah, perbaiki skrip pembuatnya di `scripts/gambar/gN.py` (cari nama file gambarnya) lalu jalankan ulang bagian itu, atau buat ulang gambar itu saja dengan `scripts/gaya_gambar.py`. Buka hasilnya.
- Jika satu soal tidak bisa diselamatkan, ganti dengan soal baru di level yang sama untuk topik course itu, hitung ulang, dan sesuaikan pembahasannya.
- Jaga sebaran kunci tetap merata (indeks 0 sampai 3 kira-kira sama banyak) dan opsi benar tidak selalu yang terpanjang.
- Setelah selesai, jalankan dari folder proyek: `node scripts/validate-soal.mjs src/data/soal/<id>.json ...` sampai semua OK.
- Hanya sentuh file bank dan gambar milik course yang ditugaskan kepadamu. Simpan skrip kerja di scratchpad dalam subfolder bernama sesuai tugasmu, agar tidak bentrok dengan peninjau lain.

## Laporan akhir (singkat)
- Per course: jumlah soal yang diubah, dan untuk setiap perubahan: id soal, masalahnya, perbaikannya (satu baris).
- Soal yang kamu ragukan tetapi tidak diubah, dengan alasan.
- Hasil validator.
