# -*- coding: utf-8 -*-
from bangun_g6 import bangun

S = [
("Seorang penyelam menemukan hewan laut bertubuh lunak berbentuk payung. Tubuhnya bersimetri radial, tersusun atas dua lapisan sel, dan tentakelnya dapat menyengat mangsa. Saluran pencernaannya berupa rongga dengan satu lubang yang berfungsi sebagai mulut sekaligus anus. Hewan tersebut termasuk filum ....",
 ["Cnidaria", "Porifera", "Platyhelminthes", "Echinodermata"],
 "Simetri radial, tubuh diploblastik, sel penyengat (knidosit), dan rongga gastrovaskular berlubang satu adalah ciri Cnidaria, misalnya ubur-ubur. Porifera tidak memiliki jaringan sejati dan tidak bertentakel penyengat. Echinodermata juga tampak radial, tetapi tubuhnya triploblastik dan berkulit duri."),

("Pada spons tipe askon, air yang membawa makanan mengalir melalui bagian tubuh dengan urutan ....",
 ["ostium → spongosol → oskulum", "oskulum → spongosol → ostium", "ostium → oskulum → spongosol", "spongosol → ostium → oskulum"],
 "Air masuk melalui pori-pori kecil (ostium) di dinding tubuh, menuju rongga tubuh (spongosol) yang dilapisi koanosit, lalu keluar lewat lubang besar di puncak tubuh (oskulum). Oskulum adalah lubang keluar, bukan lubang masuk, sehingga urutan yang diawali oskulum keliru."),

("Pasangan hewan dan tipe rongga tubuhnya yang benar adalah ....",
 ["Ascaris (cacing gelang): pseudoselomata", "Planaria (cacing pipih): pseudoselomata", "Lumbricus (cacing tanah): aselomata", "Hydra (hewan berongga): selomata"],
 "Cacing gelang (Ascaris) memiliki rongga semu karena rongganya tidak seluruhnya dilapisi mesoderm. Planaria adalah aselomata karena ruang di antara saluran pencernaan dan dinding tubuh terisi jaringan. Cacing tanah adalah selomata, sedangkan Hydra diploblastik sehingga tidak memiliki selom."),

("Seseorang diketahui memiliki cacing pita Taenia solium dewasa di dalam ususnya. Cara yang paling mungkin menyebabkan orang tersebut terinfeksi adalah ....",
 ["memakan daging babi kurang matang yang mengandung sistiserkus", "larva cacing menembus kulit kaki saat berjalan tanpa alas kaki", "digigit nyamuk yang membawa larva cacing", "meminum air yang mengandung serkaria dari siput air"],
 "Cacing pita babi dewasa berkembang di usus manusia setelah orang memakan daging babi mentah atau kurang matang yang berisi larva sistiserkus. Larva yang menembus kulit adalah cara masuk cacing tambang, sedangkan nyamuk menularkan cacing filaria. Serkaria dari siput terkait dengan cacing trematoda, bukan cacing pita."),

("Seekor hewan memiliki tubuh yang terbagi menjadi sefalotoraks dan abdomen, empat pasang kaki beruas, tidak memiliki antena, dan bernapas dengan paru-paru buku. Hewan tersebut termasuk kelas ....",
 ["Arachnida", "Insecta", "Crustacea", "Myriapoda"],
 "Empat pasang kaki, tubuh dua bagian (sefalotoraks dan abdomen), dan tidak berantena adalah ciri Arachnida, misalnya laba-laba dan kalajengking. Insecta berkaki tiga pasang dan memiliki sepasang antena. Crustacea memiliki dua pasang antena, sedangkan Myriapoda berkaki sangat banyak."),

("Bintang laut dapat merayap di dasar laut dan menempel kuat pada cangkang kerang yang akan dimakannya. Struktur yang berperan dalam kedua kegiatan tersebut adalah ....",
 ["kaki tabung yang digerakkan oleh sistem pembuluh air (ambulakral)", "parapodia berotot yang dilengkapi banyak rambut kitin di setiap sisi tubuh", "tentakel di sekitar mulut yang memiliki banyak sel penyengat", "seta kaku yang tertanam pada setiap segmen tubuh bagian bawah"],
 "Bintang laut memiliki sistem ambulakral: air dipompa ke kaki tabung sehingga kaki memanjang, lalu ujungnya melekat seperti alat isap. Parapodia dan seta adalah alat gerak Annelida, sedangkan tentakel bersel penyengat dimiliki Cnidaria."),

("Perhatikan tabel ciri empat hewan K, L, M, dan N berikut.\nHewan yang berturut-turut termasuk filum Platyhelminthes dan Annelida adalah ....",
 ["L dan N", "M dan N", "K dan L", "L dan M"],
 "L bersimetri bilateral, triploblastik, tidak memiliki rongga tubuh, pipih, dan pencernaannya berlubang satu, sehingga termasuk Platyhelminthes. N memiliki selom, tubuh bersegmen, klitelum, dan seta, yaitu ciri Annelida. M adalah Nemathelminthes karena berongga semu, sedangkan K adalah Cnidaria."),

("Perhatikan pernyataan tentang daur hidup ubur-ubur Aurelia berikut.\n(1) Medusa dewasa menghasilkan sel telur dan sperma.\n(2) Larva planula tumbuh langsung menjadi medusa dewasa.\n(3) Polip membentuk efira melalui strobilasi.\n(4) Zigot berkembang menjadi polip tanpa melalui tahap larva.\nPernyataan yang benar adalah ....",
 ["(1) dan (3)", "(1) dan (2)", "(2) dan (4)", "(3) dan (4)"],
 "Medusa adalah fase seksual yang menghasilkan gamet. Zigot berkembang menjadi larva planula, planula menempel dan tumbuh menjadi polip (skifistoma), lalu polip membelah melintang (strobilasi) menghasilkan efira yang tumbuh menjadi medusa. Jadi planula tidak langsung menjadi medusa, dan zigot tetap melalui tahap larva."),

("Daur hidup cacing hati Fasciola hepatica: telur → mirasidium → sporokista → redia → serkaria → metaserkaria → cacing dewasa. Siput air Lymnaea adalah inang perantaranya. Jika semua siput Lymnaea di suatu daerah dimusnahkan, tahap paling awal yang tidak akan terbentuk adalah ....",
 ["sporokista", "mirasidium", "metaserkaria", "telur"],
 "Telur menetas di air menjadi mirasidium tanpa memerlukan siput. Mirasidium harus masuk ke tubuh siput untuk berubah menjadi sporokista, lalu redia dan serkaria. Tanpa siput, sporokista adalah tahap pertama yang gagal terbentuk. Metaserkaria juga tidak akan terbentuk, tetapi tahap itu muncul jauh lebih belakang."),

("Perhatikan pernyataan tentang cumi-cumi (kelas Cephalopoda) berikut.\n(1) Sistem peredaran darahnya tertutup.\n(2) Cangkangnya tereduksi dan terdapat di dalam tubuh.\n(3) Bernapas dengan paru-paru yang terbentuk dari rongga mantel.\n(4) Kakinya termodifikasi menjadi lengan dan tentakel di sekitar kepala.\nPernyataan yang benar adalah ....",
 ["(1), (2), dan (4)", "(1), (2), dan (3)", "(2), (3), dan (4)", "(1), (3), dan (4)"],
 "Cumi-cumi adalah moluska yang aktif berenang, sehingga memiliki peredaran darah tertutup, cangkang dalam yang tipis (pen), serta kaki yang berubah menjadi lengan dan tentakel di kepala. Cumi-cumi bernapas dengan insang di dalam rongga mantel. Paru-paru dari rongga mantel dimiliki siput darat (Gastropoda)."),

("Kelompok serangga berikut yang semuanya mengalami metamorfosis sempurna (telur, larva, pupa, imago) adalah ....",
 ["nyamuk, kupu-kupu, dan kumbang", "belalang, kecoak, dan jangkrik", "capung, nyamuk, dan kecoak", "kupu-kupu, belalang, dan lalat"],
 "Nyamuk, kupu-kupu, kumbang, dan lalat melalui tahap pupa sehingga metamorfosisnya sempurna. Belalang, kecoak, dan jangkrik mengalami metamorfosis tidak sempurna: telur, nimfa, imago. Capung juga tidak memiliki tahap pupa, karena nimfanya yang hidup di air langsung berganti kulit menjadi dewasa."),

("Ikan memiliki jantung dua ruang (satu atrium dan satu ventrikel) dengan sistem peredaran darah tunggal: jantung → insang → seluruh tubuh → jantung. Darah yang mengalir melalui jantung ikan adalah ....",
 ["darah miskin oksigen saja", "darah kaya oksigen saja", "campuran darah kaya dan miskin oksigen", "darah kaya oksigen dan miskin oksigen secara bergantian"],
 "Pada peredaran tunggal, darah dari tubuh (miskin oksigen) masuk ke jantung, lalu dipompa ke insang untuk mengambil oksigen, kemudian langsung beredar ke tubuh tanpa kembali ke jantung. Karena itu jantung ikan hanya dilalui darah miskin oksigen. Pencampuran darah justru terjadi pada ventrikel tunggal amfibi."),

("Diagram berikut adalah kunci pengelompokan hewan berdasarkan rencana tubuh. Bintang laut dewasa bersimetri radial dengan pola lima bagian, tetapi larvanya bersimetri bilateral. Bintang laut memiliki selom, dan pada perkembangan embrionya blastopor menjadi anus. Posisi bintang laut yang tepat pada kunci tersebut adalah ....",
 ["VI, karena simetri radialnya muncul belakangan, larvanya bilateral, dan blastopornya menjadi anus", "II, karena tubuh dewasanya bersimetri radial dengan lengan yang tersusun melingkar seperti tentakel ubur-ubur", "V, karena bintang laut memiliki selom sejati dan blastopor pada embrionya berkembang menjadi mulut", "IV, karena rongga tubuhnya berupa sistem pembuluh air sehingga dianggap rongga semu"],
 "Simetri radial pada Echinodermata adalah simetri sekunder: larvanya bilateral, jadi Echinodermata termasuk hewan bilateral. Bintang laut juga memiliki selom sejati dan bersifat deuterostomia (blastopor menjadi anus), sehingga berada di cabang VI bersama Chordata. Memasukkannya ke II hanya berdasarkan bentuk dewasa adalah miskonsepsi, dan sistem pembuluh air bukan rongga semu."),

("Spons tipe leukon memiliki banyak ruang berflagela yang dilapisi koanosit. Pada sebuah spons, debit air yang melewati sistem salurannya tetap, yaitu 10 cm³/s. Luas penampang total semua ruang berflagela adalah 1.000 cm², sedangkan luas penampang oskulum 2 cm². Perbandingan kelajuan air di oskulum terhadap kelajuan air di ruang berflagela adalah ....",
 ["500 : 1", "1 : 500", "50 : 1", "5 : 1"],
 "Debit tetap sehingga kelajuan = debit ÷ luas penampang. Di ruang berflagela v = 10 ÷ 1.000 = 0,01 cm/s, sedangkan di oskulum v = 10 ÷ 2 = 5 cm/s, jadi perbandingannya 500 : 1. Air yang sangat lambat di ruang berflagela memberi waktu koanosit menyaring makanan, sedangkan semburan cepat di oskulum membuang air bekas jauh dari tubuh. Jawaban 1 : 500 muncul jika perbandingan dibalik."),

("Pada burung, udara mengalir searah melalui paru-paru (parabronkus) dengan bantuan kantong udara. Udara yang dihirup pada satu tarikan napas memerlukan dua siklus napas untuk keluar: inspirasi pertama mengisi kantong udara posterior, ekspirasi pertama mendorongnya ke parabronkus, inspirasi kedua memindahkannya ke kantong udara anterior, dan ekspirasi kedua mengeluarkannya. Seekor burung menghirup gas penanda hanya pada satu tarikan napas. Pada akhir inspirasi kedua, sebagian besar gas penanda berada di ....",
 ["kantong udara anterior", "kantong udara posterior", "parabronkus paru-paru", "luar tubuh melalui trakea"],
 "Gas penanda masuk ke kantong udara posterior saat inspirasi pertama, lalu pindah ke parabronkus saat ekspirasi pertama. Ketika inspirasi kedua, kantong anterior mengembang dan menarik udara dari paru-paru, sehingga gas penanda berpindah ke kantong udara anterior. Gas baru keluar melalui trakea pada ekspirasi kedua. Jawaban kantong posterior keliru karena kantong itu pada inspirasi kedua diisi udara segar yang baru dihirup."),
]

bangun("11h", "Animalia", S, pola_ke=0, gambar={
    7: "Tabel ciri hewan K, L, M, dan N: simetri, jumlah lapisan embrio, rongga tubuh, segmentasi, dan ciri lain",
    13: "Diagram kunci rencana tubuh hewan dengan pertanyaan jaringan sejati, simetri, rongga tubuh, dan nasib blastopor, berujung pada kelompok I sampai VI"})
