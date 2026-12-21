# -*- coding: utf-8 -*-
from bangun_g6 import bangun

S = [
("Seorang siswa mengamati sel di bawah mikroskop. Sel tersebut memiliki dinding sel, inti yang diselubungi membran, dan vakuola sentral yang besar, tetapi tidak memiliki kloroplas. Sel yang paling mungkin diamati adalah ....",
 ["sel epidermis umbi bawang merah", "sel darah merah manusia", "sel bakteri Escherichia coli", "sel palisade pada helai daun bayam"],
 "Dinding sel dan vakuola sentral besar menunjukkan sel tumbuhan, sedangkan inti bermembran menunjukkan sel eukariot. Sel epidermis umbi bawang tidak terkena cahaya sehingga tidak memiliki kloroplas. Sel palisade justru kaya kloroplas, bakteri tidak memiliki inti bermembran, dan sel darah merah manusia tidak berdinding sel."),

("Sel kelenjar ludah menyekresikan enzim amilase dalam jumlah besar. Organel yang paling banyak terdapat pada sel tersebut adalah ....",
 ["retikulum endoplasma kasar dan badan Golgi", "retikulum endoplasma halus dan lisosom", "vakuola kontraktil dan sentriol di dekat inti", "kloroplas dan peroksisom"],
 "Amilase adalah protein yang disekresikan, sehingga sel memerlukan banyak ribosom pada retikulum endoplasma kasar untuk menyintesisnya dan badan Golgi untuk mengemasnya ke dalam vesikel sekresi. Retikulum endoplasma halus berperan dalam sintesis lipid dan detoksifikasi, bukan sintesis protein sekresi."),

("Pada sebuah foto mikroskop, panjang sebuah sel terukur 30 mm. Foto tersebut dibuat dengan perbesaran 1.500 kali. Panjang sel yang sebenarnya adalah ....",
 ["20 µm", "2 µm", "200 µm", "45 µm"],
 "Ukuran sebenarnya = ukuran pada foto ÷ perbesaran = 30 mm ÷ 1.500 = 0,02 mm. Karena 1 mm = 1.000 µm, panjang sel = 0,02 × 1.000 = 20 µm. Kesalahan umum adalah salah mengubah satuan sehingga diperoleh 2 µm atau 200 µm."),

("Struktur berikut yang dimiliki oleh sel prokariot maupun sel eukariot adalah ....",
 ["ribosom", "mitokondria", "membran inti", "retikulum endoplasma"],
 "Semua sel memerlukan ribosom untuk menyintesis protein, sehingga ribosom dimiliki prokariot dan eukariot (ukurannya berbeda: 70S pada prokariot, 80S di sitoplasma eukariot). Mitokondria, membran inti, dan retikulum endoplasma adalah organel bermembran yang hanya dimiliki sel eukariot."),

("Potongan daun Rhoeo discolor direndam dalam larutan garam pekat selama 15 menit lalu diamati di bawah mikroskop. Keadaan sel yang paling mungkin terlihat adalah ....",
 ["sitoplasma dan membran sel mengerut menjauhi dinding sel", "sel menggembung lalu pecah", "dinding sel mengerut bersama membran sel hingga sel mengecil merata", "sel tidak berubah karena dinding sel tidak dapat dilalui air"],
 "Larutan garam pekat bersifat hipertonik, sehingga air keluar dari vakuola dan sitoplasma secara osmosis. Membran sel ikut mengerut dan terlepas dari dinding sel yang kaku; peristiwa ini disebut plasmolisis. Sel tumbuhan tidak pecah, dan dinding sel bersifat permeabel terhadap air sehingga air tetap dapat keluar."),

("Dua sel dianggap berbentuk kubus dengan panjang rusuk 2 µm dan 4 µm. Perbandingan luas permukaan terhadap volume kedua sel berturut-turut dan kesimpulan yang tepat adalah ....",
 ["3 µm⁻¹ dan 1,5 µm⁻¹; sel yang lebih kecil lebih efisien bertukar zat dengan lingkungannya", "1,5 µm⁻¹ dan 3 µm⁻¹; sel yang lebih besar lebih efisien bertukar zat dengan lingkungannya", "3 µm⁻¹ dan 1,5 µm⁻¹; sel yang lebih besar lebih efisien bertukar zat dengan lingkungannya", "6 µm⁻¹ dan 6 µm⁻¹; ukuran sel tidak memengaruhi efisiensi pertukaran zat"],
 "Luas permukaan kubus = 6s² dan volumenya s³, sehingga rasionya 6/s: untuk s = 2 µm diperoleh 3 µm⁻¹, untuk s = 4 µm diperoleh 1,5 µm⁻¹. Ketika sel membesar, volume naik lebih cepat daripada luas permukaan, sehingga setiap bagian volume dilayani permukaan yang lebih sempit. Karena itu sel kecil lebih efisien bertukar zat, dan inilah alasan sel umumnya berukuran kecil."),

("Potongan kentang yang sama ukurannya direndam dalam larutan sukrosa berbagai konsentrasi selama 24 jam, lalu perubahan massanya dicatat seperti grafik berikut. Konsentrasi larutan sukrosa yang setara (isotonik) dengan cairan sel kentang adalah sekitar ....",
 ["0,28 M", "0,0 M", "0,20 M", "0,60 M"],
 "Pada larutan isotonik tidak terjadi perpindahan air neto sehingga massa tidak berubah. Garis grafik memotong sumbu nol di antara 0,2 M (+4%) dan 0,4 M (−6%). Dengan interpolasi, perubahan dari +4 ke −6 terjadi sepanjang 0,2 M, jadi titik nol berada pada 0,2 + 0,2 × 4/10 = 0,28 M. Pada 0,0 M massa justru naik paling banyak karena larutannya paling hipotonik."),

("Sel hewan diberi sianida yang menghentikan pembentukan ATP di mitokondria. Proses transpor yang paling cepat terganggu adalah ....",
 ["pemompaan ion Na⁺ keluar sel dan ion K⁺ masuk sel melawan gradien konsentrasi", "difusi oksigen dari cairan di luar sel menuju mitokondria di dalam sel", "osmosis air melalui membran sel dan protein saluran air (akuaporin)", "masuknya glukosa melalui protein pembawa menuruni gradien konsentrasi"],
 "Pompa natrium-kalium adalah transpor aktif yang memerlukan ATP untuk memindahkan 3 Na⁺ keluar dan 2 K⁺ masuk melawan gradien konsentrasinya. Tanpa ATP, pompa berhenti. Difusi oksigen, osmosis, dan difusi terfasilitasi glukosa adalah transpor pasif yang berlangsung menuruni gradien tanpa ATP."),

("Dalam sebuah percobaan, sel pankreas diberi asam amino berlabel radioaktif selama beberapa menit, lalu letak radioaktivitas dilacak dari waktu ke waktu. Urutan tempat munculnya radioaktivitas yang benar adalah ....",
 ["retikulum endoplasma kasar → badan Golgi → vesikel sekresi → luar sel", "badan Golgi → retikulum endoplasma kasar → lisosom → luar sel", "inti sel → retikulum endoplasma halus → badan Golgi → luar sel", "retikulum endoplasma kasar → vesikel sekresi → badan Golgi → mitokondria"],
 "Asam amino dirangkai menjadi protein oleh ribosom yang menempel pada retikulum endoplasma kasar. Protein lalu dikirim dengan vesikel ke badan Golgi untuk dimodifikasi dan dikemas, kemudian vesikel sekresi menyatu dengan membran dan melepaskan isinya ke luar sel (eksositosis). Inti sel tidak menyintesis protein, dan protein sekresi tidak menuju mitokondria."),

("Sel darah merah manusia dan sel daun Elodea masing-masing dimasukkan ke dalam akuades. Setelah beberapa menit, keadaan yang paling mungkin terjadi adalah ....",
 ["sel darah merah pecah, sedangkan sel Elodea menjadi tegang (turgor) tetapi tidak pecah", "kedua sel menggembung lalu pecah karena air terus masuk tanpa henti", "sel darah merah mengerut, sedangkan sel Elodea mengalami plasmolisis", "kedua sel tidak berubah karena akuades tidak mengandung zat terlarut yang dapat berdifusi ke dalam sel"],
 "Akuades hipotonik terhadap kedua sel, sehingga air masuk secara osmosis. Sel darah merah tidak berdinding sel, maka sel menggembung hingga pecah (hemolisis). Sel Elodea memiliki dinding sel yang kaku; dinding menahan tekanan turgor sehingga sel menjadi tegang tetapi tidak pecah. Plasmolisis dan pengerutan terjadi pada larutan hipertonik."),

("Diameter bidang pandang mikroskop dengan lensa objektif 10× adalah 1,8 mm. Sederet sel epidermis yang tersusun memanjang tepat memenuhi diameter bidang pandang tersebut berjumlah 12 sel. Jika lensa objektif diganti 40× (lensa okuler sama), panjang satu sel dan jumlah sel yang memenuhi diameter bidang pandang baru adalah ....",
 ["150 µm; 3 sel", "150 µm; 48 sel", "15 µm; 3 sel", "600 µm; 12 sel"],
 "Panjang satu sel = 1,8 mm ÷ 12 = 0,15 mm = 150 µm. Perbesaran objektif naik 4 kali, sehingga diameter bidang pandang menjadi 1,8 ÷ 4 = 0,45 mm, dan sel yang muat sepanjang diameter = 0,45 mm ÷ 0,15 mm = 3 sel. Ukuran sel yang sebenarnya tidak berubah; yang berkurang adalah luas daerah yang terlihat, jadi 48 sel adalah kekeliruan arah."),

("Sel hati orang yang sering minum alkohol dalam jumlah besar diketahui memiliki organel tertentu yang jumlahnya meningkat tajam untuk menetralkan racun. Organel tersebut adalah ....",
 ["retikulum endoplasma halus", "retikulum endoplasma kasar", "badan Golgi", "sentriol"],
 "Retikulum endoplasma halus mengandung enzim yang mendetoksifikasi obat dan alkohol, sehingga jumlahnya bertambah pada sel hati yang sering terpapar zat tersebut. Retikulum endoplasma kasar terutama menyintesis protein, badan Golgi mengemas dan memodifikasi zat, sedangkan sentriol berperan dalam pembelahan sel hewan."),

("Sebuah sel tumbuhan memiliki potensial zat terlarut ψs = −0,9 MPa dan potensial tekanan ψp = +0,3 MPa. Sel itu dimasukkan ke dalam larutan sukrosa 0,3 M pada suhu 27 °C. Gunakan ψs larutan = −iCRT dengan i = 1, R = 0,00831 L·MPa/(mol·K), dan anggap ψp larutan = 0. Yang terjadi segera setelah sel dimasukkan adalah ....",
 ["air keluar dari sel karena ψ sel (−0,6 MPa) lebih tinggi daripada ψ larutan (sekitar −0,75 MPa)", "air masuk ke sel karena ψ sel (−0,6 MPa) lebih rendah daripada ψ larutan", "tidak ada perpindahan air neto karena ψ sel sama besar dengan ψ larutan, yaitu sekitar −0,6 MPa", "air masuk ke sel karena ψs sel (−0,9 MPa) lebih rendah daripada ψ larutan (sekitar −0,75 MPa)"],
 "ψ sel = ψs + ψp = −0,9 + 0,3 = −0,6 MPa. ψ larutan = −1 × 0,3 × 0,00831 × 300 ≈ −0,75 MPa. Air bergerak dari ψ tinggi ke ψ rendah, yaitu dari sel (−0,6) ke larutan (−0,75), sehingga air keluar dari sel. Kesalahan umum adalah hanya membandingkan ψs sel dengan larutan dan melupakan tekanan turgor."),

("Grafik berikut menunjukkan laju masuknya zat X dan zat Y ke dalam sel pada berbagai konsentrasi di luar sel. Ketika sel diberi racun yang menghentikan pembentukan ATP, laju masuk kedua zat tidak berubah. Jenis transpor zat X dan zat Y berturut-turut adalah ....",
 ["X difusi terfasilitasi, Y difusi sederhana", "X transpor aktif, Y difusi sederhana", "X difusi sederhana, Y difusi terfasilitasi", "X transpor aktif, Y difusi terfasilitasi"],
 "Laju zat X mendatar pada konsentrasi tinggi, artinya zat X memerlukan protein pembawa yang jumlahnya terbatas dan menjadi jenuh. Laju zat Y naik lurus sebanding konsentrasi, ciri difusi sederhana melalui lapisan lipid. Racun penghenti ATP tidak berpengaruh, sehingga keduanya transpor pasif dan zat X bukan transpor aktif walaupun grafiknya juga mendatar."),

("Tiga kubus agar berisi indikator dengan panjang rusuk 1 cm, 2 cm, dan 3 cm direndam dalam larutan NaOH. Indikator berubah warna di bagian agar yang dicapai NaOH. Setelah 10 menit, NaOH meresap sedalam 0,5 cm dari setiap permukaan kubus. Persentase volume kubus 3 cm yang telah berubah warna adalah sekitar ....",
 ["70%", "33%", "50%", "88%"],
 "Bagian yang belum terkena NaOH pada kubus 3 cm adalah kubus di tengah dengan rusuk 3 − 2 × 0,5 = 2 cm, bervolume 8 cm³ dari total 27 cm³. Bagian yang berubah warna = (27 − 8) ÷ 27 × 100% ≈ 70%. Nilai 88% (87,5%) adalah hasil untuk kubus 2 cm. Percobaan ini menunjukkan bahwa makin besar sel, makin kecil bagian volume yang cepat dicapai zat dari luar."),
]

bangun("12a", "Sel", S, pola_ke=2, gambar={
    7: "Grafik perubahan massa potongan kentang terhadap konsentrasi sukrosa 0 sampai 1,0 M dengan nilai +16, +4, −6, −13, −17, dan −19 persen",
    14: "Grafik laju masuk zat X yang melengkung lalu mendatar dan zat Y yang naik lurus terhadap konsentrasi zat di luar sel"})
