# Naskah video perkenalan myOSN (TTS, bahasa Inggris)

Durasi baca sekitar 2 menit (sekitar 290 kata).

## Pengaturan di Google AI Studio

1. Buka aistudio.google.com, pilih **Generate speech**.
2. Mode: **Single-speaker audio**.
3. Model: Gemini 2.5 Pro Preview TTS (lebih ekspresif) atau Flash Preview TTS (lebih cepat).
4. Suara yang cocok:
   - **Achird** (friendly): hangat, pas untuk siswa dan guru. Pilihan utama.
   - **Sulafat** (warm) atau **Charon** (informative): kalau mau lebih tenang dan resmi.
5. Tempel teks di bawah ini ke kolom **Style instructions**:

```
Read this as a friendly narrator for a short school product video. Keep a relaxed, clear pace with a light smile in the voice, slightly more energy in the features part, and a short pause between paragraphs. Pronounce "myOSN" as "my O-S-N". Say OSK, OSP and OSN letter by letter.
```

6. Tempel seluruh isi bagian **Teks untuk dibacakan** ke kolom teks utama, lalu klik **Run**. Kalau ada kata yang dibaca aneh, buat ulang per bagian supaya mudah diperbaiki.

## Teks untuk dibacakan

```
Preparing for the science olympiad in junior high usually means a pile of photocopied questions and no clear idea of what to study next. Students practise hard, but they rarely know whether a question was district level or national level. Their coach often finds out how they are doing only after the next test.

myOSN turns the OSN science syllabus for junior high into a map with fifty-four stops. At each stop, a student reads the material first, then answers fifty questions: twenty at OSK level, twenty at OSP level, and ten at OSN level. A score of eighty opens the next stop, so nobody moves ahead with gaps left behind.

The question bank holds two thousand seven hundred questions. Besides regular multiple choice, some questions ask you to decide which of four statements are true, and others test whether a reason really explains a claim. Every question comes with a worked explanation after you submit.

If the bell rings in the middle of a session, myOSN saves it. Next time, the student continues from the same question, with the timer where it stopped.

When exam day gets closer, simulation mode runs a timed mock test: ninety minutes for OSK, a hundred and twenty for OSP, and a hundred and fifty for OSN. A correct answer earns four points, and a wrong one costs one.

Students can pick one of ten science characters as their avatar, or upload their own photo. The leaderboard ranks everyone by total study time and by the stop they have reached, and coaches get a recap page with every student's progress.

myOSN works in the browser, on a phone or a laptop. Open my O-S-N dot vercel dot app, create an account, and start at stop one.
```

## Saran visual per bagian

| Bagian | Teks mulai dari | Tampilan di layar |
|---|---|---|
| Problem | "Preparing for the science olympiad..." | Tumpukan fotokopi soal, siswa bingung, kalender ujian |
| Solution | "myOSN turns the OSN science syllabus..." | Rekaman layar halaman Peta, lalu satu petak terbuka setelah nilai 80 |
| Feature: bank soal | "The question bank holds..." | Contoh soal pilihan ganda, soal pernyataan 1 sampai 4, soal sebab-akibat, lalu pembahasan |
| Feature: simpan otomatis | "If the bell rings..." | Banner "Sesi sebelumnya dilanjutkan" |
| Feature: simulasi | "When exam day gets closer..." | Halaman Simulasi dengan timer berjalan |
| Feature: profil dan peringkat | "Students can pick..." | Pilihan 10 avatar, podium papan peringkat, halaman Rekap pembina |
| Closing | "myOSN works in the browser..." | Tampilan HP dan laptop, tulisan besar myosn.vercel.app |
