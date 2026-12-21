# Arah desain myOSN

Dibaca sebagai: game belajar untuk siswa olimpiade SMP (12 sampai 14 tahun), latar putih, aksen cerah warna-warni, peta progres bergaya peta harta karun yang digambar tangan. Takaran ENERGY 3 / RHYTHM 2 / MOTION 2.

## Identitas
- Halaman putih bersih dengan aksen cerah. Tiap tab dan tiap angka ringkasan punya warnanya sendiri (jingga, tosca, ungu, pink, biru), selalu berpasangan: warna utama untuk ikon, warna muda untuk latar.
- Maskot kubus rubik tetap jadi bidak pemain di peta dan penanda suasana di halaman kosong dan hasil.
- Tombol bulat tebal dengan bayangan bawah keras (tanpa blur). Ditekan, tombol turun ke bayangannya.

## Peta progres
- Kertas krem bergaris kotak dengan bingkai ganda dan lipatan tengah, seperti peta harta karun yang dibuka.
- Daratan berbentuk pulau organik yang mengikuti jalur petak, dengan garis pantai cokelat, dua lapis riak ombak putus-putus, dan danau di sela barisnya.
- Posisi petak sengaja tidak rata (geser acak tetap), jalurnya kurva halus dengan tikungan menonjol.
- Setiap bab punya wilayah cat air berwarna sendiri (`BAB_WARNA` di `src/lib/kurikulum.ts`).
- Petak adalah stiker bergambar detail (`src/components/stiker/`): 17 stiker bab plus hiasan (camar, pohon, bintang, kamera, peti harta, kompas, paku payung, tanda tanya, alat tulis). Tepi potong putih dan bayangannya dibuat otomatis oleh `Stiker.tsx`. Stiker pertama setiap bab lebih besar.
- Hiasan dan catatan tulisan tangan ("latihan OSK", "menuju OSP", "target OSN!") ditempatkan otomatis di ruang kosong tanpa menabrak petak, label, atau jalur.
- Penanda keadaan: paku payung merah di petak aktif, tanda tanya di bab berikutnya yang belum terbuka, lingkaran pensil di petak terpilih, garis ukur putus-putus ke bab berikutnya, stabilo kuning untuk jalan yang sudah ditempuh, peti harta dan silang "OSN!" di ujung.
- Kartu misi berupa sobekan kertas buku bergaris dengan lubang spiral dan selotip, tombol hijau. Di desktop menempel di kolom kanan, di ponsel melayang di atas navigasi bawah.
- Halaman `#/lab-stiker` (hanya mode pengembangan) menampilkan semua stiker untuk diperiksa.

## Palet
- Teks `#1f2a44`, teks kedua `#3b4766`, teks lembut `#66718c`, garis `#e3e8f1`, latar abu muda `#f4f7fc`.
- Aksen: jingga `#ff7a1a` (aksi utama), tosca `#12b3a3`, biru `#2f7ff0`, ungu `#8e5cf6`, pink `#ff5c9d`, kuning `#ffc53d` (bintang), merah `#f0433b` (batas lulus, galat).
- Kode mapel: Fisika `#2f7ff0`, Kimia `#8e5cf6`, Biologi `#1fa463`, IPBA `#ff8a1f`.
- Tanpa gradien sebagai identitas, tanpa glow, tanpa glass.

## Huruf
- Judul: Grandstander (bulat, bermain, tidak umum dipakai template).
- Isi dan UI: Atkinson Hyperlegible Next (dirancang untuk keterbacaan, jelas di ukuran kecil).
- Tulisan tangan di peta dan catatan: Shantell Sans (kelas `font-tangan`).
- Ukuran cair dengan clamp(), isi minimal 16px di ponsel.

## Gerak (takaran 2)
- GSAP: stabilo progres tergambar, stiker ditempel satu per satu saat digulir, bidak melompat petak demi petak saat petak baru terbuka, nilai menghitung naik.
- Lenis untuk gulir halus. Satu-satunya animasi berulang adalah denyut di petak aktif, karena menandai keadaan nyata. Semua menghormati prefers-reduced-motion.

## Bahasa
- Bahasa Indonesia, pendek, ramah, menyapa siswa dengan "kamu". Tanpa emoji, tanpa tanda pisah panjang, tanpa angka karangan.
