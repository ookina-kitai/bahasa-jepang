/* 学び — Tangga baru (paket 5)
   19. こそあど言葉 — kata penunjuk
   20. 可能形 — bentuk "bisa"
   21. 受身形 — bentuk pasif
   22. 位置・方向 — posisi & arah
   Semua soal orisinal, level N4.5. */

const STAGES_BARU = [
  {
    kode: "kosoado",
    nama: "こそあど言葉",
    judul: "Kata Penunjuk",
    ikon: "指示",
    ket: "Pilih kata penunjuk yang tepat: dekat pembicara, dekat lawan bicara, atau jauh.",
    soal: [
      {
        id: 1901, tipe: "pilih",
        teks: "わたしは 手に かさを もって、「<u>（　）</u>は わたしの です」と 言いました。",
        tts: "わたしは てに かさを もって、これは わたしの ですと いいました。",
        romaji: "Watashi wa te ni kasa o motte, 'kore wa watashi no desu' to iimashita.",
        arti: "Saya memegang payung dan berkata, 'ini milik saya'.",
        opsi: ["これ", "それ", "あれ", "どれ"],
        benar: "これ",
        opsiArti: {
          "これ": "ini — benda di dekat pembicara, benar",
          "それ": "itu — benda di dekat lawan bicara",
          "あれ": "itu (jauh) — benda jauh dari keduanya",
          "どれ": "yang mana — kata tanya"
        },
        penjelasan: "こ系列 (これ・この・ここ・こちら) menunjuk sesuatu yang dekat dengan pembicara. Karena payung dipegang sendiri, dipakai これ.",
        kata: [{ k: "傘", b: "かさ", a: "payung" }, { k: "持つ", b: "もつ", a: "memegang" }]
      },
      {
        id: 1902, tipe: "pilih",
        teks: "ずっと むこうに ある 山を 見て、「<u>（　）</u>は なんと いう 山ですか」と 聞きました。",
        tts: "ずっと むこうに ある やまを みて、あれは なんと いう やまですかと ききました。",
        romaji: "Zutto mukou ni aru yama o mite, 'are wa nan to iu yama desu ka' to kikimashita.",
        arti: "Melihat gunung yang jauh di seberang, saya bertanya, 'gunung apa itu?'.",
        opsi: ["あれ", "これ", "それ", "どれ"],
        benar: "あれ",
        opsiArti: {
          "あれ": "itu (jauh) — benar, gunung jauh dari pembicara dan lawan bicara",
          "これ": "ini — terlalu dekat",
          "それ": "itu — dekat lawan bicara",
          "どれ": "yang mana — bukan untuk menunjuk, tetapi bertanya"
        },
        penjelasan: "あ系列 (あれ・あの・あそこ・あちら) untuk benda yang jauh dari pembicara maupun lawan bicara. ずっと むこう (jauh di seberang) memperkuat petunjuk ini.",
        kata: [{ k: "向こう", b: "むこう", a: "seberang" }, { k: "山", b: "やま", a: "gunung" }]
      },
      {
        id: 1903, tipe: "pilih",
        teks: "「すみません、えきは どこですか。」「えきは <u>（　）</u>です。」— お客さんの 地図を 見ながら 言いました。",
        tts: "すみません、えきは どこですか。えきは そこです。おきゃくさんの ちずを みながら いいました。",
        romaji: "Sumimasen, eki wa doko desu ka. Eki wa soko desu...",
        arti: "Permisi, stasiun di mana? Stasiun di situ. — diucapkan sambil melihat peta yang dipegang penanya.",
        opsi: ["そこ", "ここ", "あそこ", "どこ"],
        benar: "そこ",
        opsiArti: {
          "そこ": "di situ — benar, tempat dekat lawan bicara",
          "ここ": "di sini — dekat pembicara",
          "あそこ": "di sana — jauh dari keduanya",
          "どこ": "di mana — kata tanya, bukan jawaban"
        },
        penjelasan: "そ系列 menunjuk tempat yang dekat dengan lawan bicara. Peta ada di tangan penanya, jadi titik stasiun disebut そこ. Jawaban tidak boleh memakai どこ karena itu kata tanya.",
        kata: [{ k: "地図", b: "ちず", a: "peta" }, { k: "駅", b: "えき", a: "stasiun" }]
      },
      {
        id: 1904, tipe: "pilih",
        teks: "「すみません、ゆうびんきょくは どこですか。」「<u>（　）</u>です。あの 赤い たてものの となりです。」",
        tts: "すみません、ゆうびんきょくは どこですか。あそこです。あの あかい たてものの となりです。",
        romaji: "Sumimasen, yuubinkyoku wa doko desu ka. Asoko desu...",
        arti: "Permisi, kantor pos di mana? Di sana. Di samping gedung merah itu.",
        opsi: ["あそこ", "ここ", "そこ", "どこ"],
        benar: "あそこ",
        opsiArti: {
          "あそこ": "di sana — benar, tempat jauh yang ditunjuk bersama",
          "ここ": "di sini — dekat pembicara",
          "そこ": "di situ — dekat lawan bicara",
          "どこ": "di mana — kata tanya"
        },
        penjelasan: "Karena bangunan yang dimaksud agak jauh dan ditunjuk bersama-sama (あの 赤い たてもの), dipakai あそこ. Perhatikan あの juga dari kelompok あ.",
        kata: [{ k: "郵便局", b: "ゆうびんきょく", a: "kantor pos" }, { k: "隣", b: "となり", a: "sebelah" }]
      },
      {
        id: 1905, tipe: "pilih",
        teks: "「コーヒーと こうちゃと <u>（　）</u>が いいですか。」「コーヒーが いいです。」",
        tts: "コーヒーと こうちゃと どちらが いいですか。コーヒーが いいです。",
        romaji: "Koohii to koucha to dochira ga ii desu ka. Koohii ga ii desu.",
        arti: "Kopi atau teh, mana yang Anda mau? Kopi saja.",
        opsi: ["どちら", "どれ", "どこ", "だれ"],
        benar: "どちら",
        opsiArti: {
          "どちら": "yang mana (dari dua) — benar",
          "どれ": "yang mana (dari tiga atau lebih)",
          "どこ": "di mana — untuk tempat",
          "だれ": "siapa — untuk orang"
        },
        penjelasan: "どちら dipakai untuk memilih di antara dua hal. Untuk tiga pilihan atau lebih dipakai どれ.",
        kata: [{ k: "何方", b: "どちら", a: "yang mana (dua)" }, { k: "紅茶", b: "こうちゃ", a: "teh hitam" }]
      },
      {
        id: 1906, tipe: "pilih",
        teks: "「この かさは <u>（　）</u>の ですか。」「田中さんのです。」",
        tts: "この かさは だれの ですか。たなかさんのです。",
        romaji: "Kono kasa wa dare no desu ka. Tanaka-san no desu.",
        arti: "Payung ini milik siapa? Milik Tanaka.",
        opsi: ["だれ", "どれ", "どんな", "どこ"],
        benar: "だれ",
        opsiArti: {
          "だれ": "siapa — benar",
          "どれ": "yang mana — untuk benda",
          "どんな": "seperti apa — untuk sifat",
          "どこ": "di mana — untuk tempat"
        },
        penjelasan: "Untuk menanyakan pemilik (orang) dipakai だれの. どの 人の juga bisa, tetapi lebih panjang.",
        kata: [{ k: "誰", b: "だれ", a: "siapa" }, { k: "傘", b: "かさ", a: "payung" }]
      },
      {
        id: 1907, tipe: "pilih",
        teks: "「<u>（　）</u> 本が すきですか。」「れきしの 本が すきです。」",
        tts: "どんな ほんが すきですか。れきしの ほんが すきです。",
        romaji: "Donna hon ga suki desu ka. Rekishi no hon ga suki desu.",
        arti: "Buku seperti apa yang kamu suka? Saya suka buku sejarah.",
        opsi: ["どんな", "どれ", "どの", "どこ"],
        benar: "どんな",
        opsiArti: {
          "どんな": "seperti apa — benar, diikuti kata benda langsung",
          "どれ": "yang mana — tidak bisa langsung diikuti kata benda",
          "どの": "yang mana (dari pilihan) — perlu 本 yang sudah ditentukan",
          "どこ": "di mana — untuk tempat"
        },
        penjelasan: "どんな + kata benda = '~ seperti apa'. どの + kata benda = 'yang mana ~' dan dipakai saat ada pilihan yang jelas.",
        kata: [{ k: "歴史", b: "れきし", a: "sejarah" }, { k: "好み", b: "このみ", a: "selera" }]
      },
      {
        id: 1908, tipe: "pilih",
        teks: "「あした ひまな 人は 来て ください。」「<u>（　）</u>の ことですか。」「パーティーの ことです。」",
        tts: "あした ひまな ひとは きて ください。なんの ことですか。パーティーの ことです。",
        romaji: "Ashita hima na hito wa kite kudasai. Nan no koto desu ka. Paatii no koto desu.",
        arti: "Yang punya waktu luang besok, silakan datang. Soal apa ya? Soal pesta.",
        opsi: ["なん", "だれ", "どれ", "どこ"],
        benar: "なん",
        opsiArti: {
          "なん": "apa — benar, なんの こと = hal apa",
          "だれ": "siapa — untuk orang",
          "どれ": "yang mana — untuk benda",
          "どこ": "di mana — untuk tempat"
        },
        penjelasan: "なんの こと = 'soal apa'. Perhatikan 何 dibaca なん sebelum の dan で, serta なに pada bentuk lain (なにを).",
        kata: [{ k: "用事", b: "ようじ", a: "urusan" }, { k: "暇", b: "ひま", a: "waktu luang" }]
      },
      {
        id: 1909, tipe: "pilih",
        teks: "「きのう、あたらしい レストランに 行きました。」「<u>（　）</u>レストランは おいしかったですか。」「ええ、とても。」",
        tts: "きのう、あたらしい レストランに いきました。その レストランは おいしかったですか。ええ、とても。",
        romaji: "Kinou, atarashii resutoran ni ikimashita. Sono resutoran wa oishikatta desu ka. Ee, totemo.",
        arti: "Kemarin saya pergi ke restoran baru. Apakah restoran itu enak? Ya, sangat.",
        opsi: ["その", "この", "あの", "どの"],
        benar: "その",
        opsiArti: {
          "その": "itu — benar, menunjuk restoran yang baru disebut lawan bicara",
          "この": "ini — dekat pembicara, padahal restorannya belum dilihat",
          "あの": "itu (jauh) — untuk hal yang jauh atau sudah dikenal berdua",
          "どの": "yang mana — kata tanya"
        },
        penjelasan: "こ系列 untuk hal dekat pembicara, そ系列 untuk hal yang baru disebut lawan bicara, あ系列 untuk hal yang jauh atau sudah sama-sama dikenal. Karena restoran baru disebut lawan bicara, dipakai その.",
        kata: [{ k: "美味しい", b: "おいしい", a: "enak" }, { k: "新しい", b: "あたらしい", a: "baru" }]
      },
      {
        id: 1910, tipe: "pilih",
        teks: "「これは いくらですか。」「<u>（　）</u>は 300円です。」— お客さんが もって いる 品物を 見て",
        tts: "これは いくらですか。それは さんびゃくえんです。おきゃくさんが もって いる しなものを みて。",
        romaji: "Kore wa ikura desu ka. Sore wa sanbyaku-en desu...",
        arti: "Ini berapa? Itu 300 yen. — sambil melihat barang yang dipegang pelanggan.",
        opsi: ["それ", "これ", "あれ", "どれ"],
        benar: "それ",
        opsiArti: {
          "それ": "itu — benar, barang ada di pihak lawan bicara (pelanggan)",
          "これ": "ini — akan berarti barang di tangan penjual",
          "あれ": "itu jauh — barang ada di tangan pelanggan, jadi tidak jauh",
          "どれ": "yang mana — kata tanya"
        },
        penjelasan: "Penjual menunjuk barang yang dipegang pelanggan, jadi dari sudut pandang penjual benda itu 'dekat lawan bicara' → それ. Jika pelanggan yang menjawab, ia akan memakai これ.",
        kata: [{ k: "品物", b: "しなもの", a: "barang" }, { k: "客", b: "きゃく", a: "pelanggan" }]
      },
      {
        id: 1911, tipe: "pilih",
        teks: "「<u>（　）</u>へ どうぞ。」「ありがとう ございます。」— 店の 人に 入口を しめして もらって",
        tts: "こちらへ どうぞ。ありがとう ございます。みせの ひとに いりぐちを しめして もらって。",
        romaji: "Kochira e douzo. Arigatou gozaimasu...",
        arti: "Silakan lewat sini. Terima kasih. — petugas menunjukkan pintu masuk.",
        opsi: ["こちら", "そちら", "あちら", "どちら"],
        benar: "こちら",
        opsiArti: {
          "こちら": "ke sini — benar, arah dekat pembicara (petugas)",
          "そちら": "ke situ — arah dekat lawan bicara",
          "あちら": "ke sana — arah jauh",
          "どちら": "yang mana — kata tanya"
        },
        penjelasan: "こちら adalah bentuk sopan dari ここ dan juga berarti 'arah ini/saya'. Saat mempersilakan orang menuju tempat di dekat kita, dipakai こちらへ どうぞ.",
        kata: [{ k: "入口", b: "いりぐち", a: "pintu masuk" }, { k: "示す", b: "しめす", a: "menunjukkan" }]
      },
      {
        id: 1912, tipe: "pilih",
        teks: "「<u>（　）</u> 人が 田中さんですか。」「あの めがねを かけた 人です。」",
        tts: "どの ひとが たなかさんですか。あの めがねを かけた ひとです。",
        romaji: "Dono hito ga Tanaka-san desu ka. Ano megane o kaketa hito desu.",
        arti: "Orang yang mana Tanaka? Orang yang memakai kacamata itu.",
        opsi: ["どの", "どんな", "どれ", "だれ"],
        benar: "どの",
        opsiArti: {
          "どの": "yang mana (dari beberapa orang) — benar",
          "どんな": "seperti apa — menanyakan sifat, bukan memilih",
          "どれ": "yang mana — untuk benda",
          "だれ": "siapa — tanpa kata benda setelahnya"
        },
        penjelasan: "Pola どの + kata benda = 'yang mana ~'. Jawabannya juga memakai あの + kata benda, jadi pasangan どの ↔ あの.",
        kata: [{ k: "眼鏡", b: "めがね", a: "kacamata" }, { k: "掛ける", b: "かける", a: "memakai (kacamata)" }]
      }
    ]
  },

  {
    kode: "kanou",
    nama: "可能形",
    judul: "Bentuk Bisa",
    ikon: "能",
    ket: "Pilih bentuk kata kerja yang menyatakan kemampuan atau kemungkinan.",
    soal: [
      {
        id: 2001, tipe: "pilih",
        teks: "わたしは 日本語を 少し <u>（　）</u>ます。",
        tts: "わたしは にほんごを すこし はなせます。",
        romaji: "Watashi wa nihongo o sukoshi hanasemasu.",
        arti: "Saya bisa berbicara sedikit bahasa Jepang.",
        opsi: ["話せ", "話し", "話さ", "話して"],
        benar: "話せ",
        opsiArti: {
          "話せ": "bentuk potensial 話せる — benar",
          "話し": "stem masu — bukan bentuk kemampuan",
          "話さ": "bentuk negatif 話さない — salah",
          "話して": "bentuk て — salah"
        },
        penjelasan: "Kata kerja golongan 1: ubah bunyi terakhir ke baris え lalu + る. 話す (u) → 話せる (e). Bentuk sopan: 話せます.",
        kata: [{ k: "話す", b: "はなす", a: "berbicara" }, { k: "可能", b: "かのう", a: "kemungkinan" }]
      },
      {
        id: 2002, tipe: "pilih",
        teks: "この きょうしつで 本が <u>（　）</u>ます。",
        tts: "この きょうしつで ほんが よめます。",
        romaji: "Kono kyoushitsu de hon ga yomemasu.",
        arti: "Di kelas ini kita bisa membaca buku.",
        opsi: ["読め", "読み", "読ま", "読んで"],
        benar: "読め",
        opsiArti: {
          "読め": "bentuk potensial 読める — benar",
          "読み": "stem masu — salah",
          "読ま": "bentuk negatif 読まない — salah",
          "読んで": "bentuk て — salah"
        },
        penjelasan: "読む → 読める. Pada bentuk potensial, partikel を sering berubah menjadi が: 本が 読める. Keduanya bisa, tetapi が lebih lazim.",
        kata: [{ k: "読む", b: "よむ", a: "membaca" }, { k: "教室", b: "きょうしつ", a: "ruang kelas" }]
      },
      {
        id: 2003, tipe: "pilih",
        teks: "まどの そとを 見ると、山が <u>（　）</u>ます。",
        tts: "まどの そとを みると、やまが みえます。",
        romaji: "Mado no soto o miru to, yama ga miemasu.",
        arti: "Kalau melihat ke luar jendela, gunungnya terlihat.",
        opsi: ["見え", "見", "見ら", "見れ"],
        benar: "見え",
        opsiArti: {
          "見え": "見える (terlihat) — benar, kata kerja khusus",
          "見": "見ます — 'melihat', bukan 'terlihat'",
          "見ら": "bukan bentuk yang ada",
          "見れ": "bentuk potensial 見れる (bahasa santai) — bukan bentuk baku di sini"
        },
        penjelasan: "見える = terlihat (tidak sengaja). Berbeda dengan 見られる = bisa melihat (kemampuan). Kalimat ini menyatakan objek yang tampak, jadi 見えます.",
        kata: [{ k: "見える", b: "みえる", a: "terlihat" }, { k: "外", b: "そと", a: "luar" }]
      },
      {
        id: 2004, tipe: "pilih",
        teks: "わたしは さしみが <u>（　）</u>ません。",
        tts: "わたしは さしみが たべられません。",
        romaji: "Watashi wa sashimi ga taberaremasen.",
        arti: "Saya tidak bisa makan sashimi.",
        opsi: ["食べられ", "食べ", "食べる", "食べり"],
        benar: "食べられ",
        opsiArti: {
          "食べられ": "bentuk potensial 食べられる — benar",
          "食べ": "stem masu — salah",
          "食べる": "bentuk kamus — tidak cocok dengan ません",
          "食べり": "bukan bentuk yang ada"
        },
        penjelasan: "Kata kerja golongan 2: buang る lalu + られる. 食べる → 食べられる. Dalam percakapan santai sering disingkat 食べれる (ら抜き言葉), tetapi bentuk baku memakai られる.",
        kata: [{ k: "刺身", b: "さしみ", a: "sashimi" }, { k: "食べる", b: "たべる", a: "makan" }]
      },
      {
        id: 2005, tipe: "pilih",
        teks: "わたしの ちいさい ころは、川で よく <u>（　）</u>ました。",
        tts: "わたしの ちいさい ころは、かわで よく およげました。",
        romaji: "Watashi no chiisai koro wa, kawa de yoku oyogemashita.",
        arti: "Waktu kecil saya sering bisa berenang di sungai.",
        opsi: ["泳げ", "泳ぎ", "泳が", "泳いで"],
        benar: "泳げ",
        opsiArti: {
          "泳げ": "bentuk potensial 泳げる — benar",
          "泳ぎ": "stem masu 泳ぎます — bukan bentuk kemampuan",
          "泳が": "bentuk negatif 泳がない — salah",
          "泳いで": "bentuk て 泳いで — salah"
        },
        penjelasan: "泳ぐ → 泳げる. 〜ころは = 'waktu (masa) ~'. Kalimat menceritakan kemampuan di masa lalu, jadi dipakai bentuk potensial lampau 泳げました.",
        kata: [{ k: "泳ぐ", b: "およぐ", a: "berenang" }, { k: "頃", b: "ころ", a: "waktu/masa" }]
      },
      {
        id: 2006, tipe: "pilih",
        teks: "この へやには 100人 <u>（　）</u>ます。",
        tts: "この へやには ひゃくにん はいれます。",
        romaji: "Kono heya ni wa hyaku-nin hairemasu.",
        arti: "Di ruangan ini bisa masuk 100 orang.",
        opsi: ["入れ", "入り", "入ら", "入って"],
        benar: "入れ",
        opsiArti: {
          "入れ": "bentuk potensial 入れる — benar",
          "入り": "stem masu — salah",
          "入ら": "bentuk negatif 入らない — salah",
          "入って": "bentuk て — salah"
        },
        penjelasan: "入る (はいる) → 入れる (はいる bisa masuk). Perhatikan 入れる juga ada kata lain いれる (memasukkan) — beda bacaan dan arti.",
        kata: [{ k: "入る", b: "はいる", a: "masuk" }, { k: "教室", b: "きょうしつ", a: "ruang kelas" }]
      },
      {
        id: 2007, tipe: "pilih",
        teks: "わたしは まだ かんじが あまり <u>（　）</u>ません。",
        tts: "わたしは まだ かんじが あまり かけません。",
        romaji: "Watashi wa mada kanji ga amari kakemasen.",
        arti: "Saya masih belum bisa menulis kanji dengan baik.",
        opsi: ["書け", "書き", "書か", "書いて"],
        benar: "書け",
        opsiArti: {
          "書け": "bentuk potensial 書ける — benar",
          "書き": "stem masu — salah",
          "書か": "bentuk negatif 書かない — salah",
          "書いて": "bentuk て — salah"
        },
        penjelasan: "書く → 書ける. Pola あまり + bentuk negatif = 'tidak begitu'. Jadi あまり 書けません = belum begitu bisa menulis.",
        kata: [{ k: "書く", b: "かく", a: "menulis" }, { k: "漢字", b: "かんじ", a: "kanji" }]
      },
      {
        id: 2008, tipe: "pilih",
        teks: "あした ここに <u>（　）</u>ますか。",
        tts: "あした ここに こられますか。",
        romaji: "Ashita koko ni koraremasu ka.",
        arti: "Besok bisakah kamu datang ke sini?",
        opsi: ["来られ", "来", "来り", "来て"],
        benar: "来られ",
        opsiArti: {
          "来られ": "bentuk potensial 来られる — benar",
          "来": "来ます — 'datang', bukan 'bisa datang'",
          "来り": "bukan bentuk yang ada",
          "来て": "bentuk て — salah"
        },
        penjelasan: "来る adalah kata kerja tidak beraturan: 来る → 来られる (こられる). Bentuk sopan 来られます. Jangan tertukar dengan 来る (きます).",
        kata: [{ k: "来る", b: "くる", a: "datang" }, { k: "都合", b: "つごう", a: "kondisi" }]
      },
      {
        id: 2009, tipe: "pilih",
        teks: "この まどは かぎが かかって いて、<u>（　）</u>ません。",
        tts: "この まどは かぎが かかって いて、あけられません。",
        romaji: "Kono mado wa kagi ga kakatte ite, akeraremasen.",
        arti: "Jendela ini terkunci, jadi tidak bisa dibuka.",
        opsi: ["開けられ", "開き", "開か", "開けて"],
        benar: "開けられ",
        opsiArti: {
          "開けられ": "bentuk potensial 開けられる — benar",
          "開き": "stem masu — salah",
          "開か": "bentuk negatif 開かない — salah",
          "開けて": "bentuk て — salah"
        },
        penjelasan: "開ける (membuka, transitif) → 開けられる (bisa membuka). Kalau 開く (terbuka, intransitif), bentuk potensialnya 開ける yang membingungkan — karena itu konteks kalimat penting.",
        kata: [{ k: "鍵", b: "かぎ", a: "kunci" }, { k: "開ける", b: "あける", a: "membuka" }]
      },
      {
        id: 2010, tipe: "pilih",
        teks: "すみません、もう 少し 大きな 声で <u>（　）</u>ますか。",
        tts: "すみません、もう すこし おおきな こえで はなせますか。",
        romaji: "Sumimasen, mou sukoshi ookina koe de hanasemasu ka.",
        arti: "Maaf, bisakah bicara dengan suara sedikit lebih besar?",
        opsi: ["話せ", "話し", "話さ", "話す"],
        benar: "話せ",
        opsiArti: {
          "話せ": "bentuk potensial — benar, 話せますか",
          "話し": "stem masu — salah",
          "話さ": "bentuk negatif — salah",
          "話す": "bentuk kamus — tidak cocok dengan ますか"
        },
        penjelasan: "Untuk meminta dengan sopan, bentuk 可能 + ますか dipakai: 話せますか. Bandingkan 話しても いいですか (bolehkah bicara) yang meminta izin.",
        kata: [{ k: "声", b: "こえ", a: "suara" }, { k: "大きな", b: "おおきな", a: "besar" }]
      },
      {
        id: 2011, tipe: "pilih",
        teks: "わたしは 車の うんてんが <u>（　）</u>ます。",
        tts: "わたしは くるまの うんてんが できます。",
        romaji: "Watashi wa kuruma no unten ga dekimasu.",
        arti: "Saya bisa mengemudikan mobil.",
        opsi: ["でき", "し", "さ", "して"],
        benar: "でき",
        opsiArti: {
          "でき": "bentuk potensial dari する — benar (できます)",
          "し": "stem masu します — salah",
          "さ": "bukan bentuk yang ada",
          "して": "bentuk て — salah"
        },
        penjelasan: "する tidak beraturan: bentuk potensialnya できる (bisa). Karena itu 運転が できます. Kata benda + が できます = bisa melakukan ~.",
        kata: [{ k: "運転", b: "うんてん", a: "mengemudi" }, { k: "出来る", b: "できる", a: "bisa" }]
      },
      {
        id: 2012, tipe: "pilih",
        teks: "この 本は 一週間で <u>（　）</u>ますよ。",
        tts: "この ほんは いっしゅうかんで よめますよ。",
        romaji: "Kono hon wa isshuukan de yomemasu yo.",
        arti: "Buku ini bisa selesai dibaca dalam seminggu, lho.",
        opsi: ["読め", "読み", "読ま", "読んで"],
        benar: "読め",
        opsiArti: {
          "読め": "bentuk potensial 読める — benar",
          "読み": "stem masu — salah",
          "読ま": "bentuk negatif — salah",
          "読んで": "bentuk て — salah"
        },
        penjelasan: "Bentuk potensial bisa juga menyatakan kemungkinan: 一週間で 読める = mungkin/bisa selesai dalam seminggu. で di sini menandai batas waktu.",
        kata: [{ k: "一週間", b: "いっしゅうかん", a: "satu minggu" }, { k: "読む", b: "よむ", a: "membaca" }]
      }
    ]
  },

  {
    kode: "ukemi",
    nama: "受身形",
    judul: "Bentuk Pasif",
    ikon: "受",
    ket: "Pilih bentuk pasif yang tepat untuk kalimat itu.",
    soal: [
      {
        id: 2101, tipe: "pilih",
        teks: "わたしは 先生に 作文を <u>（　）</u>ました。",
        tts: "わたしは せんせいに さくぶんを ほめられました。",
        romaji: "Watashi wa sensei ni sakubun o homeraremashita.",
        arti: "Saya dipuji guru karena karangan saya.",
        opsi: ["ほめられ", "ほめ", "ほめて", "ほめさせ"],
        benar: "ほめられ",
        opsiArti: {
          "ほめられ": "bentuk pasif 褒められる — benar",
          "ほめ": "stem masu — bukan pasif",
          "ほめて": "bentuk て — salah",
          "ほめさせ": "bentuk kausatif (menyuruh memuji) — salah"
        },
        penjelasan: "褒める (golongan 2) → 褒められる. Pelaku dalam kalimat pasif memakai に. Pola: [saya] は [pelaku] に [kata kerja pasif].",
        kata: [{ k: "褒める", b: "ほめる", a: "memuji" }, { k: "作文", b: "さくぶん", a: "karangan" }]
      },
      {
        id: 2102, tipe: "pilih",
        teks: "きのう、かえりに 雨に <u>（　）</u>ました。",
        tts: "きのう、かえりに あめに ふられました。",
        romaji: "Kinou, kaeri ni ame ni furaremashita.",
        arti: "Kemarin saat pulang saya kehujanan.",
        opsi: ["ふられ", "ふり", "ふって", "ふらせ"],
        benar: "ふられ",
        opsiArti: {
          "ふられ": "bentuk pasif 降られる — benar",
          "ふり": "stem masu — salah",
          "ふって": "bentuk て — salah",
          "ふらせ": "bentuk kausatif — salah"
        },
        penjelasan: "Pasif untuk hal yang merugikan: 雨に 降られる = kehujanan (dirugikan). Pola ini disebut 迷惑の受身 (pasif gangguan), sering dipakai dengan 雨・人・子ども.",
        kata: [{ k: "降る", b: "ふる", a: "turun (hujan)" }, { k: "帰り", b: "かえり", a: "perjalanan pulang" }]
      },
      {
        id: 2103, tipe: "pilih",
        teks: "弟に ケーキを <u>（　）</u>ました。",
        tts: "おとうとに ケーキを たべられました。",
        romaji: "Otouto ni keeki o taberaremashita.",
        arti: "Kue saya dimakan adik.",
        opsi: ["食べられ", "食べ", "食べさせ", "食べて"],
        benar: "食べられ",
        opsiArti: {
          "食べられ": "bentuk pasif 食べられる — benar",
          "食べ": "stem masu — salah",
          "食べさせ": "bentuk kausatif (menyuruh makan) — salah",
          "食べて": "bentuk て — salah"
        },
        penjelasan: "Pasif merugikan: 弟に ケーキを 食べられる = kue saya dimakan adik (saya dirugikan). Perhatikan objek tetap memakai を.",
        kata: [{ k: "弟", b: "おとうと", a: "adik laki-laki" }, { k: "食べる", b: "たべる", a: "makan" }]
      },
      {
        id: 2104, tipe: "pilih",
        teks: "この たてものは 100年前に <u>（　）</u>ました。",
        tts: "この たてものは ひゃくねんまえに たてられました。",
        romaji: "Kono tatemono wa hyaku-nen mae ni tateraremashita.",
        arti: "Gedung ini dibangun 100 tahun lalu.",
        opsi: ["たてられ", "たて", "たてさせ", "たって"],
        benar: "たてられ",
        opsiArti: {
          "たてられ": "bentuk pasif 建てられる — benar",
          "たて": "stem masu — salah",
          "たてさせ": "bentuk kausatif — salah",
          "たって": "berdiri (立って) — salah"
        },
        penjelasan: "建てる (mendirikan bangunan) → 建てられる. Karena pelakunya tidak diketahui atau tidak penting, kalimat pasif dipakai dan pelaku tidak disebut.",
        kata: [{ k: "建てる", b: "たてる", a: "mendirikan" }, { k: "建物", b: "たてもの", a: "bangunan" }]
      },
      {
        id: 2105, tipe: "pilih",
        teks: "わたしは 父に <u>（　）</u>ました。",
        tts: "わたしは ちちに しかられました。",
        romaji: "Watashi wa chichi ni shikararemashita.",
        arti: "Saya dimarahi ayah.",
        opsi: ["しかられ", "しかり", "しかって", "しからせ"],
        benar: "しかられ",
        opsiArti: {
          "しかられ": "bentuk pasif 叱られる — benar",
          "しかり": "stem masu — salah",
          "しかって": "bentuk て — salah",
          "しからせ": "bentuk kausatif — salah"
        },
        penjelasan: "叱る → 叱られる. Perhatikan bentuk て dari 叱る adalah 叱って, sedangkan pasifnya 叱られる — jangan tertukar.",
        kata: [{ k: "叱る", b: "しかる", a: "memarahi" }, { k: "父", b: "ちち", a: "ayah" }]
      },
      {
        id: 2106, tipe: "pilih",
        teks: "わたしは 友だちの パーティーに <u>（　）</u>ました。",
        tts: "わたしは ともだちの パーティーに しょうたいされました。",
        romaji: "Watashi wa tomodachi no paatii ni shoutai saremashita.",
        arti: "Saya diundang ke pesta teman.",
        opsi: ["招待され", "招待し", "招待して", "招待させ"],
        benar: "招待され",
        opsiArti: {
          "招待され": "bentuk pasif 招待される — benar",
          "招待し": "stem masu (aktif) — salah",
          "招待して": "bentuk て — salah",
          "招待させ": "bentuk kausatif — salah"
        },
        penjelasan: "Kata benda + する (招待する) → pasif 招待される. Pola ini banyak: 説明される, 利用される, 発表される.",
        kata: [{ k: "招待", b: "しょうたい", a: "undangan" }, { k: "招く", b: "まねく", a: "mengundang" }]
      },
      {
        id: 2107, tipe: "pilih",
        teks: "電車の 中で 足を <u>（　）</u>ました。",
        tts: "でんしゃの なかで あしを ふまれました。",
        romaji: "Densha no naka de ashi o fumaremashita.",
        arti: "Kaki saya diinjak di dalam kereta.",
        opsi: ["ふまれ", "ふみ", "ふんで", "ふませ"],
        benar: "ふまれ",
        opsiArti: {
          "ふまれ": "bentuk pasif 踏まれる — benar",
          "ふみ": "stem masu — salah",
          "ふんで": "bentuk て — salah",
          "ふませ": "bentuk kausatif — salah"
        },
        penjelasan: "踏む → 踏まれる. Pasif merugikan dengan bagian tubuh: 足を 踏まれる (kaki diinjak). Bagian tubuh tetap memakai を.",
        kata: [{ k: "踏む", b: "ふむ", a: "menginjak" }, { k: "足", b: "あし", a: "kaki" }]
      },
      {
        id: 2108, tipe: "pilih",
        teks: "この 歌は せかいじゅうで <u>（　）</u>ています。",
        tts: "この うたは せかいじゅうで うたわれています。",
        romaji: "Kono uta wa sekaijuu de utawarete imasu.",
        arti: "Lagu ini dinyanyikan di seluruh dunia.",
        opsi: ["歌われ", "歌い", "歌って", "歌わせ"],
        benar: "歌われ",
        opsiArti: {
          "歌われ": "bentuk pasif 歌われる — benar",
          "歌い": "stem masu — salah",
          "歌って": "bentuk て — salah",
          "歌わせ": "bentuk kausatif — salah"
        },
        penjelasan: "Pasif + 〜て います menyatakan keadaan yang berlangsung: 歌われています = sedang dinyanyikan/dinyanyikan orang. Pola ini sering dipakai untuk karya dan bangunan.",
        kata: [{ k: "歌う", b: "うたう", a: "menyanyi" }, { k: "世界中", b: "せかいじゅう", a: "seluruh dunia" }]
      },
      {
        id: 2109, tipe: "pilih",
        teks: "わたしは 友だちに <u>（　）</u>ました。",
        tts: "わたしは ともだちに よばれました。",
        romaji: "Watashi wa tomodachi ni yobaremashita.",
        arti: "Saya dipanggil teman.",
        opsi: ["よばれ", "よび", "よんで", "よばせ"],
        benar: "よばれ",
        opsiArti: {
          "よばれ": "bentuk pasif 呼ばれる — benar",
          "よび": "stem masu — salah",
          "よんで": "bentuk て (呼んで) — salah",
          "よばせ": "bentuk kausatif — salah"
        },
        penjelasan: "呼ぶ → 呼ばれる. 呼んで (memanggil, bentuk て) sering muncul dan mudah tertukar dengan 呼ばれて (dipanggil).",
        kata: [{ k: "呼ぶ", b: "よぶ", a: "memanggil" }, { k: "友だち", b: "ともだち", a: "teman" }]
      },
      {
        id: 2110, tipe: "pilih",
        teks: "この 小説は 若い 人に よく <u>（　）</u>ています。",
        tts: "この しょうせつは わかい ひとに よく よまれています。",
        romaji: "Kono shousetsu wa wakai hito ni yoku yomarete imasu.",
        arti: "Novel ini banyak dibaca orang muda.",
        opsi: ["読まれ", "読み", "読んで", "読ませ"],
        benar: "読まれ",
        opsiArti: {
          "読まれ": "bentuk pasif 読まれる — benar",
          "読み": "stem masu — salah",
          "読んで": "bentuk て — salah",
          "読ませ": "bentuk kausatif — salah"
        },
        penjelasan: "Pada pasif, pelaku memakai に: 若い 人に 読まれています. Ini menjelaskan karya yang populer tanpa menyebut pelaku tertentu.",
        kata: [{ k: "小説", b: "しょうせつ", a: "novel" }, { k: "若い", b: "わかい", a: "muda" }]
      }
    ]
  },

  {
    kode: "ichi",
    nama: "位置・方向",
    judul: "Posisi & Arah",
    ikon: "位",
    ket: "Pilih kata posisi atau arah yang tepat untuk kalimat itu.",
    soal: [
      {
        id: 2201, tipe: "pilih",
        teks: "つくえの <u>（　）</u>に 本が あります。",
        tts: "つくえの うえに ほんが あります。",
        romaji: "Tsukue no ue ni hon ga arimasu.",
        arti: "Di atas meja ada buku.",
        opsi: ["うえ", "した", "なか", "そと"],
        benar: "うえ",
        opsiArti: {
          "うえ": "atas (上) — benar",
          "した": "bawah (下)",
          "なか": "dalam (中)",
          "そと": "luar (外)"
        },
        penjelasan: "〜の 上に = di atas ~. Pola posisi: [benda] の [posisi] に [benda lain] が あります/います. あります untuk benda, います untuk makhluk hidup.",
        kata: [{ k: "上", b: "うえ", a: "atas" }, { k: "机", b: "つくえ", a: "meja" }]
      },
      {
        id: 2202, tipe: "pilih",
        teks: "いすの <u>（　）</u>に かばんが あります。",
        tts: "いすの したに かばんが あります。",
        romaji: "Isu no shita ni kaban ga arimasu.",
        arti: "Di bawah kursi ada tas.",
        opsi: ["した", "うえ", "よこ", "まえ"],
        benar: "した",
        opsiArti: {
          "した": "bawah (下) — benar",
          "うえ": "atas (上)",
          "よこ": "samping (横)",
          "まえ": "depan (前)"
        },
        penjelasan: "下 (した) = bawah. Perhatikan 下 dibaca した pada posisi, げ pada 地下 (ちか), dan くだ pada 下さい.",
        kata: [{ k: "下", b: "した", a: "bawah" }, { k: "鞄", b: "かばん", a: "tas" }]
      },
      {
        id: 2203, tipe: "pilih",
        teks: "えきの <u>（　）</u>に ぎんこうが あります。",
        tts: "えきの まえに ぎんこうが あります。",
        romaji: "Eki no mae ni ginkou ga arimasu.",
        arti: "Di depan stasiun ada bank.",
        opsi: ["まえ", "うしろ", "なか", "あいだ"],
        benar: "まえ",
        opsiArti: {
          "まえ": "depan (前) — benar",
          "うしろ": "belakang (後ろ)",
          "なか": "dalam (中)",
          "あいだ": "antara (間)"
        },
        penjelasan: "前 (まえ) = depan. Pasangannya 後ろ (うしろ) = belakang. Untuk '3 tahun lalu' dipakai 三年前 (さんねんまえ).",
        kata: [{ k: "前", b: "まえ", a: "depan" }, { k: "銀行", b: "ぎんこう", a: "bank" }]
      },
      {
        id: 2204, tipe: "pilih",
        teks: "スーパーと ゆうびんきょくの <u>（　）</u>に こうえんが あります。",
        tts: "スーパーと ゆうびんきょくの あいだに こうえんが あります。",
        romaji: "Suupaa to yuubinkyoku no aida ni kouen ga arimasu.",
        arti: "Di antara supermarket dan kantor pos ada taman.",
        opsi: ["あいだ", "となり", "まえ", "うえ"],
        benar: "あいだ",
        opsiArti: {
          "あいだ": "antara (間) — benar, dua benda disebutkan",
          "となり": "sebelah (隣) — hanya untuk satu sisi",
          "まえ": "depan (前)",
          "うえ": "atas (上)"
        },
        penjelasan: "〜と〜の 間に = di antara A dan B. 隣 dipakai untuk 'sebelah' satu benda: 駅の 隣 (di sebelah stasiun).",
        kata: [{ k: "間", b: "あいだ", a: "antara" }, { k: "隣", b: "となり", a: "sebelah" }]
      },
      {
        id: 2205, tipe: "pilih",
        teks: "まどの <u>（　）</u>に 子どもが あそんで います。",
        tts: "まどの そとに こどもが あそんで います。",
        romaji: "Mado no soto ni kodomo ga asonde imasu.",
        arti: "Di luar jendela ada anak-anak bermain.",
        opsi: ["そと", "なか", "うえ", "した"],
        benar: "そと",
        opsiArti: {
          "そと": "luar (外) — benar",
          "なか": "dalam (中)",
          "うえ": "atas (上)",
          "した": "bawah (下)"
        },
        penjelasan: "外 (そと) ↔ 中 (なか). 外 juga dibaca がい pada 外国人 (がいこくじん) dan 海外 (かいがい).",
        kata: [{ k: "外", b: "そと", a: "luar" }, { k: "遊ぶ", b: "あそぶ", a: "bermain" }]
      },
      {
        id: 2206, tipe: "pilih",
        teks: "田中さんの <u>（　）</u>に すわって いる 人は だれですか。",
        tts: "たなかさんの となりに すわって いる ひとは だれですか。",
        romaji: "Tanaka-san no tonari ni suwatte iru hito wa dare desu ka.",
        arti: "Siapa orang yang duduk di sebelah Tanaka?",
        opsi: ["となり", "あいだ", "むこう", "そと"],
        benar: "となり",
        opsiArti: {
          "となり": "sebelah (隣) — benar",
          "あいだ": "antara — perlu dua acuan",
          "むこう": "seberang (向こう)",
          "そと": "luar (外)"
        },
        penjelasan: "隣 = sebelah (satu sisi). 横 (よこ) juga berarti samping, tetapi 隣 lebih jelas untuk kursi yang bersebelahan.",
        kata: [{ k: "隣", b: "となり", a: "sebelah" }, { k: "座る", b: "すわる", a: "duduk" }]
      },
      {
        id: 2207, tipe: "pilih",
        teks: "かばんの <u>（　）</u>を 見て ください。",
        tts: "かばんの なかを みて ください。",
        romaji: "Kaban no naka o mite kudasai.",
        arti: "Tolong lihat bagian dalam tas.",
        opsi: ["なか", "そと", "うえ", "まえ"],
        benar: "なか",
        opsiArti: {
          "なか": "dalam (中) — benar",
          "そと": "luar (外)",
          "うえ": "atas (上)",
          "まえ": "depan (前)"
        },
        penjelasan: "中 (なか) = dalam. Pada kalimat ini dipakai を karena 見る transitif: 中を 見る = melihat bagian dalamnya.",
        kata: [{ k: "中", b: "なか", a: "dalam" }, { k: "見る", b: "みる", a: "melihat" }]
      },
      {
        id: 2208, tipe: "pilih",
        teks: "えきの <u>（　）</u>に コンビニが あります。",
        tts: "えきの ちかくに コンビニが あります。",
        romaji: "Eki no chikaku ni konbini ga arimasu.",
        arti: "Di dekat stasiun ada minimarket.",
        opsi: ["ちかく", "むこう", "あいだ", "なか"],
        benar: "ちかく",
        opsiArti: {
          "ちかく": "dekat (近く) — benar",
          "むこう": "seberang (向こう)",
          "あいだ": "antara (間)",
          "なか": "dalam (中)"
        },
        penjelasan: "近く = sekitar/dekat. 近く juga bisa berarti 'sebentar lagi' untuk waktu: 近く 出発します.",
        kata: [{ k: "近く", b: "ちかく", a: "dekat" }, { k: "店", b: "みせ", a: "toko" }]
      },
      {
        id: 2209, tipe: "pilih",
        teks: "川の <u>（　）</u>に 大きな 山が あります。",
        tts: "かわの むこうに おおきな やまが あります。",
        romaji: "Kawa no mukou ni ookina yama ga arimasu.",
        arti: "Di seberang sungai ada gunung besar.",
        opsi: ["むこう", "ちかく", "まえ", "うえ"],
        benar: "むこう",
        opsiArti: {
          "むこう": "seberang (向こう) — benar",
          "ちかく": "dekat (近く)",
          "まえ": "depan (前)",
          "うえ": "atas (上)"
        },
        penjelasan: "向こう = seberang/sisi yang jauh. Untuk arah dipakai 向こう側 (むこうがわ) = sisi seberang.",
        kata: [{ k: "向こう", b: "むこう", a: "seberang" }, { k: "川", b: "かわ", a: "sungai" }]
      },
      {
        id: 2210, tipe: "pilih",
        teks: "つくえの <u>（　）</u>に ごみばこが あります。",
        tts: "つくえの よこに ごみばこが あります。",
        romaji: "Tsukue no yoko ni gomibako ga arimasu.",
        arti: "Di samping meja ada tempat sampah.",
        opsi: ["よこ", "あいだ", "むこう", "した"],
        benar: "よこ",
        opsiArti: {
          "よこ": "samping (横) — benar",
          "あいだ": "antara (間)",
          "むこう": "seberang (向こう)",
          "した": "bawah (下)"
        },
        penjelasan: "横 (よこ) = samping (arah horizontal). 隣 (となり) lebih menekankan 'bersebelahan' dengan benda sejenis; 横 lebih umum untuk arah samping.",
        kata: [{ k: "横", b: "よこ", a: "samping" }, { k: "箱", b: "はこ", a: "kotak" }]
      },
      {
        id: 2211, tipe: "pilih",
        teks: "えきの <u>（　）</u>に 大きな 木が あります。",
        tts: "えきの うしろに おおきな きが あります。",
        romaji: "Eki no ushiro ni ookina ki ga arimasu.",
        arti: "Di belakang stasiun ada pohon besar.",
        opsi: ["うしろ", "まえ", "よこ", "そと"],
        benar: "うしろ",
        opsiArti: {
          "うしろ": "belakang (後ろ) — benar",
          "まえ": "depan (前)",
          "よこ": "samping (横)",
          "そと": "luar (外)"
        },
        penjelasan: "後ろ = belakang. Pasangan 前 ↔ 後ろ. Untuk 'setelah itu' dipakai 後で (あとで), bukan 後ろで.",
        kata: [{ k: "後ろ", b: "うしろ", a: "belakang" }, { k: "木", b: "き", a: "pohon" }]
      }
    ]
  }
];
