# -*- coding: utf-8 -*-
from bangun_g6 import bangun

S = [
("Louis Pasteur merebus kaldu di dalam labu berleher panjang yang dilengkungkan seperti leher angsa. Ujung labu dibiarkan terbuka ke udara, tetapi kaldu tetap jernih selama berminggu-minggu. Kaldu tetap jernih karena ....",
 ["debu dan mikroorganisme dari udara tertahan pada lekukan leher labu", "udara tidak dapat masuk sama sekali ke dalam labu", "kaldu kehilangan seluruh zat makanannya saat direbus", "pemanasan menghasilkan zat yang membunuh mikroorganisme yang datang kemudian"],
 "Udara tetap dapat masuk karena labu terbuka, tetapi debu yang membawa mikroorganisme terperangkap di lekukan leher yang basah. Kaldu baru menjadi keruh jika leher dipatahkan atau kaldu dimiringkan sampai menyentuh lekukan. Percobaan ini menunjukkan mikroorganisme berasal dari mikroorganisme lain, bukan muncul dari kaldu, dan sekaligus membantah alasan bahwa udara tidak masuk."),

("Pernyataan berikut yang sesuai dengan penjelasan Darwin tentang leher jerapah yang panjang adalah ....",
 ["Jerapah berleher panjang lebih mudah mendapat makanan sehingga lebih banyak yang bertahan dan berketurunan", "Jerapah terus menjulurkan lehernya sehingga lehernya memanjang dan sifat itu diwariskan", "Leher jerapah yang jarang digunakan akan memendek pada generasi berikutnya", "Jerapah memanjangkan lehernya karena kebutuhan, lalu lingkungan memilih jerapah yang paling keras berusaha menjangkau daun"],
 "Darwin menjelaskan bahwa dalam populasi sudah ada variasi panjang leher, lalu individu yang paling sesuai dengan lingkungan lebih banyak bertahan dan mewariskan sifatnya (seleksi alam). Gagasan leher memanjang karena terus digunakan lalu diwariskan adalah teori Lamarck tentang penggunaan organ dan pewarisan sifat yang diperoleh. Sifat yang diperoleh selama hidup tidak diwariskan karena tidak mengubah gen di sel kelamin."),

("Pasangan organ berikut yang merupakan organ homolog adalah ....",
 ["sayap kelelawar dan sirip dada paus", "sayap burung dan sayap kupu-kupu", "mata gurita dan mata manusia", "sirip punggung hiu dan sirip punggung lumba-lumba"],
 "Sayap kelelawar dan sirip dada paus memiliki susunan tulang yang sama (humerus, radius, ulna, tulang jari) karena berasal dari nenek moyang yang sama, walaupun fungsinya berbeda. Sayap burung dan kupu-kupu, mata gurita dan mata manusia, serta sirip punggung hiu dan lumba-lumba memiliki fungsi atau bentuk mirip tetapi asal-usul strukturnya berbeda, jadi termasuk organ analog."),

("Seekor kelinci betina dapat melahirkan puluhan anak setiap tahun, tetapi jumlah kelinci di suatu padang rumput dari tahun ke tahun relatif tetap. Berdasarkan pengamatan seperti ini, Darwin menyimpulkan bahwa ....",
 ["terjadi perjuangan untuk hidup sehingga sebagian besar keturunan mati sebelum bereproduksi", "kelinci betina dengan sendirinya mengurangi jumlah anaknya ketika makanan berkurang", "semua kelinci memiliki peluang yang sama untuk bertahan hidup dan berkembang biak", "variasi di antara kelinci akan hilang setelah beberapa generasi karena perkawinan"],
 "Darwin melihat bahwa makhluk hidup menghasilkan keturunan lebih banyak daripada yang dapat didukung lingkungan, padahal ukuran populasi relatif tetap. Artinya banyak keturunan mati karena persaingan memperoleh makanan, tempat, dan menghindari pemangsa. Peluang bertahan tidak sama, karena individu dengan variasi yang menguntungkan lebih berhasil."),

("Dalam percobaan Miller dan Urey (1953), campuran gas metana, amonia, hidrogen, dan uap air diberi loncatan listrik terus-menerus. Loncatan listrik tersebut berperan sebagai tiruan dari ... dan hasil yang ditemukan adalah ....",
 ["petir di atmosfer bumi purba; asam amino", "sinar matahari; protein utuh", "petir di atmosfer bumi purba; sel prokariot sederhana", "aktivitas gunung api; DNA"],
 "Loncatan listrik meniru petir yang diduga sering terjadi di atmosfer bumi purba. Setelah sekitar seminggu, air dalam alat mengandung senyawa organik sederhana, termasuk beberapa asam amino. Percobaan ini mendukung evolusi kimia, tetapi tidak menghasilkan protein utuh, DNA, apalagi sel hidup."),

("Kuda dan keledai dapat kawin dan menghasilkan bagal yang sehat dan kuat, tetapi bagal hampir selalu mandul. Mekanisme yang menjaga kuda dan keledai tetap sebagai dua spesies berbeda adalah ....",
 ["isolasi pascazigotik berupa kemandulan hibrida", "isolasi prazigotik berupa perbedaan musim kawin", "isolasi prazigotik berupa perbedaan perilaku kawin", "isolasi mekanik karena alat kelamin tidak cocok"],
 "Perkawinan dan pembuahan berhasil terjadi karena bagal lahir, jadi hambatannya muncul setelah zigot terbentuk (pascazigotik). Bagal mandul sehingga gen tidak dapat mengalir ke generasi berikutnya. Isolasi musim, perilaku, dan mekanik adalah prazigotik, yaitu mencegah perkawinan atau pembuahan, padahal pada kasus ini pembuahan terjadi."),

("Albino disebabkan alel resesif a. Di sebuah kota berpenduduk 50.000 orang yang memenuhi kesetimbangan Hardy-Weinberg, 1 dari setiap 10.000 orang adalah albino. Perkiraan jumlah orang normal pembawa alel albino (Aa) di kota itu adalah ....",
 ["990 orang", "5 orang", "500 orang", "1.000 orang"],
 "Frekuensi aa = q² = 1/10.000, jadi q = 0,01 dan p = 0,99. Frekuensi pembawa = 2pq = 2 × 0,99 × 0,01 = 0,0198, sehingga jumlahnya 0,0198 × 50.000 = 990 orang. Angka 5 adalah jumlah orang albino, 500 berasal dari q × 50.000, dan 1.000 berasal dari 2q × 50.000 tanpa mengalikan p."),

("Grafik berikut menunjukkan persentase ngengat Biston betularia bentuk gelap di sekitar sebuah kota industri di Inggris. Penjelasan yang paling tepat untuk kenaikan persentase hingga sekitar tahun 1900 dan penurunannya setelah tahun 1960-an adalah ....",
 ["Batang pohon yang menghitam oleh jelaga membuat ngengat terang mudah dimangsa burung, lalu setelah udara bersih giliran ngengat gelap yang lebih mudah terlihat dan dimangsa", "Ngengat terang menyesuaikan diri dengan mengubah warna tubuhnya menjadi gelap karena terkena jelaga, lalu mewariskan warna itu dan kembali terang setelah udara bersih", "Polusi udara menyebabkan mutasi warna gelap secara massal pada ngengat terang, lalu mutasi itu berhenti dan berbalik setelah undang-undang udara bersih berlaku", "Ngengat gelap lebih tahan terhadap racun dalam jelaga sehingga hidup lebih lama, lalu kalah bersaing memperebutkan makanan dengan ngengat terang setelah udara bersih"],
 "Warna ngengat ditentukan gen yang sudah ada dalam populasi. Saat jelaga menghitamkan batang pohon, ngengat terang lebih mudah terlihat dan dimangsa burung sehingga frekuensi bentuk gelap naik. Setelah udara bersih dan batang pohon kembali terang, arah seleksi berbalik dan bentuk gelap menurun. Ngengat tidak berubah warna karena jelaga (itu cara berpikir Lamarck), dan polusi tidak memicu mutasi yang terarah."),

("Data rumah sakit menunjukkan bahwa bayi dengan berat lahir sangat rendah dan bayi dengan berat lahir sangat tinggi memiliki angka kematian lebih tinggi daripada bayi dengan berat lahir sedang (sekitar 3 kg). Jika keadaan ini berlangsung lama, pola seleksi yang terjadi dan akibatnya terhadap sebaran berat lahir adalah ....",
 ["seleksi stabilisasi; sebaran menyempit di sekitar nilai tengah", "seleksi direksional; rata-rata berat lahir bergeser ke arah lebih berat", "seleksi disruptif; sebaran terpecah menjadi dua puncak", "seleksi stabilisasi; rata-rata berat lahir bergeser ke arah lebih ringan"],
 "Kedua ujung sebaran (sangat ringan dan sangat berat) dirugikan, sedangkan nilai tengah diuntungkan. Pola ini adalah seleksi stabilisasi, yang mempertahankan rata-rata dan mengurangi variasi sehingga sebaran menyempit. Seleksi direksional menggeser rata-rata ke satu arah, sedangkan seleksi disruptif justru menguntungkan kedua ujung."),

("Tabel berikut menunjukkan jumlah perbedaan asam amino pada protein sitokrom c beberapa makhluk hidup dibandingkan dengan sitokrom c manusia.\nSimpanse: 0\nMonyet rhesus: 1\nKuda: 12\nAyam: 13\nIkan tuna: 21\nKhamir (ragi): 44\nKesimpulan yang paling tepat berdasarkan data tersebut adalah ....",
 ["Kuda berkerabat lebih dekat dengan manusia daripada ikan tuna", "Ayam berkerabat lebih dekat dengan manusia daripada kuda", "Manusia berasal langsung dari simpanse karena sitokrom c keduanya sama persis", "Khamir tidak memiliki hubungan kekerabatan dengan manusia"],
 "Semakin sedikit perbedaan asam amino, semakin dekat kekerabatannya. Kuda (12) lebih dekat dengan manusia daripada ikan tuna (21). Ayam (13) berbeda lebih banyak daripada kuda, sehingga tidak lebih dekat. Kesamaan sitokrom c menunjukkan nenek moyang bersama, bukan bahwa manusia berasal dari simpanse, dan khamir tetap berkerabat walaupun jauh karena sama-sama memiliki sitokrom c."),

("Contoh berikut yang merupakan spesiasi simpatrik adalah ....",
 ["Tumbuhan tetraploid muncul di tengah populasi diploid dan tidak dapat menghasilkan keturunan subur bila disilangkan dengan induknya", "Dua populasi tupai terpisah oleh ngarai yang dalam, lalu masing-masing beradaptasi dan berkembang menjadi spesies yang berbeda", "Ikan di sebuah danau terbagi menjadi dua kelompok oleh daratan yang terangkat, lalu lama-kelamaan menjadi spesies yang berbeda", "Sekelompok burung finch terbawa angin ke pulau lain yang jauh dan berkembang menjadi spesies baru di sana"],
 "Spesiasi simpatrik terjadi tanpa pemisahan geografis. Poliploidi pada tumbuhan dapat langsung menghasilkan individu yang terisolasi reproduksi dari induknya walaupun tumbuh di tempat yang sama. Tiga contoh lain melibatkan penghalang geografis (ngarai, daratan, laut), sehingga termasuk spesiasi alopatrik."),

("Sebuah populasi kumbang di pulau kecil memiliki frekuensi alel B = 0,5. Badai besar membunuh 90% kumbang secara acak, tanpa memandang genotipenya. Pada generasi berikutnya frekuensi alel B menjadi 0,8. Perubahan ini paling tepat dijelaskan sebagai ....",
 ["efek leher botol (hanyutan genetik) karena syarat populasi besar tidak terpenuhi", "seleksi alam karena kumbang pembawa alel B lebih tahan terhadap badai", "mutasi karena tekanan badai mengubah sebagian alel b menjadi alel B pada kumbang yang selamat", "aliran gen karena kumbang dari pulau lain datang dan kawin setelah badai"],
 "Kematian terjadi secara acak, sehingga perubahan frekuensi alel tidak disebabkan keunggulan alel B. Penyusutan populasi yang drastis membuat frekuensi alel pada sisa populasi menyimpang secara kebetulan, yang disebut efek leher botol. Hardy-Weinberg mensyaratkan populasi besar, dan syarat inilah yang dilanggar. Seleksi alam keliru karena badai tidak memilih genotipe."),

("Buta warna merah-hijau disebabkan alel resesif yang terpaut kromosom X. Di sebuah populasi yang memenuhi kesetimbangan Hardy-Weinberg, 8% laki-laki menderita buta warna. Persentase perempuan yang buta warna dan perempuan pembawa (normal heterozigot) berturut-turut adalah ....",
 ["0,64% dan 14,72%", "8% dan 92%", "0,64% dan 7,36%", "4% dan 8%"],
 "Laki-laki hanya memiliki satu kromosom X, jadi frekuensi laki-laki buta warna sama dengan frekuensi alel, q = 0,08 dan p = 0,92. Perempuan buta warna memerlukan dua alel resesif: q² = 0,0064 = 0,64%. Perempuan pembawa: 2pq = 2 × 0,92 × 0,08 = 0,1472 = 14,72%. Nilai 7,36% muncul jika lupa mengalikan dengan 2."),

("Grafik berikut menunjukkan persentase C-14 yang tersisa pada sisa organisme sejak organisme itu mati (waktu paruh C-14 sekitar 5.730 tahun). Sepotong arang dari situs purba mengandung 20% C-14 dibandingkan kayu hidup. Umur arang tersebut dan alasan metode C-14 tidak dipakai untuk menentukan umur fosil dinosaurus (sekitar 66 juta tahun) adalah ....",
 ["sekitar 13.300 tahun; C-14 yang tersisa pada fosil berumur jutaan tahun terlalu sedikit untuk diukur", "sekitar 13.300 tahun; C-14 hanya terdapat pada tumbuhan sehingga tidak ada pada tulang hewan", "sekitar 11.460 tahun; C-14 yang tersisa pada fosil berumur jutaan tahun terlalu sedikit untuk diukur", "sekitar 4.600 tahun; fosil dinosaurus terlalu besar untuk diuji"],
 "Pada grafik, 20% berada di antara dua waktu paruh (25%, 11.460 tahun) dan tiga waktu paruh (12,5%, 17.190 tahun), yaitu sekitar 13.300 tahun. Setelah 66 juta tahun (lebih dari 11.000 kali waktu paruh), C-14 yang tersisa praktis nol sehingga tidak dapat diukur; umur seperti itu ditentukan dengan isotop berwaktu paruh panjang pada batuan. Hewan juga mengandung C-14 dari makanannya, dan 11.460 tahun adalah umur untuk 25%, bukan 20%."),

("Pada suatu populasi tikus, alel a bersifat letal: tikus aa selalu mati sebelum bereproduksi. Pada generasi awal, frekuensi alel a = 0,2 dan genotipe tersebar sesuai Hardy-Weinberg saat lahir. Frekuensi alel a di antara tikus yang berhasil bereproduksi adalah sekitar ....",
 ["0,17", "0,20", "0,16", "0,04"],
 "Saat lahir: AA = 0,64, Aa = 0,32, aa = 0,04. Tikus aa mati, jadi yang bereproduksi tinggal 0,96 bagian. Alel a hanya ada pada Aa, yaitu 0,32 ÷ 2 = 0,16 dari seluruh alel awal, sehingga frekuensinya di antara yang tersisa = 0,16 ÷ 0,96 ≈ 0,17. Jawaban 0,16 lupa membagi dengan sisa populasi, sedangkan 0,20 mengabaikan seleksi."),
]

bangun("11i", "Evolusi", S, pola_ke=1, gambar={
    8: "Grafik garis persentase ngengat Biston betularia bentuk gelap dari tahun 1850 sampai 2005, naik hingga sekitar 95% lalu turun setelah garis tahun 1956",
    14: "Grafik peluruhan C-14: persentase C-14 tersisa terhadap waktu sejak organisme mati, dari 0 sampai 30.000 tahun"})
