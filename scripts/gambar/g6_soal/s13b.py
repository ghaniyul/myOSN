# -*- coding: utf-8 -*-
from bangun_g6 import bangun

S = [
("Sebuah pabrik tahu membuang limbah cair yang kaya zat organik ke sungai. Perubahan kualitas air sungai di bagian hilir pembuangan yang paling mungkin adalah ....",
 ["BOD meningkat dan oksigen terlarut menurun", "BOD menurun dan oksigen terlarut meningkat", "BOD dan oksigen terlarut sama-sama meningkat", "BOD dan oksigen terlarut sama-sama menurun"],
 "Zat organik dalam limbah diuraikan oleh bakteri aerob yang menggunakan oksigen terlarut. Makin banyak zat organik, makin besar kebutuhan oksigen biologis (BOD), sehingga oksigen terlarut dalam air berkurang. Karena itu BOD dan oksigen terlarut berubah berlawanan arah."),

("Seorang siswa meneliti hewan kecil di dua sungai. Sungai X banyak dihuni larva capung, larva lalat batu (Plecoptera), dan larva lalat sehari, sedangkan sungai Y didominasi cacing Tubifex dan larva nyamuk. Kesimpulan yang tepat adalah ....",
 ["Sungai X lebih bersih karena dihuni hewan yang memerlukan banyak oksigen terlarut", "Sungai Y lebih bersih karena dihuni lebih sedikit jenis hewan pemakan limbah", "Kedua sungai sama bersihnya karena sama-sama masih dihuni hewan air yang hidup dan berkembang biak", "Sungai X lebih tercemar karena larva serangga memakan limbah"],
 "Larva Plecoptera, lalat sehari, dan capung peka terhadap pencemaran karena memerlukan air jernih kaya oksigen, sehingga menjadi indikator air bersih. Cacing Tubifex dan larva nyamuk tertentu tahan terhadap kadar oksigen rendah, sehingga melimpah di air tercemar zat organik. Jumlah jenis yang sedikit justru menunjukkan lingkungan yang tertekan."),

("Seorang pengemudi tertidur di dalam mobil yang mesinnya menyala di garasi tertutup dan mengalami keracunan. Gas buangan yang paling berbahaya dalam kejadian ini dan alasannya adalah ....",
 ["karbon monoksida (CO), karena berikatan sangat kuat dengan hemoglobin sehingga darah kekurangan oksigen", "karbon dioksida (CO₂), karena bereaksi dengan air di paru-paru membentuk asam yang merusak alveolus", "uap air, karena membuat udara di garasi terlalu lembap sehingga paru-paru terisi air", "nitrogen (N₂), karena menghalangi pengikatan oksigen oleh hemoglobin di dalam darah"],
 "Pembakaran tidak sempurna bensin menghasilkan CO yang tidak berwarna dan tidak berbau. CO berikatan dengan hemoglobin sekitar 200 kali lebih kuat daripada oksigen, sehingga darah tidak dapat mengangkut oksigen. CO₂ dan N₂ tidak berikatan seperti itu dengan hemoglobin, dan lapisan ozon tidak berada di paru-paru."),

("Hujan asam dapat merusak bangunan, mengasamkan danau, dan merusak daun tumbuhan. Gas pencemar yang menjadi penyebab utama hujan asam adalah ....",
 ["sulfur dioksida (SO₂) dan nitrogen oksida (NOₓ)", "karbon monoksida (CO) dan metana (CH₄)", "klorofluorokarbon (CFC) dan ozon (O₃)", "oksigen (O₂) dan nitrogen (N₂) dari udara bebas"],
 "SO₂ dari pembakaran batu bara dan NOₓ dari kendaraan bereaksi dengan air dan oksigen di atmosfer membentuk asam sulfat dan asam nitrat, sehingga pH hujan turun di bawah sekitar 5,6. CO dan CH₄ tidak membentuk asam kuat, sedangkan CFC terkait dengan penipisan ozon, bukan hujan asam."),

("Benda berikut yang termasuk limbah bahan berbahaya dan beracun (B3) sehingga tidak boleh dibuang bersama sampah rumah tangga biasa adalah ....",
 ["baterai bekas", "kulit pisang", "kardus bekas", "botol kaca bekas sirup"],
 "Baterai bekas mengandung logam berat seperti merkuri, kadmium, atau timbal yang dapat mencemari tanah dan air, sehingga termasuk limbah B3. Kulit pisang adalah sampah organik yang dapat dikomposkan, sedangkan kardus dan botol kaca adalah sampah anorganik yang dapat didaur ulang."),

("Penggunaan CFC (klorofluorokarbon) pada lemari es dan penyemprot aerosol lama telah dibatasi di seluruh dunia. Alasan utama pembatasan tersebut adalah ....",
 ["CFC merusak lapisan ozon di stratosfer sehingga lebih banyak sinar UV sampai ke bumi", "CFC bereaksi dengan uap air membentuk hujan asam yang merusak hutan dan bangunan", "CFC mengikat oksigen di udara sehingga kadar oksigen di permukaan bumi menurun", "CFC larut dalam air hujan sehingga air sungai dan danau menjadi keruh dan beracun"],
 "Di stratosfer, sinar ultraviolet memecah CFC dan melepaskan atom klorin yang merusak banyak molekul ozon. Lapisan ozon yang menipis meloloskan lebih banyak sinar UV, yang dapat meningkatkan risiko kanker kulit dan katarak. CFC tidak menyebabkan hujan asam dan tidak mengurangi oksigen udara secara berarti."),

("Grafik berikut menunjukkan kadar DDT di dalam air dan tubuh makhluk hidup pada suatu rantai makanan di danau. Kadar DDT pada burung pemakan ikan dibandingkan dengan zooplankton dan alasan terjadinya peningkatan tersebut adalah ....",
 ["625 kali; DDT larut dalam lemak dan sukar diuraikan sehingga menumpuk di jaringan tubuh", "625 kali; DDT larut dalam air sehingga mudah dikeluarkan bersama urin", "25 kali; DDT larut dalam lemak dan sukar diuraikan sehingga menumpuk di jaringan tubuh", "62,5 kali; burung menyerap DDT langsung dari udara"],
 "Perbandingannya 25 ÷ 0,04 = 625 kali. DDT larut dalam lemak, tidak mudah diuraikan, dan sulit dikeluarkan tubuh, sehingga tertimbun di jaringan lemak. Setiap pemangsa memakan banyak mangsa, sehingga DDT terkumpul makin pekat pada tingkat trofik lebih tinggi (biomagnifikasi). Jika DDT larut air dan mudah dikeluarkan, peningkatan seperti ini tidak akan terjadi."),

("Perhatikan peristiwa berikut.\n(1) Ganggang tumbuh sangat cepat dan menutupi permukaan danau.\n(2) Pupuk dari sawah terbawa air hujan ke danau.\n(3) Kadar oksigen terlarut turun sehingga ikan mati.\n(4) Ganggang mati dan diuraikan oleh bakteri aerob.\nUrutan peristiwa eutrofikasi yang benar adalah ....",
 ["(2) → (1) → (4) → (3)", "(1) → (2) → (3) → (4)", "(2) → (4) → (1) → (3)", "(2) → (1) → (3) → (4)"],
 "Pupuk kaya nitrat dan fosfat masuk ke danau, lalu ganggang tumbuh meledak karena kelebihan nutrien. Ganggang yang menutupi permukaan menghalangi cahaya, banyak yang mati, kemudian bakteri aerob menguraikannya sambil menghabiskan oksigen terlarut, sehingga ikan mati. Ikan mati karena oksigen dihabiskan oleh penguraian, bukan sebelum ganggang mati."),

("Grafik berikut menunjukkan kadar oksigen terlarut di sepanjang sungai yang menerima limbah organik dari sebuah pipa. Titik yang kemungkinan besar memiliki cacing Tubifex paling melimpah dan larva Plecoptera paling sedikit adalah ....",
 ["Q, karena di sana penguraian limbah oleh bakteri telah menghabiskan oksigen terlarut paling banyak", "P, karena titik itu paling dekat dengan pipa sehingga limbah organiknya paling pekat", "R, karena di sana oksigen terlarut sedang naik kembali sehingga cocok bagi semua hewan", "S, karena oksigen terlarut sudah pulih sehingga Tubifex berkembang"],
 "Kadar oksigen terendah terdapat di titik Q. Oksigen tidak langsung habis di dekat pipa karena bakteri memerlukan waktu untuk menguraikan limbah, sementara air terus mengalir ke hilir. Tubifex tahan oksigen rendah sehingga melimpah di Q, sedangkan larva Plecoptera memerlukan oksigen tinggi. Di S oksigen hampir pulih, sehingga hewan peka mulai kembali."),

("Pada tahun 1950-an, penduduk di sekitar Teluk Minamata, Jepang, mengalami kerusakan saraf, kesemutan, dan gangguan bicara setelah bertahun-tahun memakan ikan dari teluk tersebut. Penyebab tragedi ini adalah ....",
 ["merkuri dari limbah pabrik yang berubah menjadi metil merkuri dan menumpuk di tubuh ikan", "tumpahan minyak dari kapal tanker yang menutupi permukaan teluk dan meracuni ikan", "ledakan populasi ganggang beracun akibat pupuk pertanian yang masuk ke teluk", "radiasi nuklir dari pembangkit listrik yang mencemari air laut dan ikan"],
 "Sebuah pabrik kimia membuang limbah mengandung merkuri ke teluk. Di lingkungan perairan merkuri diubah menjadi metil merkuri yang larut dalam lemak, lalu mengalami biomagnifikasi melalui plankton dan ikan. Penduduk yang banyak memakan ikan menimbun metil merkuri yang merusak sistem saraf, yang kemudian dikenal sebagai penyakit Minamata."),

("Pernyataan yang tepat tentang terjadinya efek rumah kaca adalah ....",
 ["Gas rumah kaca menyerap inframerah yang dipancarkan permukaan bumi, lalu memancarkan sebagian kembali ke bumi", "Gas rumah kaca memantulkan seluruh sinar matahari yang datang kembali ke luar angkasa sebelum mencapai bumi", "Gas rumah kaca menyerap sinar ultraviolet matahari sehingga lapisan ozon menebal dan memerangkap panas", "Lubang ozon memasukkan lebih banyak panas matahari dan menahan panas itu tetap di dekat permukaan bumi"],
 "Cahaya matahari sebagian besar menembus atmosfer dan memanaskan permukaan bumi. Permukaan yang hangat memancarkan radiasi inframerah (gelombang panjang) yang diserap CO₂, metana, dan uap air, lalu dipancarkan kembali sebagian ke bumi sehingga suhu bertahan hangat. Penambahan gas rumah kaca memperkuat efek ini. Penipisan ozon adalah masalah yang berbeda dan bukan penyebab utama pemanasan global."),

("Intensitas bunyi mesin di sebuah pabrik mencapai 90 dB, sedangkan percakapan biasa sekitar 60 dB. Setiap kenaikan 10 dB berarti intensitas bunyi menjadi 10 kali lipat. Intensitas bunyi mesin pabrik dibandingkan percakapan biasa adalah ....",
 ["1.000 kali", "30 kali", "3 kali", "1,5 kali"],
 "Selisih taraf intensitas 90 − 60 = 30 dB, yaitu tiga kali kenaikan 10 dB. Intensitasnya menjadi 10 × 10 × 10 = 1.000 kali. Jawaban 1,5 kali diperoleh dari 90 ÷ 60, padahal skala desibel bersifat logaritmik, bukan linear. Paparan bunyi sekitar 85 dB atau lebih dalam waktu lama dapat merusak pendengaran."),

("Dua danau, X dan Y, menerima hujan asam dalam jumlah yang sama selama bertahun-tahun. Dasar danau X berupa batu kapur (CaCO₃), sedangkan dasar danau Y berupa batuan granit. Sekarang pH danau X tetap sekitar 7,0, sedangkan pH danau Y turun menjadi 4,5 dan banyak ikan mati. Penjelasan dan perbandingan kadar ion H⁺ yang benar adalah ....",
 ["batu kapur di danau X menetralkan asam; kadar H⁺ danau Y sekitar 316 kali danau X", "batu kapur di danau X menetralkan asam; kadar H⁺ danau Y sekitar 2,5 kali danau X", "granit di danau Y menghasilkan asam sendiri; kadar H⁺ danau Y sekitar 25 kali danau X", "danau X menerima lebih sedikit hujan; kadar H⁺ danau Y sekitar 316 kali danau X"],
 "Kalsium karbonat bereaksi dengan asam sehingga menetralkan ion H⁺, maka danau X tahan terhadap hujan asam, sedangkan granit hampir tidak menetralkan asam. Setiap penurunan pH sebesar 1 berarti H⁺ naik 10 kali, sehingga selisih 2,5 satuan pH berarti 10 pangkat 2,5 ≈ 316 kali. Angka 2,5 kali berasal dari kekeliruan menganggap skala pH linear, dan soal menyatakan kedua danau menerima hujan asam yang sama."),

("Untuk mengukur BOD, sampel air limbah diencerkan 10 kali dengan air yang kaya oksigen. Oksigen terlarut hasil pengenceran mula-mula 8,0 mg/L, dan setelah disimpan di tempat gelap pada suhu 20 °C selama 5 hari menjadi 3,0 mg/L. Batas BOD limbah yang boleh dibuang ke sungai misalnya 30 mg/L. Nilai BOD limbah dan kesimpulannya adalah ....",
 ["50 mg/L; limbah belum memenuhi batas dan perlu diolah dulu", "5 mg/L; limbah memenuhi batas dan aman dibuang", "0,5 mg/L; limbah memenuhi batas dan aman dibuang", "50 mg/L; limbah memenuhi batas karena oksigennya belum habis"],
 "Oksigen yang dipakai mikroorganisme selama 5 hari = 8,0 − 3,0 = 5,0 mg/L pada sampel encer. Karena sampel diencerkan 10 kali, BOD limbah asli = 5,0 × 10 = 50 mg/L, melebihi batas 30 mg/L. Jawaban 5 mg/L lupa memperhitungkan pengenceran. Disimpan di tempat gelap agar ganggang tidak menghasilkan oksigen melalui fotosintesis."),

("Peneliti mengukur kadar SO₂ di udara dan menghitung jumlah jenis lumut kerak pada batang pohon di beberapa jarak dari pusat kota industri.\nJarak 0 km: SO₂ 120 µg/m³, 0 jenis\nJarak 2 km: SO₂ 85 µg/m³, 1 jenis\nJarak 5 km: SO₂ 50 µg/m³, 4 jenis\nJarak 10 km: SO₂ 20 µg/m³, 9 jenis\nJarak 20 km: SO₂ 8 µg/m³, 14 jenis\nDi laboratorium, lumut kerak yang dipaparkan pada gas SO₂ menunjukkan kerusakan klorofil pada alga simbionnya. Kesimpulan yang paling tepat adalah ....",
 ["Lumut kerak peka terhadap SO₂ sehingga jumlah jenisnya dapat digunakan sebagai indikator kualitas udara", "Lumut kerak menyerap SO₂ sehingga kadar SO₂ rendah di tempat yang banyak lumut keraknya", "SO₂ menyuburkan lumut kerak karena menyediakan unsur belerang yang diperlukan alga simbionnya untuk tumbuh", "Jumlah jenis lumut kerak tidak berhubungan dengan pencemaran udara"],
 "Data menunjukkan makin tinggi kadar SO₂, makin sedikit jenis lumut kerak. Percobaan laboratorium membuktikan arah sebab akibatnya: SO₂ merusak klorofil alga simbion sehingga lumut kerak mati. Karena itu lumut kerak menjadi bioindikator pencemaran udara. Pernyataan bahwa lumut kerak yang menurunkan SO₂ membalik sebab dan akibat, karena kadar SO₂ ditentukan oleh jarak dari sumber pencemar."),
]

bangun("13b", "Pencemaran Lingkungan", S, pola_ke=1, gambar={
    7: "Diagram batang skala logaritmik kadar DDT: air 0,00005 ppm, zooplankton 0,04 ppm, ikan kecil 0,5 ppm, ikan besar 2 ppm, burung pemakan ikan 25 ppm",
    9: "Grafik oksigen terlarut sepanjang sungai: 8 mg/L di hulu pipa limbah, turun hingga minimum 2 mg/L sekitar 4 km di hilir, lalu naik kembali; titik P, Q, R, dan S ditandai di sepanjang kurva"})
