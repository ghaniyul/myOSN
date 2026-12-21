# -*- coding: utf-8 -*-
from bangun_g6 import bangun

S = [
("Di sebuah kolam terdapat ikan mujair, ikan nila, ganggang, katak, berbagai bakteri, air, lumpur, dan cahaya matahari. Kelompok berikut yang merupakan satu komunitas adalah ....",
 ["semua mujair, nila, ganggang, katak, dan bakteri di kolam itu", "semua ikan mujair di kolam itu", "semua makhluk hidup beserta air, lumpur, dan cahaya di kolam itu", "seekor katak beserta tempat hidup dan semua makanannya di kolam itu"],
 "Komunitas adalah kumpulan berbagai populasi makhluk hidup yang hidup bersama di suatu tempat, tanpa komponen abiotik. Semua ikan mujair saja adalah satu populasi. Jika komponen abiotik seperti air, lumpur, dan cahaya ikut dihitung, satuan itu sudah menjadi ekosistem."),

("Dua jenis burung, X dan Y, hidup di sawah yang sama. Burung X mencari ikan kecil dan katak di petak berair, sedangkan burung Y memakan biji-bijian di pematang. Pernyataan yang tepat adalah ....",
 ["habitat kedua burung sama, tetapi relungnya berbeda", "relung kedua burung sama, tetapi habitatnya berbeda", "habitat dan relung kedua burung sama", "habitat dan relung kedua burung berbeda"],
 "Habitat adalah tempat hidup, sedangkan relung adalah peran dan cara hidup organisme, termasuk jenis makanannya. Kedua burung tinggal di sawah yang sama sehingga habitatnya sama, tetapi makanannya berbeda sehingga relungnya berbeda. Perbedaan relung ini mengurangi persaingan di antara keduanya."),

("Pasangan contoh interaksi dan jenis simbiosisnya yang benar adalah ....",
 ["anggrek yang menempel pada batang pohon: komensalisme", "benalu yang tumbuh pada pohon mangga: mutualisme", "lebah yang mengisap nektar bunga: parasitisme", "cacing pita yang hidup di usus manusia: komensalisme"],
 "Anggrek menempel untuk memperoleh cahaya, sedangkan pohon tidak dirugikan karena anggrek berfotosintesis sendiri, jadi termasuk komensalisme. Benalu mengambil air dan mineral dari inangnya sehingga termasuk parasitisme. Lebah dan bunga saling menguntungkan (mutualisme), sedangkan cacing pita merugikan manusia (parasitisme)."),

("Pada suatu rantai makanan padi → belalang → katak → ular, energi yang tersimpan pada padi adalah 20.000 kkal. Jika hanya sekitar 10% energi berpindah ke setiap tingkat trofik berikutnya, energi yang diperoleh ular adalah ....",
 ["20 kkal", "200 kkal", "2.000 kkal", "2 kkal"],
 "Energi berkurang menjadi 10% setiap berpindah satu tingkat: belalang 2.000 kkal, katak 200 kkal, dan ular 20 kkal. Sisanya hilang terutama sebagai panas dari respirasi dan zat yang tidak dicerna. Nilai 200 kkal adalah energi katak, bukan ular."),

("Petani menanam kedelai secara bergiliran dengan jagung karena akar kedelai membantu menyuburkan tanah. Peran bakteri Rhizobium pada bintil akar kedelai adalah ....",
 ["mengikat gas N₂ dari udara menjadi amonia yang dapat digunakan tumbuhan", "mengubah nitrat di dalam tanah menjadi gas N₂ yang dilepas ke udara", "mengubah nitrit menjadi nitrat yang dapat diserap akar tumbuhan", "menguraikan protein dari bangkai dan sisa tumbuhan menjadi amonia"],
 "Rhizobium bersimbiosis dengan tumbuhan polong dan mengikat (memfiksasi) gas nitrogen dari udara menjadi amonia, sehingga kandungan nitrogen tanah bertambah. Mengubah nitrat menjadi N₂ adalah denitrifikasi, mengubah nitrit menjadi nitrat dilakukan Nitrobacter, dan penguraian protein menjadi amonia adalah amonifikasi oleh pengurai."),

("Aliran lava dari sebuah gunung api membeku menjadi hamparan batuan gundul tanpa tanah dan tanpa kehidupan. Organisme perintis yang umumnya pertama kali tumbuh langsung di permukaan batuan seperti itu dan perannya adalah ....",
 ["lumut kerak, yang melapukkan batuan sehingga terbentuk tanah tipis", "pohon besar, yang menaungi batuan sehingga lumut dapat tumbuh", "rumput, yang langsung menutupi batuan dengan akar yang dalam", "jamur pengurai, yang menguraikan sisa hutan lama menjadi tanah"],
 "Pada suksesi primer, perintis harus mampu hidup di batuan gundul. Lumut kerak (liken), simbiosis jamur dan alga, menghasilkan asam yang melapukkan batuan, lalu sisa tubuhnya bercampur dengan pecahan batu membentuk tanah tipis. Tanah ini kemudian memungkinkan lumut, paku-pakuan, dan rumput tumbuh. Pohon besar muncul jauh belakangan, dan pada suksesi primer tidak ada sisa hutan lama. Pada abu vulkanik yang lebih gembur, sianobakteri juga dapat menjadi perintis, seperti yang ditemukan di Krakatau tiga tahun setelah letusan 1883."),

("Perhatikan jaring makanan di sawah berikut. Organisme yang menempati lebih dari satu tingkat trofik adalah ....",
 ["burung pipit, ular, dan elang", "tikus, belalang, dan katak", "katak dan ular", "elang saja"],
 "Burung pipit memakan padi (konsumen I) dan belalang (konsumen II). Ular memakan tikus (konsumen II) dan katak (konsumen III). Elang memakan tikus, burung pipit, dan ular sehingga dapat menjadi konsumen II, III, atau IV. Tikus dan belalang hanya memakan padi, sedangkan katak hanya memakan belalang, sehingga masing-masing hanya menempati satu tingkat trofik."),

("Di lautan, biomassa fitoplankton pada suatu saat dapat lebih kecil daripada biomassa zooplankton yang memakannya, sehingga piramida biomassanya terbalik. Namun, piramida energinya selalu tegak. Penjelasan yang tepat adalah ....",
 ["fitoplankton cepat berbiak dan cepat dimakan, jadi biomassanya sesaat kecil walau energi yang dihasilkannya per tahun besar", "zooplankton juga mampu berfotosintesis sehingga menghasilkan energi sendiri dan tidak bergantung pada fitoplankton", "energi di lautan berpindah dari zooplankton ke fitoplankton melalui penguraian sisa tubuh zooplankton", "fitoplankton menyimpan dan menghasilkan energi lebih sedikit daripada zooplankton sepanjang tahun"],
 "Piramida biomassa diukur pada satu waktu, sedangkan piramida energi mengukur energi yang mengalir per satuan waktu. Fitoplankton bereproduksi sangat cepat dan segera dimakan, sehingga jumlahnya sesaat kecil, tetapi total energi yang dihasilkannya dalam setahun tetap lebih besar daripada yang diterima zooplankton. Energi selalu berkurang dari tingkat trofik bawah ke atas, sehingga piramida energi tidak pernah terbalik."),

("Grafik berikut menunjukkan perubahan jumlah dua populasi, P dan Q, yang memiliki hubungan pemangsa dan mangsa di suatu wilayah. Populasi yang berperan sebagai pemangsa dan alasannya adalah ....",
 ["Q, karena puncak populasinya selalu muncul sesudah puncak P", "P, karena jumlah individunya selalu lebih banyak daripada Q", "P, karena puncak populasinya terjadi lebih dulu daripada Q", "Q, karena populasinya naik dan turun tepat bersamaan dengan P"],
 "Ketika mangsa melimpah, pemangsa mendapat banyak makanan sehingga jumlahnya naik, tetapi kenaikan itu memerlukan waktu untuk berkembang biak. Karena itu puncak populasi pemangsa tertinggal dari puncak mangsa, seperti Q terhadap P. Pada grafik, Q tidak naik turun bersamaan dengan P. Jumlah P yang lebih besar juga sesuai dengan mangsa, tetapi urutan puncaklah yang menjadi bukti hubungan sebab akibat."),

("Sebuah hutan menghasilkan produktivitas primer kotor 20.000 kkal/m²/tahun. Tumbuhan menggunakan 12.000 kkal/m²/tahun untuk respirasinya sendiri. Jika herbivora memakan dan menyimpan 10% dari produktivitas primer bersih, energi yang diperoleh herbivora adalah ....",
 ["800 kkal/m²/tahun", "2.000 kkal/m²/tahun", "1.200 kkal/m²/tahun", "8.000 kkal/m²/tahun"],
 "Produktivitas primer bersih = produktivitas kotor − respirasi tumbuhan = 20.000 − 12.000 = 8.000 kkal/m²/tahun. Energi untuk herbivora = 10% × 8.000 = 800 kkal/m²/tahun. Jawaban 2.000 diperoleh jika 10% diambil dari produktivitas kotor, padahal energi yang dipakai tumbuhan untuk respirasi tidak tersedia bagi herbivora."),

("Perhatikan proses berikut.\n(1) Fotosintesis tumbuhan hijau\n(2) Respirasi makhluk hidup\n(3) Pembakaran bahan bakar fosil\n(4) Pembentukan cangkang kapur hewan laut\nProses yang melepaskan CO₂ ke atmosfer adalah ....",
 ["(2) dan (3)", "(1) dan (2)", "(1) dan (4)", "(3) dan (4)"],
 "Respirasi memecah glukosa dan melepaskan CO₂, sedangkan pembakaran bahan bakar fosil mengoksidasi karbon yang tersimpan jutaan tahun menjadi CO₂. Fotosintesis justru mengambil CO₂ dari udara, dan pembentukan cangkang kalsium karbonat menyimpan karbon dalam bentuk padat, bukan melepaskannya."),

("Gause memelihara Paramecium aurelia dan Paramecium caudatum dengan jenis makanan yang sama. Jika dipelihara terpisah, keduanya tumbuh baik. Jika dipelihara bersama dalam satu wadah, P. caudatum akhirnya punah, sedangkan P. aurelia tetap bertahan. Kesimpulan yang paling tepat adalah ....",
 ["Dua spesies dengan relung sama tidak dapat hidup bersama lama karena salah satunya kalah bersaing", "P. aurelia memangsa P. caudatum sehingga P. caudatum punah ketika keduanya disatukan", "P. caudatum tidak dapat hidup dengan jenis makanan tersebut sehingga mati kelaparan", "Kedua spesies bersimbiosis mutualisme ketika dipelihara bersama dalam satu wadah"],
 "Kedua spesies tumbuh baik secara terpisah, jadi makanan dan kondisi wadah cocok bagi keduanya. Saat bersama, keduanya bersaing memperebutkan makanan yang sama (persaingan interspesifik), dan P. aurelia yang lebih efisien menyingkirkan P. caudatum. Ini dikenal sebagai prinsip eksklusi kompetitif. Tidak ada bukti pemangsaan dalam percobaan ini."),

("Dalam suatu ekosistem, efisiensi perpindahan biomassa dari produsen ke herbivora 10%, dari herbivora ke karnivora I 15%, dan dari karnivora I ke karnivora II 20%. Agar karnivora II bertambah biomassanya sebanyak 3 kg, biomassa produsen yang diperlukan adalah ....",
 ["1.000 kg", "300 kg", "100 kg", "2.000 kg"],
 "Hitung mundur dari karnivora II. Karnivora I yang diperlukan = 3 ÷ 0,20 = 15 kg, herbivora = 15 ÷ 0,15 = 100 kg, dan produsen = 100 ÷ 0,10 = 1.000 kg. Dengan kata lain 3 ÷ (0,10 × 0,15 × 0,20) = 1.000 kg. Jawaban 100 kg adalah kebutuhan herbivora, bukan produsen."),

("Untuk memperkirakan jumlah ikan di sebuah danau, peneliti menangkap 60 ikan, menandainya, lalu melepaskannya. Seminggu kemudian peneliti menangkap 50 ikan dan 12 di antaranya bertanda. Belakangan diketahui bahwa 20% ikan yang ditandai kehilangan tandanya sebelum penangkapan kedua, tanpa ada ikan yang mati. Perkiraan jumlah ikan yang lebih tepat adalah ....",
 ["200 ekor", "250 ekor", "300 ekor", "160 ekor"],
 "Dengan metode tangkap-tandai-tangkap ulang, N = (jumlah bertanda di danau × jumlah tangkapan kedua) ÷ jumlah bertanda pada tangkapan kedua. Karena 20% tanda hilang, ikan yang masih bertanda hanya 0,8 × 60 = 48 ekor, sehingga N = 48 × 50 ÷ 12 = 200 ekor. Tanpa koreksi diperoleh 250 ekor, yaitu perkiraan yang terlalu besar karena ikan yang kehilangan tanda dihitung sebagai ikan tak bertanda."),

("Tiga tabung berisi tanah steril yang diberi garam amonium dalam jumlah sama. Setiap tabung diberi perlakuan berbeda yang dirahasiakan: tanpa bakteri; hanya Nitrosomonas; atau Nitrosomonas dan Nitrobacter. Kadar ion nitrogen setelah 2 minggu ditunjukkan pada grafik berikut. Pasangan tabung dan perlakuannya yang benar adalah ....",
 ["Tabung 1 tanpa bakteri, tabung 2 hanya Nitrosomonas, tabung 3 Nitrosomonas dan Nitrobacter", "Tabung 1 hanya Nitrosomonas, tabung 2 tanpa bakteri, tabung 3 Nitrosomonas dan Nitrobacter", "Tabung 1 tanpa bakteri, tabung 2 Nitrosomonas dan Nitrobacter, tabung 3 hanya Nitrosomonas", "Tabung 1 Nitrosomonas dan Nitrobacter, tabung 2 hanya Nitrosomonas, tabung 3 tanpa bakteri"],
 "Nitrosomonas mengubah amonium menjadi nitrit, lalu Nitrobacter mengubah nitrit menjadi nitrat. Pada tabung 1 amonium tetap tinggi, jadi tidak terjadi nitrifikasi (tanpa bakteri). Pada tabung 2 nitrit menumpuk karena tidak ada yang mengubahnya lebih lanjut, jadi hanya ada Nitrosomonas. Pada tabung 3 nitrogen berakhir sebagai nitrat, sehingga kedua bakteri bekerja."),
]

bangun("13a", "Ekosistem", S, pola_ke=0, gambar={
    7: "Jaring makanan sawah: padi dimakan tikus, belalang, dan burung pipit; belalang dimakan burung pipit dan katak; katak dan tikus dimakan ular; tikus, ular, dan burung pipit dimakan elang",
    9: "Grafik jumlah individu populasi P dan Q terhadap waktu selama 40 tahun, keduanya naik turun secara berulang",
    15: "Diagram batang kadar NH₄⁺, NO₂⁻, dan NO₃⁻ setelah 2 minggu: tabung 1 = 40, 1, 1; tabung 2 = 5, 33, 2; tabung 3 = 4, 2, 34 mg/L"})
