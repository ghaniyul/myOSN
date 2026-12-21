# -*- coding: utf-8 -*-
from bangun_g6 import bangun

S = [
("Dinding alveolus paru-paru tersusun atas jaringan epitel yang sesuai dengan fungsinya sebagai tempat pertukaran gas. Jenis epitel tersebut dan alasannya adalah ....",
 ["epitel pipih selapis, karena sangat tipis sehingga gas mudah berdifusi", "epitel pipih berlapis banyak, karena tahan terhadap gesekan udara", "epitel silindris selapis bersilia, karena silia menggerakkan oksigen masuk", "epitel kubus selapis, karena menyekresikan gas oksigen ke darah"],
 "Pertukaran gas berlangsung secara difusi, dan difusi paling cepat melalui lapisan yang sangat tipis. Epitel pipih selapis hanya satu lapis sel gepeng sehingga cocok untuk alveolus. Epitel berlapis banyak justru memperlambat difusi, epitel bersilia terdapat di saluran napas (trakea), dan oksigen tidak disekresikan oleh sel."),

("Kandung kemih dapat mengembang besar ketika penuh berisi urin tanpa robek, lalu kembali mengecil setelah dikosongkan. Kemampuan ini terutama didukung oleh jaringan epitel jenis ....",
 ["epitel transisional", "epitel pipih selapis", "epitel silindris berlapis semu", "epitel kubus berlapis"],
 "Epitel transisional terdiri atas beberapa lapis sel yang bentuknya dapat berubah: membulat saat kandung kemih kosong dan menjadi gepeng saat teregang. Epitel ini terdapat pada kandung kemih dan ureter. Epitel pipih selapis terlalu tipis untuk menahan regangan dan urin, sedangkan epitel silindris berlapis semu terdapat di saluran napas."),

("Hasil pengamatan sebuah preparat otot: sel bergaris melintang, bercabang, memiliki satu atau dua inti di tengah sel, dan terdapat cakram (diskus) interkalar di antara sel. Otot tersebut bekerja ....",
 ["tanpa disadari dan terus-menerus berirama", "secara sadar dan cepat lelah", "secara sadar dan lambat", "tanpa disadari dan hanya ketika ada rangsang dari saraf otonom"],
 "Ciri bergaris, bercabang, inti di tengah, dan diskus interkalar adalah otot jantung. Otot jantung bekerja di luar kesadaran dan berkontraksi berirama sepanjang hidup karena memiliki pemacu sendiri (nodus SA); saraf otonom hanya mempercepat atau memperlambat detaknya. Bekerja secara sadar adalah ciri otot rangka."),

("Daun telinga dapat dilipat lalu kembali ke bentuk semula. Jenis tulang rawan yang menyusun daun telinga adalah ....",
 ["tulang rawan elastis", "tulang rawan hialin", "tulang rawan fibrosa", "tulang kompak"],
 "Tulang rawan elastis mengandung banyak serabut elastin sehingga lentur dan kembali ke bentuk semula; terdapat pada daun telinga dan epiglotis. Tulang rawan hialin terdapat di ujung tulang panjang, trakea, dan hidung, sedangkan tulang rawan fibrosa yang kuat menahan tekanan terdapat pada cakram antarruas tulang belakang."),

("Arah perjalanan impuls saraf pada sebuah neuron yang benar adalah ....",
 ["dendrit → badan sel → akson → ujung akson", "akson → badan sel → dendrit → ujung akson", "badan sel → dendrit → akson → ujung akson", "ujung akson → akson → badan sel → dendrit"],
 "Dendrit menerima rangsang dan meneruskannya ke badan sel. Dari badan sel, impuls dibawa menjauh melalui akson menuju ujung akson, tempat neurotransmiter dilepaskan ke sinapsis. Pada sinapsis kimia impuls hanya dapat berjalan satu arah, sehingga urutan yang dibalik tidak terjadi pada neuron normal."),

("Darah digolongkan ke dalam jaringan ikat walaupun bentuknya cair. Alasan yang paling tepat adalah ....",
 ["darah terdiri atas sel-sel yang tersebar di dalam matriks ekstraseluler berupa plasma", "darah mengikat dan menghubungkan semua organ menjadi satu kesatuan secara fisik", "darah tersusun atas sel-sel yang berdempetan rapat tanpa ruang antarsel", "darah mampu berkontraksi sendiri sehingga dapat mengalir ke seluruh tubuh tanpa jantung"],
 "Ciri jaringan ikat adalah sel-sel yang tersebar dalam banyak matriks (bahan antarsel). Pada darah, sel darah merah, sel darah putih, dan keping darah tersebar dalam plasma sebagai matriks cair. Sel yang tersusun rapat tanpa ruang antarsel adalah ciri epitel, dan kemampuan berkontraksi adalah ciri otot."),

("Untuk menghitung sel darah merah, darah diencerkan 200 kali lalu dimasukkan ke hemositometer. Setiap kotak kecil berukuran 0,2 mm × 0,2 mm dengan kedalaman 0,1 mm. Jumlah eritrosit pada 5 kotak kecil adalah 500 sel. Jumlah eritrosit dalam darah adalah ....",
 ["5.000.000 sel per mm³", "25.000 sel per mm³", "25.000.000 sel per mm³", "1.000.000 sel per mm³"],
 "Volume satu kotak kecil = 0,2 × 0,2 × 0,1 = 0,004 mm³, jadi volume 5 kotak = 0,02 mm³. Jumlah sel = 500 ÷ 0,02 × 200 = 5.000.000 sel per mm³, nilai yang normal bagi orang dewasa. Hasil 25.000 diperoleh jika lupa mengalikan faktor pengenceran, sedangkan 25.000.000 diperoleh jika volume yang dipakai hanya satu kotak."),

("Gambar berikut adalah sarkomer otot rangka saat relaksasi. Saat otot berkontraksi, panjang sarkomer berkurang menjadi 2,0 µm, sedangkan panjang filamen aktin dan miosin tidak berubah. Panjang pita I dan zona H setelah kontraksi berturut-turut adalah ....",
 ["0,4 µm dan 0 µm", "0,8 µm dan 0,4 µm", "0,4 µm dan 0,4 µm", "0,8 µm dan 0 µm"],
 "Pita A sama dengan panjang miosin dan tetap 1,6 µm. Pita I = panjang sarkomer − pita A = 2,0 − 1,6 = 0,4 µm (sebelumnya 0,8 µm). Zona H = panjang sarkomer − 2 × panjang aktin = 2,0 − 2,0 = 0 µm, artinya ujung-ujung aktin bertemu di tengah. Filamen tidak memendek; yang terjadi adalah aktin bergeser masuk di antara miosin."),

("Dinding lambung tersusun atas beberapa jaringan yang bekerja sama. Jaringan yang menghasilkan gerak meremas (peristaltik) dan jaringan yang menyekresikan pepsinogen berturut-turut adalah ....",
 ["jaringan otot polos dan jaringan epitel kelenjar", "jaringan otot lurik dan jaringan ikat", "jaringan saraf dan jaringan otot polos", "jaringan epitel kelenjar dan jaringan otot polos"],
 "Lapisan muskularis lambung tersusun atas otot polos yang berkontraksi tanpa disadari untuk mengaduk dan meremas makanan. Pepsinogen disekresikan oleh sel-sel kelenjar lambung yang merupakan epitel kelenjar pada lapisan mukosa. Otot lurik tidak terdapat di dinding lambung, dan jaringan saraf mengatur kontraksi tetapi tidak menghasilkan gerak itu sendiri."),

("Pada penyakit multiple sclerosis, selubung mielin pada neuron di otak dan sumsum tulang belakang rusak. Akibat yang terjadi dan sel neuroglia yang selubungnya rusak berturut-turut adalah ....",
 ["penghantaran impuls melambat; oligodendrosit", "penghantaran impuls makin cepat; sel Schwann", "penghantaran impuls melambat; sel Schwann", "impuls berhenti di badan sel; astrosit"],
 "Mielin membuat impuls melompat dari satu nodus Ranvier ke nodus berikutnya (hantaran saltatori), sehingga kerusakan mielin memperlambat atau mengacaukan penghantaran impuls. Di sistem saraf pusat (otak dan sumsum tulang belakang), mielin dibentuk oleh oligodendrosit. Sel Schwann membentuk mielin di sistem saraf tepi."),

("Osteosit pada tulang kompak terkurung di dalam lakuna yang dikelilingi matriks keras berkapur, tetapi tetap hidup dan memperoleh zat makanan. Zat makanan sampai ke osteosit melalui ....",
 ["kanalikuli yang menghubungkan lakuna dengan saluran Havers berisi pembuluh darah", "difusi langsung menembus matriks kapur yang keras dari permukaan luar tulang", "pembuluh darah kecil yang masuk dan menembus setiap lakuna", "cairan sendi yang meresap dari ujung tulang melalui tulang rawan dan sumsum"],
 "Saluran Havers di tengah setiap sistem Havers (osteon) berisi pembuluh darah dan saraf. Dari lakuna terdapat saluran halus (kanalikuli) yang berisi juluran osteosit dan menghubungkan lakuna satu dengan lainnya hingga ke saluran Havers, sehingga zat dapat berpindah. Matriks berkapur sangat sulit ditembus zat secara langsung, dan pembuluh darah tidak masuk ke setiap lakuna."),

("Gambar berikut menunjukkan skema tiga jenis sel otot P, Q, dan R. Pasangan jenis otot dan contoh letaknya yang benar adalah ....",
 ["P pada otot bisep lengan, Q pada dinding jantung, R pada dinding usus", "P pada dinding jantung, Q pada otot bisep lengan, R pada dinding usus", "P pada dinding usus, Q pada dinding jantung, R pada otot bisep lengan", "P pada otot bisep lengan, Q pada dinding usus, R pada dinding jantung"],
 "P berbentuk silinder panjang, bergaris, dan memiliki banyak inti di tepi, yaitu otot rangka seperti otot bisep. Q bergaris, bercabang, berinti di tengah, dan dibatasi diskus interkalar, yaitu otot jantung. R berbentuk gelendong tanpa garis dengan satu inti di tengah, yaitu otot polos pada dinding usus. Garis melintang pada otot jantung sering membuat siswa mengira itu otot rangka, padahal otot rangka tidak bercabang dan berinti banyak."),

("Sebuah saraf katak dirangsang listrik pada dua titik. Titik pertama berjarak 10 cm dari otot dan titik kedua berjarak 30 cm dari otot. Waktu dari rangsangan sampai otot berkontraksi adalah 6 ms untuk titik pertama dan 11 ms untuk titik kedua. Kecepatan rambat impuls dan jenis serabut saraf tersebut adalah ....",
 ["40 m/s; serabut bermielin", "40 m/s; serabut tidak bermielin", "27 m/s; serabut tidak bermielin", "4 m/s; serabut bermielin"],
 "Selisih waktu (11 − 6 = 5 ms) hanya disebabkan selisih jarak yang ditempuh impuls (30 − 10 = 20 cm), sedangkan waktu di sinapsis saraf-otot dan waktu kontraksi sama untuk kedua titik. Kecepatan = 0,20 m ÷ 0,005 s = 40 m/s. Kecepatan setinggi ini menunjukkan hantaran saltatori pada serabut bermielin, karena serabut tak bermielin umumnya hanya sekitar 0,5 sampai 2 m/s. Nilai 27 m/s diperoleh jika jarak 30 cm langsung dibagi 11 ms, padahal waktu itu juga memuat waktu di sinapsis dan waktu kontraksi otot."),

("Hasil pemeriksaan darah seorang pasien menunjukkan jumlah leukosit 8.000 sel per mm³. Pada hitung jenis dari 200 leukosit diperoleh: neutrofil 122, limfosit 50, monosit 10, eosinofil 16, dan basofil 2. Nilai normal eosinofil adalah 1% sampai 4%. Jumlah eosinofil pasien dan dugaan penyebab yang paling sesuai adalah ....",
 ["640 sel per mm³; infeksi cacing atau alergi", "640 sel per mm³; infeksi bakteri akut", "160 sel per mm³; infeksi cacing atau alergi", "1.280 sel per mm³; infeksi virus"],
 "Persentase eosinofil = 16 ÷ 200 = 8%, di atas nilai normal. Jumlah mutlaknya = 8% × 8.000 = 640 sel per mm³. Eosinofil meningkat terutama pada infeksi cacing dan reaksi alergi. Infeksi bakteri akut terutama meningkatkan neutrofil, sedangkan persentase neutrofil pasien (61%) masih dalam batas umum."),

("Pada awal abad ke-20, peneliti mengikat saluran pankreas anjing. Beberapa minggu kemudian sel-sel penghasil enzim pencernaan (asinus) rusak, tetapi kadar gula darah anjing tetap normal. Sebaliknya, anjing yang seluruh pankreasnya diangkat menderita diabetes. Kesimpulan yang paling tepat adalah ....",
 ["Pengatur gula darah dihasilkan pulau Langerhans (bagian endokrin) dan masuk langsung ke darah tanpa saluran", "Zat pengatur gula darah dihasilkan oleh sel asinus dan dialirkan melalui saluran pankreas", "Enzim pencernaan pankreas berperan menurunkan kadar gula darah", "Pengikatan saluran pankreas merusak seluruh jaringan pankreas sehingga pankreas tidak berperan dalam pengaturan gula darah"],
 "Setelah saluran diikat, bagian eksokrin (asinus) yang menyalurkan enzim lewat saluran rusak, tetapi gula darah tetap normal. Artinya pengatur gula darah tidak berasal dari asinus dan tidak memerlukan saluran. Pengangkatan seluruh pankreas menimbulkan diabetes, jadi pengatur itu tetap berada di pankreas, yaitu pulau Langerhans yang bersifat endokrin dan menyekresikan insulin langsung ke darah."),
]

bangun("12b", "Jaringan Hewan", S, pola_ke=3, gambar={
    8: "Skema sarkomer saat relaksasi: panjang sarkomer 2,4 µm antara dua garis Z, filamen miosin 1,6 µm di tengah, dan filamen aktin 1,0 µm dari setiap garis Z",
    12: "Skema tiga jenis sel otot: P silinder panjang bergaris dengan banyak inti di tepi, Q bergaris bercabang dengan inti di tengah dan diskus interkalar, R berbentuk gelendong tanpa garis dengan satu inti"})
