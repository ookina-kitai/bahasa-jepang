/* 学び — Manabi
   Paket soal tambahan 1 (tangga 1–4).
   Semua kalimat, pilihan, dan penjelasan ditulis orisinal untuk level N4.5.
   File ini dimuat SEBELUM app.js; app.js menggabungkannya ke STAGES. */

const TAMBAHAN_1 = {

  /* ================= 1. 漢字の読み ================= */
  "kanji-baca": [
    {
      id: 116, tipe: "kanji-baca",
      teks: "わたしは <u>世界</u>の れきしを べんきょうして います。",
      tts: "わたしは せかいの れきしを べんきょうして います。",
      romaji: "Watashi wa sekai no rekishi o benkyou shite imasu.",
      arti: "Saya sedang belajar sejarah dunia.",
      opsi: ["せかい", "せがい", "よかい", "せいかい"],
      benar: "せかい",
      opsiArti: {
        "せかい": "dunia (世界) — benar",
        "せがい": "ada dakuten pada がい — keliru",
        "よかい": "bukan bacaan 世界",
        "せいかい": "正解 (jawaban benar) — beda kata"
      },
      penjelasan: "世界 = せかい. 世 berarti dunia/generasi, 界 berarti batas/lingkup. Kata turunannya 世界中 (せかいじゅう) = seluruh dunia.",
      kata: [{ k: "世界", b: "せかい", a: "dunia" }, { k: "歴史", b: "れきし", a: "sejarah" }]
    },
    {
      id: 117, tipe: "kanji-baca",
      teks: "あした、友だちを <u>空港</u>まで むかえに 行きます。",
      tts: "あした、ともだちを くうこうまで むかえに いきます。",
      romaji: "Ashita, tomodachi o kuukou made mukae ni ikimasu.",
      arti: "Besok saya pergi menjemput teman di bandara.",
      opsi: ["くうこう", "そらこう", "くうごう", "からこう"],
      benar: "くうこう",
      opsiArti: {
        "くうこう": "bandara (空港) — benar",
        "そらこう": "空 dibaca そら (cara kun) — untuk 空港 dipakai くう",
        "くうごう": "港 dibaca ごう — keliru",
        "からこう": "空 dibaca から (arti 'kosong') — keliru"
      },
      penjelasan: "空港 = くうこう. 空 dibaca くう pada 空気 (くうき), 空中 (くうちゅう). 港 dibaca みなと sendiri, tetapi menjadi こう dalam 空港, 漁港 (ぎょこう).",
      kata: [{ k: "空港", b: "くうこう", a: "bandara" }, { k: "迎え", b: "むかえ", a: "penjemputan" }]
    },
    {
      id: 118, tipe: "kanji-baca",
      teks: "けんこうの ために、まいあさ <u>運動</u>を して います。",
      tts: "けんこうの ために、まいあさ うんどうを して います。",
      romaji: "Kenkou no tame ni, maiasa undou o shite imasu.",
      arti: "Demi kesehatan, saya berolahraga setiap pagi.",
      opsi: ["うんどう", "うんとう", "えんどう", "どううん"],
      benar: "うんどう",
      opsiArti: {
        "うんどう": "olahraga (運動) — benar",
        "うんとう": "動 dibaca とう — keliru",
        "えんどう": "bunyi うん berubah jadi えん — keliru",
        "どううん": "urutan kanji dibalik — keliru"
      },
      penjelasan: "運動 = うんどう. 運 dipakai di 運転 (うんてん), 運ぶ (はこぶ). 動 dipakai di 動物 (どうぶつ), 自動 (じどう).",
      kata: [{ k: "運動", b: "うんどう", a: "olahraga" }, { k: "健康", b: "けんこう", a: "kesehatan" }]
    },
    {
      id: 119, tipe: "kanji-baca",
      teks: "わたしは 日本の アニメに <u>興味</u>が あります。",
      tts: "わたしは にほんの アニメに きょうみが あります。",
      romaji: "Watashi wa nihon no anime ni kyoumi ga arimasu.",
      arti: "Saya tertarik pada anime Jepang.",
      opsi: ["きょうみ", "きょうあじ", "こうみ", "きょうい"],
      benar: "きょうみ",
      opsiArti: {
        "きょうみ": "minat (興味) — benar",
        "きょうあじ": "味 dibaca あじ — bukan pada kata ini",
        "こうみ": "興 dibaca こう — keliru",
        "きょうい": "kata lain (脅威/驚異) — arti berbeda"
      },
      penjelasan: "興味 = きょうみ. Pola 〜に 興味が ある = tertarik pada ~. Kebalikannya 興味が ない (tidak tertarik).",
      kata: [{ k: "興味", b: "きょうみ", a: "minat" }, { k: "文化", b: "ぶんか", a: "budaya" }]
    },
    {
      id: 120, tipe: "kanji-baca",
      teks: "友だちと 6時に 会う <u>約束</u>を しました。",
      tts: "ともだちと ろくじに あう やくそくを しました。",
      romaji: "Tomodachi to roku-ji ni au yakusoku o shimashita.",
      arti: "Saya berjanji bertemu teman jam 6.",
      opsi: ["やくそく", "やくぞく", "やそく", "やくそぐ"],
      benar: "やくそく",
      opsiArti: {
        "やくそく": "janji (約束) — benar",
        "やくぞく": "そく jadi ぞく (ada dakuten) — keliru",
        "やそく": "約 hilang bunyi く — keliru",
        "やくそぐ": "そく jadi そぐ — keliru"
      },
      penjelasan: "約束 = やくそく. Frasa penting: 約束を する (berjanji) dan 約束を 守る (まもる, menepati janji). 約 juga muncul di 予約 (よやく).",
      kata: [{ k: "約束", b: "やくそく", a: "janji" }, { k: "守る", b: "まもる", a: "menepati/menjaga" }]
    }
  ],

  /* ================= 2. 漢字の書き ================= */
  "kanji-tulis": [
    {
      id: 216, tipe: "kanji-tulis",
      teks: "この 本を 読んで、<u>せかい</u>の れきしを 知りました。",
      tts: "この ほんを よんで、せかいの れきしを しりました。",
      romaji: "Kono hon o yonde, sekai no rekishi o shirimashita.",
      arti: "Setelah membaca buku ini, saya mengetahui sejarah dunia.",
      opsi: ["世界", "世家", "制界", "世開"],
      benar: "世界",
      opsiArti: {
        "世界": "dunia — benar",
        "世家": "家 (rumah) bukan 界",
        "制界": "制 (aturan) bukan 世",
        "世開": "開 (membuka) bukan 界"
      },
      penjelasan: "世界. 世 = generasi/dunia, 界 = batas/lingkup. 開 (membuka) sering tertukar dengan 界 karena bentuknya mirip di dalam gerbang 門.",
      kata: [{ k: "世界", b: "せかい", a: "dunia" }, { k: "歴史", b: "れきし", a: "sejarah" }]
    },
    {
      id: 217, tipe: "kanji-tulis",
      teks: "あした、ともだちを <u>くうこう</u>まで むかえに 行きます。",
      tts: "あした、ともだちを くうこうまで むかえに いきます。",
      romaji: "Ashita, tomodachi o kuukou made mukae ni ikimasu.",
      arti: "Besok saya pergi menjemput teman di bandara.",
      opsi: ["空港", "空行", "空講", "宮港"],
      benar: "空港",
      opsiArti: {
        "空港": "bandara — benar",
        "空行": "行 (pergi) bukan 港",
        "空講": "講 (ceramah) bukan 港",
        "宮港": "宮 (istana) bukan 空"
      },
      penjelasan: "空港 = bandara. 港 (みなと) berarti pelabuhan. Bandingkan 港 (pelabuhan laut) dengan 空港 (pelabuhan udara).",
      kata: [{ k: "空港", b: "くうこう", a: "bandara" }, { k: "迎え", b: "むかえ", a: "penjemputan" }]
    },
    {
      id: 218, tipe: "kanji-tulis",
      teks: "けんこうの ために、まいあさ <u>うんどう</u>を して います。",
      tts: "けんこうの ために、まいあさ うんどうを して います。",
      romaji: "Kenkou no tame ni, maiasa undou o shite imasu.",
      arti: "Demi kesehatan, saya berolahraga setiap pagi.",
      opsi: ["運動", "連動", "雲動", "運同"],
      benar: "運動",
      opsiArti: {
        "運動": "olahraga — benar",
        "連動": "連 (menyambung) bukan 運",
        "雲動": "雲 (awan) bukan 運",
        "運同": "同 (sama) bukan 動"
      },
      penjelasan: "運動. 運 = membawa/bergerak, 動 = bergerak. 連 (ren) dan 運 (un) mirip bunyinya tetapi berbeda arti.",
      kata: [{ k: "運動", b: "うんどう", a: "olahraga" }, { k: "健康", b: "けんこう", a: "kesehatan" }]
    },
    {
      id: 219, tipe: "kanji-tulis",
      teks: "わたしは 日本の アニメに <u>きょうみ</u>が あります。",
      tts: "わたしは にほんの アニメに きょうみが あります。",
      romaji: "Watashi wa nihon no anime ni kyoumi ga arimasu.",
      arti: "Saya tertarik pada anime Jepang.",
      opsi: ["興味", "興未", "共味", "興米"],
      benar: "興味",
      opsiArti: {
        "興味": "minat — benar",
        "興未": "未 (belum) bukan 味",
        "共味": "共 (bersama) bukan 興",
        "興米": "米 (beras) bukan 味"
      },
      penjelasan: "興味. 味 (あじ) berarti rasa, dipakai juga di 意味 (いみ, arti) dan 趣味 (しゅみ, hobi).",
      kata: [{ k: "興味", b: "きょうみ", a: "minat" }, { k: "趣味", b: "しゅみ", a: "hobi" }]
    },
    {
      id: 220, tipe: "kanji-tulis",
      teks: "ともだちと 6時に 会う <u>やくそく</u>を しました。",
      tts: "ともだちと ろくじに あう やくそくを しました。",
      romaji: "Tomodachi to roku-ji ni au yakusoku o shimashita.",
      arti: "Saya berjanji bertemu teman jam 6.",
      opsi: ["約束", "約速", "約足", "薬束"],
      benar: "約束",
      opsiArti: {
        "約束": "janji — benar",
        "約速": "速 (cepat) bukan 束",
        "約足": "足 (kaki) bukan 束",
        "薬束": "薬 (obat) bukan 約"
      },
      penjelasan: "約束. 薬 (くすり, obat) mirip bentuknya dengan 約 (やく) tetapi berbeda radikal. 束 berarti ikatan/berkas.",
      kata: [{ k: "約束", b: "やくそく", a: "janji" }, { k: "守る", b: "まもる", a: "menepati" }]
    }
  ],

  /* ================= 3. 語彙 ================= */
  "goi": [
    {
      id: 316, tipe: "pilih",
      teks: "つぎの えきで<u>（　）</u>ください。",
      tts: "つぎの えきで おりて ください。",
      romaji: "Tsugi no eki de orite kudasai.",
      arti: "Silakan turun di stasiun berikutnya.",
      opsi: ["おりて", "のって", "まがって", "とまって"],
      benar: "おりて",
      opsiArti: {
        "おりて": "turun dari kendaraan (降りて) — benar",
        "のって": "naik (乗って) — kebalikannya",
        "まがって": "belok (曲がって) — untuk jalan, bukan kereta",
        "とまって": "berhenti (止まって) — untuk kendaraan, bukan penumpang"
      },
      penjelasan: "降りる (おりる) = turun dari kendaraan. Bentuk て + ください untuk instruksi: 降りて ください. 乗る = naik, jadi 乗って ください.",
      kata: [{ k: "降りる", b: "おりる", a: "turun" }, { k: "次", b: "つぎ", a: "berikutnya" }]
    },
    {
      id: 317, tipe: "pilih",
      teks: "つかれた ときは、あまい ものを 食べると<u>（　）</u>が 出ます。",
      tts: "つかれた ときは、あまい ものを たべると げんきが でます。",
      romaji: "Tsukareta toki wa, amai mono o taberu to genki ga demasu.",
      arti: "Kalau lelah, makan makanan manis membuat kita bersemangat lagi.",
      opsi: ["げんき", "びょうき", "しごと", "よやく"],
      benar: "げんき",
      opsiArti: {
        "げんき": "元気 (tenaga/semangat) — benar",
        "びょうき": "病気 (sakit) — tidak muncul dengan 出る",
        "しごと": "仕事 (pekerjaan) — tidak nyambung",
        "よやく": "予約 (reservasi) — tidak nyambung"
      },
      penjelasan: "元気が 出る = tenaga/semangat timbul. 〜と di sini berarti 'kalau/jika' untuk hasil yang wajar. 疲れた (つかれた) = lelah.",
      kata: [{ k: "元気", b: "げんき", a: "sehat/semangat" }, { k: "甘い", b: "あまい", a: "manis" }]
    },
    {
      id: 318, tipe: "pilih",
      teks: "さむい 日は<u>（　）</u>を きて 出かけます。",
      tts: "さむい ひは コートを きて でかけます。",
      romaji: "Samui hi wa kooto o kite dekakemasu.",
      arti: "Pada hari dingin saya memakai mantel saat keluar.",
      opsi: ["コート", "かさ", "くつ", "ぼうし"],
      benar: "コート",
      opsiArti: {
        "コート": "mantel — benar, dipakai dengan 着る",
        "かさ": "payung — dipakai dengan さす",
        "くつ": "sepatu — dipakai dengan はく",
        "ぼうし": "topi — dipakai dengan かぶる"
      },
      penjelasan: "Kata kerja memakai pakaian berbeda-beda: 着る untuk baju/mantel, はく untuk sepatu/celana, かぶる untuk topi, さす untuk payung. Jadi コートを 着る yang tepat.",
      kata: [{ k: "着る", b: "きる", a: "memakai (baju)" }, { k: "出かける", b: "でかける", a: "keluar rumah" }]
    },
    {
      id: 319, tipe: "pilih",
      teks: "友だちに かぎを<u>（　）</u>のを わすれました。",
      tts: "ともだちに かぎを かえすのを わすれました。",
      romaji: "Tomodachi ni kagi o kaesu no o wasuremashita.",
      arti: "Saya lupa mengembalikan kunci ke teman.",
      opsi: ["かえす", "かりる", "なおす", "すてる"],
      benar: "かえす",
      opsiArti: {
        "かえす": "mengembalikan (返す) — benar",
        "かりる": "meminjam (借りる) — arahnya terbalik",
        "なおす": "memperbaiki (直す) — kunci tidak rusak",
        "すてる": "membuang (捨てる) — tidak wajar"
      },
      penjelasan: "返す = mengembalikan sesuatu kepada pemiliknya. Pola 〜のを わすれる = lupa melakukan ~. 借りる = meminjam, jadi artinya berbeda.",
      kata: [{ k: "返す", b: "かえす", a: "mengembalikan" }, { k: "鍵", b: "かぎ", a: "kunci" }]
    },
    {
      id: 320, tipe: "pilih",
      teks: "この みちは 夜 とても<u>（　）</u>から、気を つけて ください。",
      tts: "この みちは よる とても くらいから、きを つけて ください。",
      romaji: "Kono michi wa yoru totemo kurai kara, ki o tsukete kudasai.",
      arti: "Jalan ini sangat gelap pada malam, jadi berhati-hatilah.",
      opsi: ["くらい", "あかるい", "ひろい", "しずか"],
      benar: "くらい",
      opsiArti: {
        "くらい": "gelap (暗い) — benar, alasan untuk berhati-hati",
        "あかるい": "terang (明るい) — bertentangan dengan peringatan",
        "ひろい": "luas (広い) — bukan alasan bahaya",
        "しずか": "tenang (静か) — bukan alasan bahaya"
      },
      penjelasan: "暗い (gelap) ↔ 明るい (terang). 気を つける = berhati-hati. Perhatikan pola 〜から、〜て ください untuk memberi alasan lalu meminta.",
      kata: [{ k: "暗い", b: "くらい", a: "gelap" }, { k: "気をつける", b: "きをつける", a: "berhati-hati" }]
    }
  ],

  /* ================= 4. 文法 ================= */
  "bunpou": [
    {
      id: 416, tipe: "pilih",
      teks: "わたしは 日本に<u>（　）</u>ことが あります。",
      tts: "わたしは にほんに いったことが あります。",
      romaji: "Watashi wa nihon ni itta koto ga arimasu.",
      arti: "Saya pernah pergi ke Jepang.",
      opsi: ["行った", "行く", "行って", "行き"],
      benar: "行った",
      opsiArti: {
        "行った": "bentuk lampau — benar untuk 〜た ことが ある (pernah)",
        "行く": "bentuk kamus — jadi 〜ることが ある (kadang melakukan)",
        "行って": "bentuk て — tidak cocok dengan ことが ある",
        "行き": "stem masu — tidak cocok di sini"
      },
      penjelasan: "〜た ことが ある = pernah melakukan. 〜る ことが ある = kadang-kadang melakukan. Karena ini pengalaman, dipakai 行った.",
      kata: [{ k: "経験", b: "けいけん", a: "pengalaman" }, { k: "一度", b: "いちど", a: "sekali" }]
    },
    {
      id: 417, tipe: "pilih",
      teks: "この ペンは とても 書き<u>（　）</u>です。",
      tts: "この ペンは とても かきやすいです。",
      romaji: "Kono pen wa totemo kakiyasui desu.",
      arti: "Pena ini sangat mudah dipakai untuk menulis.",
      opsi: ["やすい", "にくい", "たい", "ながら"],
      benar: "やすい",
      opsiArti: {
        "やすい": "mudah ~ — benar (書きやすい)",
        "にくい": "sulit ~ — kebalikannya",
        "たい": "ingin ~ — untuk keinginan pembicara",
        "ながら": "sambil ~ — menyambung dua kegiatan"
      },
      penjelasan: "Stem masu + やすい = mudah dilakukan; + にくい = sulit dilakukan. 書きやすい, 読みやすい, わかりやすい sering dipakai.",
      kata: [{ k: "書きやすい", b: "かきやすい", a: "mudah ditulis" }, { k: "使いやすい", b: "つかいやすい", a: "mudah dipakai" }]
    },
    {
      id: 418, tipe: "pilih",
      teks: "おんがくを 聞き<u>（　）</u>べんきょうします。",
      tts: "おんがくを ききながら べんきょうします。",
      romaji: "Ongaku o kikinagara benkyou shimasu.",
      arti: "Saya belajar sambil mendengarkan musik.",
      opsi: ["ながら", "あとで", "まえに", "ので"],
      benar: "ながら",
      opsiArti: {
        "ながら": "sambil ~ — benar, dua kegiatan bersamaan",
        "あとで": "setelah ~ — urutan, bukan bersamaan",
        "まえに": "sebelum ~ — urutan",
        "ので": "karena ~ — sebab"
      },
      penjelasan: "〜ながら memakai stem masu: 聞きます → 聞きながら. Subjek kedua kegiatan harus sama (saya mendengarkan dan saya belajar).",
      kata: [{ k: "音楽", b: "おんがく", a: "musik" }, { k: "〜ながら", b: "ながら", a: "sambil" }]
    },
    {
      id: 419, tipe: "pilih",
      teks: "かのじょは ピアノが<u>（　）</u>ます。",
      tts: "かのじょは ピアノが ひけます。",
      romaji: "Kanojo wa piano ga hikemasu.",
      arti: "Dia bisa bermain piano.",
      opsi: ["ひけ", "ひき", "ひか", "ひいて"],
      benar: "ひけ",
      opsiArti: {
        "ひけ": "bentuk potensial 弾ける — benar",
        "ひき": "stem masu 弾き — bukan bentuk potensial",
        "ひか": "bentuk kamus negatif (弾かない) — salah",
        "ひいて": "bentuk て — tidak cocok dengan ます"
      },
      penjelasan: "Bentuk potensial 弾く → 弾ける (bisa bermain). Kata kerja golongan 1: ubah bunyi u → e + る. Objeknya bisa memakai が: ピアノが 弾ける.",
      kata: [{ k: "弾く", b: "ひく", a: "bermain (alat musik)" }, { k: "彼女", b: "かのじょ", a: "dia (perempuan)" }]
    },
    {
      id: 420, tipe: "pilih",
      teks: "この へやは しずか<u>（　）</u>、べんりです。",
      tts: "この へやは しずかで、べんりです。",
      romaji: "Kono heya wa shizuka de, benri desu.",
      arti: "Kamar ini tenang dan praktis.",
      opsi: ["で", "くて", "に", "な"],
      benar: "で",
      opsiArti: {
        "で": "bentuk sambung kata sifat な — benar",
        "くて": "bentuk sambung kata sifat い — tidak untuk しずか",
        "に": "partikel — tidak menyambung dua sifat",
        "な": "bentuk sebelum kata benda — tidak di sini"
      },
      penjelasan: "Kata sifat な disambung dengan で: しずかで べんりです. Kata sifat い disambung dengan くて: ひろくて あかるいです.",
      kata: [{ k: "静か", b: "しずか", a: "tenang" }, { k: "便利", b: "べんり", a: "praktis" }]
    }
  ]
};
