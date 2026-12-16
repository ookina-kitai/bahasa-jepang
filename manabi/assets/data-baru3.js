/* 学び — Tangga baru (paket 6)
   24. 授受表現 — memberi & menerima (あげる・もらう・くれる + bentuk sopan)
   25. 接尾辞・様子 — akhiran 〜そう・〜すぎる・〜やすい・〜にくい
   Semua soal orisinal, level N4.5. */

const STAGES_BARU_3 = [
  {
    kode: "hiju",
    nama: "授受表現",
    judul: "Memberi & Menerima",
    ikon: "授受",
    ket: "あげる・もらう・くれる dan bentuk sopannya: siapa memberi kepada siapa.",
    soal: [
      {
        id: 2401, tipe: "pilih",
        teks: "わたしは 友だちに たんじょうびの プレゼントを <u>（　）</u>。",
        tts: "わたしは ともだちに たんじょうびの プレゼントを あげました。",
        romaji: "Watashi wa tomodachi ni tanjoubi no purezento o agemashita.",
        arti: "Saya memberi hadiah ulang tahun kepada teman.",
        opsi: ["あげました", "もらいました", "くれました", "いただきました"],
        benar: "あげました",
        opsiArti: {
          "あげました": "memberi (dari saya ke orang lain) — benar",
          "もらいました": "menerima — arahnya terbalik",
          "くれました": "memberi kepada saya — pelakunya bukan saya",
          "いただきました": "menerima (sopan) — arahnya terbalik"
        },
        penjelasan: "あげる = saya (atau pihak saya) memberi kepada orang lain. Pelakunya わたし, penerimanya 友だちに.",
        kata: [{ k: "上げる", b: "あげる", a: "memberi" }, { k: "誕生日", b: "たんじょうび", a: "ulang tahun" }]
      },
      {
        id: 2402, tipe: "pilih",
        teks: "わたしは 先生に 国の おみやげを <u>（　）</u>。",
        tts: "わたしは せんせいに くにの おみやげを さしあげました。",
        romaji: "Watashi wa sensei ni kuni no omiyage o sashiagemashita.",
        arti: "Saya mempersembahkan oleh-oleh dari negara saya kepada guru.",
        opsi: ["さしあげました", "いただきました", "くれました", "もらいました"],
        benar: "さしあげました",
        opsiArti: {
          "さしあげました": "memberi (sopan, kepada atasan) — benar",
          "いただきました": "menerima (sopan) — arahnya terbalik",
          "くれました": "memberi kepada saya — pelakunya bukan saya",
          "もらいました": "menerima — arahnya terbalik"
        },
        penjelasan: "Ketika penerimanya orang yang lebih tinggi (先生), あげる diganti さしあげる. Arahnya tetap dari saya ke luar.",
        kata: [{ k: "差し上げる", b: "さしあげる", a: "memberi (sopan)" }, { k: "お土産", b: "おみやげ", a: "oleh-oleh" }]
      },
      {
        id: 2403, tipe: "pilih",
        teks: "わたしは 先生に じしょを <u>（　）</u>。",
        tts: "わたしは せんせいに じしょを いただきました。",
        romaji: "Watashi wa sensei ni jisho o itadakimashita.",
        arti: "Saya menerima kamus dari guru.",
        opsi: ["いただきました", "あげました", "くれました", "さしあげました"],
        benar: "いただきました",
        opsiArti: {
          "いただきました": "menerima (sopan) — benar",
          "あげました": "memberi — arahnya terbalik",
          "くれました": "memberi kepada saya — tidak dipakai bila saya penerimanya dan subjeknya saya",
          "さしあげました": "memberi (sopan) — arahnya terbalik"
        },
        penjelasan: "もらう → いただく bila pemberinya orang yang dihormati. Pola: [penerima] は [pemberi] に 〜を いただく.",
        kata: [{ k: "頂く", b: "いただく", a: "menerima (sopan)" }, { k: "辞書", b: "じしょ", a: "kamus" }]
      },
      {
        id: 2404, tipe: "pilih",
        teks: "友だちが わたしに おかしを <u>（　）</u>。",
        tts: "ともだちが わたしに おかしを くれました。",
        romaji: "Tomodachi ga watashi ni okashi o kuremashita.",
        arti: "Teman memberi saya kue.",
        opsi: ["くれました", "あげました", "もらいました", "いただきました"],
        benar: "くれました",
        opsiArti: {
          "くれました": "memberi kepada saya — benar, pelakunya 友だち",
          "あげました": "memberi dari saya — pelakunya salah",
          "もらいました": "menerima — saya jadi penerima, bukan pemberi",
          "いただきました": "menerima (sopan) — arahnya terbalik"
        },
        penjelasan: "くれる = orang lain memberi kepada saya. Pelakunya ditandai が (友だちが), penerimanya わたしに.",
        kata: [{ k: "呉れる", b: "くれる", a: "memberi (kepada saya)" }, { k: "お菓子", b: "おかし", a: "kue" }]
      },
      {
        id: 2405, tipe: "pilih",
        teks: "これは 母が わたしに <u>（　）</u> 時計です。",
        tts: "これは ははが わたしに くれた とけいです。",
        romaji: "Kore wa haha ga watashi ni kureta tokei desu.",
        arti: "Ini jam yang ibu berikan kepada saya.",
        opsi: ["くれた", "あげた", "もらった", "いただいた"],
        benar: "くれた",
        opsiArti: {
          "くれた": "memberi kepada saya — benar",
          "あげた": "memberi dari saya — pelakunya salah",
          "もらった": "menerima — arahnya terbalik",
          "いただいた": "menerima (sopan) — arahnya terbalik"
        },
        penjelasan: "Pada klausa penjelas 母が わたしに 〜くれた, pemberinya 母 dan penerimanya わたし, jadi dipakai くれる.",
        kata: [{ k: "母", b: "はは", a: "ibu" }, { k: "時計", b: "とけい", a: "jam" }]
      },
      {
        id: 2406, tipe: "pilih",
        teks: "先生が わたしに 作文を 直して <u>（　）</u>。",
        tts: "せんせいが わたしに さくぶんを なおして くださいました。",
        romaji: "Sensei ga watashi ni sakubun o naoshite kudasaimashita.",
        arti: "Guru berkenan memperbaiki karangan saya.",
        opsi: ["くださいました", "いただきました", "あげました", "もらいました"],
        benar: "くださいました",
        opsiArti: {
          "くださいました": "berkenan melakukan untuk saya (sopan) — benar",
          "いただきました": "menerima jasa — tetapi subjeknya harus saya, bukan 先生が",
          "あげました": "saya melakukan untuk orang — arahnya terbalik",
          "もらいました": "menerima — subjeknya harus saya"
        },
        penjelasan: "〜て くださる = orang yang dihormati berkenan melakukan sesuatu untuk saya. Karena subjeknya 先生が, dipakai くださいました.",
        kata: [{ k: "下さる", b: "くださる", a: "berkenan memberi" }, { k: "直す", b: "なおす", a: "memperbaiki" }]
      },
      {
        id: 2407, tipe: "pilih",
        teks: "わたしは 先生に 発音を 見て <u>（　）</u>。",
        tts: "わたしは せんせいに はつおんを みて いただきました。",
        romaji: "Watashi wa sensei ni hatsuon o mite itadakimashita.",
        arti: "Saya meminta guru memeriksa pelafalan saya.",
        opsi: ["いただきました", "あげました", "くれました", "やりました"],
        benar: "いただきました",
        opsiArti: {
          "いただきました": "menerima jasa (sopan) — benar",
          "あげました": "saya melakukan untuk guru — arahnya terbalik",
          "くれました": "guru memberi kepada saya — tetapi subjeknya わたし",
          "やりました": "memberi kepada hewan/tanaman — tidak cocok"
        },
        penjelasan: "〜て いただく = saya menerima jasa dari orang lain. Subjeknya わたし, pelakunya ditandai に (先生に).",
        kata: [{ k: "発音", b: "はつおん", a: "pelafalan" }, { k: "見る", b: "みる", a: "melihat/memeriksa" }]
      },
      {
        id: 2408, tipe: "pilih",
        teks: "かさが なかったので、田中さんに 貸して <u>（　）</u>。",
        tts: "かさが なかったので、たなかさんに かして もらいました。",
        romaji: "Kasa ga nakatta node, Tanaka-san ni kashite moraimashita.",
        arti: "Karena tidak punya payung, saya dipinjami oleh Tanaka.",
        opsi: ["もらいました", "あげました", "くれました", "やりました"],
        benar: "もらいました",
        opsiArti: {
          "もらいました": "menerima jasa — benar, saya yang tidak punya payung",
          "あげました": "saya meminjamkan — bertentangan dengan かさが なかった",
          "くれました": "Tanaka memberi kepada saya — tetapi partikelnya に, bukan が",
          "やりました": "memberi kepada hewan — tidak cocok"
        },
        penjelasan: "Karena pembicara yang tidak punya payung, ia menerima jasa: 貸して もらう. Pelakunya ditandai に (田中さんに).",
        kata: [{ k: "貸す", b: "かす", a: "meminjamkan" }, { k: "傘", b: "かさ", a: "payung" }]
      },
      {
        id: 2409, tipe: "pilih",
        teks: "わたしは 田中さんに かさを 貸して <u>（　）</u>。",
        tts: "わたしは たなかさんに かさを かして あげました。",
        romaji: "Watashi wa Tanaka-san ni kasa o kashite agemashita.",
        arti: "Saya meminjamkan payung kepada Tanaka.",
        opsi: ["あげました", "もらいました", "くれました", "いただきました"],
        benar: "あげました",
        opsiArti: {
          "あげました": "melakukan untuk orang lain — benar",
          "もらいました": "menerima jasa — arahnya terbalik",
          "くれました": "memberi kepada saya — pelakunya bukan saya",
          "いただきました": "menerima (sopan) — arahnya terbalik"
        },
        penjelasan: "〜て あげる = saya melakukan sesuatu untuk orang lain. Bandingkan dengan 貸して もらう (saya menerima jasa).",
        kata: [{ k: "貸す", b: "かす", a: "meminjamkan" }, { k: "田中", b: "たなか", a: "Tanaka" }]
      },
      {
        id: 2410, tipe: "pilih",
        teks: "妹が わたしの 宿題を 手伝って <u>（　）</u>。",
        tts: "いもうとが わたしの しゅくだいを てつだって くれました。",
        romaji: "Imouto ga watashi no shukudai o tetsudatte kuremashita.",
        arti: "Adik perempuan membantu PR saya.",
        opsi: ["くれました", "あげました", "もらいました", "いただきました"],
        benar: "くれました",
        opsiArti: {
          "くれました": "membantu saya — benar, pelakunya 妹",
          "あげました": "saya membantu adik — arahnya terbalik",
          "もらいました": "menerima — subjeknya harus saya",
          "いただきました": "menerima (sopan) — tidak untuk adik"
        },
        penjelasan: "Yang menerima manfaat adalah わたし, pelakunya 妹, jadi dipakai 手伝って くれる.",
        kata: [{ k: "手伝う", b: "てつだう", a: "membantu" }, { k: "妹", b: "いもうと", a: "adik perempuan" }]
      },
      {
        id: 2411, tipe: "pilih",
        teks: "わたしは 毎朝 犬に えさを <u>（　）</u>。",
        tts: "わたしは まいあさ いぬに えさを やります。",
        romaji: "Watashi wa maiasa inu ni esa o yarimasu.",
        arti: "Saya memberi makan anjing setiap pagi.",
        opsi: ["やります", "もらいます", "くれます", "いただきます"],
        benar: "やります",
        opsiArti: {
          "やります": "memberi kepada hewan/tanaman — benar",
          "もらいます": "menerima — arahnya terbalik",
          "くれます": "memberi kepada saya — pelakunya bukan saya",
          "いただきます": "menerima (sopan) — arahnya terbalik"
        },
        penjelasan: "Untuk hewan dan tanaman dipakai やる, bukan あげる: 犬に えさを やる, 花に 水を やる.",
        kata: [{ k: "遣る", b: "やる", a: "memberi (hewan/tanaman)" }, { k: "餌", b: "えさ", a: "pakan" }]
      },
      {
        id: 2412, tipe: "pilih",
        teks: "おばあさんが 電車で わたしに 席を ゆずって <u>（　）</u>。",
        tts: "おばあさんが でんしゃで わたしに せきを ゆずって くれました。",
        romaji: "Obaasan ga densha de watashi ni seki o yuzutte kuremashita.",
        arti: "Nenek itu mempersilakan saya duduk di kursinya di kereta.",
        opsi: ["くれました", "あげました", "もらいました", "いただきました"],
        benar: "くれました",
        opsiArti: {
          "くれました": "memberi kepada saya — benar",
          "あげました": "saya memberi — arahnya terbalik",
          "もらいました": "menerima — subjeknya harus saya",
          "いただきました": "menerima (sopan) — arahnya terbalik"
        },
        penjelasan: "ゆずって くれる = menyerahkan sesuatu (kursi) kepada pembicara. Penerimanya わたしに.",
        kata: [{ k: "譲る", b: "ゆずる", a: "menyerahkan" }, { k: "席", b: "せき", a: "kursi/tempat duduk" }]
      },
      {
        id: 2413, tipe: "pilih",
        teks: "友だちに 映画の チケットを <u>（　）</u>、いっしょに 見ました。",
        tts: "ともだちに えいがの チケットを もらって、いっしょに みました。",
        romaji: "Tomodachi ni eiga no chiketto o moratte, issho ni mimashita.",
        arti: "Saya mendapat tiket film dari teman, lalu menontonnya bersama.",
        opsi: ["もらって", "あげて", "くれて", "やって"],
        benar: "もらって",
        opsiArti: {
          "もらって": "menerima — benar, pemberi ditandai に",
          "あげて": "memberi — arahnya terbalik",
          "くれて": "memberi kepada saya — pelakunya harus が, bukan に",
          "やって": "memberi kepada hewan — tidak cocok"
        },
        penjelasan: "Karena pemberinya ditandai に (友だちに), kata kerjanya もらう. Kalau memakai くれる, partikelnya harus 友だちが.",
        kata: [{ k: "貰う", b: "もらう", a: "menerima" }, { k: "切符", b: "きっぷ", a: "tiket" }]
      },
      {
        id: 2414, tipe: "pilih",
        teks: "この 本は 先生が <u>（　）</u> ものです。",
        tts: "この ほんは せんせいが くださった ものです。",
        romaji: "Kono hon wa sensei ga kudasaru mono desu.",
        arti: "Buku ini adalah buku yang guru berikan.",
        opsi: ["くださった", "いただいた", "あげた", "もらった"],
        benar: "くださった",
        opsiArti: {
          "くださった": "memberi kepada saya (sopan) — benar, pelakunya 先生が",
          "いただいた": "menerima (sopan) — subjeknya harus saya",
          "あげた": "saya memberi — arahnya terbalik",
          "もらった": "menerima — subjeknya harus saya"
        },
        penjelasan: "Pelakunya 先生が dan penerimanya pembicara, jadi dipakai bentuk sopan dari くれる, yaitu くださる.",
        kata: [{ k: "下さる", b: "くださる", a: "berkenan memberi" }, { k: "先生", b: "せんせい", a: "guru" }]
      },
      {
        id: 2415, tipe: "pilih",
        teks: "わたしは 田中さんに 駅まで 車で 送って <u>（　）</u>。",
        tts: "わたしは たなかさんに えきまで くるまで おくって もらいました。",
        romaji: "Watashi wa Tanaka-san ni eki made kuruma de okutte moraimashita.",
        arti: "Saya diantar Tanaka dengan mobil sampai stasiun.",
        opsi: ["もらいました", "あげました", "くれました", "くださいました"],
        benar: "もらいました",
        opsiArti: {
          "もらいました": "menerima jasa — benar, pelakunya 田中さんに",
          "あげました": "saya mengantar Tanaka — arahnya terbalik",
          "くれました": "memberi kepada saya — partikelnya harus が",
          "くださいました": "berkenan memberi (sopan) — partikelnya harus が"
        },
        penjelasan: "送って もらう = diantar (menerima jasa). Karena pelakunya ditandai に, dipakai もらう, bukan くれる.",
        kata: [{ k: "送る", b: "おくる", a: "mengantar" }, { k: "駅", b: "えき", a: "stasiun" }]
      },
      {
        id: 2416, tipe: "pilih",
        teks: "だれが その 花を <u>（　）</u> のですか。",
        tts: "だれが その はなを くれた のですか。",
        romaji: "Dare ga sono hana o kureta no desu ka.",
        arti: "Siapa yang memberi bunga itu kepada saya?",
        opsi: ["くれた", "あげた", "もらった", "いただいた"],
        benar: "くれた",
        opsiArti: {
          "くれた": "memberi kepada saya — benar",
          "あげた": "memberi dari saya — pelakunya bukan saya",
          "もらった": "menerima — arahnya terbalik",
          "いただいた": "menerima (sopan) — arahnya terbalik"
        },
        penjelasan: "だれが menanyakan pelaku. Karena bunganya diterima pembicara, kata kerjanya くれる.",
        kata: [{ k: "花", b: "はな", a: "bunga" }, { k: "誰", b: "だれ", a: "siapa" }]
      }
    ]
  },

  {
    kode: "setsuji",
    nama: "接尾辞・様子",
    judul: "Akhiran & Kesan",
    ikon: "接辞",
    ket: "〜そう (kelihatannya), 〜すぎる (terlalu), 〜やすい (mudah), 〜にくい (sulit).",
    soal: [
      {
        id: 2501, tipe: "pilih",
        teks: "この ケーキは とても おいし<u>（　）</u>です。",
        tts: "この ケーキは とても おいしそうです。",
        romaji: "Kono keeki wa totemo oishisou desu.",
        arti: "Kue ini kelihatannya sangat enak.",
        opsi: ["そう", "らしい", "よう", "みたい"],
        benar: "そう",
        opsiArti: {
          "そう": "kelihatannya — benar, menempel pada stem おいし",
          "らしい": "kabarnya — butuh bentuk kamus おいしいらしい",
          "よう": "sepertinya — butuh bentuk kamus おいしいよう",
          "みたい": "seperti — butuh bentuk kamus おいしいみたい"
        },
        penjelasan: "〜そう untuk kesan dari penglihatan menempel pada stem: おいしい → おいしそう. らしい・よう・みたい menempel pada bentuk kamus utuh.",
        kata: [{ k: "美味しい", b: "おいしい", a: "enak" }, { k: "様", b: "そう", a: "kelihatannya" }]
      },
      {
        id: 2502, tipe: "pilih",
        teks: "空が くらく なりました。雨が ふり<u>（　）</u>です。",
        tts: "そらが くらく なりました。あめが ふりそうです。",
        romaji: "Sora ga kuraku narimashita. Ame ga furisou desu.",
        arti: "Langit menjadi gelap. Sepertinya akan hujan.",
        opsi: ["そう", "よう", "らしい", "みたい"],
        benar: "そう",
        opsiArti: {
          "そう": "sepertinya akan — benar, menempel pada stem ふり",
          "よう": "sepertinya — butuh ふるよう",
          "らしい": "kabarnya — butuh ふるらしい",
          "みたい": "seperti — butuh ふるみたい"
        },
        penjelasan: "Untuk tanda-tanda yang terlihat, dipakai stem + そう: ふる → ふりそう. Bentuk lain butuh kata kerja utuh.",
        kata: [{ k: "空", b: "そら", a: "langit" }, { k: "降る", b: "ふる", a: "turun (hujan)" }]
      },
      {
        id: 2503, tipe: "pilih",
        teks: "この くつは とても 歩き<u>（　）</u>です。",
        tts: "この くつは とても あるきやすいです。",
        romaji: "Kono kutsu wa totemo arukiyasui desu.",
        arti: "Sepatu ini sangat nyaman dipakai berjalan.",
        opsi: ["やすい", "にくい", "すぎる", "たい"],
        benar: "やすい",
        opsiArti: {
          "やすい": "mudah ~ — benar",
          "にくい": "sulit ~ — kebalikannya",
          "すぎる": "terlalu ~ — menyatakan kadar berlebihan",
          "たい": "ingin ~ — menyatakan keinginan pembicara"
        },
        penjelasan: "〜やすい = mudah melakukan ~. 歩きやすい = mudah/nyaman dipakai berjalan.",
        kata: [{ k: "靴", b: "くつ", a: "sepatu" }, { k: "歩く", b: "あるく", a: "berjalan" }]
      },
      {
        id: 2504, tipe: "pilih",
        teks: "この 本は 漢字が 多くて、読み<u>（　）</u>です。",
        tts: "この ほんは かんじが おおくて、よみにくいです。",
        romaji: "Kono hon wa kanji ga ookute, yominikui desu.",
        arti: "Buku ini banyak kanjinya, jadi sulit dibaca.",
        opsi: ["にくい", "やすい", "すぎる", "たい"],
        benar: "にくい",
        opsiArti: {
          "にくい": "sulit ~ — benar, banyak kanji membuatnya sulit",
          "やすい": "mudah ~ — bertentangan dengan 漢字が 多くて",
          "すぎる": "terlalu ~ — bukan soal mudah/sulit",
          "たい": "ingin ~ — menyatakan keinginan"
        },
        penjelasan: "〜にくい = sulit melakukan ~. Pasangan 〜やすい (mudah) ↔ 〜にくい (sulit).",
        kata: [{ k: "読む", b: "よむ", a: "membaca" }, { k: "漢字", b: "かんじ", a: "kanji" }]
      },
      {
        id: 2505, tipe: "pilih",
        teks: "ゆうべ 食べ<u>（　）</u>、おなかが いたいです。",
        tts: "ゆうべ たべすぎて、おなかが いたいです。",
        romaji: "Yuube tabesugite, onaka ga itai desu.",
        arti: "Tadi malam saya makan terlalu banyak, jadi perut sakit.",
        opsi: ["すぎて", "やすくて", "にくくて", "たくて"],
        benar: "すぎて",
        opsiArti: {
          "すぎて": "terlalu ~ — benar, penyebab sakit perut",
          "やすくて": "mudah ~ — tidak masuk akal di sini",
          "にくくて": "sulit ~ — tidak masuk akal di sini",
          "たくて": "ingin ~ — bukan penyebab"
        },
        penjelasan: "〜すぎる = terlalu ~. 食べすぎて = karena makan terlalu banyak.",
        kata: [{ k: "食べる", b: "たべる", a: "makan" }, { k: "お腹", b: "おなか", a: "perut" }]
      },
      {
        id: 2506, tipe: "pilih",
        teks: "この かばんは 高<u>（　）</u>です。",
        tts: "この かばんは たかすぎます。",
        romaji: "Kono kaban wa takasugimasu.",
        arti: "Tas ini terlalu mahal.",
        opsi: ["すぎます", "やすいです", "にくいです", "そうです"],
        benar: "すぎます",
        opsiArti: {
          "すぎます": "terlalu — benar, 高い → 高すぎる",
          "やすいです": "murah/mudah — bukan akhiran untuk ini",
          "にくいです": "sulit — tidak cocok dengan harga",
          "そうです": "kelihatannya mahal — tidak menyatakan 'terlalu'"
        },
        penjelasan: "Kata sifat い: buang い lalu tambah すぎる. 高い → 高すぎる = terlalu mahal.",
        kata: [{ k: "高い", b: "たかい", a: "mahal/tinggi" }, { k: "鞄", b: "かばん", a: "tas" }]
      },
      {
        id: 2507, tipe: "pilih",
        teks: "この しごとは むずかし<u>（　）</u>です。",
        tts: "この しごとは むずかしそうです。",
        romaji: "Kono shigoto wa muzukashisou desu.",
        arti: "Pekerjaan ini kelihatannya sulit.",
        opsi: ["そう", "よう", "らしい", "みたい"],
        benar: "そう",
        opsiArti: {
          "そう": "kelihatannya — benar, menempel pada stem むずかし",
          "よう": "sepertinya — butuh むずかしいよう",
          "らしい": "kabarnya — butuh むずかしいらしい",
          "みたい": "seperti — butuh むずかしいみたい"
        },
        penjelasan: "Stem kata sifat い + そう. むずかしい → むずかしそう. Hati-hati: いい → よさそう (tidak beraturan).",
        kata: [{ k: "難しい", b: "むずかしい", a: "sulit" }, { k: "仕事", b: "しごと", a: "pekerjaan" }]
      },
      {
        id: 2508, tipe: "pilih",
        teks: "この へやは しずか<u>（　）</u>です。",
        tts: "この へやは しずかそうです。",
        romaji: "Kono heya wa shizukasou desu.",
        arti: "Kamar ini kelihatannya tenang.",
        opsi: ["そう", "くそう", "にそう", "なそう"],
        benar: "そう",
        opsiArti: {
          "そう": "kelihatannya — benar, kata sifat な langsung + そう",
          "くそう": "bentuk keliru — く dipakai untuk kata sifat い",
          "にそう": "bentuk keliru — に tidak dipakai sebelum そう",
          "なそう": "bentuk keliru — な tidak dipakai sebelum そう"
        },
        penjelasan: "Kata sifat な + そう tanpa perubahan: しずか → しずかそう. Jangan menambah く, に, atau な.",
        kata: [{ k: "静か", b: "しずか", a: "tenang" }, { k: "部屋", b: "へや", a: "kamar" }]
      },
      {
        id: 2509, tipe: "pilih",
        teks: "この ペンは とても 書き<u>（　）</u>です。",
        tts: "この ペンは とても かきやすいです。",
        romaji: "Kono pen wa totemo kakiyasui desu.",
        arti: "Pulpen ini sangat enak (mudah) dipakai menulis.",
        opsi: ["やすい", "にくい", "すぎる", "そう"],
        benar: "やすい",
        opsiArti: {
          "やすい": "mudah ~ — benar",
          "にくい": "sulit ~ — kebalikannya",
          "すぎる": "terlalu ~ — bukan soal mudah/sulit",
          "そう": "kelihatannya — tidak menyatakan kemudahan"
        },
        penjelasan: "書きやすい = mudah dipakai menulis. Akhiran ini menempel pada stem masu: 書きます → 書き + やすい.",
        kata: [{ k: "書く", b: "かく", a: "menulis" }, { k: "ペン", b: "ぺん", a: "pulpen" }]
      },
      {
        id: 2510, tipe: "pilih",
        teks: "この みちは せまくて、通り<u>（　）</u>です。",
        tts: "この みちは せまくて、とおりにくいです。",
        romaji: "Kono michi wa semakute, toorinikui desu.",
        arti: "Jalan ini sempit, jadi sulit dilalui.",
        opsi: ["にくい", "やすい", "すぎる", "そう"],
        benar: "にくい",
        opsiArti: {
          "にくい": "sulit ~ — benar, karena jalannya sempit",
          "やすい": "mudah ~ — bertentangan dengan せまくて",
          "すぎる": "terlalu ~ — tidak menyatakan sulit",
          "そう": "kelihatannya — tidak cocok di sini"
        },
        penjelasan: "通りにくい = sulit dilalui. Lawan katanya 通りやすい (mudah dilalui).",
        kata: [{ k: "道", b: "みち", a: "jalan" }, { k: "狭い", b: "せまい", a: "sempit" }]
      },
      {
        id: 2511, tipe: "pilih",
        teks: "ゆうべは 飲み<u>（　）</u>、頭が いたいです。",
        tts: "ゆうべは のみすぎて、あたまが いたいです。",
        romaji: "Yuube wa nomisugite, atama ga itai desu.",
        arti: "Tadi malam saya minum terlalu banyak, jadi kepala sakit.",
        opsi: ["すぎて", "やすくて", "にくくて", "そうで"],
        benar: "すぎて",
        opsiArti: {
          "すぎて": "terlalu ~ — benar",
          "やすくて": "mudah ~ — tidak masuk akal",
          "にくくて": "sulit ~ — tidak masuk akal",
          "そうで": "kelihatannya — bukan penyebab sakit kepala"
        },
        penjelasan: "飲みすぎて = karena minum terlalu banyak. 〜すぎる menyatakan kadar yang melewati batas.",
        kata: [{ k: "飲む", b: "のむ", a: "minum" }, { k: "頭", b: "あたま", a: "kepala" }]
      },
      {
        id: 2512, tipe: "pilih",
        teks: "まだ 食べた ことが ありませんが、この りょうりは おいし<u>（　）</u>ですね。",
        tts: "まだ たべた ことが ありませんが、この りょうりは おいしそうですね。",
        romaji: "Mada tabeta koto ga arimasen ga, kono ryouri wa oishisou desu ne.",
        arti: "Saya belum pernah makan, tetapi masakan ini kelihatannya enak.",
        opsi: ["そう", "すぎ", "やすい", "にくい"],
        benar: "そう",
        opsiArti: {
          "そう": "kelihatannya — benar, belum dicoba jadi hanya kesan",
          "すぎ": "terlalu — belum tahu rasanya, tidak mungkin menilai kadar",
          "やすい": "mudah — tidak cocok untuk makanan",
          "にくい": "sulit — tidak cocok untuk makanan"
        },
        penjelasan: "Karena belum pernah makan (まだ 食べた ことが ありません), hanya bisa menilai dari tampilan: おいしそう.",
        kata: [{ k: "料理", b: "りょうり", a: "masakan" }, { k: "食べる", b: "たべる", a: "makan" }]
      },
      {
        id: 2513, tipe: "pilih",
        teks: "この ナイフは よく 切れて、使い<u>（　）</u>です。",
        tts: "この ナイフは よく きれて、つかいやすいです。",
        romaji: "Kono naifu wa yoku kirete, tsukaiyasui desu.",
        arti: "Pisau ini tajam, jadi mudah dipakai.",
        opsi: ["やすい", "にくい", "すぎる", "たい"],
        benar: "やすい",
        opsiArti: {
          "やすい": "mudah ~ — benar, karena tahun",
          "にくい": "sulit ~ — bertentangan dengan よく 切れて",
          "すぎる": "terlalu ~ — bukan soal kemudahan",
          "たい": "ingin ~ — menyatakan keinginan"
        },
        penjelasan: "使いやすい = mudah dipakai. Alasannya よく 切れて (tajam/cutting well).",
        kata: [{ k: "使う", b: "つかう", a: "memakai" }, { k: "切れる", b: "きれる", a: "tajam/terpotong" }]
      },
      {
        id: 2514, tipe: "pilih",
        teks: "この 字は 小さくて、見<u>（　）</u>です。",
        tts: "この じは ちいさくて、みにくいです。",
        romaji: "Kono ji wa chiisakute, minikui desu.",
        arti: "Tulisan ini kecil, jadi sulit dilihat.",
        opsi: ["にくい", "やすい", "すぎる", "そう"],
        benar: "にくい",
        opsiArti: {
          "にくい": "sulit ~ — benar, karena tulisannya kecil",
          "やすい": "mudah ~ — bertentangan dengan 小さくて",
          "すぎる": "terlalu ~ — tidak menyatakan sulit",
          "そう": "kelihatannya — tidak cocok"
        },
        penjelasan: "見にくい = sulit dilihat. Perhatikan 見にくい juga bisa berarti 'jelek rupanya', tetapi di sini jelas soal keterbacaan.",
        kata: [{ k: "字", b: "じ", a: "tulisan/huruf" }, { k: "小さい", b: "ちいさい", a: "kecil" }]
      },
      {
        id: 2515, tipe: "pilih",
        teks: "ケーキを 作り<u>（　）</u>、へやが あまい においで いっぱいです。",
        tts: "ケーキを つくりすぎて、へやが あまい においで いっぱいです。",
        romaji: "Keeki o tsukurisugite, heya ga amai nioi de ippai desu.",
        arti: "Karena membuat kue terlalu banyak, kamar penuh bau manis.",
        opsi: ["すぎて", "やすくて", "にくくて", "たくて"],
        benar: "すぎて",
        opsiArti: {
          "すぎて": "terlalu ~ — benar, jumlahnya berlebihan",
          "やすくて": "mudah ~ — tidak cocok",
          "にくくて": "sulit ~ — tidak cocok",
          "たくて": "ingin ~ — bukan penyebab"
        },
        penjelasan: "作りすぎて = karena membuat terlalu banyak. 〜すぎる bisa dipakai untuk jumlah maupun kadar.",
        kata: [{ k: "作る", b: "つくる", a: "membuat" }, { k: "匂い", b: "におい", a: "bau" }]
      },
      {
        id: 2516, tipe: "pilih",
        teks: "あの 人は とても 親切<u>（　）</u>です。",
        tts: "あの ひとは とても しんせつそうです。",
        romaji: "Ano hito wa totemo shinsetsusou desu.",
        arti: "Orang itu kelihatannya sangat baik.",
        opsi: ["そう", "くそう", "にそう", "なそう"],
        benar: "そう",
        opsiArti: {
          "そう": "kelihatannya — benar, kata sifat な langsung + そう",
          "くそう": "bentuk keliru untuk kata sifat な",
          "にそう": "bentuk keliru",
          "なそう": "bentuk keliru"
        },
        penjelasan: "親切 adalah kata sifat な, jadi 親切 + そう = 親切そう. Sama seperti しずかそう dan 元気そう.",
        kata: [{ k: "親切", b: "しんせつ", a: "baik hati" }, { k: "人", b: "ひと", a: "orang" }]
      }
    ]
  }
];
