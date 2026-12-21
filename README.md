# myOSN

Website belajar OSN IPA SMP berbentuk peta permainan. Siswa masuk, lalu berjalan petak demi petak mengikuti silabus: baca materi, kerjakan 50 soal (20 setara OSK, 20 OSP, 10 OSN), dan petak berikutnya baru terbuka jika nilainya minimal 80.

- 54 course dari 17 bab silabus. Materi ada di `public/materi/`.
- Bank soal 50 soal per course di `src/data/soal/` (20 OSK, 20 OSP, 10 OSN), jadi satu sesi memakai seluruh bank dengan urutan soal dan opsi diacak.
- Tiga tipe soal: `pg` (4 opsi, diacak), `kompleks` (memilih pernyataan (1) sampai (4), 5 opsi baku), dan `sebab` (pernyataan SEBAB alasan, 5 opsi baku). Opsi baku ada di `src/lib/aturan.ts` dan tidak diacak.
- Sesi yang belum dikumpulkan tersimpan otomatis di browser (`myosn:draf:<uid>:<id>`, lihat `src/lib/draf.ts`) dan bisa dilanjutkan.
- Mode simulasi di `#/simulasi` (`src/pages/Simulasi.tsx`, `src/lib/simulasi.ts`): OSK 40 soal 90 menit, OSP 40 soal 120 menit, OSN 30 soal 150 menit, skor +4/−1/0. Soal diambil bergiliran dari petak terpilih. Hasilnya tidak mengubah progres peta; riwayat tersimpan di browser (`myosn:simulasi:<uid>`).
- Profil di `#/profil`: nama tampilan, 10 karakter avatar (`src/assets/avatar/k1` sampai `k10`, data di `src/lib/avatar.ts`), atau foto unggahan yang diperkecil jadi JPEG 192 px.
- Papan peringkat di `#/peringkat`: total waktu belajar (baca materi + sesi soal) dan level (nomor petak yang sedang dikerjakan). Mode online memakai fungsi `papan_peringkat()` dan `ubah_profil()` di `supabase/schema.sql`; jalankan ulang file itu setelah memperbarui aplikasi.
- Cek bank dengan `node scripts/validate-soal.mjs src/data/soal/*.json` (50 soal, 20/20/10, minimal 4 kompleks dan 4 sebab).
- Sesi soal terbuka setelah materi dibaca minimal 3 menit (dihitung hanya saat tab terlihat).
- Dashboard pencapaian: progres per mapel dan per bab, grafik nilai, 15 lencana, hari beruntun, riwayat sesi.
- Halaman Rekap untuk pembina: progres semua siswa (hanya di mode online).

## Menjalankan di komputer

Butuh Node.js 20 atau lebih baru.

```powershell
npm install
```

```powershell
npm run dev
```

Buka alamat yang muncul (biasanya http://localhost:5173).

Tanpa file `.env`, website berjalan dalam **mode perangkat**: akun dan progres disimpan di browser itu saja. Cocok untuk mencoba, tetapi data tidak pindah ke perangkat lain dan hilang jika data browser dihapus.

## Menyambungkan ke Supabase (mode online)

1. Buat proyek di https://supabase.com.
2. Buka **SQL Editor**, tempel isi `supabase/schema.sql`, lalu jalankan. Skrip ini aman dijalankan ulang.
3. Di **Authentication > Sign In / Providers > Email**:
   - Biarkan **Confirm email** aktif jika siswa harus mengonfirmasi email dulu. Website akan menampilkan pesan untuk mengecek email.
   - Matikan jika siswa boleh langsung masuk setelah mendaftar.
4. Di **Project Settings > API**, salin **Project URL** dan **anon public key**.
5. Salin `.env.example` menjadi `.env`, lalu isi:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```
6. Jalankan ulang `npm run dev`. Lencana di kanan atas berubah dari "Perangkat ini" menjadi "Online".

Menjadikan akun Anda pembina (agar menu Rekap muncul): daftar dulu lewat website, lalu jalankan di SQL Editor:

```sql
update public.profiles set peran = 'pembina' where email = 'email-anda@contoh.com';
```

Anon key memang dirancang untuk dipakai di browser. Keamanan data diatur oleh Row Level Security di `schema.sql`: siswa hanya bisa membaca dan menulis datanya sendiri, pembina bisa membaca semua.

## Deploy

```powershell
npm run build
```

Hasilnya ada di folder `dist/`. Website memakai alamat berbentuk `#/...`, jadi bisa ditaruh di hosting statis mana pun tanpa pengaturan tambahan:

- **Netlify**: seret folder `dist` ke https://app.netlify.com/drop, atau sambungkan repo dengan build command `npm run build` dan publish directory `dist`.
- **Vercel**: impor repo, framework Vite, output `dist`.
- Jika memakai Supabase, isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` di pengaturan Environment Variables hosting, lalu build ulang.

## Catatan yang perlu diketahui

- **Kunci jawaban ada di sisi browser.** Siswa yang paham kode bisa melihatnya lewat DevTools. Untuk latihan ini wajar, tetapi jangan pakai website ini untuk ujian resmi.
- Nilai dan progres dikirim oleh browser siswa, jadi siswa yang paham teknis bisa memalsukannya. RLS hanya mencegah siswa mengubah data siswa lain.
- Materi HTML berukuran besar (total sekitar 64 MB), jadi pemuatan pertama tiap materi bisa beberapa detik di jaringan lambat.

## Mengubah atau menambah soal

Format soal dijelaskan di `scripts/BRIEF_SOAL_MYOSN.md`. Setelah mengubah bank soal, jalankan validator:

```powershell
node scripts/validate-soal.mjs src/data/soal/01a.json
```

Gambar soal dibuat dengan skrip Python di `scripts/gambar/` (pakai `scripts/gaya_gambar.py`) dan disimpan ke `public/soal/gambar/`.

## Teknologi

Vite, React 19, TypeScript, Tailwind CSS 4, React Router, GSAP (ScrollTrigger, SplitText), Lenis, Supabase, dan beberapa komponen React Bits (SplitText, CountUp, ClickSpark, AnimatedContent, Magnet, HoldButton; lisensi di `src/components/rb/LICENSE-react-bits.md`). Arah desain ada di `DESIGN.md`.

## Online (Vercel + Supabase)

- Situs: https://myosn.vercel.app (proyek Vercel `myosn`). Data akun dan progres di proyek Supabase `myOSN`.
- `.env` berisi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (kunci publishable). Kunci ini ikut masuk ke file JS publik, dan itu memang aman; yang melindungi data adalah aturan RLS di `supabase/schema.sql`.
- Memperbarui situs setelah mengubah kode: jalankan `npm run build`, salin isi `dist/` ke folder bernama `myosn`, lalu di folder itu jalankan `npx vercel deploy --prod --yes`.
- Menjadikan akun pembina: `update public.profiles set peran = 'pembina' where email = '...';` di Supabase SQL Editor.
- Proyek Supabase gratis berhenti setelah sekitar seminggu tanpa aktivitas. Pulihkan lewat dashboard Supabase > Restore project.
