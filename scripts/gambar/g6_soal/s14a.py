# -*- coding: utf-8 -*-
from bangun_g6 import bangun

S = [
("Batang pohon mangga dari tahun ke tahun bertambah besar (diameternya bertambah), sedangkan batang jagung hampir tidak bertambah besar. Perbedaan ini terutama disebabkan oleh ....",
 ["aktivitas kambium pembuluh pada batang mangga yang tidak dimiliki batang jagung", "aktivitas meristem apikal di ujung batang yang hanya dimiliki batang mangga", "jaringan epidermis batang mangga yang terus membelah setiap tahun", "xilem batang jagung yang tidak dapat mengangkut air"],
 "Pertumbuhan membesar (sekunder) terjadi karena kambium pembuluh membentuk xilem sekunder ke arah dalam dan floem sekunder ke arah luar. Mangga adalah tumbuhan dikotil berkayu yang memiliki kambium, sedangkan jagung adalah monokotil yang tidak memiliki kambium di antara berkas pengangkutnya. Meristem apikal dimiliki keduanya dan berperan dalam pertumbuhan memanjang."),

("Pada penampang melintang sebuah batang muda terlihat berkas pengangkut yang tersebar tidak teratur, tidak terdapat kambium di antara xilem dan floem, dan tidak ada batas jelas antara korteks dan empulur. Batang tersebut paling mungkin berasal dari ....",
 ["tanaman jagung", "tanaman kacang tanah", "tanaman bunga matahari", "pohon jati"],
 "Berkas pengangkut yang tersebar dan tanpa kambium adalah ciri batang monokotil seperti jagung. Batang dikotil (kacang tanah, bunga matahari, jati) memiliki berkas pengangkut yang tersusun melingkar dengan kambium di antara xilem dan floem, serta batas korteks dan empulur yang jelas."),

("Pada pagi hari yang cerah, ion K⁺ masuk ke dalam sel penjaga stomata. Akibat yang terjadi adalah ....",
 ["air masuk ke sel penjaga sehingga sel menjadi turgid dan stomata membuka", "air keluar dari sel penjaga sehingga stomata membuka", "air masuk ke sel penjaga sehingga sel menggembung dan stomata menutup", "air keluar dari sel penjaga sehingga sel mengendur dan celah stomata menutup"],
 "Masuknya K⁺ menurunkan potensial air sel penjaga, sehingga air masuk secara osmosis dari sel di sekitarnya. Sel penjaga menjadi turgid dan melengkung karena dinding sel sisi celah lebih tebal, sehingga celah stomata membuka. Sel penjaga yang kehilangan air justru mengendur dan stomata menutup."),

("Kulit batang sebuah pohon dikerat melingkar (dibuang selebar 3 cm sampai kambium), tetapi kayunya tidak dirusak. Beberapa minggu kemudian, bagian kulit di atas keratan tampak membengkak. Penyebabnya adalah ....",
 ["floem ikut terbuang sehingga hasil fotosintesis dari daun tertahan dan menumpuk di atas keratan", "xilem ikut terbuang sehingga air dan mineral dari akar menumpuk di atas keratan", "air dan mineral dari daun tidak dapat turun ke akar sehingga tertahan di atas keratan", "akar membentuk zat makanan yang naik melalui kulit batang dan menumpuk di atas keratan"],
 "Floem terletak di kulit batang sehingga ikut terbuang ketika kulit dikerat, sedangkan xilem berada di bagian kayu yang tidak dirusak. Gula hasil fotosintesis yang diangkut floem dari daun ke bawah tertahan dan menumpuk di atas keratan, sehingga bagian itu membengkak. Air tetap dapat naik melalui xilem, dan air tidak diangkut dari daun ke akar."),

("Sebuah bunga memiliki kelopak, benang sari, dan putik, tetapi tidak memiliki mahkota. Bunga tersebut tergolong ....",
 ["bunga sempurna tetapi tidak lengkap", "bunga lengkap tetapi tidak sempurna", "bunga lengkap dan sempurna", "bunga tidak lengkap dan tidak sempurna"],
 "Bunga lengkap memiliki keempat bagian: kelopak, mahkota, benang sari, dan putik. Bunga sempurna cukup memiliki alat kelamin jantan (benang sari) dan betina (putik). Bunga ini tidak bermahkota sehingga tidak lengkap, tetapi memiliki benang sari dan putik sehingga sempurna. Istilah lengkap dan sempurna sering dianggap sama, padahal berbeda."),

("Dari sepotong kecil jaringan daun anggrek, laboratorium kultur jaringan dapat menumbuhkan ribuan tanaman anggrek baru yang utuh. Sifat sel tumbuhan yang mendasari teknik ini adalah ....",
 ["totipotensi, yaitu kemampuan satu sel tumbuh menjadi tumbuhan utuh", "plasmolisis, yaitu lepasnya membran sel dari dinding sel", "dormansi, yaitu kemampuan sel beristirahat dalam waktu lama", "diferensiasi, yaitu sel menjadi khusus dan tidak dapat membelah lagi"],
 "Setiap sel tumbuhan hidup menyimpan seluruh informasi genetik untuk membentuk tumbuhan utuh. Pada medium dan hormon yang sesuai, sel dapat kembali membelah dan membentuk akar, batang, dan daun. Kemampuan ini disebut totipotensi. Diferensiasi justru proses sel menjadi khusus, sedangkan kultur jaringan memanfaatkan kemampuan sel untuk berdediferensiasi."),

("Air dari tanah diserap rambut akar lalu bergerak ke xilem akar. Sebagian air bergerak melalui dinding sel dan ruang antarsel (jalur apoplas). Pada lapisan tertentu, air harus masuk ke dalam sitoplasma sel (jalur simplas) karena dinding selnya mengandung pita Kaspari. Lapisan tersebut dan urutan jaringan yang dilalui air adalah ....",
 ["endodermis; epidermis → korteks → endodermis → perisikel → xilem", "perisikel; epidermis → endodermis → korteks → perisikel → xilem", "korteks; epidermis → perisikel → korteks → endodermis → xilem", "endodermis; epidermis → korteks → perisikel → endodermis → xilem"],
 "Air masuk melalui epidermis (rambut akar), menyeberangi korteks, lalu sampai di endodermis. Dinding sel endodermis memiliki pita Kaspari dari suberin yang kedap air, sehingga air harus melewati membran dan sitoplasma sel endodermis. Dengan cara ini sel dapat menyaring zat yang masuk. Setelah itu air melewati perisikel dan masuk ke xilem. Perisikel terletak di dalam endodermis, bukan di luarnya."),

("Seorang siswa menanam potongan jaringan tembakau pada empat medium kultur dengan kadar hormon berbeda.\nMedium 1: auksin 2,0 mg/L, sitokinin 0,2 mg/L\nMedium 2: auksin 0,2 mg/L, sitokinin 2,0 mg/L\nMedium 3: auksin 1,0 mg/L, sitokinin 1,0 mg/L\nMedium 4: tanpa auksin dan sitokinin\nMedium yang paling tepat untuk merangsang pembentukan akar adalah ....",
 ["medium 1", "medium 2", "medium 3", "medium 4"],
 "Arah pertumbuhan jaringan dalam kultur ditentukan oleh perbandingan auksin dan sitokinin. Perbandingan auksin terhadap sitokinin yang tinggi merangsang pembentukan akar, perbandingan yang rendah (sitokinin lebih banyak) merangsang pembentukan tunas, dan perbandingan seimbang cenderung menghasilkan kalus. Medium 1 memiliki auksin 10 kali sitokinin, sehingga paling tepat untuk akar."),

("Daun teratai mengapung di permukaan air dan memiliki stomata hampir seluruhnya di permukaan atas daun, berbeda dengan kebanyakan tumbuhan darat yang stomatanya lebih banyak di permukaan bawah. Penjelasan yang paling tepat adalah ....",
 ["Permukaan bawah daun menempel pada air, jadi pertukaran gas dengan udara hanya mungkin di permukaan atas", "Teratai perlu mengurangi penguapan sehingga stomata ditempatkan di permukaan atas yang terkena cahaya", "Stomata di permukaan atas membantu teratai menyerap air hujan dan embun dari udara secara langsung ke daun", "Permukaan atas teratai lebih teduh sehingga stomata lebih aman dari cahaya"],
 "Permukaan bawah daun teratai bersentuhan dengan air, sehingga stomata di sana tidak dapat bertukar gas dengan udara. Stomata di permukaan atas memungkinkan CO₂ masuk dan O₂ serta uap air keluar. Teratai tidak kekurangan air sehingga tidak perlu menekan penguapan; tumbuhan darat menempatkan stomata di bawah justru untuk mengurangi penguapan."),

("Seorang siswa mengamati sayatan epidermis bawah daun dengan mikroskop. Diameter bidang pandang adalah 0,5 mm dan di dalamnya terhitung 40 stomata. Kerapatan stomata daun tersebut adalah sekitar ....",
 ["204 stomata per mm²", "51 stomata per mm²", "80 stomata per mm²", "160 stomata per mm²"],
 "Luas bidang pandang = π r² dengan r = 0,25 mm, yaitu 3,14 × 0,0625 ≈ 0,196 mm². Kerapatan = 40 ÷ 0,196 ≈ 204 stomata per mm². Nilai 51 diperoleh jika diameter dipakai sebagai jari-jari, 80 jika jumlah stomata dibagi diameter, dan 160 jika luas dihitung sebagai diameter kuadrat tanpa π."),

("Grafik berikut menunjukkan lebar lingkaran tahun sebuah pohon dari daerah dengan musim hujan dan kemarau yang jelas, setiap tahun membentuk satu lingkaran. Tahun-tahun yang kemungkinan besar mengalami kemarau panjang dan alasannya adalah ....",
 ["2015 dan 2019, karena kekurangan air membuat kambium membentuk lebih sedikit sel xilem", "2012 dan 2017, karena lingkaran yang lebar menunjukkan sel xilem membesar saat kemarau", "2015 dan 2019, karena floem berhenti mengangkut air sehingga xilem tidak terbentuk", "2012 dan 2017, karena kambium paling aktif saat kemarau"],
 "Lebar lingkaran tahun menunjukkan banyaknya xilem yang dibentuk kambium dalam setahun. Saat air cukup, kambium aktif membentuk banyak sel berukuran besar sehingga lingkarannya lebar. Pada tahun 2015 dan 2019 lingkarannya sangat sempit, menunjukkan pertumbuhan terhambat karena kekeringan. Floem tidak mengangkut air, dan kambium justru kurang aktif saat kemarau."),

("Akar cabang tumbuh dari bagian dalam akar utama lalu menembus korteks dan epidermis keluar. Jaringan asal akar cabang tersebut adalah ....",
 ["perisikel", "epidermis", "korteks", "endodermis"],
 "Akar cabang dibentuk oleh sel-sel perisikel (perikambium), lapisan paling luar silinder pusat yang tetap mampu membelah. Karena berasal dari dalam (endogen), akar cabang harus menembus endodermis, korteks, dan epidermis untuk keluar. Epidermis akar hanya membentuk rambut akar, sedangkan korteks berfungsi sebagai tempat penyimpanan dan jalur air."),

("Peneliti mengukur kadar ion K⁺ di dalam sel penjaga dan lebar celah stomata pada daun yang disinari cahaya terang.\nTanpa perlakuan: K⁺ tinggi, celah 8 µm\nDiberi hormon asam absisat (ABA): K⁺ rendah, celah 1 µm\nTumbuhan yang kekeringan diketahui menghasilkan ABA dalam jumlah besar. Penjelasan yang paling tepat adalah ....",
 ["ABA membuat K⁺ keluar dari sel penjaga, air ikut keluar, sel mengendur, dan stomata menutup sehingga air dihemat", "ABA menyebabkan K⁺ keluar sehingga air masuk ke sel penjaga, sel menggembung, dan stomata menutup", "ABA menebalkan dinding sel penjaga sehingga celah stomata tertutup walaupun sel penjaga tetap turgid dan K⁺ tetap tinggi", "ABA menghentikan fotosintesis di sel penjaga sehingga ion K⁺ terurai, air menguap, dan stomata menutup"],
 "Dengan ABA, K⁺ di sel penjaga turun. Berkurangnya zat terlarut menaikkan potensial air sel penjaga, sehingga air keluar secara osmosis, sel kehilangan turgor, dan celah menutup. Bagi tumbuhan yang kekeringan, penutupan stomata mengurangi penguapan. Air bergerak menuju tempat yang kadar zat terlarutnya lebih tinggi, jadi air tidak mungkin masuk ketika K⁺ keluar, dan ion K⁺ tidak dapat terurai."),

("Sebuah ranting berdaun dipasang pada potometer. Pergeseran gelembung udara di dalam pipa kapiler diukur pada dua kondisi: I tanpa angin dan II diberi angin dari kipas, seperti grafik berikut. Diameter dalam pipa kapiler 1,0 mm. Laju penyerapan air ranting pada kondisi II adalah sekitar ....",
 ["3,5 mm³/menit", "14,1 mm³/menit", "4,5 mm³/menit", "1,6 mm³/menit"],
 "Dari grafik, gelembung pada kondisi II bergeser 45 mm dalam 10 menit, yaitu 4,5 mm/menit. Volume air = luas penampang × panjang = π × (0,5 mm)² × 4,5 mm/menit ≈ 3,5 mm³/menit. Nilai 14,1 diperoleh jika diameter dipakai sebagai jari-jari, 4,5 jika lupa mengalikan luas penampang, dan 1,6 adalah laju kondisi I. Angin menyingkirkan uap air di sekitar daun sehingga penguapan dan penyerapan air meningkat."),

("Sebuah perkebunan pisang seluas ratusan hektare ditanami bibit hasil kultur jaringan yang berasal dari satu tanaman induk unggul. Beberapa tahun kemudian jamur Fusarium menyerang dan hampir seluruh tanaman layu dan mati dalam waktu singkat. Penjelasan yang paling tepat adalah ....",
 ["Seluruh tanaman identik secara genetik sehingga tidak ada individu yang memiliki ketahanan berbeda terhadap jamur", "Kultur jaringan menghasilkan tanaman tanpa jaringan pengangkut yang sempurna sehingga mudah layu saat diserang", "Hormon dari medium kultur tersisa di dalam jaringan tanaman dan memicu pertumbuhan jamur Fusarium", "Tanaman hasil kultur jaringan tidak dapat berfotosintesis dengan baik sehingga tumbuh lemah dan mudah sakit"],
 "Kultur jaringan menghasilkan klon yang sifat genetiknya sama dengan induknya. Keseragaman ini menguntungkan untuk mutu panen, tetapi menjadi kelemahan karena jika satu tanaman rentan terhadap penyakit, semua tanaman sama rentannya. Pada populasi yang beragam secara genetik, biasanya ada sebagian individu yang tahan. Tanaman hasil kultur jaringan tetap memiliki jaringan pengangkut dan dapat berfotosintesis normal."),
]

bangun("14a", "Jaringan dan Organ Tumbuhan", S, pola_ke=2, gambar={
    11: "Diagram batang lebar lingkaran tahun dari 2010 sampai 2021, sebagian besar sekitar 4 mm, tetapi tahun 2015 sekitar 1,6 mm dan 2019 sekitar 1,9 mm",
    14: "Grafik jarak pergeseran gelembung potometer terhadap waktu: garis I mencapai 20 mm dan garis II mencapai 45 mm pada menit ke-10"})
