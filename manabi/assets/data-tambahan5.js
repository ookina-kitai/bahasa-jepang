/* 学び — Paket soal tambahan 5
   Pelengkap tangga baru: こそあど言葉, 可能形, 受身形, 位置・方向. */

const TAMBAHAN_5 = {

  "kosoado": [
    {
      id: 1913, tipe: "pilih",
      teks: "「あの 人を 知って いますか。」「いいえ、<u>（　）</u>人は 知りません。」",
      tts: "あの ひとを しって いますか。いいえ、あの ひとは しりません。",
      romaji: "Ano hito o shitte imasu ka. Iie, ano hito wa shirimasen.",
      arti: "Apakah kamu kenal orang itu? Tidak, saya tidak kenal orang itu.",
      opsi: ["あの", "この", "その", "どの"],
      benar: "あの",
      opsiArti: {
        "あの": "itu (jauh) — benar, mengulang あの dari pertanyaan",
        "この": "ini — dekat pembicara",
        "その": "itu — dekat lawan bicara",
        "どの": "yang mana — kata tanya"
      },
      penjelasan: "Saat menjawab, kata penunjuk biasanya diulang sama seperti pertanyaan. Karena pertanyaannya あの 人, jawabannya juga あの 人.",
      kata: [{ k: "知る", b: "しる", a: "tahu/kenal" }, { k: "人", b: "ひと", a: "orang" }]
    },
    {
      id: 1914, tipe: "pilih",
      teks: "A：「ここが わたしの うちです。」 B：「<u>（　）</u>うちは 大きいですね。」",
      tts: "ここが わたしの うちです。その うちは おおきいですね。",
      romaji: "Koko ga watashi no uchi desu. Sono uchi wa ookii desu ne.",
      arti: "A: Ini rumah saya. B: Rumah itu besar ya.",
      opsi: ["その", "この", "あの", "どの"],
      benar: "その",
      opsiArti: {
        "その": "itu — benar, rumah milik lawan bicara (A)",
        "この": "ini — akan berarti rumah B sendiri",
        "あの": "itu jauh — rumahnya ada di depan mereka",
        "どの": "yang mana — kata tanya"
      },
      penjelasan: "B menunjuk rumah milik A. Dari sudut pandang B, rumah A berada di pihak lawan bicara, jadi dipakai その. Jika A yang berbicara tentang rumahnya sendiri, A memakai この.",
      kata: [{ k: "家", b: "うち", a: "rumah" }, { k: "大きい", b: "おおきい", a: "besar" }]
    },
    {
      id: 1915, tipe: "pilih",
      teks: "りんごと みかんと バナナの 中で、<u>（　）</u>が いちばん すきですか。",
      tts: "りんごと みかんと バナナの なかで、どれが いちばん すきですか。",
      romaji: "Ringo to mikan to banana no naka de, dore ga ichiban suki desu ka.",
      arti: "Di antara apel, jeruk, dan pisang, mana yang paling kamu suka?",
      opsi: ["どれ", "どちら", "どこ", "だれ"],
      benar: "どれ",
      opsiArti: {
        "どれ": "yang mana (tiga atau lebih) — benar",
        "どちら": "yang mana (dua pilihan)",
        "どこ": "di mana — untuk tempat",
        "だれ": "siapa — untuk orang"
      },
      penjelasan: "Ada tiga pilihan, jadi dipakai どれ. Kalau hanya dua, dipakai どちら. Pola 〜の中で いちばん = paling ~ di antara.",
      kata: [{ k: "一番", b: "いちばん", a: "paling" }, { k: "果物", b: "くだもの", a: "buah" }]
    },
    {
      id: 1916, tipe: "pilih",
      teks: "「すみません、お手洗いは 1階と 2階の <u>（　）</u>ですか。」「2階です。エレベーターの よこに あります。」",
      tts: "すみません、おてあらいは いっかいと にかいの どちらですか。にかいです。エレベーターの よこに あります。",
      romaji: "Sumimasen, otearai wa ikkai to nikai no dochira desu ka. Nikai desu...",
      arti: "Permisi, toilet ada di lantai 1 atau lantai 2? Lantai 2. Di samping lift.",
      opsi: ["どちら", "どれ", "どこ", "だれ"],
      benar: "どちら",
      opsiArti: {
        "どちら": "yang mana (dari dua) — benar, pilihannya 1階 dan 2階",
        "どれ": "yang mana — untuk tiga pilihan atau lebih",
        "どこ": "di mana — menanyakan tempat, padahal pilihannya sudah disebut",
        "だれ": "siapa — untuk orang"
      },
      penjelasan: "Karena pilihannya hanya dua (1階と 2階), dipakai どちら. どちら juga bentuk sopan dari どこ saat bertanya kepada staf, misalnya お手洗いは どちらですか.",
      kata: [{ k: "お手洗い", b: "おてあらい", a: "toilet" }, { k: "何階", b: "なんがい", a: "lantai berapa" }]
    }
  ],

  "kanou": [
    {
      id: 2013, tipe: "pilih",
      teks: "ちちは まだ 元気で、毎日 10キロ <u>（　）</u>そうです。",
      tts: "ちちは まだ げんきで、まいにち じゅっキロ はしれるそうです。",
      romaji: "Chichi wa mada genki de, mainichi jukkiro hashireru sou desu.",
      arti: "Ayah saya masih sehat, kabarnya setiap hari bisa berlari 10 km.",
      opsi: ["走れる", "走る", "走って", "走り"],
      benar: "走れる",
      opsiArti: {
        "走れる": "bentuk potensial 走れる — benar",
        "走る": "bentuk kamus — 'berlari', bukan 'bisa berlari'",
        "走って": "bentuk て — salah",
        "走り": "stem masu — salah"
      },
      penjelasan: "走る → 走れる. 〜そうです di sini berarti 'kabarnya' (informasi dari orang lain), bukan 'kelihatannya'. Karena itu dipakai bentuk biasa 走れる + そうです.",
      kata: [{ k: "走る", b: "はしる", a: "berlari" }, { k: "元気", b: "げんき", a: "sehat" }]
    },
    {
      id: 2014, tipe: "pilih",
      teks: "この しごとは あしたまでに <u>（　）</u>ません。",
      tts: "この しごとは あしたまでに おえられません。",
      romaji: "Kono shigoto wa ashita made ni oeraremasen.",
      arti: "Pekerjaan ini tidak bisa saya selesaikan paling lambat besok.",
      opsi: ["終えられ", "終え", "終わり", "終わって"],
      benar: "終えられ",
      opsiArti: {
        "終えられ": "bentuk potensial 終えられる — benar",
        "終え": "stem masu 終えます — 'menyelesaikan', bukan 'bisa menyelesaikan'",
        "終わり": "berasal dari 終わる (intransitif) — tidak cocok dengan pola ini",
        "終わって": "bentuk て — salah"
      },
      penjelasan: "終える (transitif, menyelesaikan) → 終えられる. までに = paling lambat. Karena yang dibicarakan kemampuan memenuhi batas waktu, dipakai bentuk potensial negatif: 終えられません.",
      kata: [{ k: "終える", b: "おえる", a: "menyelesaikan" }, { k: "仕事", b: "しごと", a: "pekerjaan" }]
    },
    {
      id: 2015, tipe: "pilih",
      teks: "ひらがなは もう <u>（　）</u>ますか。",
      tts: "ひらがなは もう よめますか。",
      romaji: "Hiragana wa mou yomemasu ka.",
      arti: "Apakah kamu sudah bisa membaca hiragana?",
      opsi: ["読め", "読み", "読ま", "読んで"],
      benar: "読め",
      opsiArti: {
        "読め": "bentuk potensial 読める — benar",
        "読み": "stem masu — salah",
        "読ま": "bentuk negatif — salah",
        "読んで": "bentuk て — salah"
      },
      penjelasan: "もう + bentuk potensial + ますか menanyakan kemampuan yang sudah tercapai. Jawaban bisa はい、読めます atau いいえ、まだ 読めません.",
      kata: [{ k: "平仮名", b: "ひらがな", a: "hiragana" }, { k: "読む", b: "よむ", a: "membaca" }]
    },
    {
      id: 2016, tipe: "pilih",
      teks: "「ここで たばこを すっても いいですか。」「すみません、ここでは <u>（　）</u>ません。」",
      tts: "ここで たばこを すっても いいですか。すみません、ここでは すえません。",
      romaji: "Koko de tabako o sutte mo ii desu ka. Sumimasen, koko de wa suemasen.",
      arti: "Bolehkah merokok di sini? Maaf, di sini tidak boleh (tidak bisa) merokok.",
      opsi: ["吸え", "吸い", "吸わ", "吸って"],
      benar: "吸え",
      opsiArti: {
        "吸え": "bentuk potensial 吸える — benar",
        "吸い": "stem masu — salah",
        "吸わ": "bentuk negatif 吸わない — salah",
        "吸って": "bentuk て — salah"
      },
      penjelasan: "吸う → 吸える. Dalam konteks larangan, 吸えません dipakai sebagai penolakan halus: 'di sini tidak bisa/tidak boleh'. Padanan tegasnya 禁止されています.",
      kata: [{ k: "吸う", b: "すう", a: "menghisap (rokok)" }, { k: "禁止", b: "きんし", a: "larangan" }]
    }
  ],

  "ukemi": [
    {
      id: 2111, tipe: "pilih",
      teks: "わたしは 母に 日記を <u>（　）</u>ました。",
      tts: "わたしは ははに にっきを よまれました。",
      romaji: "Watashi wa haha ni nikki o yomaremashita.",
      arti: "Buku harian saya dibaca ibu (dan saya kesal).",
      opsi: ["読まれ", "読み", "読んで", "読ませ"],
      benar: "読まれ",
      opsiArti: {
        "読まれ": "bentuk pasif 読まれる — benar",
        "読み": "stem masu — salah",
        "読んで": "bentuk て — salah",
        "読ませ": "bentuk kausatif — salah"
      },
      penjelasan: "Pasif merugikan: 母に 日記を 読まれる = buku harian saya dibaca ibu, dan saya merasa terganggu. Pola [pemilik] は [pelaku] に [benda] を 〜られる menekankan kerugian itu.",
      kata: [{ k: "日記", b: "にっき", a: "buku harian" }, { k: "母", b: "はは", a: "ibu" }]
    },
    {
      id: 2112, tipe: "pilih",
      teks: "この 写真は わたしが 10歳の ときに <u>（　）</u>ました。",
      tts: "この しゃしんは わたしが じゅっさいの ときに とられました。",
      romaji: "Kono shashin wa watashi ga jussai no toki ni toraremashita.",
      arti: "Foto ini diambil saat saya berumur 10 tahun.",
      opsi: ["とられ", "とり", "とって", "とらせ"],
      benar: "とられ",
      opsiArti: {
        "とられ": "bentuk pasif 撮られる — benar",
        "とり": "stem masu — salah",
        "とって": "bentuk て — salah",
        "とらせ": "bentuk kausatif — salah"
      },
      penjelasan: "撮る → 撮られる. Foto 'diambil' oleh orang lain (atau oleh fotografer), jadi kalimat memakai pasif. 10歳の ときに = saat berumur 10 tahun.",
      kata: [{ k: "写真", b: "しゃしん", a: "foto" }, { k: "撮る", b: "とる", a: "mengambil foto" }]
    },
    {
      id: 2113, tipe: "pilih",
      teks: "けさ、友だちに 電話で <u>（　）</u>ました。",
      tts: "けさ、ともだちに でんわで おこされました。",
      romaji: "Kesa, tomodachi ni denwa de okosaremashita.",
      arti: "Pagi ini saya dibangunkan teman lewat telepon.",
      opsi: ["起こされ", "起こし", "起こして", "起こさせ"],
      benar: "起こされ",
      opsiArti: {
        "起こされ": "bentuk pasif 起こされる — benar",
        "起こし": "stem masu — salah",
        "起こして": "bentuk て — salah",
        "起こさせ": "bentuk kausatif — salah"
      },
      penjelasan: "起こす → 起こされる. Perhatikan 起こして (membangunkan, bentuk て) dan 起こされて (dibangunkan) — bedanya hanya satu suku kata.",
      kata: [{ k: "起こす", b: "おこす", a: "membangunkan" }, { k: "電話", b: "でんわ", a: "telepon" }]
    },
    {
      id: 2114, tipe: "pilih",
      teks: "この お寺は 500年前に <u>（　）</u>ました。",
      tts: "この おてらは ごひゃくねんまえに つくられました。",
      romaji: "Kono otera wa gohyaku-nen mae ni tsukuraremashita.",
      arti: "Kuil ini dibangun 500 tahun lalu.",
      opsi: ["作られ", "作り", "作って", "作らせ"],
      benar: "作られ",
      opsiArti: {
        "作られ": "bentuk pasif 作られる — benar",
        "作り": "stem masu — salah",
        "作って": "bentuk て — salah",
        "作らせ": "bentuk kausatif — salah"
      },
      penjelasan: "作る → 作られる. Untuk bangunan, karya, dan benda bersejarah, pasif dipakai karena pelakunya tidak diketahui atau tidak penting.",
      kata: [{ k: "お寺", b: "おてら", a: "kuil" }, { k: "作る", b: "つくる", a: "membuat" }]
    },
    {
      id: 2115, tipe: "pilih",
      teks: "子どもに しんぶんを <u>（　）</u>ました。",
      tts: "こどもに しんぶんを やぶられました。",
      romaji: "Kodomo ni shinbun o yaburaremashita.",
      arti: "Koran saya disobek anak.",
      opsi: ["やぶられ", "やぶり", "やぶって", "やぶらせ"],
      benar: "やぶられ",
      opsiArti: {
        "やぶられ": "bentuk pasif 破られる — benar",
        "やぶり": "stem masu — salah",
        "やぶって": "bentuk て — salah",
        "やぶらせ": "bentuk kausatif — salah"
      },
      penjelasan: "破る → 破られる. Pasif merugikan dipakai saat sesuatu milik pembicara dirusak orang lain. Pola: [pemilik] は [pelaku] に [benda] を 〜られる.",
      kata: [{ k: "破る", b: "やぶる", a: "merobek" }, { k: "新聞", b: "しんぶん", a: "koran" }]
    },
    {
      id: 2116, tipe: "pilih",
      teks: "この はしは 木で <u>（　）</u>て います。",
      tts: "この はしは きで つくられて います。",
      romaji: "Kono hashi wa ki de tsukurarete imasu.",
      arti: "Jembatan ini terbuat dari kayu.",
      opsi: ["作られ", "作り", "作って", "作らせ"],
      benar: "作られ",
      opsiArti: {
        "作られ": "bentuk pasif 作られて — benar",
        "作り": "stem masu — salah",
        "作って": "bentuk て aktif — salah",
        "作らせ": "bentuk kausatif — salah"
      },
      penjelasan: "Pasif + 〜て います menyatakan keadaan hasil: 木で 作られています = terbuat dari kayu. Bahan memakai で, bukan から.",
      kata: [{ k: "橋", b: "はし", a: "jembatan" }, { k: "木", b: "き", a: "kayu" }]
    }
  ],

  "ichi": [
    {
      id: 2212, tipe: "pilih",
      teks: "ぎんこうは スーパーの <u>（　）</u>に あります。",
      tts: "ぎんこうは スーパーの むかいに あります。",
      romaji: "Ginkou wa suupaa no mukai ni arimasu.",
      arti: "Bank ada di seberang supermarket.",
      opsi: ["むかい", "あいだ", "なか", "した"],
      benar: "むかい",
      opsiArti: {
        "むかい": "seberang (向かい) — benar, berhadapan langsung",
        "あいだ": "antara (間) — perlu dua acuan",
        "なか": "dalam (中)",
        "した": "bawah (下)"
      },
      penjelasan: "向かい = seberang/berhadapan (di seberang jalan atau di depan langsung). Berbeda dengan 向こう yang lebih jauh dan umum.",
      kata: [{ k: "向かい", b: "むかい", a: "seberang" }, { k: "銀行", b: "ぎんこう", a: "bank" }]
    },
    {
      id: 2213, tipe: "pilih",
      teks: "かばんの <u>（　）</u>に さいふが 入って います。",
      tts: "かばんの なかに さいふが はいって います。",
      romaji: "Kaban no naka ni saifu ga haitte imasu.",
      arti: "Di dalam tas ada dompet.",
      opsi: ["なか", "そと", "うえ", "した"],
      benar: "なか",
      opsiArti: {
        "なか": "dalam (中) — benar, dompet dimasukkan ke dalam tas",
        "そと": "luar (外) — dompet tidak 'masuk' ke luar tas",
        "うえ": "atas (上) — tidak cocok dengan 入って います",
        "した": "bawah (下) — tidak cocok dengan 入って います"
      },
      penjelasan: "入る (はいる) = masuk, jadi tempatnya harus di dalam: 中に入って います. 上/下 hanya menyatakan posisi datar, tidak menyatakan 'masuk'.",
      kata: [{ k: "横", b: "よこ", a: "samping" }, { k: "掛ける", b: "かける", a: "menggantungkan" }]
    },
    {
      id: 2214, tipe: "pilih",
      teks: "ふたつの たてものの <u>（　）</u>に 細い 道が あります。",
      tts: "ふたつの たてものの あいだに ほそい みちが あります。",
      romaji: "Futatsu no tatemono no aida ni hosoi michi ga arimasu.",
      arti: "Di antara dua bangunan ada jalan sempit.",
      opsi: ["あいだ", "となり", "むかい", "まえ"],
      benar: "あいだ",
      opsiArti: {
        "あいだ": "antara (間) — benar, dua bangunan disebutkan",
        "となり": "sebelah (隣) — hanya satu sisi",
        "むかい": "seberang (向かい)",
        "まえ": "depan (前)"
      },
      penjelasan: "Pola A と B の 間に = di antara A dan B. Kalau hanya menyebut satu benda, dipakai 隣 atau 横.",
      kata: [{ k: "細い", b: "ほそい", a: "sempit/kurus" }, { k: "建物", b: "たてもの", a: "bangunan" }]
    },
    {
      id: 2215, tipe: "pilih",
      teks: "日本では、くるまは みちの <u>（　）</u>がわを はしります。",
      tts: "にほんでは、くるまは みちの ひだりがわを はしります。",
      romaji: "Nihon de wa, kuruma wa michi no hidarigawa o hashirimasu.",
      arti: "Di Jepang, mobil berjalan di sisi kiri jalan.",
      opsi: ["ひだり", "みぎ", "まえ", "うしろ"],
      benar: "ひだり",
      opsiArti: {
        "ひだり": "kiri (左) — benar, Jepang memakai lajur kiri",
        "みぎ": "kanan (右) — dipakai di Indonesia, bukan di Jepang",
        "まえ": "depan (前) — bukan sisi jalan",
        "うしろ": "belakang (後ろ) — bukan sisi jalan"
      },
      penjelasan: "Lalu lintas Jepang memakai lajur kiri: みちの 左がわを 走ります. Saat menyeberang, lihat kanan dulu lalu kiri karena mobil datang dari arah kanan. Perhatikan bentuk 左がわ (kiri) dan 右がわ (kanan).",
      kata: [{ k: "右", b: "みぎ", a: "kanan" }, { k: "左", b: "ひだり", a: "kiri" }]
    },
    {
      id: 2216, tipe: "pilih",
      teks: "えきは この みちの <u>（　）</u>です。",
      tts: "えきは この みちの さきです。",
      romaji: "Eki wa kono michi no saki desu.",
      arti: "Stasiun ada di ujung jalan ini.",
      opsi: ["さき", "うしろ", "よこ", "なか"],
      benar: "さき",
      opsiArti: {
        "さき": "ujung/depan (先) — benar, arah yang dituju",
        "うしろ": "belakang (後ろ)",
        "よこ": "samping (横)",
        "なか": "dalam (中)"
      },
      penjelasan: "先 (さき) = ujung/depan (arah yang dituju). この みちの 先 = di ujung jalan ini. 先 juga dipakai untuk waktu: 先週 (minggu lalu).",
      kata: [{ k: "先", b: "さき", a: "ujung/depan" }, { k: "道", b: "みち", a: "jalan" }]
    }
  ]
};
