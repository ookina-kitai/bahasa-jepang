/* 学び — bank soal
   Semua kalimat, pilihan, dan penjelasan ditulis ulang secara orisinal
   untuk level N4.5 (di antara N5 dan N4). Tidak ada yang disalin dari PDF. */

const STAGES = [
  {
    kode: "kanji-baca",
    nama: "漢字の読み",
    judul: "Baca Kanji",
    ikon: "読",
    ket: "Pilih cara baca kanji yang bergaris bawah.",
    soal: [
      {
        id: 101, tipe: "kanji-baca",
        teks: "あの<u>建物</u>は 図書館です。",
        tts: "あのたてものは としょかんです。",
        romaji: "Ano tatemono wa toshokan desu.",
        arti: "Bangunan itu adalah perpustakaan.",
        opsi: ["たてもの", "けんぶつ", "たてぶつ", "けんもの"],
        benar: "たてもの",
        opsiArti: {
          "たてもの": "bangunan (建物)",
          "けんぶつ": "melihat bangunan — bacaan keliru",
          "たてぶつ": "bacaan keliru",
          "けんもの": "bacaan keliru"
        },
        penjelasan: "建物 = たてもの. 建 (たてる, membangun) + 物 (もの, benda). Jangan tertukar dengan 建てる (たてる) yang berarti 'mendirikan'.",
        kata: [{ k: "建物", b: "たてもの", a: "bangunan" }, { k: "図書館", b: "としょかん", a: "perpustakaan" }]
      },
      {
        id: 102, tipe: "kanji-baca",
        teks: "あした サッカーの <u>試合</u>が あります。",
        tts: "あした サッカーの しあいが あります。",
        romaji: "Ashita sakkaa no shiai ga arimasu.",
        arti: "Besok ada pertandingan sepak bola.",
        opsi: ["しあい", "ためし", "じあい", "しかい"],
        benar: "しあい",
        opsiArti: {
          "しあい": "pertandingan (試合)",
          "ためし": "percobaan (試し) — beda kata",
          "じあい": "bacaan keliru",
          "しかい": "pemandu acara (司会) — beda kanji"
        },
        penjelasan: "試合 = しあい. 試 (coba) + 合 (cocok). 試し (ためし) artinya 'percobaan', 司会 (しかい) artinya 'MC'. Perhatikan beda kanji dan beda bunyi.",
        kata: [{ k: "試合", b: "しあい", a: "pertandingan" }, { k: "司会", b: "しかい", a: "pembawa acara" }]
      },
      {
        id: 103, tipe: "kanji-baca",
        teks: "レストランを <u>予約</u>しました。",
        tts: "レストランを よやくしました。",
        romaji: "Resutoran o yoyaku shimashita.",
        arti: "Saya memesan (reservasi) restoran.",
        opsi: ["よやく", "やくよ", "よやっく", "よやけ"],
        benar: "よやく",
        opsiArti: {
          "よやく": "reservasi (予約)",
          "やくよ": "urutan terbalik — keliru",
          "よやっく": "ada っ yang tidak ada",
          "よやけ": "bacaan keliru"
        },
        penjelasan: "予約 = よやく. 予 (sebelumnya) + 約 (janji). Lawannya キャンセル (batal). Pola: 〜を 予約する.",
        kata: [{ k: "予約", b: "よやく", a: "reservasi" }, { k: "約束", b: "やくそく", a: "janji" }]
      },
      {
        id: 104, tipe: "kanji-baca",
        teks: "パーティーの <u>用意</u>を てつだって ください。",
        tts: "パーティーの よういを てつだって ください。",
        romaji: "Paatii no youi o tetsudatte kudasai.",
        arti: "Tolong bantu persiapan pestanya.",
        opsi: ["ようい", "ようじ", "ようき", "よおい"],
        benar: "ようい",
        opsiArti: {
          "ようい": "persiapan (用意)",
          "ようじ": "urusan (用事)",
          "ようき": "wadah / cuaca (容器・陽気)",
          "よおい": "bacaan keliru (bukan おお)"
        },
        penjelasan: "用意 = ようい (persiapan). Mirip dengan 準備 (じゅんび), tetapi 用意 lebih sering untuk hal kecil dan dekat. 用事 (ようじ) = urusan.",
        kata: [{ k: "用意", b: "ようい", a: "persiapan" }, { k: "用事", b: "ようじ", a: "urusan" }]
      },
      {
        id: 105, tipe: "kanji-baca",
        teks: "きょうは <u>特別</u>な 日です。",
        tts: "きょうは とくべつな ひです。",
        romaji: "Kyou wa tokubetsu na hi desu.",
        arti: "Hari ini adalah hari yang istimewa.",
        opsi: ["とくべつ", "とくべち", "とっべつ", "とくへつ"],
        benar: "とくべつ",
        opsiArti: {
          "とくべつ": "istimewa (特別)",
          "とくべち": "bacaan keliru",
          "とっべつ": "ada っ yang tidak ada",
          "とくへつ": "bacaan keliru"
        },
        penjelasan: "特別 = とくべつ, kata sifat な: 特別な 日. Bentuk に dipakai untuk keterangan: 特別に 大きい (luar biasa besar).",
        kata: [{ k: "特別", b: "とくべつ", a: "istimewa" }, { k: "別", b: "べつ", a: "terpisah / lain" }]
      },
      {
        id: 106, tipe: "kanji-baca",
        teks: "<u>最近</u>、日本語が じょうずに なりましたね。",
        tts: "さいきん、にほんごが じょうずに なりましたね。",
        romaji: "Saikin, nihongo ga jouzu ni narimashita ne.",
        arti: "Akhir-akhir ini bahasa Jepangmu jadi bagus ya.",
        opsi: ["さいきん", "さいご", "さいちか", "さきん"],
        benar: "さいきん",
        opsiArti: {
          "さいきん": "akhir-akhir ini (最近)",
          "さいご": "terakhir (最後) — beda kata",
          "さいちか": "bacaan keliru",
          "さきん": "bacaan keliru"
        },
        penjelasan: "最近 = さいきん (akhir-akhir ini). 最後 = さいご (yang terakhir). 最 dipakai di keduanya, tetapi 近 (ちか, dekat) dan 後 (ご, sesudah) berbeda.",
        kata: [{ k: "最近", b: "さいきん", a: "akhir-akhir ini" }, { k: "最後", b: "さいご", a: "terakhir" }]
      },
      {
        id: 107, tipe: "kanji-baca",
        teks: "学校へ 行く <u>途中</u>で 友だちに 会いました。",
        tts: "がっこうへ いく とちゅうで ともだちに あいました。",
        romaji: "Gakkou e iku tochuu de tomodachi ni aimashita.",
        arti: "Di tengah perjalanan ke sekolah saya bertemu teman.",
        opsi: ["とちゅう", "とちゅ", "みちじゅう", "とじゅう"],
        benar: "とちゅう",
        opsiArti: {
          "とちゅう": "di tengah jalan (途中)",
          "とちゅ": "kurang う",
          "みちじゅう": "bacaan keliru",
          "とじゅう": "bacaan keliru"
        },
        penjelasan: "途中 = とちゅう. Pola penting: 〜の 途中で / 〜する 途中で = 'di tengah ~'. Contoh: 帰る 途中で (saat pulang).",
        kata: [{ k: "途中", b: "とちゅう", a: "di tengah jalan" }, { k: "会う", b: "あう", a: "bertemu" }]
      },
      {
        id: 108, tipe: "kanji-baca",
        teks: "いい <u>経験</u>に なりました。",
        tts: "いい けいけんに なりました。",
        romaji: "Ii keiken ni narimashita.",
        arti: "Itu menjadi pengalaman yang bagus.",
        opsi: ["けいけん", "けんけい", "けいげん", "きょうけん"],
        benar: "けいけん",
        opsiArti: {
          "けいけん": "pengalaman (経験)",
          "けんけい": "urutan terbalik — keliru",
          "けいげん": "bacaan keliru (bukan げ)",
          "きょうけん": "bacaan keliru"
        },
        penjelasan: "経験 = けいけん. 経 (melewati) + 験 (menguji). 経験が ある = punya pengalaman. Jangan tertukar dengan 実験 (じっけん, eksperimen).",
        kata: [{ k: "経験", b: "けいけん", a: "pengalaman" }, { k: "実験", b: "じっけん", a: "eksperimen" }]
      },
      {
        id: 109, tipe: "kanji-baca",
        teks: "町を <u>案内</u>して あげます。",
        tts: "まちを あんないして あげます。",
        romaji: "Machi o annai shite agemasu.",
        arti: "Saya akan memandu (mengantar) keliling kota.",
        opsi: ["あんない", "あんにゅう", "あない", "あんだい"],
        benar: "あんない",
        opsiArti: {
          "あんない": "memandu (案内)",
          "あんにゅう": "bacaan keliru",
          "あない": "kurang ん",
          "あんだい": "bacaan keliru"
        },
        penjelasan: "案内 = あんない. 案 (rencana) + 内 (dalam). Sering muncul di stasiun: ご案内 (pemberitahuan/panduan).",
        kata: [{ k: "案内", b: "あんない", a: "panduan / memandu" }, { k: "町", b: "まち", a: "kota" }]
      },
      {
        id: 110, tipe: "kanji-baca",
        teks: "週末の <u>予定</u>は ありますか。",
        tts: "しゅうまつの よていは ありますか。",
        romaji: "Shuumatsu no yotei wa arimasu ka.",
        arti: "Apakah ada rencana untuk akhir pekan?",
        opsi: ["よてい", "よて", "やてい", "よって"],
        benar: "よてい",
        opsiArti: {
          "よてい": "rencana (予定)",
          "よて": "kurang い",
          "やてい": "bacaan keliru",
          "よって": "karena / oleh (寄って) — beda kata"
        },
        penjelasan: "予定 = よてい. 予 (sebelum) + 定 (menetapkan). Pola: 〜する 予定です = berencana melakukan ~.",
        kata: [{ k: "予定", b: "よてい", a: "rencana" }, { k: "週末", b: "しゅうまつ", a: "akhir pekan" }]
      },
      {
        id: 111, tipe: "kanji-baca",
        teks: "先生に <u>相談</u>して みます。",
        tts: "せんせいに そうだんして みます。",
        romaji: "Sensei ni soudan shite mimasu.",
        arti: "Saya akan mencoba berkonsultasi dengan guru.",
        opsi: ["そうだん", "そうたん", "そうだい", "そだん"],
        benar: "そうだん",
        opsiArti: {
          "そうだん": "konsultasi (相談)",
          "そうたん": "bacaan keliru",
          "そうだい": "bacaan keliru",
          "そだん": "kurang う"
        },
        penjelasan: "相談 = そうだん. 相 (saling) + 談 (berbicara). Pola: 人に 相談する = berkonsultasi kepada orang.",
        kata: [{ k: "相談", b: "そうだん", a: "konsultasi" }, { k: "先生", b: "せんせい", a: "guru" }]
      },
      {
        id: 112, tipe: "kanji-baca",
        teks: "もう 一度 <u>説明</u>して ください。",
        tts: "もう いちど せつめいして ください。",
        romaji: "Mou ichido setsumei shite kudasai.",
        arti: "Tolong jelaskan sekali lagi.",
        opsi: ["せつめい", "せちめい", "せつめ", "せつかい"],
        benar: "せつめい",
        opsiArti: {
          "せつめい": "penjelasan (説明)",
          "せちめい": "bacaan keliru",
          "せつめ": "kurang い",
          "せつかい": "bacaan keliru"
        },
        penjelasan: "説明 = せつめい. 説 (menjelaskan) + 明 (jelas). 説明書 (せつめいしょ) = buku petunjuk.",
        kata: [{ k: "説明", b: "せつめい", a: "penjelasan" }, { k: "説明書", b: "せつめいしょ", a: "buku petunjuk" }]
      },
      {
        id: 113, tipe: "kanji-baca",
        teks: "旅行の <u>準備</u>が できました。",
        tts: "りょこうの じゅんびが できました。",
        romaji: "Ryokou no junbi ga dekimashita.",
        arti: "Persiapan perjalanan sudah selesai.",
        opsi: ["じゅんび", "じゅんぴ", "じゅび", "しゅんび"],
        benar: "じゅんび",
        opsiArti: {
          "じゅんび": "persiapan (準備)",
          "じゅんぴ": "bacaan keliru (bukan ぴ)",
          "じゅび": "kurang ん",
          "しゅんび": "bacaan keliru (bukan しゅ)"
        },
        penjelasan: "準備 = じゅんび. 準 (menyesuaikan) + 備 (menyiapkan). Pola: 〜の 準備を する = menyiapkan ~.",
        kata: [{ k: "準備", b: "じゅんび", a: "persiapan" }, { k: "旅行", b: "りょこう", a: "perjalanan" }]
      },
      {
        id: 114, tipe: "kanji-baca",
        teks: "きょうは <u>用事</u>が あって 行けません。",
        tts: "きょうは ようじが あって いけません。",
        romaji: "Kyou wa youji ga atte ikemasen.",
        arti: "Hari ini ada urusan, jadi saya tidak bisa pergi.",
        opsi: ["ようじ", "ようし", "もちじ", "ようごと"],
        benar: "ようじ",
        opsiArti: {
          "ようじ": "urusan (用事)",
          "ようし": "maksud / alasan (用旨) — beda kata",
          "もちじ": "bacaan keliru",
          "ようごと": "bacaan keliru"
        },
        penjelasan: "用事 = ようじ (urusan pribadi). 用事が ある = ada urusan (biasanya alasan tidak bisa datang). 用 (memakai) + 事 (hal).",
        kata: [{ k: "用事", b: "ようじ", a: "urusan" }, { k: "行ける", b: "いける", a: "bisa pergi" }]
      },
      {
        id: 115, tipe: "kanji-baca",
        teks: "ご<u>都合</u>の いい 日に 来て ください。",
        tts: "ごつごうの いい ひに きて ください。",
        romaji: "Gotsugou no ii hi ni kite kudasai.",
        arti: "Silakan datang pada hari yang cocok untuk Anda.",
        opsi: ["つごう", "つこう", "とごう", "つご"],
        benar: "つごう",
        opsiArti: {
          "つごう": "kondisi / kecocokan waktu (都合)",
          "つこう": "bacaan keliru (tidak ada う panjang)",
          "とごう": "bacaan keliru",
          "つご": "kurang う"
        },
        penjelasan: "都合 = つごう. ご都合 (ごつごう) = bentuk sopan. Pola: 都合が いい = waktunya cocok; 都合が 悪い = tidak cocok.",
        kata: [{ k: "都合", b: "つごう", a: "kondisi / waktu yang cocok" }, { k: "来る", b: "くる", a: "datang" }]
      }
    ]
  },

  {
    kode: "kanji-tulis",
    nama: "漢字の書き",
    judul: "Tulis Kanji",
    ikon: "書",
    ket: "Pilih kanji yang tepat untuk kata bergaris bawah.",
    soal: [
      {
        id: 201, tipe: "kanji-tulis",
        teks: "あした サッカーの <u>しあい</u>が あります。",
        tts: "あした サッカーの しあいが あります。",
        romaji: "Ashita sakkaa no shiai ga arimasu.",
        arti: "Besok ada pertandingan sepak bola.",
        opsi: ["試合", "試会", "志合", "試号"],
        benar: "試合",
        opsiArti: {
          "試合": "pertandingan — benar",
          "試会": "会 (pertemuan) salah; yang dipakai 合 (cocok)",
          "志合": "志 (niat) bukan 試 (mencoba)",
          "試号": "号 (nomor) tidak berhubungan"
        },
        penjelasan: "試合 = しあい. 合 berarti 'cocok/bergabung' dan dipakai di banyak kata: 場合 (ばあい), 合格 (ごうかく), 間に合う (まにあう).",
        kata: [{ k: "試合", b: "しあい", a: "pertandingan" }, { k: "合格", b: "ごうかく", a: "lulus" }]
      },
      {
        id: 202, tipe: "kanji-tulis",
        teks: "レストランを <u>よやく</u>しました。",
        tts: "レストランを よやくしました。",
        romaji: "Resutoran o yoyaku shimashita.",
        arti: "Saya mereservasi restoran.",
        opsi: ["予約", "予薬", "余約", "予訳"],
        benar: "予約",
        opsiArti: {
          "予約": "reservasi — benar",
          "予薬": "薬 (obat) tidak dipakai di sini",
          "余約": "余 (sisa) bukan 予 (sebelum)",
          "予訳": "訳 (terjemahan) tidak berhubungan"
        },
        penjelasan: "予約 = よやく. 予 muncul di 予定 (よてい), 予習 (よしゅう). 約 muncul di 約束 (やくそく).",
        kata: [{ k: "予約", b: "よやく", a: "reservasi" }, { k: "予習", b: "よしゅう", a: "belajar sebelum kelas" }]
      },
      {
        id: 203, tipe: "kanji-tulis",
        teks: "町を <u>あんない</u>して あげます。",
        tts: "まちを あんないして あげます。",
        romaji: "Machi o annai shite agemasu.",
        arti: "Saya akan memandu keliling kota.",
        opsi: ["案内", "安内", "案丙", "暗内"],
        benar: "案内",
        opsiArti: {
          "案内": "memandu — benar",
          "安内": "安 (murah/aman) bukan 案 (rencana)",
          "案丙": "丙 bukan 内 (dalam)",
          "暗内": "暗 (gelap) bukan 案"
        },
        penjelasan: "案内 = あんない. 内 (dalam) sering dipakai: 案内, 内容 (ないよう), 以内 (いない).",
        kata: [{ k: "案内", b: "あんない", a: "panduan" }, { k: "内容", b: "ないよう", a: "isi" }]
      },
      {
        id: 204, tipe: "kanji-tulis",
        teks: "もう 一度 <u>せつめい</u>して ください。",
        tts: "もう いちど せつめいして ください。",
        romaji: "Mou ichido setsumei shite kudasai.",
        arti: "Tolong jelaskan sekali lagi.",
        opsi: ["説明", "説名", "設明", "説命"],
        benar: "説明",
        opsiArti: {
          "説明": "penjelasan — benar",
          "説名": "名 (nama) bukan 明 (jelas)",
          "設明": "設 (mendirikan) bukan 説 (menjelaskan)",
          "説命": "命 (nyawa) tidak berhubungan"
        },
        penjelasan: "説明 = せつめい. 明 berarti 'terang/jelas': 明るい, 明日 (あした), 説明. 設 dipakai di 設定 (せってい, pengaturan).",
        kata: [{ k: "説明", b: "せつめい", a: "penjelasan" }, { k: "設定", b: "せってい", a: "pengaturan" }]
      },
      {
        id: 205, tipe: "kanji-tulis",
        teks: "旅行の <u>じゅんび</u>が できました。",
        tts: "りょこうの じゅんびが できました。",
        romaji: "Ryokou no junbi ga dekimashita.",
        arti: "Persiapan perjalanan sudah selesai.",
        opsi: ["準備", "準倍", "順備", "准備"],
        benar: "準備",
        opsiArti: {
          "準備": "persiapan — benar",
          "準倍": "倍 (kali/ganda) bukan 備",
          "順備": "順 (urutan) bukan 準 (menyesuaikan)",
          "准備": "准 bukan 準; bentuk kanji salah"
        },
        penjelasan: "準備 = じゅんび. 準 juga dipakai di 標準 (ひょうじゅん, standar). 備 di 備える (そなえる, menyiapkan).",
        kata: [{ k: "準備", b: "じゅんび", a: "persiapan" }, { k: "標準", b: "ひょうじゅん", a: "standar" }]
      },
      {
        id: 206, tipe: "kanji-tulis",
        teks: "いい <u>けいけん</u>に なりました。",
        tts: "いい けいけんに なりました。",
        romaji: "Ii keiken ni narimashita.",
        arti: "Itu menjadi pengalaman yang bagus.",
        opsi: ["経験", "経研", "軽験", "経険"],
        benar: "経験",
        opsiArti: {
          "経験": "pengalaman — benar",
          "経研": "研 (meneliti) bukan 験",
          "軽験": "軽 (ringan) bukan 経 (melewati)",
          "経険": "険 (curam) bukan 験 (menguji)"
        },
        penjelasan: "経験 = けいけん. 験 dipakai di 試験 (しけん, ujian) dan 実験 (じっけん, eksperimen).",
        kata: [{ k: "経験", b: "けいけん", a: "pengalaman" }, { k: "試験", b: "しけん", a: "ujian" }]
      },
      {
        id: 207, tipe: "kanji-tulis",
        teks: "きょうは <u>とくべつ</u>な 日です。",
        tts: "きょうは とくべつな ひです。",
        romaji: "Kyou wa tokubetsu na hi desu.",
        arti: "Hari ini hari yang istimewa.",
        opsi: ["特別", "待別", "特筆", "得別"],
        benar: "特別",
        opsiArti: {
          "特別": "istimewa — benar",
          "待別": "待 (menunggu) bukan 特 (khusus)",
          "特筆": "筆 (kuas) bukan 別",
          "得別": "得 (mendapat) bukan 特 (khusus)"
        },
        penjelasan: "特別 = とくべつ. 特 di 特急 (とっきゅう, ekspres), 特徴 (とくちょう, ciri). 別 di 別々 (べつべつ), 別れる (わかれる).",
        kata: [{ k: "特別", b: "とくべつ", a: "istimewa" }, { k: "特徴", b: "とくちょう", a: "ciri khas" }]
      },
      {
        id: 208, tipe: "kanji-tulis",
        teks: "<u>さいきん</u>、日本語が じょうずに なりましたね。",
        tts: "さいきん、にほんごが じょうずに なりましたね。",
        romaji: "Saikin, nihongo ga jouzu ni narimashita ne.",
        arti: "Akhir-akhir ini bahasa Jepangmu jadi bagus ya.",
        opsi: ["最近", "再近", "最切", "西近"],
        benar: "最近",
        opsiArti: {
          "最近": "akhir-akhir ini — benar",
          "再近": "再 (lagi) bukan 最 (paling)",
          "最切": "切 (memotong) bukan 近 (dekat)",
          "西近": "西 (barat) tidak berhubungan"
        },
        penjelasan: "最近 = さいきん. 最 di 最初 (さいしょ, pertama), 最高 (さいこう, terbaik). 近 di 近所 (きんじょ, tetangga).",
        kata: [{ k: "最近", b: "さいきん", a: "akhir-akhir ini" }, { k: "近所", b: "きんじょ", a: "lingkungan sekitar" }]
      },
      {
        id: 209, tipe: "kanji-tulis",
        teks: "先生に <u>そうだん</u>して みます。",
        tts: "せんせいに そうだんして みます。",
        romaji: "Sensei ni soudan shite mimasu.",
        arti: "Saya akan berkonsultasi dengan guru.",
        opsi: ["相談", "想談", "相段", "草談"],
        benar: "相談",
        opsiArti: {
          "相談": "konsultasi — benar",
          "想談": "想 (pikiran) bukan 相 (saling)",
          "相段": "段 (tingkat) bukan 談 (bicara)",
          "草談": "草 (rumput) tidak berhubungan"
        },
        penjelasan: "相談 = そうだん. 談 muncul di 談話 (だんわ), 商談 (しょうだん). 相 di 相手 (あいて, lawan bicara).",
        kata: [{ k: "相談", b: "そうだん", a: "konsultasi" }, { k: "相手", b: "あいて", a: "lawan bicara" }]
      },
      {
        id: 210, tipe: "kanji-tulis",
        teks: "ご<u>つごう</u>の いい 日に 来て ください。",
        tts: "ごつごうの いい ひに きて ください。",
        romaji: "Gotsugou no ii hi ni kite kudasai.",
        arti: "Silakan datang pada hari yang cocok.",
        opsi: ["都合", "都号", "者合", "都令"],
        benar: "都合",
        opsiArti: {
          "都合": "kondisi/waktu — benar",
          "都号": "号 (nomor) bukan 合",
          "者合": "者 (orang) bukan 都 (kota)",
          "都令": "令 (perintah) tidak berhubungan"
        },
        penjelasan: "都合 = つごう. 都 (kota/metropolis) juga di 京都 (きょうと). 合 di 場合, 合格, 都合.",
        kata: [{ k: "都合", b: "つごう", a: "kondisi waktu" }, { k: "京都", b: "きょうと", a: "Kyoto" }]
      },
      {
        id: 211, tipe: "kanji-tulis",
        teks: "きょうは <u>ようじ</u>が あって 行けません。",
        tts: "きょうは ようじが あって いけません。",
        romaji: "Kyou wa youji ga atte ikemasen.",
        arti: "Hari ini ada urusan, tidak bisa pergi.",
        opsi: ["用事", "用自", "要事", "用仕"],
        benar: "用事",
        opsiArti: {
          "用事": "urusan — benar",
          "用自": "自 (diri) bukan 事 (hal)",
          "要事": "要 (perlu) bukan 用 (memakai)",
          "用仕": "仕 (melayani) tidak dipakai di sini"
        },
        penjelasan: "用事 = ようじ. 事 di 仕事 (しごと), 大事 (だいじ), 用事. 用 di 用意, 使用 (しよう), 利用 (りよう).",
        kata: [{ k: "用事", b: "ようじ", a: "urusan" }, { k: "大事", b: "だいじ", a: "penting" }]
      },
      {
        id: 212, tipe: "kanji-tulis",
        teks: "学校へ 行く <u>とちゅう</u>で 友だちに 会いました。",
        tts: "がっこうへ いく とちゅうで ともだちに あいました。",
        romaji: "Gakkou e iku tochuu de tomodachi ni aimashita.",
        arti: "Di tengah jalan ke sekolah saya bertemu teman.",
        opsi: ["途中", "徒中", "途牛", "道中"],
        benar: "途中",
        opsiArti: {
          "途中": "di tengah jalan — benar",
          "徒中": "徒 (murid/percuma) bukan 途",
          "途牛": "牛 (sapi) tidak berhubungan",
          "道中": "道中 (どうちゅう) berarti 'perjalanan', tetapi tidak dibaca とちゅう"
        },
        penjelasan: "途中 = とちゅう. 道中 dibaca どうちゅう dan lebih jarang. 途 juga dipakai di 用途 (ようと, kegunaan).",
        kata: [{ k: "途中", b: "とちゅう", a: "di tengah jalan" }, { k: "用途", b: "ようと", a: "kegunaan" }]
      },
      {
        id: 213, tipe: "kanji-tulis",
        teks: "パーティーの <u>ようい</u>を てつだって ください。",
        tts: "パーティーの よういを てつだって ください。",
        romaji: "Paatii no youi o tetsudatte kudasai.",
        arti: "Tolong bantu persiapan pestanya.",
        opsi: ["用意", "用位", "要意", "容意"],
        benar: "用意",
        opsiArti: {
          "用意": "persiapan — benar",
          "用位": "位 (peringkat) bukan 意 (maksud)",
          "要意": "要 (perlu) bukan 用",
          "容意": "容 (bentuk) tidak berhubungan"
        },
        penjelasan: "用意 = ようい. 意 di 意味 (いみ, arti), 注意 (ちゅうい, perhatian), 用意. 用 di 使用, 利用.",
        kata: [{ k: "用意", b: "ようい", a: "persiapan" }, { k: "注意", b: "ちゅうい", a: "perhatian" }]
      },
      {
        id: 214, tipe: "kanji-tulis",
        teks: "あの<u>たてもの</u>は 図書館です。",
        tts: "あの たてものは としょかんです。",
        romaji: "Ano tatemono wa toshokan desu.",
        arti: "Bangunan itu perpustakaan.",
        opsi: ["建物", "健物", "建者", "律物"],
        benar: "建物",
        opsiArti: {
          "建物": "bangunan — benar",
          "健物": "健 (sehat) bukan 建 (mendirikan)",
          "建者": "者 (orang) bukan 物 (benda)",
          "律物": "律 (aturan) bukan 建"
        },
        penjelasan: "建物 = たてもの. 建 di 建てる (たてる), 建築 (けんちく). 物 di 食べ物 (たべもの), 買い物 (かいもの).",
        kata: [{ k: "建物", b: "たてもの", a: "bangunan" }, { k: "買い物", b: "かいもの", a: "belanja" }]
      },
      {
        id: 215, tipe: "kanji-tulis",
        teks: "週末の <u>よてい</u>は ありますか。",
        tts: "しゅうまつの よていは ありますか。",
        romaji: "Shuumatsu no yotei wa arimasu ka.",
        arti: "Apakah ada rencana akhir pekan?",
        opsi: ["予定", "予走", "余定", "予庭"],
        benar: "予定",
        opsiArti: {
          "予定": "rencana — benar",
          "予走": "走 (berlari) bukan 定",
          "余定": "余 (sisa) bukan 予 (sebelum)",
          "予庭": "庭 (taman) tidak berhubungan"
        },
        penjelasan: "予定 = よてい. 定 di 決定 (けってい, keputusan), 予定, 定期 (ていき).",
        kata: [{ k: "予定", b: "よてい", a: "rencana" }, { k: "決定", b: "けってい", a: "keputusan" }]
      }
    ]
  },

  {
    kode: "goi",
    nama: "語彙",
    judul: "Pilih Kata",
    ikon: "語",
    ket: "Pilih kata yang paling tepat untuk mengisi kurung.",
    soal: [
      {
        id: 301, tipe: "pilih",
        teks: "この くすりは 食事の<u>（　）</u>に 飲んで ください。",
        tts: "この くすりは しょくじの あとに のんで ください。",
        romaji: "Kono kusuri wa shokuji no ato ni nonde kudasai.",
        arti: "Minum obat ini setelah makan.",
        opsi: ["あと", "まえ", "うえ", "そと"],
        benar: "あと",
        opsiArti: {
          "あと": "sesudah (後) — benar",
          "まえ": "sebelum (前) — tidak sesuai dengan くすり",
          "うえ": "atas (上)",
          "そと": "luar (外)"
        },
        penjelasan: "後 (あと) = sesudah; 前 (まえ) = sebelum. Frasa umum: 食事の 前に / 食事の あとに. Perhatikan に setelah あと.",
        kata: [{ k: "食後", b: "しょくご", a: "setelah makan" }, { k: "食前", b: "しょくぜん", a: "sebelum makan" }]
      },
      {
        id: 302, tipe: "pilih",
        teks: "でんしゃが おくれて、学校に<u>（　）</u>して しまいました。",
        tts: "でんしゃが おくれて、がっこうに ちこくして しまいました。",
        romaji: "Densha ga okurete, gakkou ni chikoku shite shimaimashita.",
        arti: "Keretanya terlambat, jadi saya telat ke sekolah.",
        opsi: ["ちこく", "しゅっせき", "よやく", "けいかく"],
        benar: "ちこく",
        opsiArti: {
          "ちこく": "terlambat (遅刻) — benar",
          "しゅっせき": "hadir (出席)",
          "よやく": "reservasi (予約)",
          "けいかく": "rencana (計画)"
        },
        penjelasan: "遅刻 (ちこく) = datang terlambat. Bandingkan 欠席 (けっせき, absen), 出席 (しゅっせき, hadir), 早退 (そうたい, pulang lebih awal).",
        kata: [{ k: "遅刻", b: "ちこく", a: "terlambat" }, { k: "欠席", b: "けっせき", a: "tidak hadir" }]
      },
      {
        id: 303, tipe: "pilih",
        teks: "電車の 中に かさを<u>（　）</u>しまいました。",
        tts: "でんしゃの なかに かさを わすれて しまいました。",
        romaji: "Densha no naka ni kasa o wasurete shimaimashita.",
        arti: "Saya meninggalkan payung di dalam kereta.",
        opsi: ["わすれて", "なくして", "おとして", "こわして"],
        benar: "わすれて",
        opsiArti: {
          "わすれて": "lupa/meninggalkan (忘れて) — benar",
          "なくして": "kehilangan (無くして) — benda tidak diketahui di mana",
          "おとして": "menjatuhkan (落として)",
          "こわして": "merusakkan (壊して)"
        },
        penjelasan: "忘れる = lupa/meninggalkan sesuatu di tempat tertentu (ada lokasi: 電車の 中に). 無くす = hilang tanpa tahu di mana. 落とす = menjatuhkan.",
        kata: [{ k: "忘れる", b: "わすれる", a: "lupa" }, { k: "落とす", b: "おとす", a: "menjatuhkan" }]
      },
      {
        id: 304, tipe: "pilih",
        teks: "友だちの たんじょうびに プレゼントを<u>（　）</u>ました。",
        tts: "ともだちの たんじょうびに プレゼントを あげました。",
        romaji: "Tomodachi no tanjoubi ni purezento o agemashita.",
        arti: "Saya memberi hadiah pada ulang tahun teman.",
        opsi: ["あげ", "もらい", "くれ", "ください"],
        benar: "あげ",
        opsiArti: {
          "あげ": "memberi (あげる) — benar",
          "もらい": "menerima (もらう)",
          "くれ": "memberi kepada saya (くれる)",
          "ください": "mohon beri (ください)"
        },
        penjelasan: "あげる = saya/ orang lain memberi ke pihak lain. もらう = menerima. くれる = orang lain memberi kepada saya. Arahnya yang membedakan.",
        kata: [{ k: "あげる", b: "あげる", a: "memberi" }, { k: "もらう", b: "もらう", a: "menerima" }]
      },
      {
        id: 305, tipe: "pilih",
        teks: "先生に 本を<u>（　）</u>ました。",
        tts: "せんせいに ほんを いただきました。",
        romaji: "Sensei ni hon o itadakimashita.",
        arti: "Saya menerima buku dari guru.",
        opsi: ["いただき", "あげ", "くれ", "さしあげ"],
        benar: "いただき",
        opsiArti: {
          "いただき": "menerima (bentuk sopan もらう) — benar",
          "あげ": "memberi",
          "くれ": "memberi kepada saya",
          "さしあげ": "memberi (bentuk sopan あげる) — arahnya salah"
        },
        penjelasan: "もらう → いただく (sopan). あげる → さしあげる. くれる → くださる. Karena subjeknya 'saya menerima', dipakai いただきました.",
        kata: [{ k: "いただく", b: "いただく", a: "menerima (sopan)" }, { k: "くださる", b: "くださる", a: "memberi kepada saya (sopan)" }]
      },
      {
        id: 306, tipe: "pilih",
        teks: "まいあさ でんしゃが<u>（　）</u>ので、いつも はやく いえを 出ます。",
        tts: "まいあさ でんしゃが こむので、いつも はやく いえを でます。",
        romaji: "Maiasa densha ga komu node, itsumo hayaku ie o demasu.",
        arti: "Setiap pagi keretanya penuh, jadi saya selalu keluar rumah lebih awal.",
        opsi: ["こむ", "すく", "あく", "とまる"],
        benar: "こむ",
        opsiArti: {
          "こむ": "penuh/sesak (込む) — benar",
          "すく": "sedikit (少く→少ない)",
          "あく": "terbuka (開く)",
          "とまる": "berhenti (止まる)"
        },
        penjelasan: "込む (こむ) = penuh/sesak. 電車が 込む = kereta penuh. Lawannya 空く (すく) = kosong.",
        kata: [{ k: "込む", b: "こむ", a: "penuh/sesak" }, { k: "空く", b: "すく", a: "kosong" }]
      },
      {
        id: 307, tipe: "pilih",
        teks: "この みちは くるまが おおいので、<u>（　）</u>です。",
        tts: "この みちは くるまが おおいので、あぶないです。",
        romaji: "Kono michi wa kuruma ga ooi node, abunai desu.",
        arti: "Jalan ini banyak mobilnya, jadi berbahaya.",
        opsi: ["あぶない", "たのしい", "うつくしい", "やさしい"],
        benar: "あぶない",
        opsiArti: {
          "あぶない": "berbahaya (危ない) — benar",
          "たのしい": "menyenangkan (楽しい)",
          "うつくしい": "indah (美しい)",
          "やさしい": "ramah / mudah (優しい・易しい)"
        },
        penjelasan: "危ない = berbahaya. Perhatikan: kata sifat い yang berakhiran ない (危ない, 汚い) tetap kata sifat い, bukan bentuk negatif.",
        kata: [{ k: "危ない", b: "あぶない", a: "berbahaya" }, { k: "美しい", b: "うつくしい", a: "indah" }]
      },
      {
        id: 308, tipe: "pilih",
        teks: "つかれたので、すこし<u>（　）</u>ましょう。",
        tts: "つかれたので、すこし やすみましょう。",
        romaji: "Tsukareta node, sukoshi yasumimashou.",
        arti: "Karena lelah, mari istirahat sebentar.",
        opsi: ["やすみ", "ねむり", "とまり", "すわり"],
        benar: "やすみ",
        opsiArti: {
          "やすみ": "istirahat (休み) — benar",
          "ねむり": "tidur (眠り)",
          "とまり": "menginap (泊まり)",
          "すわり": "duduk (座り)"
        },
        penjelasan: "休む (やすむ) = beristirahat. 寝る (ねる) = tidur. 泊まる (とまる) = menginap. 座る (すわる) = duduk.",
        kata: [{ k: "休む", b: "やすむ", a: "beristirahat" }, { k: "泊まる", b: "とまる", a: "menginap" }]
      },
      {
        id: 309, tipe: "pilih",
        teks: "その しごとを 一人で するのは<u>（　）</u>です。",
        tts: "その しごとを ひとりで するのは たいへんです。",
        romaji: "Sono shigoto o hitori de suru no wa taihen desu.",
        arti: "Mengerjakan pekerjaan itu sendirian itu berat.",
        opsi: ["たいへん", "たいせつ", "だいじょうぶ", "じょうぶ"],
        benar: "たいへん",
        opsiArti: {
          "たいへん": "berat/sulit (大変) — benar",
          "たいせつ": "penting (大切)",
          "だいじょうぶ": "tidak apa-apa (大丈夫)",
          "じょうぶ": "kuat (丈夫)"
        },
        penjelasan: "大変 (たいへん) = berat, susah, atau 'sangat' (大変 おいしい). 大切 (たいせつ) = penting/berharga. 大丈夫 = aman/tidak apa-apa.",
        kata: [{ k: "大変", b: "たいへん", a: "berat/sangat" }, { k: "大切", b: "たいせつ", a: "penting" }]
      },
      {
        id: 310, tipe: "pilih",
        teks: "わたしの しゅみは しゃしんを<u>（　）</u>ことです。",
        tts: "わたしの しゅみは しゃしんを とることです。",
        romaji: "Watashi no shumi wa shashin o toru koto desu.",
        arti: "Hobi saya adalah memotret.",
        opsi: ["とる", "とり", "とって", "とった"],
        benar: "とる",
        opsiArti: {
          "とる": "mengambil/memotret (撮る) — benar, bentuk kamus sebelum こと",
          "とり": "bentuk ます-stem, tidak bisa langsung + こと",
          "とって": "bentuk て, tidak bisa + こと",
          "とった": "bentuk lampau, tidak cocok untuk menyatakan hobi"
        },
        penjelasan: "Sebelum こと dipakai bentuk kamus: 〜する ことです. Pola ini untuk menyatakan hobi atau kebiasaan.",
        kata: [{ k: "趣味", b: "しゅみ", a: "hobi" }, { k: "撮る", b: "とる", a: "memotret" }]
      },
      {
        id: 311, tipe: "pilih",
        teks: "あめが ふって いるので、<u>（　）</u>を もって いきます。",
        tts: "あめが ふって いるので、かさを もって いきます。",
        romaji: "Ame ga futte iru node, kasa o motte ikimasu.",
        arti: "Karena hujan, saya membawa payung.",
        opsi: ["かさ", "かばん", "くつ", "ぼうし"],
        benar: "かさ",
        opsiArti: {
          "かさ": "payung (傘) — benar",
          "かばん": "tas (鞄)",
          "くつ": "sepatu (靴)",
          "ぼうし": "topi (帽子)"
        },
        penjelasan: "傘 (かさ) = payung. 持って いく = membawa pergi. 持って くる = membawa datang.",
        kata: [{ k: "傘", b: "かさ", a: "payung" }, { k: "持って行く", b: "もっていく", a: "membawa pergi" }]
      },
      {
        id: 312, tipe: "pilih",
        teks: "この くつは わたしの あしに<u>（　）</u>ません。",
        tts: "この くつは わたしの あしに あいません。",
        romaji: "Kono kutsu wa watashi no ashi ni aimasen.",
        arti: "Sepatu ini tidak cocok dengan kaki saya.",
        opsi: ["あい", "はい", "はき", "あう"],
        benar: "あい",
        opsiArti: {
          "あい": "cocok (合う → 合いません) — benar",
          "はい": "masuk (入る → 入りません)",
          "はき": "memakai (履く → 履きません)",
          "あう": "bentuk kamus, tidak bisa + ません"
        },
        penjelasan: "合う (あう) = cocok. Bentuk ます: 合います → 合いません. 入る (はいる) = masuk, dipakai untuk ukuran: 足に 入らない.",
        kata: [{ k: "合う", b: "あう", a: "cocok" }, { k: "入る", b: "はいる", a: "masuk" }]
      },
      {
        id: 313, tipe: "pilih",
        teks: "駅まで あるいて 10分<u>（　）</u>かかります。",
        tts: "えきまで あるいて じゅっぷん ぐらい かかります。",
        romaji: "Eki made aruite juppun gurai kakarimasu.",
        arti: "Ke stasiun perlu waktu sekitar 10 menit dengan berjalan kaki.",
        opsi: ["ぐらい", "しか", "ほど", "ばかり"],
        benar: "ぐらい",
        opsiArti: {
          "ぐらい": "sekitar (perkiraan jumlah) — benar",
          "しか": "hanya (dengan bentuk negatif)",
          "ほど": "sebanyak/sampai (lebih formal, untuk perbandingan)",
          "ばかり": "hanya/baru saja"
        },
        penjelasan: "ぐらい/くらい = sekitar (jumlah). ほど juga bisa berarti 'sekitar', tetapi lebih formal dan sering untuk tingkat. しか harus dengan kata kerja negatif.",
        kata: [{ k: "歩いて", b: "あるいて", a: "dengan berjalan kaki" }, { k: "かかる", b: "かかる", a: "membutuhkan (waktu/uang)" }]
      },
      {
        id: 314, tipe: "pilih",
        teks: "この みせは ケーキが おいしいと<u>（　）</u>です。",
        tts: "この みせは ケーキが おいしいと ゆうめいです。",
        romaji: "Kono mise wa keeki ga oishii to yuumei desu.",
        arti: "Toko ini terkenal karena kuenya enak.",
        opsi: ["ゆうめい", "にんき", "じょうず", "べんり"],
        benar: "ゆうめい",
        opsiArti: {
          "ゆうめい": "terkenal (有名) — benar",
          "にんき": "populer (人気) — butuh が ある, bukan です di sini",
          "じょうず": "pandai (上手) — untuk orang",
          "べんり": "praktis (便利)"
        },
        penjelasan: "有名 (ゆうめい) = terkenal. Pola: 〜と 有名です = terkenal karena ~. 人気が ある = populer.",
        kata: [{ k: "有名", b: "ゆうめい", a: "terkenal" }, { k: "人気", b: "にんき", a: "populer" }]
      },
      {
        id: 315, tipe: "pilih",
        teks: "びょういんで おいしゃさんに<u>（　）</u>を みてもらいました。",
        tts: "びょういんで おいしゃさんに しんさつを みてもらいました。",
        romaji: "Byouin de oishasan ni shinsatsu o mite moraimashita.",
        arti: "Di rumah sakit saya diperiksa oleh dokter.",
        opsi: ["しんさつ", "けんさ", "くすり", "びょうき"],
        benar: "しんさつ",
        opsiArti: {
          "しんさつ": "pemeriksaan dokter (診察) — benar",
          "けんさ": "pemeriksaan lab/tes (検査)",
          "くすり": "obat (薬)",
          "びょうき": "penyakit (病気)"
        },
        penjelasan: "診察 (しんさつ) = pemeriksaan oleh dokter. 検査 (けんさ) = tes laboratorium. 診察を みてもらう = diperiksa dokter.",
        kata: [{ k: "診察", b: "しんさつ", a: "pemeriksaan dokter" }, { k: "検査", b: "けんさ", a: "tes/pemeriksaan lab" }]
      }
    ]
  },

  {
    kode: "bunpou",
    nama: "文法",
    judul: "Tata Bahasa",
    ikon: "文",
    ket: "Pilih partikel atau bentuk yang tepat.",
    soal: [
      {
        id: 401, tipe: "pilih",
        teks: "わたしは 毎日 日本語<u>（　）</u>べんきょうします。",
        tts: "わたしは まいにち にほんごを べんきょうします。",
        romaji: "Watashi wa mainichi nihongo o benkyou shimasu.",
        arti: "Saya belajar bahasa Jepang setiap hari.",
        opsi: ["を", "が", "に", "で"],
        benar: "を",
        opsiArti: {
          "を": "penanda objek — benar",
          "が": "penanda subjek",
          "に": "penanda waktu/tujuan",
          "で": "penanda tempat kegiatan"
        },
        penjelasan: "べんきょうする adalah kata kerja transitif, jadi objeknya memakai を: 日本語を べんきょうする. Bandingkan 日本語が わかる (memahami) yang memakai が.",
        kata: [{ k: "勉強する", b: "べんきょうする", a: "belajar" }, { k: "分かる", b: "わかる", a: "mengerti" }]
      },
      {
        id: 402, tipe: "pilih",
        teks: "あした 雨<u>（　）</u>ふる でしょう。",
        tts: "あした あめが ふる でしょう。",
        romaji: "Ashita ame ga furu deshou.",
        arti: "Besok sepertinya akan hujan.",
        opsi: ["が", "を", "に", "で"],
        benar: "が",
        opsiArti: {
          "が": "penanda subjek untuk fenomena alam — benar",
          "を": "penanda objek",
          "に": "penanda waktu/tujuan",
          "で": "penanda tempat"
        },
        penjelasan: "Fenomena alam seperti 雨が ふる, 風が ふく memakai が. でしょう menyatakan dugaan: 'sepertinya'.",
        kata: [{ k: "降る", b: "ふる", a: "turun (hujan/salju)" }, { k: "でしょう", b: "でしょう", a: "sepertinya" }]
      },
      {
        id: 403, tipe: "pilih",
        teks: "わたしは この ほん<u>（　）</u>おもしろいと 思います。",
        tts: "わたしは この ほんが おもしろいと おもいます。",
        romaji: "Watashi wa kono hon ga omoshiroi to omoimasu.",
        arti: "Saya pikir buku ini menarik.",
        opsi: ["が", "を", "に", "で"],
        benar: "が",
        opsiArti: {
          "が": "subjek dalam klausa 〜と 思います — benar",
          "を": "objek langsung",
          "に": "waktu/tujuan",
          "で": "tempat"
        },
        penjelasan: "Dalam klausa yang diikuti と 思います, subjeknya memakai が: この 本が おもしろいと 思います. を dipakai untuk objek kata kerja seperti 本を 読む.",
        kata: [{ k: "思う", b: "おもう", a: "berpikir" }, { k: "面白い", b: "おもしろい", a: "menarik" }]
      },
      {
        id: 404, tipe: "pilih",
        teks: "学校<u>（　）</u>行く まえに、あさごはんを たべます。",
        tts: "がっこうへ いく まえに、あさごはんを たべます。",
        romaji: "Gakkou e iku mae ni, asagohan o tabemasu.",
        arti: "Sebelum pergi ke sekolah, saya sarapan.",
        opsi: ["へ", "を", "が", "で"],
        benar: "へ",
        opsiArti: {
          "へ": "arah tujuan — benar",
          "を": "objek (dipakai untuk 'melewati/keluar')",
          "が": "subjek",
          "で": "tempat kegiatan"
        },
        penjelasan: "へ menandai arah. に juga bisa untuk tujuan: 学校に 行く. を dipakai bila kata kerjanya 出る/通る (keluar/melewati).",
        kata: [{ k: "前に", b: "まえに", a: "sebelum" }, { k: "朝ごはん", b: "あさごはん", a: "sarapan" }]
      },
      {
        id: 405, tipe: "pilih",
        teks: "ここ<u>（　）</u>名前を かいて ください。",
        tts: "ここに なまえを かいて ください。",
        romaji: "Koko ni namae o kaite kudasai.",
        arti: "Tolong tulis nama di sini.",
        opsi: ["に", "を", "で", "へ"],
        benar: "に",
        opsiArti: {
          "に": "titik tempat melekat/hasil — benar",
          "を": "objek",
          "で": "tempat berlangsungnya kegiatan",
          "へ": "arah"
        },
        penjelasan: "に menandai titik tempat hasil tindakan: ここに 書く (menulis di sini). で menandai tempat kegiatan berlangsung: ここで 書く (menulis di sini sebagai lokasi kegiatan). Untuk 'tulis nama di sini' dipakai に.",
        kata: [{ k: "書く", b: "かく", a: "menulis" }, { k: "名前", b: "なまえ", a: "nama" }]
      },
      {
        id: 406, tipe: "pilih",
        teks: "3時<u>（　）</u>ここで まって います。",
        tts: "さんじまで ここで まって います。",
        romaji: "Sanji made koko de matte imasu.",
        arti: "Saya menunggu di sini sampai jam 3.",
        opsi: ["まで", "までに", "に", "を"],
        benar: "まで",
        opsiArti: {
          "まで": "sampai (batas waktu berlanjut) — benar",
          "までに": "paling lambat (batas akhir tindakan)",
          "に": "pada (titik waktu)",
          "を": "objek"
        },
        penjelasan: "まで = sampai (kegiatan berlanjut). までに = paling lambat/sebelum (tindakan selesai). 3時まで 待つ = menunggu sampai jam 3. 3時までに 来る = datang paling lambat jam 3.",
        kata: [{ k: "まで", b: "まで", a: "sampai" }, { k: "までに", b: "までに", a: "paling lambat" }]
      },
      {
        id: 407, tipe: "pilih",
        teks: "あした<u>（　）</u>しゅくだいを 出して ください。",
        tts: "あしたまでに しゅくだいを だして ください。",
        romaji: "Ashita made ni shukudai o dashite kudasai.",
        arti: "Tolong kumpulkan PR paling lambat besok.",
        opsi: ["までに", "まで", "に", "で"],
        benar: "までに",
        opsiArti: {
          "までに": "paling lambat — benar",
          "まで": "sampai (berlanjut)",
          "に": "pada waktu tertentu",
          "で": "dalam waktu / dengan"
        },
        penjelasan: "までに dipakai untuk batas akhir sebuah tindakan yang harus selesai. 出す adalah tindakan sekali, jadi までに tepat.",
        kata: [{ k: "宿題", b: "しゅくだい", a: "PR" }, { k: "出す", b: "だす", a: "mengumpulkan/mengeluarkan" }]
      },
      {
        id: 408, tipe: "pilih",
        teks: "日本語が<u>（　）</u>なりました。",
        tts: "にほんごが じょうずに なりました。",
        romaji: "Nihongo ga jouzu ni narimashita.",
        arti: "Bahasa Jepang saya menjadi bagus.",
        opsi: ["じょうずに", "じょうずく", "じょうず", "じょうずな"],
        benar: "じょうずに",
        opsiArti: {
          "じょうずに": "bentuk に untuk なる — benar",
          "じょうずく": "bentuk く hanya untuk kata sifat い",
          "じょうず": "tanpa に tidak bisa langsung + なる",
          "じょうずな": "bentuk な untuk menerangkan kata benda"
        },
        penjelasan: "Kata sifat な + なる memakai に: じょうずに なる, しずかに なる. Kata sifat い memakai く: さむく なる.",
        kata: [{ k: "上手", b: "じょうず", a: "pandai" }, { k: "なる", b: "なる", a: "menjadi" }]
      },
      {
        id: 409, tipe: "pilih",
        teks: "この へやは<u>（　）</u>です。",
        tts: "この へやは しずかです。",
        romaji: "Kono heya wa shizuka desu.",
        arti: "Kamar ini tenang.",
        opsi: ["しずか", "しずかな", "しずかに", "しずかだ"],
        benar: "しずか",
        opsiArti: {
          "しずか": "bentuk dasar sebelum です — benar",
          "しずかな": "bentuk な untuk menerangkan kata benda",
          "しずかに": "bentuk に untuk keterangan",
          "しずかだ": "bentuk biasa, tidak dipakai sebelum です"
        },
        penjelasan: "Kata sifat な di akhir kalimat memakai bentuk dasar + です: しずかです. しずかな 部屋 (menerangkan), しずかに 話す (keterangan).",
        kata: [{ k: "静か", b: "しずか", a: "tenang" }, { k: "部屋", b: "へや", a: "kamar" }]
      },
      {
        id: 410, tipe: "pilih",
        teks: "先生に<u>（　）</u>ください。",
        tts: "せんせいに きいて ください。",
        romaji: "Sensei ni kiite kudasai.",
        arti: "Tolong tanyakan kepada guru.",
        opsi: ["きいて", "きく", "きき", "きか"],
        benar: "きいて",
        opsiArti: {
          "きいて": "bentuk て dari 聞く — benar untuk ください",
          "きく": "bentuk kamus, tidak bisa + ください",
          "きき": "bentuk ます-stem",
          "きか": "bentuk negatif (聞かない)"
        },
        penjelasan: "〜て ください memakai bentuk て. 聞く → 聞いて. Perhatikan 聞く bisa berarti 'mendengar' atau 'bertanya'.",
        kata: [{ k: "聞く", b: "きく", a: "mendengar / bertanya" }, { k: "教える", b: "おしえる", a: "mengajar/memberitahu" }]
      },
      {
        id: 411, tipe: "pilih",
        teks: "いっしょに<u>（　）</u>ませんか。",
        tts: "いっしょに いきませんか。",
        romaji: "Issho ni ikimasen ka.",
        arti: "Mau pergi bersama?",
        opsi: ["いき", "いく", "いって", "いった"],
        benar: "いき",
        opsiArti: {
          "いき": "bentuk ます-stem untuk ません — benar",
          "いく": "bentuk kamus",
          "いって": "bentuk て",
          "いった": "bentuk lampau"
        },
        penjelasan: "〜ませんか = ajakan sopan. Dibentuk dari ます-stem: 行きます → 行きませんか. Ajakan santai: 行かない？",
        kata: [{ k: "行く", b: "いく", a: "pergi" }, { k: "一緒に", b: "いっしょに", a: "bersama" }]
      },
      {
        id: 412, tipe: "pilih",
        teks: "ごはんを たべて<u>（　）</u>テレビを みます。",
        tts: "ごはんを たべてから テレビを みます。",
        romaji: "Gohan o tabete kara terebi o mimasu.",
        arti: "Setelah makan, saya menonton TV.",
        opsi: ["から", "まで", "ので", "ながら"],
        benar: "から",
        opsiArti: {
          "から": "てから = setelah — benar",
          "まで": "sampai",
          "ので": "karena",
          "ながら": "sambil"
        },
        penjelasan: "〜てから = setelah melakukan ~. 食べてから = setelah makan. Berbeda dengan ながら (sambil) yang menyatakan dua kegiatan bersamaan.",
        kata: [{ k: "てから", b: "てから", a: "setelah" }, { k: "ながら", b: "ながら", a: "sambil" }]
      },
      {
        id: 413, tipe: "pilih",
        teks: "にもつが<u>（　）</u>、一人で はこべません。",
        tts: "にもつが おもくて、ひとりで はこべません。",
        romaji: "Nimotsu ga omokute, hitori de hakobemasen.",
        arti: "Barangnya berat, jadi saya tidak bisa membawanya sendirian.",
        opsi: ["おもくて", "おもいで", "おもく", "おもかった"],
        benar: "おもくて",
        opsiArti: {
          "おもくて": "bentuk て dari kata sifat い — benar",
          "おもいで": "い tidak langsung diikuti で",
          "おもく": "bentuk く untuk なる, bukan untuk menyambung sebab",
          "おもかった": "bentuk lampau"
        },
        penjelasan: "Kata sifat い → くて untuk menyambung sebab: 重い → 重くて. Contoh: 高くて 買えません (mahal, jadi tidak bisa beli).",
        kata: [{ k: "重い", b: "おもい", a: "berat" }, { k: "運ぶ", b: "はこぶ", a: "membawa" }]
      },
      {
        id: 414, tipe: "pilih",
        teks: "雨が ふった<u>（　）</u>、しあいは 中止に なりました。",
        tts: "あめが ふったので、しあいは ちゅうしに なりました。",
        romaji: "Ame ga futta node, shiai wa chuushi ni narimashita.",
        arti: "Karena hujan, pertandingan dibatalkan.",
        opsi: ["ので", "のに", "でも", "からは"],
        benar: "ので",
        opsiArti: {
          "ので": "karena (sebab-akibat) — benar",
          "のに": "padahal (berlawanan dengan harapan)",
          "でも": "tetapi/meskipun",
          "からは": "bentuk tidak lazim di sini"
        },
        penjelasan: "ので menyatakan sebab dengan nada objektif. のに menyatakan 'padahal'. Perhatikan: ので setelah bentuk biasa (降った + ので).",
        kata: [{ k: "中止", b: "ちゅうし", a: "pembatalan" }, { k: "のに", b: "のに", a: "padahal" }]
      },
      {
        id: 415, tipe: "pilih",
        teks: "あした テストが ある<u>（　）</u>を しって いましたか。",
        tts: "あした テストが あることを しって いましたか。",
        romaji: "Ashita tesuto ga aru koto o shitte imashita ka.",
        arti: "Apakah kamu tahu bahwa besok ada ujian?",
        opsi: ["こと", "の", "もの", "ところ"],
        benar: "こと",
        opsiArti: {
          "こと": "nominalisasi untuk fakta + を知る — benar",
          "の": "juga bisa menominalkan, tetapi のを 知る kurang lazim untuk fakta",
          "もの": "benda (fisik)",
          "ところ": "tempat"
        },
        penjelasan: "こと mengubah klausa menjadi kata benda (fakta). Pola: 〜ことを 知る = mengetahui bahwa ~. の lebih sering untuk hal yang dilihat/didengar langsung.",
        kata: [{ k: "知る", b: "しる", a: "tahu" }, { k: "こと", b: "こと", a: "hal (nominalisasi)" }]
      }
    ]
  },

  {
    kode: "dokkai",
    nama: "読解",
    judul: "Baca Teks",
    ikon: "読",
    ket: "Baca teks pendek, lalu jawab pertanyaannya.",
    soal: [
      {
        id: 501, tipe: "dokkai",
        teks: "わたしの 町には、小さい 本屋が あります。店の 中は あまり 広くないですが、古い 本が たくさん あって、ゆっくり えらぶ ことが できます。日曜日に 行くと、店の 人が コーヒーを 出して くれます。わたしは そこで 一時間ぐらい 本を 読みます。",
        tanya: "この 人は なぜ その 本屋が すきですか。",
        tts: "わたしの まちには、ちいさい ほんやが あります。みせの なかは あまり ひろくないですが、ふるい ほんが たくさん あって、ゆっくり えらぶ ことが できます。にちようびに いくと、みせの ひとが コーヒーを だして くれます。わたしは そこで いちじかんぐらい ほんを よみます。",
        romaji: "Watashi no machi ni wa, chiisai hon'ya ga arimasu...",
        arti: "Di kota saya ada toko buku kecil. Dalamnya tidak terlalu luas, tetapi banyak buku lama dan kita bisa memilih dengan tenang. Kalau datang hari Minggu, orang toko menyuguhkan kopi. Saya membaca di sana sekitar satu jam.",
        opsi: [
          "古い 本が たくさん あって、ゆっくり えらべるから",
          "本が とても やすいから",
          "店が 広くて 新しいから",
          "コーヒーが おいしいと ゆうめいだから"
        ],
        benar: "古い 本が たくさん あって、ゆっくり えらべるから",
        opsiArti: {
          "古い 本が たくさん あって、ゆっくり えらべるから": "karena banyak buku lama dan bisa memilih tenang — benar",
          "本が とても やすいから": "harga tidak disebutkan",
          "店が 広くて 新しいから": "teks justru bilang tidak luas",
          "コーヒーが おいしいと ゆうめいだから": "kopi disebut, tapi tidak disebut terkenal/enak"
        },
        penjelasan: "Kunci jawaban ada di '古い 本が たくさん あって、ゆっくり えらぶ ことが できます'. Perhatikan kata あまり 広くない (tidak terlalu luas) yang membatalkan pilihan '広くて 新しい'.",
        kata: [{ k: "古い", b: "ふるい", a: "lama" }, { k: "選ぶ", b: "えらぶ", a: "memilih" }]
      },
      {
        id: 502, tipe: "dokkai",
        teks: "きのう、わたしは 友だちと 映画を 見に 行きました。映画は おもしろかったですが、わたしの となりの 人が ずっと 話して いたので、よく 聞こえませんでした。次は 平日の 夜に 行こうと 思います。",
        tanya: "この 人は 次に どう しますか。",
        tts: "きのう、わたしは ともだちと えいがを みに いきました。えいがは おもしろかったですが、わたしの となりの ひとが ずっと はなして いたので、よく きこえませんでした。つぎは へいじつの よるに いこうと おもいます。",
        romaji: "Kinou, watashi wa tomodachi to eiga o mi ni ikimashita...",
        arti: "Kemarin saya pergi menonton film dengan teman. Filmnya menarik, tetapi orang di sebelah saya terus berbicara sehingga saya tidak bisa mendengar dengan baik. Lain kali saya akan pergi pada malam hari kerja.",
        opsi: [
          "平日の 夜に 映画を 見に 行く",
          "友だちと もう 映画を 見ない",
          "ちがう 映画館を さがす",
          "映画の チケットを 返す"
        ],
        benar: "平日の 夜に 映画を 見に 行く",
        opsiArti: {
          "平日の 夜に 映画を 見に 行く": "pergi malam hari kerja — benar",
          "友だちと もう 映画を 見ない": "tidak disebutkan",
          "ちがう 映画館を さがす": "tidak disebutkan",
          "映画の チケットを 返す": "tidak disebutkan"
        },
        penjelasan: "Kalimat terakhir menyatakan rencana: 次は 平日の 夜に 行こうと 思います. 〜ようと 思う = berniat melakukan ~.",
        kata: [{ k: "平日", b: "へいじつ", a: "hari kerja" }, { k: "聞こえる", b: "きこえる", a: "terdengar" }]
      },
      {
        id: 503, tipe: "dokkai",
        teks: "お知らせ\n9月10日（月）は、図書館の 休みの 日です。本を 返す ときは、入口の 横の ポストに 入れて ください。9月11日から いつもどおり 開きます。",
        tanya: "9月10日に 本を 返したい 人は どう しますか。",
        tts: "おしらせ。くがつとおか げつようびは、としょかんの やすみの ひです。ほんを かえす ときは、いりぐちの よこの ポストに いれて ください。くがつじゅういちにちから いつもどおり あきます。",
        romaji: "Oshirase: 9-gatsu 10-nichi (getsu) wa, toshokan no yasumi no hi desu...",
        arti: "Pemberitahuan: 10 September (Senin) adalah hari libur perpustakaan. Saat mengembalikan buku, masukkan ke kotak di samping pintu masuk. Mulai 11 September buka seperti biasa.",
        opsi: [
          "入口の 横の ポストに 入れる",
          "図書館の 中で 待つ",
          "9月11日まで 返さない",
          "としょかんの 人に 電話する"
        ],
        benar: "入口の 横の ポストに 入れる",
        opsiArti: {
          "入口の 横の ポストに 入れる": "masukkan ke kotak di samping pintu — benar",
          "図書館の 中で 待つ": "perpustakaan tutup",
          "9月11日まで 返さない": "tidak disarankan teks",
          "としょかんの 人に 電話する": "tidak disebutkan"
        },
        penjelasan: "Teks memberi instruksi jelas: '入口の 横の ポストに 入れて ください'. Ini tipe soal 'informasi praktis' yang sering muncul di JLPT.",
        kata: [{ k: "返す", b: "かえす", a: "mengembalikan" }, { k: "入口", b: "いりぐち", a: "pintu masuk" }]
      },
      {
        id: 504, tipe: "dokkai",
        teks: "わたしは 毎朝 6時に 起きて、30分 走ります。雨の 日は 走りませんが、家で ストレッチを します。走った あとは、シャワーを あびて、朝ごはんを 食べます。",
        tanya: "雨の 日は 何を しますか。",
        tts: "わたしは まいあさ ろくじに おきて、さんじゅっぷん はしります。あめの ひは はしりませんが、いえで ストレッチを します。はしった あとは、シャワーを あびて、あさごはんを たべます。",
        romaji: "Watashi wa maiasa rokuji ni okite, sanjuppun hashirimasu...",
        arti: "Saya bangun jam 6 setiap pagi dan berlari 30 menit. Saat hujan saya tidak berlari, tetapi melakukan peregangan di rumah. Setelah berlari, saya mandi dan sarapan.",
        opsi: [
          "家で ストレッチを する",
          "30分 走る",
          "シャワーを あびない",
          "朝ごはんを 食べない"
        ],
        benar: "家で ストレッチを する",
        opsiArti: {
          "家で ストレッチを する": "peregangan di rumah — benar",
          "30分 走る": "itu saat tidak hujan",
          "シャワーを あびない": "tidak disebutkan",
          "朝ごはんを 食べない": "tidak disebutkan"
        },
        penjelasan: "Pola 〜が (tetapi) menandai pengecualian: 雨の 日は 走りませんが、家で ストレッチを します. Fokus pada bagian setelah が.",
        kata: [{ k: "走る", b: "はしる", a: "berlari" }, { k: "浴びる", b: "あびる", a: "mandi (siram)" }]
      },
      {
        id: 505, tipe: "dokkai",
        teks: "A：もしもし、田中さん？ 今、駅に いるんですが、どこに いますか。\nB：ごめんなさい、まだ 家です。でんしゃが 止まって いて、30分 おくれそうです。\nA：じゃ、駅の 前の カフェで まって います。\nB：わかりました。あと 40分ぐらい かかると 思います。",
        tanya: "二人は どこで 会いますか。",
        tts: "A: もしもし、たなかさん？ いま、えきに いるんですが、どこに いますか。B: ごめんなさい、まだ いえです。でんしゃが とまって いて、さんじゅっぷん おくれそうです。A: じゃ、えきの まえの カフェで まって います。B: わかりました。あと よんじゅっぷんぐらい かかると おもいます。",
        romaji: "A: Moshi moshi, Tanaka-san? Ima, eki ni iru n desu ga...",
        arti: "A: Halo, Tanaka? Saya sekarang di stasiun, kamu di mana? B: Maaf, masih di rumah. Kereta berhenti, sepertinya terlambat 30 menit. A: Kalau begitu, saya tunggu di kafe depan stasiun. B: Mengerti. Sepertinya perlu sekitar 40 menit lagi.",
        opsi: [
          "駅の 前の カフェ",
          "駅の 中",
          "田中さんの 家",
          "でんしゃの 中"
        ],
        benar: "駅の 前の カフェ",
        opsiArti: {
          "駅の 前の カフェ": "kafe depan stasiun — benar",
          "駅の 中": "A sedang di stasiun, tapi tempat janjian berbeda",
          "田中さんの 家": "B masih di rumah, bukan tempat janjian",
          "でんしゃの 中": "kereta berhenti, bukan tempat janjian"
        },
        penjelasan: "A berkata '駅の 前の カフェで まって います' — di situlah mereka akan bertemu. Perhatikan bahwa A sekarang di stasiun, tetapi janjiannya di kafe.",
        kata: [{ k: "止まる", b: "とまる", a: "berhenti" }, { k: "遅れる", b: "おくれる", a: "terlambat" }]
      },
      {
        id: 506, tipe: "dokkai",
        teks: "わたしの アパートは 駅から 近いですが、ちょっと うるさいです。夜、でんしゃの 音が 聞こえます。でも、買い物に 便利なので、わたしは ここに 住みたいと 思います。",
        tanya: "この 人は なぜ この アパートに 住みたいと 思いますか。",
        tts: "わたしの アパートは えきから ちかいですが、ちょっと うるさいです。よる、でんしゃの おとが きこえます。でも、かいものに べんりなので、わたしは ここに すみたいと おもいます。",
        romaji: "Watashi no apaato wa eki kara chikai desu ga, chotto urusai desu...",
        arti: "Apartemen saya dekat dari stasiun, tetapi agak berisik. Malam hari terdengar suara kereta. Tetapi karena praktis untuk belanja, saya ingin tinggal di sini.",
        opsi: [
          "買い物に 便利だから",
          "駅から 遠くて しずかだから",
          "でんしゃの 音が すきだから",
          "家賃が やすいから"
        ],
        benar: "買い物に 便利だから",
        opsiArti: {
          "買い物に 便利だから": "praktis untuk belanja — benar",
          "駅から 遠くて しずかだから": "justru dekat dan berisik",
          "でんしゃの 音が すきだから": "tidak disebutkan",
          "家賃が やすいから": "tidak disebutkan"
        },
        penjelasan: "Kata でも menandai alasan yang mengalahkan kekurangan: walaupun berisik, '買い物に 便利なので' membuatnya ingin tinggal.",
        kata: [{ k: "便利", b: "べんり", a: "praktis" }, { k: "住む", b: "すむ", a: "tinggal" }]
      },
      {
        id: 507, tipe: "dokkai",
        teks: "日本の 学校では、4月に 新しい 学年が 始まります。だから、3月は とても いそがしい 月です。先生も 学生も、テストや そうじで 時間が ありません。でも、3月の 終わりに 短い 休みが あります。",
        tanya: "3月が いそがしいのは なぜですか。",
        tts: "にほんの がっこうでは、しがつに あたらしい がくねんが はじまります。だから、さんがつは とても いそがしい つきです。せんせいも がくせいも、テストや そうじで じかんが ありません。でも、さんがつの おわりに みじかい やすみが あります。",
        romaji: "Nihon no gakkou de wa, shigatsu ni atarashii gakunen ga hajimarimasu...",
        arti: "Di sekolah Jepang, tahun ajaran baru dimulai bulan April. Karena itu Maret adalah bulan yang sangat sibuk. Guru dan murid tidak punya waktu karena ujian dan bersih-bersih. Tetapi di akhir Maret ada libur pendek.",
        opsi: [
          "4月から 新しい 学年が 始まるから",
          "3月に テストが ないから",
          "3月に 長い 休みが あるから",
          "先生だけが いそがしいから"
        ],
        benar: "4月から 新しい 学年が 始まるから",
        opsiArti: {
          "4月から 新しい 学年が 始まるから": "karena tahun ajaran baru mulai April — benar",
          "3月に テストが ないから": "justru ada ujian",
          "3月に 長い 休みが あるから": "liburnya pendek, dan itu bukan sebab sibuk",
          "先生だけが いそがしいから": "teks bilang 先生も 学生も"
        },
        penjelasan: "Penanda sebab だから menghubungkan dua kalimat: 4月に 学年が 始まる → 3月は いそがしい. Perhatikan も…も (baik…maupun…).",
        kata: [{ k: "学年", b: "がくねん", a: "tingkat kelas" }, { k: "忙しい", b: "いそがしい", a: "sibuk" }]
      },
      {
        id: 508, tipe: "dokkai",
        teks: "この みせの ラーメンは、スープが おいしいと ゆうめいです。でも、わたしは いつも ぎょうざを たのみます。ラーメンより やすくて、大きくて、おなかが いっぱいに なるからです。",
        tanya: "この 人は なぜ ぎょうざを たのみますか。",
        tts: "この みせの ラーメンは、スープが おいしいと ゆうめいです。でも、わたしは いつも ぎょうざを たのみます。ラーメンより やすくて、おおきくて、おなかが いっぱいに なるからです。",
        romaji: "Kono mise no raamen wa, suupu ga oishii to yuumei desu...",
        arti: "Ramen toko ini terkenal karena kuahnya enak. Tetapi saya selalu memesan gyoza. Karena lebih murah dari ramen, besar, dan membuat kenyang.",
        opsi: [
          "やすいし、大きくて おなかが いっぱいに なるから",
          "ラーメンの スープが きらいだから",
          "ぎょうざが ゆうめいだから",
          "ラーメンより 高いから"
        ],
        benar: "やすいし、大きくて おなかが いっぱいに なるから",
        opsiArti: {
          "やすいし、大きくて おなかが いっぱいに なるから": "murah, besar, mengenyangkan — benar",
          "ラーメンの スープが きらいだから": "tidak disebutkan benci",
          "ぎょうざが ゆうめいだから": "yang terkenal ramennya",
          "ラーメンより 高いから": "teks bilang lebih murah"
        },
        penjelasan: "〜からです di akhir menandai alasan. Perhatikan perbandingan ラーメンより やすくて (lebih murah daripada ramen).",
        kata: [{ k: "注文する", b: "ちゅうもんする", a: "memesan" }, { k: "おなかが いっぱい", b: "おなかが いっぱい", a: "kenyang" }]
      },
      {
        id: 509, tipe: "dokkai",
        teks: "わたしは 引っこしの とき、友だちに 車を かして もらいました。とても たすかりました。来月、その 友だちも 引っこすので、こんどは わたしが てつだう つもりです。",
        tanya: "この 人は 来月 何を しますか。",
        tts: "わたしは ひっこしの とき、ともだちに くるまを かして もらいました。とても たすかりました。らいげつ、その ともだちも ひっこすので、こんどは わたしが てつだう つもりです。",
        romaji: "Watashi wa hikkoshi no toki, tomodachi ni kuruma o kashite moraimashita...",
        arti: "Saat pindah rumah, saya dipinjami mobil oleh teman. Sangat membantu. Bulan depan teman itu juga pindah, jadi kali ini saya berniat membantu.",
        opsi: [
          "友だちの 引っこしを てつだう",
          "友だちに 車を かす",
          "もう 一度 引っこす",
          "友だちに 車を かりる"
        ],
        benar: "友だちの 引っこしを てつだう",
        opsiArti: {
          "友だちの 引っこしを てつだう": "membantu pindahan teman — benar",
          "友だちに 車を かす": "mungkin, tapi teks menyebut てつだう",
          "もう 一度 引っこす": "tidak disebutkan",
          "友だちに 車を かりる": "itu kejadian sebelumnya"
        },
        penjelasan: "〜て もらう = menerima bantuan. 〜て あげる/てつだう = memberi bantuan. つもり = niat. Teks menutup dengan 'こんどは わたしが てつだう つもりです'.",
        kata: [{ k: "引っ越し", b: "ひっこし", a: "pindahan" }, { k: "貸す", b: "かす", a: "meminjamkan" }]
      },
      {
        id: 510, tipe: "dokkai",
        teks: "わたしの 会社では、毎週 金曜日に みんなで 部屋を そうじします。30分ぐらい かかります。そうじの あとで、いっしょに お茶を 飲みながら、その 週の 話を します。仕事の 話だけではなく、休みの 日の 話も します。",
        tanya: "金曜日に 何を しますか。",
        tts: "わたしの かいしゃでは、まいしゅう きんようびに みんなで へやを そうじします。さんじゅっぷんぐらい かかります。そうじの あとで、いっしょに おちゃを のみながら、その しゅうの はなしを します。しごとの はなしだけではなく、やすみの ひの はなしも します。",
        romaji: "Watashi no kaisha de wa, maishuu kin'youbi ni minna de heya o souji shimasu...",
        arti: "Di kantor saya, setiap Jumat semua membersihkan ruangan. Perlu sekitar 30 menit. Setelah bersih-bersih, sambil minum teh bersama kami membicarakan minggu itu. Bukan hanya soal pekerjaan, tetapi juga soal hari libur.",
        opsi: [
          "そうじを してから、お茶を 飲みながら 話す",
          "お茶を 飲んでから、そうじを する",
          "仕事の 話だけを する",
          "休みの 日に 会社へ 来る"
        ],
        benar: "そうじを してから、お茶を 飲みながら 話す",
        opsiArti: {
          "そうじを してから、お茶を 飲みながら 話す": "bersih-bersih lalu minum teh sambil bicara — benar",
          "お茶を 飲んでから、そうじを する": "urutannya terbalik",
          "仕事の 話だけを する": "teks bilang だけではなく",
          "休みの 日に 会社へ 来る": "tidak disebutkan"
        },
        penjelasan: "Urutan ditandai そうじの あとで (setelah bersih-bersih). 〜ながら = sambil. だけではなく…も = bukan hanya…tetapi juga.",
        kata: [{ k: "掃除", b: "そうじ", a: "bersih-bersih" }, { k: "週", b: "しゅう", a: "minggu" }]
      }
    ]
  },

  {
    kode: "choukai",
    nama: "聴解",
    judul: "Menyimak",
    ikon: "聞",
    ket: "Dengarkan percakapan, lalu pilih jawaban yang tepat.",
    soal: [
      {
        id: 601, tipe: "choukai",
        teks: "",
        tanya: "この 人は どう しますか。",
        skrip: "「すみません、この でんしゃは 東京に 行きますか。」「いいえ、この でんしゃは 新宿までです。東京へは、次の でんしゃに のって ください。」",
        tts: "すみません、この でんしゃは とうきょうに いきますか。いいえ、この でんしゃは しんじゅくまでです。とうきょうへは、つぎの でんしゃに のって ください。",
        romaji: "Sumimasen, kono densha wa Toukyou ni ikimasu ka...",
        arti: "Permisi, apakah kereta ini ke Tokyo? Tidak, kereta ini hanya sampai Shinjuku. Untuk ke Tokyo, naik kereta berikutnya.",
        opsi: ["次の でんしゃに のる", "この でんしゃに のる", "新宿で おります", "タクシーで 行く"],
        benar: "次の でんしゃに のる",
        opsiArti: {
          "次の でんしゃに のる": "naik kereta berikutnya — benar",
          "この でんしゃに のる": "kereta ini tidak ke Tokyo",
          "新宿で おります": "tidak disebutkan",
          "タクシーで 行く": "tidak disebutkan"
        },
        penjelasan: "Kata kunci: この でんしゃは 新宿までです (kereta ini hanya sampai Shinjuku) dan 次の でんしゃに のって ください (naik kereta berikutnya).",
        kata: [{ k: "次の", b: "つぎの", a: "berikutnya" }, { k: "乗る", b: "のる", a: "naik" }]
      },
      {
        id: 602, tipe: "choukai",
        teks: "",
        tanya: "かいぎは 何時からですか。",
        skrip: "「あしたの かいぎは 10時からですね。」「すみません、11時に なりました。メールを 見て ください。」",
        tts: "あしたの かいぎは じゅうじからですね。すみません、じゅういちじに なりました。メールを みて ください。",
        romaji: "Ashita no kaigi wa juuji kara desu ne. Sumimasen, juuichi-ji ni narimashita...",
        arti: "Rapat besok mulai jam 10 ya. Maaf, berubah jadi jam 11. Tolong lihat email.",
        opsi: ["11時", "10時", "9時", "12時"],
        benar: "11時",
        opsiArti: {
          "11時": "jam 11 — benar",
          "10時": "jam awal sebelum diubah",
          "9時": "tidak disebutkan",
          "12時": "tidak disebutkan"
        },
        penjelasan: "Pola koreksi: 10時からですね → すみません、11時に なりました. Jawaban yang benar adalah waktu setelah koreksi.",
        kata: [{ k: "会議", b: "かいぎ", a: "rapat" }, { k: "変わる", b: "かわる", a: "berubah" }]
      },
      {
        id: 603, tipe: "choukai",
        teks: "",
        tanya: "この 人は 何を 飲みますか。",
        skrip: "「のどが かわきましたね。」「あの みせで 何か 飲みましょうか。」「コーヒーより、つめたい 水が いいです。」",
        tts: "のどが かわきましたね。あの みせで なにか のみましょうか。コーヒーより、つめたい みずが いいです。",
        romaji: "Nodo ga kawakimashita ne. Ano mise de nanika nomimashou ka...",
        arti: "Kita haus ya. Mau minum sesuatu di toko itu? Daripada kopi, saya lebih suka air dingin.",
        opsi: ["つめたい 水", "コーヒー", "おちゃ", "ジュース"],
        benar: "つめたい 水",
        opsiArti: {
          "つめたい 水": "air dingin — benar",
          "コーヒー": "ditolak dengan より",
          "おちゃ": "tidak disebutkan",
          "ジュース": "tidak disebutkan"
        },
        penjelasan: "Pola 〜より、〜が いいです = 'daripada ~, saya pilih ~'. Jadi pilihannya adalah 水, bukan コーヒー.",
        kata: [{ k: "喉", b: "のど", a: "tenggorokan" }, { k: "冷たい", b: "つめたい", a: "dingin" }]
      },
      {
        id: 604, tipe: "choukai",
        teks: "",
        tanya: "この 人は これから 何を しますか。",
        skrip: "「しゅくだい、もう 出しましたか。」「いいえ、まだです。今夜 書きます。」",
        tts: "しゅくだい、もう だしましたか。いいえ、まだです。こんや かきます。",
        romaji: "Shukudai, mou dashimashita ka. Iie, mada desu. Kon'ya kakimasu.",
        arti: "PR-nya sudah dikumpulkan? Belum. Nanti malam saya tulis.",
        opsi: ["しゅくだいを 書く", "しゅくだいを 出す", "先生に 電話する", "学校へ 行く"],
        benar: "しゅくだいを 書く",
        opsiArti: {
          "しゅくだいを 書く": "menulis PR — benar",
          "しゅくだいを 出す": "itu setelah menulis",
          "先生に 電話する": "tidak disebutkan",
          "学校へ 行く": "tidak disebutkan"
        },
        penjelasan: "まだです (belum) lalu 今夜 書きます (nanti malam menulis). Yang dilakukan berikutnya adalah menulis PR, bukan mengumpulkan.",
        kata: [{ k: "宿題", b: "しゅくだい", a: "PR" }, { k: "今晩", b: "こんや", a: "nanti malam" }]
      },
      {
        id: 605, tipe: "choukai",
        teks: "",
        tanya: "この 人は 何センチの くつが ほしいですか。",
        skrip: "「この くつ、サイズは いくつですか。」「24センチです。」「すみません、23.5は ありますか。」",
        tts: "この くつ、サイズは いくつですか。にじゅうよんセンチです。すみません、にじゅうさんてんごは ありますか。",
        romaji: "Kono kutsu, saizu wa ikutsu desu ka. 24 senchi desu...",
        arti: "Sepatu ini ukurannya berapa? 24 cm. Maaf, ada yang 23,5?",
        opsi: ["23.5センチ", "24センチ", "24.5センチ", "23センチ"],
        benar: "23.5センチ",
        opsiArti: {
          "23.5センチ": "23,5 cm — benar",
          "24センチ": "ukuran yang tersedia, bukan yang dicari",
          "24.5センチ": "tidak disebutkan",
          "23センチ": "tidak disebutkan"
        },
        penjelasan: "Yang ditanyakan adalah ukuran yang diminta pembeli, yaitu 23.5センチ. 24センチ hanya ukuran yang ada di toko.",
        kata: [{ k: "靴", b: "くつ", a: "sepatu" }, { k: "サイズ", b: "サイズ", a: "ukuran" }]
      },
      {
        id: 606, tipe: "choukai",
        teks: "",
        tanya: "いつ テニスを しますか。",
        skrip: "「日曜日、いっしょに テニスを しませんか。」「日曜日は ちょっと…。土曜日は どうですか。」「いいですね。じゃ、土曜日に。」",
        tts: "にちようび、いっしょに テニスを しませんか。にちようびは ちょっと。どようびは どうですか。いいですね。じゃ、どようびに。",
        romaji: "Nichiyoubi, issho ni tenisu o shimasen ka...",
        arti: "Minggu, mau main tenis bersama? Hari Minggu agak sulit… Bagaimana Sabtu? Boleh. Kalau begitu Sabtu.",
        opsi: ["土曜日", "日曜日", "金曜日", "月曜日"],
        benar: "土曜日",
        opsiArti: {
          "土曜日": "Sabtu — benar",
          "日曜日": "ditolak dengan ちょっと",
          "金曜日": "tidak disebutkan",
          "月曜日": "tidak disebutkan"
        },
        penjelasan: "ちょっと… adalah penolakan halus. Setelah itu diusulkan 土曜日 dan disetujui. Jawaban akhir: 土曜日.",
        kata: [{ k: "土曜日", b: "どようび", a: "Sabtu" }, { k: "日曜日", b: "にちようび", a: "Minggu" }]
      },
      {
        id: 607, tipe: "choukai",
        teks: "",
        tanya: "学生は 何が わかりませんか。",
        skrip: "「先生、この もんだいが わかりません。」「どこが わかりませんか。」「この かんじの 読み方です。」",
        tts: "せんせい、この もんだいが わかりません。どこが わかりませんか。この かんじの よみかたです。",
        romaji: "Sensei, kono mondai ga wakarimasen. Doko ga wakarimasen ka...",
        arti: "Guru, saya tidak mengerti soal ini. Bagian mana yang tidak mengerti? Cara baca kanji ini.",
        opsi: ["かんじの 読み方", "もんだいの 答え", "ぶんぽう", "テストの 時間"],
        benar: "かんじの 読み方",
        opsiArti: {
          "かんじの 読み方": "cara baca kanji — benar",
          "もんだいの 答え": "terlalu umum",
          "ぶんぽう": "tidak disebutkan",
          "テストの 時間": "tidak disebutkan"
        },
        penjelasan: "〜方 (かた) berarti 'cara ~': 読み方 (cara baca), 書き方 (cara tulis), 使い方 (cara pakai). Jawaban spesifiknya かんじの 読み方.",
        kata: [{ k: "読み方", b: "よみかた", a: "cara membaca" }, { k: "問題", b: "もんだい", a: "soal" }]
      },
      {
        id: 608, tipe: "choukai",
        teks: "",
        tanya: "この 人は どう やって 帰りますか。",
        skrip: "「あめが ふって いますね。かさは？」「かさは ありません。でんしゃで 帰りますから、だいじょうぶです。」",
        tts: "あめが ふって いますね。かさは。かさは ありません。でんしゃで かえりますから、だいじょうぶです。",
        romaji: "Ame ga futte imasu ne. Kasa wa? Kasa wa arimasen. Densha de kaerimasu kara, daijoubu desu.",
        arti: "Hujan ya. Payungnya? Tidak punya payung. Karena pulang naik kereta, tidak apa-apa.",
        opsi: ["でんしゃで 帰る", "あるいて 帰る", "タクシーで 帰る", "かさを 買って 帰る"],
        benar: "でんしゃで 帰る",
        opsiArti: {
          "でんしゃで 帰る": "pulang naik kereta — benar",
          "あるいて 帰る": "tidak disebutkan",
          "タクシーで 帰る": "tidak disebutkan",
          "かさを 買って 帰る": "tidak disebutkan"
        },
        penjelasan: "〜から di sini menyatakan alasan: でんしゃで 帰りますから、だいじょうぶです (karena pulang naik kereta, tidak masalah).",
        kata: [{ k: "帰る", b: "かえる", a: "pulang" }, { k: "大丈夫", b: "だいじょうぶ", a: "tidak apa-apa" }]
      },
      {
        id: 609, tipe: "choukai",
        teks: "",
        tanya: "いくら はらいますか。",
        skrip: "「この りんご、ひとつ いくらですか。」「ひとつ 100円ですが、三つで 250円です。」「じゃ、三つ ください。」",
        tts: "この りんご、ひとつ いくらですか。ひとつ ひゃくえんですが、みっつで にひゃくごじゅうえんです。じゃ、みっつ ください。",
        romaji: "Kono ringo, hitotsu ikura desu ka. Hitotsu hyaku en desu ga, mittsu de nihyaku gojuu en desu...",
        arti: "Apel ini satu berapa? Satu 100 yen, tetapi tiga jadi 250 yen. Kalau begitu, saya ambil tiga.",
        opsi: ["250円", "100円", "300円", "350円"],
        benar: "250円",
        opsiArti: {
          "250円": "harga untuk tiga — benar",
          "100円": "harga satu",
          "300円": "harga jika 100×3 tanpa diskon",
          "350円": "tidak disebutkan"
        },
        penjelasan: "Penanda で pada 三つで 250円 berarti 'dengan tiga buah jadi 250 yen'. Karena membeli tiga, yang dibayar 250円.",
        kata: [{ k: "三つ", b: "みっつ", a: "tiga buah" }, { k: "払う", b: "はらう", a: "membayar" }]
      },
      {
        id: 610, tipe: "choukai",
        teks: "",
        tanya: "この 人は 何時に 行きますか。",
        skrip: "「びょういんは 何時からですか。」「午前は 9時から 12時までです。午後は 休みです。」「じゃ、あしたの 9時半に 行きます。」",
        tts: "びょういんは なんじからですか。ごぜんは くじから じゅうにじまでです。ごごは やすみです。じゃ、あしたの くじはんに いきます。",
        romaji: "Byouin wa nanji kara desu ka. Gozen wa kuji kara juuniji made desu...",
        arti: "Rumah sakit buka jam berapa? Pagi dari jam 9 sampai 12. Sore tutup. Kalau begitu saya pergi besok jam 9.30.",
        opsi: ["9時半", "9時", "12時", "1時"],
        benar: "9時半",
        opsiArti: {
          "9時半": "jam 9.30 — benar",
          "9時": "jam buka, bukan jam kedatangan",
          "12時": "jam tutup",
          "1時": "sore tutup"
        },
        penjelasan: "Pertanyaan menanyakan jam orang itu pergi, bukan jam buka. Dia berkata 9時半に 行きます. から…まで menandai rentang jam buka.",
        kata: [{ k: "病院", b: "びょういん", a: "rumah sakit" }, { k: "午前", b: "ごぜん", a: "pagi (AM)" }]
      }
    ]
  },

  {
    kode: "susun",
    nama: "文法・ならべかえ",
    judul: "Susun Kalimat",
    ikon: "組",
    ket: "Ketuk potongan kata sesuai urutan yang benar.",
    soal: [
      {
        id: 701, tipe: "susun",
        teks: "",
        arti: "Saya belajar bahasa Jepang setiap hari.",
        potongan: ["わたしは", "毎日", "日本語を", "べんきょうします"],
        benar: "わたしは 毎日 日本語を べんきょうします",
        tts: "わたしは まいにち にほんごを べんきょうします。",
        romaji: "Watashi wa mainichi nihongo o benkyou shimasu.",
        penjelasan: "Urutan dasar kalimat Jepang: subjek (わたしは) → keterangan waktu (毎日) → objek (日本語を) → kata kerja (べんきょうします). Partikel を menandai objek dari kata kerja transitif.",
        kata: [{ k: "毎日", b: "まいにち", a: "setiap hari" }, { k: "勉強", b: "べんきょう", a: "belajar" }]
      },
      {
        id: 702, tipe: "susun",
        teks: "",
        arti: "Saya pikir besok akan hujan.",
        potongan: ["あした", "雨が", "ふると", "思います"],
        benar: "あした 雨が ふると 思います",
        tts: "あした あめが ふると おもいます。",
        romaji: "Ashita ame ga furu to omoimasu.",
        penjelasan: "Pola kutipan 〜と 思います: isi pikiran diletakkan sebelum と, memakai bentuk biasa (ふる, bukan ふります). Fenomena alam seperti 雨 memakai が.",
        kata: [{ k: "思う", b: "おもう", a: "berpikir" }, { k: "降る", b: "ふる", a: "turun (hujan)" }]
      },
      {
        id: 703, tipe: "susun",
        teks: "",
        arti: "Sebelum pergi ke sekolah, saya sarapan.",
        potongan: ["学校へ", "行く", "まえに", "あさごはんを", "食べます"],
        benar: "学校へ 行く まえに あさごはんを 食べます",
        tts: "がっこうへ いく まえに あさごはんを たべます。",
        romaji: "Gakkou e iku mae ni, asagohan o tabemasu.",
        penjelasan: "〜まえに memakai bentuk kamus (行く) dan menerangkan kegiatan yang belum terjadi. Kegiatan utamanya ada di bagian belakang kalimat.",
        kata: [{ k: "前に", b: "まえに", a: "sebelum" }, { k: "朝ごはん", b: "あさごはん", a: "sarapan" }]
      },
      {
        id: 704, tipe: "susun",
        teks: "",
        arti: "Karena kereta terlambat, saya telat ke sekolah.",
        potongan: ["でんしゃが", "おくれた", "ので", "学校に", "ちこくしました"],
        benar: "でんしゃが おくれた ので 学校に ちこくしました",
        tts: "でんしゃが おくれたので、がっこうに ちこくしました。",
        romaji: "Densha ga okureta node, gakkou ni chikoku shimashita.",
        penjelasan: "ので menyambung bentuk biasa (おくれた) dan menyatakan sebab yang objektif. Partikel に pada 学校に menandai tujuan.",
        kata: [{ k: "遅れる", b: "おくれる", a: "terlambat" }, { k: "遅刻", b: "ちこく", a: "datang terlambat" }]
      },
      {
        id: 705, tipe: "susun",
        teks: "",
        arti: "Setelah makan, saya menonton TV.",
        potongan: ["ごはんを", "食べてから", "テレビを", "見ます"],
        benar: "ごはんを 食べてから テレビを 見ます",
        tts: "ごはんを たべてから テレビを みます。",
        romaji: "Gohan o tabete kara terebi o mimasu.",
        penjelasan: "〜てから = setelah melakukan ~. Urutan kejadian mengikuti urutan kalimat, jadi 食べてから harus di depan 見ます.",
        kata: [{ k: "てから", b: "てから", a: "setelah" }, { k: "見る", b: "みる", a: "menonton" }]
      },
      {
        id: 706, tipe: "susun",
        teks: "",
        arti: "Barangnya berat, jadi saya tidak bisa membawanya sendirian.",
        potongan: ["にもつが", "おもくて", "一人で", "はこべません"],
        benar: "にもつが おもくて 一人で はこべません",
        tts: "にもつが おもくて、ひとりで はこべません。",
        romaji: "Nimotsu ga omokute, hitori de hakobemasen.",
        penjelasan: "Kata sifat い → くて untuk menyambung sebab (重い → 重くて). はこべません adalah bentuk potensial negatif dari はこぶ.",
        kata: [{ k: "重い", b: "おもい", a: "berat" }, { k: "運ぶ", b: "はこぶ", a: "membawa" }]
      },
      {
        id: 707, tipe: "susun",
        teks: "",
        arti: "Tolong kumpulkan PR paling lambat besok.",
        potongan: ["あしたまでに", "しゅくだいを", "出して", "ください"],
        benar: "あしたまでに しゅくだいを 出して ください",
        tts: "あしたまでに しゅくだいを だして ください。",
        romaji: "Ashita made ni shukudai o dashite kudasai.",
        penjelasan: "までに = paling lambat (batas akhir satu tindakan). Bandingkan まで yang berarti 'sampai' untuk kegiatan yang berlanjut. 出して ください memakai bentuk て.",
        kata: [{ k: "宿題", b: "しゅくだい", a: "PR" }, { k: "出す", b: "だす", a: "mengumpulkan" }]
      },
      {
        id: 708, tipe: "susun",
        teks: "",
        arti: "Bahasa Jepangmu jadi bagus ya.",
        potongan: ["日本語が", "じょうずに", "なりましたね"],
        benar: "日本語が じょうずに なりましたね",
        tts: "にほんごが じょうずに なりましたね。",
        romaji: "Nihongo ga jouzu ni narimashita ne.",
        penjelasan: "Kata sifat な + に + なる menyatakan perubahan keadaan. ね di akhir mencari persetujuan lawan bicara.",
        kata: [{ k: "上手", b: "じょうず", a: "pandai" }, { k: "なる", b: "なる", a: "menjadi" }]
      },
      {
        id: 709, tipe: "susun",
        teks: "",
        arti: "Saya menerima buku dari guru.",
        potongan: ["先生に", "本を", "いただきました"],
        benar: "先生に 本を いただきました",
        tts: "せんせいに ほんを いただきました。",
        romaji: "Sensei ni hon o itadakimashita.",
        penjelasan: "いただく adalah bentuk sopan dari もらう (menerima). Pihak yang memberi ditandai に, bukan から, dalam bentuk sopan ini.",
        kata: [{ k: "いただく", b: "いただく", a: "menerima (sopan)" }, { k: "先生", b: "せんせい", a: "guru" }]
      },
      {
        id: 710, tipe: "susun",
        teks: "",
        arti: "Kamar ini tenang, tetapi agak gelap.",
        potongan: ["この へやは", "しずかですが", "ちょっと", "くらいです"],
        benar: "この へやは しずかですが ちょっと くらいです",
        tts: "この へやは しずかですが、ちょっと くらいです。",
        romaji: "Kono heya wa shizuka desu ga, chotto kurai desu.",
        penjelasan: "Kata sifat な memakai です + が untuk menyambung dua sifat yang berlawanan. が di tengah kalimat berarti 'tetapi'.",
        kata: [{ k: "静か", b: "しずか", a: "tenang" }, { k: "暗い", b: "くらい", a: "gelap" }]
      },
      {
        id: 711, tipe: "susun",
        teks: "",
        arti: "Karena hujan, pertandingan dibatalkan.",
        potongan: ["雨が", "ふったので", "しあいは", "中止に", "なりました"],
        benar: "雨が ふったので しあいは 中止に なりました",
        tts: "あめが ふったので、しあいは ちゅうしに なりました。",
        romaji: "Ame ga futta node, shiai wa chuushi ni narimashita.",
        penjelasan: "中止に なる = menjadi batal (perubahan keadaan). ので di sini mengikuti bentuk lampau biasa ふった.",
        kata: [{ k: "中止", b: "ちゅうし", a: "pembatalan" }, { k: "試合", b: "しあい", a: "pertandingan" }]
      },
      {
        id: 712, tipe: "susun",
        teks: "",
        arti: "Hobi saya adalah memotret.",
        potongan: ["わたしの", "しゅみは", "しゃしんを", "とる", "ことです"],
        benar: "わたしの しゅみは しゃしんを とる ことです",
        tts: "わたしの しゅみは しゃしんを とる ことです。",
        romaji: "Watashi no shumi wa shashin o toru koto desu.",
        penjelasan: "Pola 〜は 〜ことです untuk menyatakan hobi. Sebelum こと dipakai bentuk kamus (とる), bukan とります atau とった.",
        kata: [{ k: "趣味", b: "しゅみ", a: "hobi" }, { k: "撮る", b: "とる", a: "memotret" }]
      }
    ]
  },

  {
    kode: "douigi",
    nama: "語彙・同じ意味",
    judul: "Kata Searti",
    ikon: "同",
    ket: "Pilih kata yang artinya paling dekat.",
    soal: [
      {
        id: 801, tipe: "pilih",
        teks: "「<u>とても</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>この ケーキは とても おいしいです。</small>",
        tts: "この ケーキは とても おいしいです。",
        romaji: "Kono keeki wa totemo oishii desu.",
        arti: "Kue ini sangat enak. — pilih kata yang searti dengan とても.",
        opsi: ["たいへん", "すこし", "あまり", "ちょっと"],
        benar: "たいへん",
        opsiArti: {
          "たいへん": "sangat (大変) — searti dengan とても",
          "すこし": "sedikit — kebalikannya",
          "あまり": "tidak begitu (dipakai dengan negatif)",
          "ちょっと": "agak — kadar lebih kecil"
        },
        penjelasan: "とても dan 大変 (たいへん) sama-sama berarti 'sangat' saat menerangkan kata sifat. 大変 juga bisa berarti 'berat/susah' kalau berdiri sendiri sebagai kata sifat な.",
        kata: [{ k: "大変", b: "たいへん", a: "sangat / berat" }, { k: "少し", b: "すこし", a: "sedikit" }]
      },
      {
        id: 802, tipe: "pilih",
        teks: "「<u>すこし</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>すこし やすみましょう。</small>",
        tts: "すこし やすみましょう。",
        romaji: "Sukoshi yasumimashou.",
        arti: "Mari istirahat sebentar. — pilih kata yang searti dengan すこし.",
        opsi: ["ちょっと", "たくさん", "とても", "ぜんぜん"],
        benar: "ちょっと",
        opsiArti: {
          "ちょっと": "sedikit/sebentar — searti dengan すこし",
          "たくさん": "banyak — kebalikannya",
          "とても": "sangat — kadar jauh lebih besar",
          "ぜんぜん": "sama sekali (dengan negatif)"
        },
        penjelasan: "すこし dan ちょっと sama-sama 'sedikit'. ちょっと lebih santai dan sering dipakai untuk menolak halus (ちょっと…).",
        kata: [{ k: "少し", b: "すこし", a: "sedikit" }, { k: "休む", b: "やすむ", a: "beristirahat" }]
      },
      {
        id: 803, tipe: "pilih",
        teks: "「<u>きれい</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>きれいな 花が さいています。</small>",
        tts: "きれいな はなが さいています。",
        romaji: "Kirei na hana ga saite imasu.",
        arti: "Bunga yang indah sedang bermekaran. — pilih kata yang searti dengan きれい.",
        opsi: ["うつくしい", "きたない", "くらい", "あかるい"],
        benar: "うつくしい",
        opsiArti: {
          "うつくしい": "indah (美しい) — searti dengan きれい",
          "きたない": "kotor — kebalikannya",
          "くらい": "gelap",
          "あかるい": "terang"
        },
        penjelasan: "きれい (bentuk な) dan 美しい (bentuk い) sama-sama berarti 'indah/cantik'. きれい juga bisa berarti 'bersih'.",
        kata: [{ k: "美しい", b: "うつくしい", a: "indah" }, { k: "汚い", b: "きたない", a: "kotor" }]
      },
      {
        id: 804, tipe: "pilih",
        teks: "「<u>たいせつ</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>これは たいせつな ほんです。</small>",
        tts: "これは たいせつな ほんです。",
        romaji: "Kore wa taisetsu na hon desu.",
        arti: "Ini buku yang penting/berharga. — pilih kata yang searti dengan たいせつ.",
        opsi: ["だいじ", "べんり", "つまらない", "あぶない"],
        benar: "だいじ",
        opsiArti: {
          "だいじ": "penting/berharga (大事) — searti dengan たいせつ",
          "べんり": "praktis",
          "つまらない": "membosankan",
          "あぶない": "berbahaya"
        },
        penjelasan: "大切 dan 大事 hampir sama. 大事 lebih sering untuk hal yang perlu dijaga; 大切 lebih menekankan nilai emosional.",
        kata: [{ k: "大切", b: "たいせつ", a: "penting" }, { k: "大事", b: "だいじ", a: "penting/berharga" }]
      },
      {
        id: 805, tipe: "pilih",
        teks: "「<u>びっくりしました</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>その しらせを 聞いて びっくりしました。</small>",
        tts: "その しらせを きいて びっくりしました。",
        romaji: "Sono shirase o kiite bikkuri shimashita.",
        arti: "Saya terkejut mendengar kabar itu. — pilih kata yang searti dengan びっくりしました.",
        opsi: ["おどろきました", "よろこびました", "おこりました", "わらいました"],
        benar: "おどろきました",
        opsiArti: {
          "おどろきました": "terkejut (驚きました) — searti dengan びっくりしました",
          "よろこびました": "senang (喜びました)",
          "おこりました": "marah (怒りました)",
          "わらいました": "tertawa (笑いました)"
        },
        penjelasan: "びっくりする dan 驚く sama-sama 'terkejut'. びっくり lebih percakapan, 驚く lebih netral dan bisa dipakai di tulisan.",
        kata: [{ k: "驚く", b: "おどろく", a: "terkejut" }, { k: "喜ぶ", b: "よろこぶ", a: "senang" }]
      },
      {
        id: 806, tipe: "pilih",
        teks: "「<u>ゆっくり</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>日曜日は 家で ゆっくり します。</small>",
        tts: "にちようびは いえで ゆっくり します。",
        romaji: "Nichiyoubi wa ie de yukkuri shimasu.",
        arti: "Hari Minggu saya bersantai di rumah. — pilih kata yang searti dengan ゆっくり.",
        opsi: ["のんびり", "いそいで", "はやく", "すぐに"],
        benar: "のんびり",
        opsiArti: {
          "のんびり": "santai tanpa tergesa (searti dalam konteks ini)",
          "いそいで": "dengan tergesa-gesa",
          "はやく": "cepat",
          "すぐに": "segera"
        },
        penjelasan: "ゆっくり = perlahan/santai. のんびり = santai tanpa tekanan. Ketiganya lain dengan 急いで (tergesa) yang merupakan kebalikannya.",
        kata: [{ k: "急ぐ", b: "いそぐ", a: "bergegas" }, { k: "のんびり", b: "のんびり", a: "santai" }]
      },
      {
        id: 807, tipe: "pilih",
        teks: "「<u>ひじょうに</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>ひじょうに きけんな みちです。</small>",
        tts: "ひじょうに きけんな みちです。",
        romaji: "Hijou ni kiken na michi desu.",
        arti: "Ini jalan yang sangat berbahaya. — pilih kata yang searti dengan ひじょうに.",
        opsi: ["とても", "すこし", "まったく", "ぜんぜん"],
        benar: "とても",
        opsiArti: {
          "とても": "sangat — searti dengan ひじょうに",
          "すこし": "sedikit",
          "まったく": "sama sekali (sering dengan negatif)",
          "ぜんぜん": "tidak sama sekali (dengan negatif)"
        },
        penjelasan: "非常に (ひじょうに) adalah bentuk formal dari とても. Sering muncul di tulisan, berita, dan pengumuman.",
        kata: [{ k: "非常に", b: "ひじょうに", a: "sangat (formal)" }, { k: "危険", b: "きけん", a: "bahaya" }]
      },
      {
        id: 808, tipe: "pilih",
        teks: "「<u>たずねる</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>みちを たずねました。</small>",
        tts: "みちを たずねました。",
        romaji: "Michi o tazunemashita.",
        arti: "Saya menanyakan jalan. — pilih kata yang searti dengan たずねる.",
        opsi: ["きく", "はなす", "いう", "よむ"],
        benar: "きく",
        opsiArti: {
          "きく": "bertanya (聞く) — searti dengan たずねる",
          "はなす": "berbicara",
          "いう": "mengatakan",
          "よむ": "membaca"
        },
        penjelasan: "尋ねる (たずねる) = bertanya, bentuk lebih formal dari 聞く. Hati-hati: 訪ねる juga dibaca たずねる tetapi berarti 'mengunjungi'.",
        kata: [{ k: "尋ねる", b: "たずねる", a: "bertanya" }, { k: "聞く", b: "きく", a: "mendengar/bertanya" }]
      },
      {
        id: 809, tipe: "pilih",
        teks: "「<u>かならず</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>あしたは かならず 来て ください。</small>",
        tts: "あしたは かならず きて ください。",
        romaji: "Ashita wa kanarazu kite kudasai.",
        arti: "Besok pastikan datang. — pilih kata yang searti dengan かならず.",
        opsi: ["ぜったいに", "たぶん", "もしかすると", "いっしょに"],
        benar: "ぜったいに",
        opsiArti: {
          "ぜったいに": "pasti/tidak boleh tidak — searti dengan かならず",
          "たぶん": "mungkin",
          "もしかすると": "kalau-kalau",
          "いっしょに": "bersama"
        },
        penjelasan: "必ず dan 絶対に sama-sama menyatakan kepastian kuat. 必ず lebih sering untuk aturan/instruksi, 絶対に lebih emosional.",
        kata: [{ k: "必ず", b: "かならず", a: "pasti" }, { k: "絶対に", b: "ぜったいに", a: "pasti sekali" }]
      },
      {
        id: 810, tipe: "pilih",
        teks: "「<u>りっぱ</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>りっぱな たてものですね。</small>",
        tts: "りっぱな たてものですね。",
        romaji: "Rippa na tatemono desu ne.",
        arti: "Bangunannya bagus/megah ya. — pilih kata yang searti dengan りっぱ.",
        opsi: ["すばらしい", "へん", "ふつう", "つまらない"],
        benar: "すばらしい",
        opsiArti: {
          "すばらしい": "hebat/memuaskan — searti dengan りっぱ",
          "へん": "aneh",
          "ふつう": "biasa",
          "つまらない": "membosankan"
        },
        penjelasan: "立派 (りっぱ) = megah, terhormat, pantas dipuji. すばらしい = hebat. Keduanya memuji, tetapi 立派 lebih sering untuk bangunan atau sikap orang.",
        kata: [{ k: "立派", b: "りっぱ", a: "megah/terhormat" }, { k: "素晴らしい", b: "すばらしい", a: "hebat" }]
      },
      {
        id: 811, tipe: "pilih",
        teks: "「<u>じゅんび</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>旅行の じゅんびを しています。</small>",
        tts: "りょこうの じゅんびを しています。",
        romaji: "Ryokou no junbi o shite imasu.",
        arti: "Saya sedang menyiapkan perjalanan. — pilih kata yang searti dengan じゅんび.",
        opsi: ["ようい", "よてい", "よやく", "ようじ"],
        benar: "ようい",
        opsiArti: {
          "ようい": "persiapan (用意) — searti dengan じゅんび",
          "よてい": "rencana (予定)",
          "よやく": "reservasi (予約)",
          "ようじ": "urusan (用事)"
        },
        penjelasan: "準備 dan 用意 sama-sama persiapan. 用意 lebih untuk hal kecil dan dekat, 準備 lebih luas dan butuh waktu.",
        kata: [{ k: "準備", b: "じゅんび", a: "persiapan" }, { k: "用意", b: "ようい", a: "persiapan" }]
      },
      {
        id: 812, tipe: "pilih",
        teks: "「<u>〜なければ なりません</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>あした 早く 起きなければ なりません。</small>",
        tts: "あした はやく おきなければ なりません。",
        romaji: "Ashita hayaku okinakereba narimasen.",
        arti: "Besok saya harus bangun pagi. — pilih bentuk yang searti.",
        opsi: ["〜なくては いけません", "〜なくても いいです", "〜ないで ください", "〜なくても かまいません"],
        benar: "〜なくては いけません",
        opsiArti: {
          "〜なくては いけません": "harus ~ — searti dengan 〜なければ なりません",
          "〜なくても いいです": "tidak perlu ~",
          "〜ないで ください": "tolong jangan ~",
          "〜なくても かまいません": "tidak ~ pun tidak apa-apa"
        },
        penjelasan: "〜なければ なりません dan 〜なくては いけません sama-sama menyatakan kewajiban. Bentuk santainya 〜なきゃ / 〜なくちゃ.",
        kata: [{ k: "起きる", b: "おきる", a: "bangun" }, { k: "早い", b: "はやい", a: "awal/cepat" }]
      },
      {
        id: 813, tipe: "pilih",
        teks: "「<u>つたえる</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>先生に じじつを つたえました。</small>",
        tts: "せんせいに じじつを つたえました。",
        romaji: "Sensei ni jijitsu o tsutaemashita.",
        arti: "Saya menyampaikan faktanya kepada guru. — pilih kata yang searti dengan つたえる.",
        opsi: ["しらせる", "きく", "はなす", "おしえる"],
        benar: "しらせる",
        opsiArti: {
          "しらせる": "memberitahukan (知らせる) — searti dengan つたえる",
          "きく": "mendengar/bertanya",
          "はなす": "berbicara",
          "おしえる": "mengajar/memberitahu (dengan makna mengajari)"
        },
        penjelasan: "伝える = menyampaikan, 知らせる = memberitahukan. Keduanya menyampaikan informasi ke pihak lain, tetapi 知らせる menekankan 'supaya tahu'.",
        kata: [{ k: "伝える", b: "つたえる", a: "menyampaikan" }, { k: "知らせる", b: "しらせる", a: "memberitahukan" }]
      },
      {
        id: 814, tipe: "pilih",
        teks: "「<u>ぜんぜん わかりません</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>この もんだいは ぜんぜん わかりません。</small>",
        tts: "この もんだいは ぜんぜん わかりません。",
        romaji: "Kono mondai wa zenzen wakarimasen.",
        arti: "Soal ini sama sekali tidak saya mengerti. — pilih kata yang searti.",
        opsi: ["まったく わかりません", "よく わかります", "すこし わかります", "とても わかります"],
        benar: "まったく わかりません",
        opsiArti: {
          "まったく わかりません": "sama sekali tidak mengerti — searti",
          "よく わかります": "mengerti dengan baik",
          "すこし わかります": "mengerti sedikit",
          "とても わかります": "sangat mengerti"
        },
        penjelasan: "ぜんぜん dan まったく sama-sama 'sama sekali', dan keduanya menuntut bentuk negatif. まったく terdengar sedikit lebih tegas.",
        kata: [{ k: "全然", b: "ぜんぜん", a: "sama sekali (dengan negatif)" }, { k: "全く", b: "まったく", a: "sama sekali" }]
      },
      {
        id: 815, tipe: "pilih",
        teks: "「<u>たまに</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>たまに えいがを 見ます。</small>",
        tts: "たまに えいがを みます。",
        romaji: "Tama ni eiga o mimasu.",
        arti: "Sesekali saya menonton film. — pilih kata yang searti dengan たまに.",
        opsi: ["ときどき", "いつも", "ぜんぜん", "よく"],
        benar: "ときどき",
        opsiArti: {
          "ときどき": "kadang-kadang — searti dengan たまに",
          "いつも": "selalu",
          "ぜんぜん": "tidak sama sekali",
          "よく": "sering"
        },
        penjelasan: "たまに = sesekali (frekuensi rendah), ときどき = kadang-kadang (sedikit lebih sering). Urutan frekuensi: いつも > よく > ときどき > たまに.",
        kata: [{ k: "偶に", b: "たまに", a: "sesekali" }, { k: "時々", b: "ときどき", a: "kadang-kadang" }]
      }
    ]
  },

  {
    kode: "kaiwa",
    nama: "会話表現",
    judul: "Respon Percakapan",
    ikon: "話",
    ket: "Pilih jawaban yang paling wajar untuk percakapan itu.",
    soal: [
      {
        id: 901, tipe: "kaiwa",
        teks: "すみません、ちょっと しつれいします。",
        tts: "すみません、ちょっと しつれいします。",
        romaji: "Sumimasen, chotto shitsurei shimasu.",
        arti: "Permisi, saya permisi sebentar. — apa jawaban yang wajar?",
        opsi: ["はい、どうぞ。", "いいえ、けっこうです。", "おかげさまで。", "それは いけません。"],
        benar: "はい、どうぞ。",
        opsiArti: {
          "はい、どうぞ。": "Silakan. — benar, jawaban wajar saat orang minta lewat/permisi",
          "いいえ、けっこうです。": "Tidak, tidak perlu — dipakai untuk menolak tawaran",
          "おかげさまで。": "Berkat Anda — jawaban untuk 'apa kabar'",
          "それは いけません。": "Itu tidak boleh — untuk menyatakan larangan"
        },
        penjelasan: "しつれいします dipakai saat masuk ruangan, lewat di depan orang, atau permisi pulang. Jawaban sopannya cukup はい、どうぞ (silakan).",
        kata: [{ k: "失礼します", b: "しつれいします", a: "permisi" }, { k: "どうぞ", b: "どうぞ", a: "silakan" }]
      },
      {
        id: 902, tipe: "kaiwa",
        teks: "おかげさまで、げんきです。",
        tts: "おかげさまで、げんきです。",
        romaji: "Okagesama de, genki desu.",
        arti: "Berkat Anda, saya sehat. — pertanyaan apa yang cocok untuk jawaban ini?",
        opsi: ["おげんきですか。", "おなまえは なんですか。", "おいくつですか。", "どこに すんで いますか。"],
        benar: "おげんきですか。",
        opsiArti: {
          "おげんきですか。": "Apa kabar? — benar, pasangan dari おかげさまで",
          "おなまえは なんですか。": "Siapa namamu?",
          "おいくつですか。": "Berapa umurmu?",
          "どこに すんで いますか。": "Tinggal di mana?"
        },
        penjelasan: "おかげさまで adalah jawaban khas untuk おげんきですか. Artinya secara harfiah 'berkat Anda', dipakai untuk merendahkan diri dan berterima kasih.",
        kata: [{ k: "お陰様で", b: "おかげさまで", a: "berkat Anda" }, { k: "元気", b: "げんき", a: "sehat" }]
      },
      {
        id: 903, tipe: "kaiwa",
        teks: "コーヒーと こうちゃと、どちらが いいですか。",
        tts: "コーヒーと こうちゃと、どちらが いいですか。",
        romaji: "Koohii to koucha to, dochira ga ii desu ka.",
        arti: "Kopi atau teh, mana yang Anda mau? — jawaban yang wajar?",
        opsi: ["コーヒーで おねがいします。", "コーヒーを のみました。", "コーヒーは おいしいです。", "コーヒーが すきでは ありません。"],
        benar: "コーヒーで おねがいします。",
        opsiArti: {
          "コーヒーで おねがいします。": "Kopi saja, tolong. — benar untuk memesan/memilih",
          "コーヒーを のみました。": "Saya sudah minum kopi — menceritakan masa lalu",
          "コーヒーは おいしいです。": "Kopi itu enak — komentar, bukan pilihan",
          "コーヒーが すきでは ありません。": "Saya tidak suka kopi — bertentangan dengan pilihan"
        },
        penjelasan: "Saat memilih dalam percakapan sopan, dipakai 〜で おねがいします (dengan ~, tolong). Partikel で di sini menandai pilihan.",
        kata: [{ k: "紅茶", b: "こうちゃ", a: "teh hitam" }, { k: "お願いします", b: "おねがいします", a: "tolong" }]
      },
      {
        id: 904, tipe: "kaiwa",
        teks: "たばこを すっても いいですか。",
        tts: "たばこを すっても いいですか。",
        romaji: "Tabako o sutte mo ii desu ka.",
        arti: "Boleh saya merokok? — jawaban menolak yang sopan?",
        opsi: ["すみません、ここは きんえんです。", "はい、すって ください。", "いいえ、すいません。", "たばこは どこですか。"],
        benar: "すみません、ここは きんえんです。",
        opsiArti: {
          "すみません、ここは きんえんです。": "Maaf, di sini dilarang merokok. — benar, penolakan sopan dengan alasan",
          "はい、すって ください。": "Ya, silakan merokok — ini justru mengizinkan",
          "いいえ、すいません。": "Tidak, maaf — kalimatnya tidak wajar",
          "たばこは どこですか。": "Rokoknya di mana? — tidak menjawab"
        },
        penjelasan: "Untuk menolak permintaan, orang Jepang memberi alasan lebih dulu: すみません、〜です. Jangan hanya bilang いいえ, karena terdengar kasar.",
        kata: [{ k: "禁煙", b: "きんえん", a: "dilarang merokok" }, { k: "吸う", b: "すう", a: "menghisap" }]
      },
      {
        id: 905, tipe: "kaiwa",
        teks: "おさきに しつれいします。",
        tts: "おさきに しつれいします。",
        romaji: "Osaki ni shitsurei shimasu.",
        arti: "Saya pulang lebih dulu (permisi). — jawaban yang wajar?",
        opsi: ["おつかれさまでした。", "いただきます。", "おかえりなさい。", "はじめまして。"],
        benar: "おつかれさまでした。",
        opsiArti: {
          "おつかれさまでした。": "Terima kasih atas kerja kerasnya. — benar, sapaan saat rekan pulang",
          "いただきます。": "Selamat makan — sebelum makan",
          "おかえりなさい。": "Selamat pulang — dipakai di rumah, bukan kantor",
          "はじめまして。": "Salam kenal — saat pertama bertemu"
        },
        penjelasan: "おさきに しつれいします dipakai saat pulang lebih awal dari kantor. Jawaban standarnya おつかれさまでした.",
        kata: [{ k: "お先に", b: "おさきに", a: "lebih dulu" }, { k: "お疲れ様", b: "おつかれさま", a: "terima kasih atas kerja kerasnya" }]
      },
      {
        id: 906, tipe: "kaiwa",
        teks: "はじめまして。どうぞ よろしく おねがいします。",
        tts: "はじめまして。どうぞ よろしく おねがいします。",
        romaji: "Hajimemashite. Douzo yoroshiku onegaishimasu.",
        arti: "Salam kenal. Mohon bantuannya. — jawaban yang tepat?",
        opsi: ["こちらこそ、よろしく おねがいします。", "おかげさまで。", "おまたせしました。", "かしこまりました。"],
        benar: "こちらこそ、よろしく おねがいします。",
        opsiArti: {
          "こちらこそ、よろしく おねがいします。": "Saya juga, mohon bantuannya. — benar",
          "おかげさまで。": "Berkat Anda — untuk 'apa kabar'",
          "おまたせしました。": "Maaf membuat menunggu — dipakai saat datang terlambat",
          "かしこまりました。": "Baik, siap — menjawab instruksi"
        },
        penjelasan: "こちらこそ = 'justru saya yang seharusnya'. Dipakai untuk membalas ucapan terima kasih atau salam perkenalan agar tidak terkesan satu arah.",
        kata: [{ k: "初めまして", b: "はじめまして", a: "salam kenal" }, { k: "宜しく", b: "よろしく", a: "mohon bantuannya" }]
      },
      {
        id: 907, tipe: "kaiwa",
        teks: "しゅくだいを わすれました。",
        tts: "しゅくだいを わすれました。",
        romaji: "Shukudai o wasuremashita.",
        arti: "Saya lupa PR. — jawaban guru yang wajar?",
        opsi: ["あした もって きて ください。", "おめでとう ございます。", "いただきます。", "おじゃまします。"],
        benar: "あした もって きて ください。",
        opsiArti: {
          "あした もって きて ください。": "Besok bawa ya. — benar, instruksi wajar",
          "おめでとう ございます。": "Selamat — untuk ucapan selamat",
          "いただきます。": "Selamat makan",
          "おじゃまします。": "Permisi (masuk rumah orang)"
        },
        penjelasan: "Pola 〜を もって くる = membawa ~ ke sini. Bentuk て + ください untuk instruksi. Perhatikan arah くる (ke sini) vs いく (ke sana).",
        kata: [{ k: "忘れる", b: "わすれる", a: "lupa" }, { k: "持って来る", b: "もってくる", a: "membawa ke sini" }]
      },
      {
        id: 908, tipe: "kaiwa",
        teks: "この でんしゃは えきに とまりますか。",
        tts: "この でんしゃは えきに とまりますか。",
        romaji: "Kono densha wa eki ni tomarimasu ka.",
        arti: "Apakah kereta ini berhenti di stasiun? — jawaban yang wajar?",
        opsi: ["はい、とまりますよ。", "はい、のりますよ。", "いいえ、いきません。", "はい、おりますよ。"],
        benar: "はい、とまりますよ。",
        opsiArti: {
          "はい、とまりますよ。": "Ya, berhenti. — benar, mengulang kata kerja yang ditanya",
          "はい、のりますよ。": "Ya, naik — kata kerja salah",
          "いいえ、いきません。": "Tidak, tidak pergi — tidak menjawab pertanyaan berhenti",
          "はい、おりますよ。": "Ya, turun — kata kerja untuk penumpang, bukan kereta"
        },
        penjelasan: "Dalam bahasa Jepang, jawaban biasanya mengulang kata kerja dari pertanyaan: とまりますか → とまります. のる (naik) dan おりる (turun) adalah tindakan penumpang.",
        kata: [{ k: "止まる", b: "とまる", a: "berhenti" }, { k: "降りる", b: "おりる", a: "turun" }]
      },
      {
        id: 909, tipe: "kaiwa",
        teks: "いっしょに ひるごはんを たべませんか。",
        tts: "いっしょに ひるごはんを たべませんか。",
        romaji: "Issho ni hirugohan o tabemasen ka.",
        arti: "Mau makan siang bersama? — jawaban menerima yang wajar?",
        opsi: ["いいですね。いきましょう。", "いいえ、けっこうです。", "たべました。", "おなかが すきました。"],
        benar: "いいですね。いきましょう。",
        opsiArti: {
          "いいですね。いきましょう。": "Bagus, ayo pergi. — benar, menerima ajakan",
          "いいえ、けっこうです。": "Tidak, tidak perlu. — menolak",
          "たべました。": "Saya sudah makan — bukan jawaban ajakan",
          "おなかが すきました。": "Saya lapar — tidak menjawab ajakan"
        },
        penjelasan: "〜ませんか adalah ajakan halus. Untuk menerima dipakai いいですね + 〜ましょう. Untuk menolak dipakai すみません、ちょっと…",
        kata: [{ k: "一緒に", b: "いっしょに", a: "bersama" }, { k: "昼ご飯", b: "ひるごはん", a: "makan siang" }]
      },
      {
        id: 910, tipe: "kaiwa",
        teks: "おじゃまします。",
        tts: "おじゃまします。",
        romaji: "Ojama shimasu.",
        arti: "Permisi (saya masuk). — kapan diucapkan?",
        opsi: ["saat masuk ke rumah orang lain", "saat keluar dari rumah sendiri", "saat makan malam", "saat bertemu di jalan"],
        benar: "saat masuk ke rumah orang lain",
        opsiArti: {
          "saat masuk ke rumah orang lain": "benar — おじゃまします diucapkan saat masuk",
          "saat keluar dari rumah sendiri": "itu いってきます",
          "saat makan malam": "itu いただきます",
          "saat bertemu di jalan": "itu こんにちは"
        },
        penjelasan: "おじゃまします = 'maaf mengganggu', diucapkan saat masuk rumah orang lain. Saat pulang, dipakai おじゃましました (bentuk lampau).",
        kata: [{ k: "邪魔", b: "じゃま", a: "gangguan" }, { k: "行ってきます", b: "いってきます", a: "saya berangkat" }]
      },
      {
        id: 911, tipe: "kaiwa",
        teks: "おまたせしました。",
        tts: "おまたせしました。",
        romaji: "Omatase shimashita.",
        arti: "Maaf membuat Anda menunggu. — jawaban yang wajar?",
        opsi: ["いいえ、だいじょうぶです。", "はい、おまたせしました。", "おかげさまで。", "いただきます。"],
        benar: "いいえ、だいじょうぶです。",
        opsiArti: {
          "いいえ、だいじょうぶです。": "Tidak, tidak apa-apa. — benar",
          "はい、おまたせしました。": "Ya, maaf membuat menunggu — mengulang ucapan sendiri",
          "おかげさまで。": "Berkat Anda — tidak nyambung",
          "いただきます。": "Selamat makan — tidak nyambung"
        },
        penjelasan: "Ucapan permintaan maaf dijawab dengan merendahkan kepentingan diri: いいえ、だいじょうぶです / ぜんぜん だいじょうぶです.",
        kata: [{ k: "お待たせしました", b: "おまたせしました", a: "maaf membuat menunggu" }, { k: "大丈夫", b: "だいじょうぶ", a: "tidak apa-apa" }]
      },
      {
        id: 912, tipe: "kaiwa",
        teks: "もしもし、やまださんのおたくですか。",
        tts: "もしもし、やまださんのおたくですか。",
        romaji: "Moshi moshi, Yamada-san no otaku desu ka.",
        arti: "Halo, ini rumah Yamada? — jawaban yang wajar di telepon?",
        opsi: ["はい、そうです。", "はい、いらっしゃいませ。", "はい、おかえりなさい。", "はい、ごちそうさまです。"],
        benar: "はい、そうです。",
        opsiArti: {
          "はい、そうです。": "Ya, benar. — benar untuk menjawab konfirmasi",
          "はい、いらっしゃいませ。": "Selamat datang — dipakai di toko",
          "はい、おかえりなさい。": "Selamat pulang — untuk keluarga",
          "はい、ごちそうさまです。": "Terima kasih makanannya — setelah makan"
        },
        penjelasan: "そうです dipakai untuk membenarkan. Di telepon, もしもし dipakai pembicara pertama, dan jawaban formalnya はい、そうです.",
        kata: [{ k: "お宅", b: "おたく", a: "rumah (sopan)" }, { k: "そうです", b: "そうです", a: "benar begitu" }]
      }
    ]
  },

  {
    kode: "katakana",
    nama: "カタカナ語",
    judul: "Kata Serapan",
    ikon: "外",
    ket: "Pilih arti kata katakana yang tepat.",
    soal: [
      {
        id: 1001, tipe: "pilih",
        teks: "あした ともだちと <u>パーティー</u>を します。",
        tts: "あした ともだちと パーティーを します。",
        romaji: "Ashita tomodachi to paatii o shimasu.",
        arti: "Besok saya mengadakan pesta dengan teman.",
        opsi: ["pesta", "pertemuan", "perpisahan", "perjalanan"],
        benar: "pesta",
        opsiArti: {
          "pesta": "party — benar",
          "pertemuan": "会合 (かいごう) / ミーティング",
          "perpisahan": "送別会 (そうべつかい)",
          "perjalanan": "旅行 (りょこう) / ツアー"
        },
        penjelasan: "パーティー berasal dari 'party'. Kata serapan ditulis katakana. Perhatikan ー (bunyi panjang) membuat 'paatii'.",
        kata: [{ k: "パーティー", b: "パーティー", a: "pesta" }, { k: "旅行", b: "りょこう", a: "perjalanan" }]
      },
      {
        id: 1002, tipe: "pilih",
        teks: "この <u>エアコン</u>は よく ききます。",
        tts: "この エアコンは よく ききます。",
        romaji: "Kono eakon wa yoku kikimasu.",
        arti: "AC ini dinginnya bagus (bekerja baik).",
        opsi: ["pendingin ruangan", "pemanas air", "kulkas", "mesin cuci"],
        benar: "pendingin ruangan",
        opsiArti: {
          "pendingin ruangan": "air conditioner — benar",
          "pemanas air": "給湯器 (きゅうとうき)",
          "kulkas": "冷蔵庫 (れいぞうこ)",
          "mesin cuci": "洗濯機 (せんたくき)"
        },
        penjelasan: "エアコン = air conditioner. Kata serapan sering dipendekkan: エアコン, パソコン (personal computer), スマホ (smartphone).",
        kata: [{ k: "エアコン", b: "エアコン", a: "AC" }, { k: "冷蔵庫", b: "れいぞうこ", a: "kulkas" }]
      },
      {
        id: 1003, tipe: "pilih",
        teks: "<u>アルバイト</u>を さがして います。",
        tts: "アルバイトを さがして います。",
        romaji: "Arubaito o sagashite imasu.",
        arti: "Saya sedang mencari kerja sambilan.",
        opsi: ["kerja sambilan", "kerja penuh waktu", "magang", "usaha sendiri"],
        benar: "kerja sambilan",
        opsiArti: {
          "kerja sambilan": "part-time job — benar",
          "kerja penuh waktu": "正社員 (せいしゃいん)",
          "magang": "インターン",
          "usaha sendiri": "自営業 (じえいぎょう)"
        },
        penjelasan: "アルバイト berasal dari bahasa Jerman 'Arbeit' (kerja), bukan dari bahasa Inggris. Bentuk pendeknya バイト.",
        kata: [{ k: "アルバイト", b: "アルバイト", a: "kerja sambilan" }, { k: "探す", b: "さがす", a: "mencari" }]
      },
      {
        id: 1004, tipe: "pilih",
        teks: "くうこうまで <u>タクシー</u>で いきます。",
        tts: "くうこうまで タクシーで いきます。",
        romaji: "Kuukou made takushii de ikimasu.",
        arti: "Ke bandara saya pergi naik taksi.",
        opsi: ["taksi", "bus", "kereta", "kapal"],
        benar: "taksi",
        opsiArti: {
          "taksi": "taxi — benar",
          "bus": "バス",
          "kereta": "電車 (でんしゃ)",
          "kapal": "船 (ふね)"
        },
        penjelasan: "タクシー = taxi. Alat transportasi memakai partikel で: タクシーで 行く (pergi naik taksi).",
        kata: [{ k: "タクシー", b: "タクシー", a: "taksi" }, { k: "空港", b: "くうこう", a: "bandara" }]
      },
      {
        id: 1005, tipe: "pilih",
        teks: "<u>レジ</u>の まえに ならんで ください。",
        tts: "レジの まえに ならんで ください。",
        romaji: "Reji no mae ni narande kudasai.",
        arti: "Silakan antre di depan kasir.",
        opsi: ["kasir", "pintu masuk", "rak barang", "toilet"],
        benar: "kasir",
        opsiArti: {
          "kasir": "register/cashier — benar",
          "pintu masuk": "入口 (いりぐち)",
          "rak barang": "棚 (たな)",
          "toilet": "トイレ / お手洗い"
        },
        penjelasan: "レジ berasal dari 'register'. Di toko Jepang juga sering ada セルフレジ (kasir mandiri).",
        kata: [{ k: "レジ", b: "レジ", a: "kasir" }, { k: "並ぶ", b: "ならぶ", a: "mengantre" }]
      },
      {
        id: 1006, tipe: "pilih",
        teks: "この へやは <u>クーラー</u>が ついて います。",
        tts: "この へやは クーラーが ついて います。",
        romaji: "Kono heya wa kuuraa ga tsuite imasu.",
        arti: "Kamar ini ada pendinginnya (terpasang).",
        opsi: ["pendingin", "pemanas", "lampu", "kipas angin"],
        benar: "pendingin",
        opsiArti: {
          "pendingin": "cooler — benar",
          "pemanas": "ヒーター / ストーブ",
          "lampu": "電気 (でんき) / ライト",
          "kipas angin": "扇風機 (せんぷうき)"
        },
        penjelasan: "クーラー (cooler) dan エアコン (air conditioner) sering dipakai untuk hal yang sama. ついて います = sedang menyala/terpasang.",
        kata: [{ k: "クーラー", b: "クーラー", a: "pendingin" }, { k: "点く", b: "つく", a: "menyala" }]
      },
      {
        id: 1007, tipe: "pilih",
        teks: "しごとの <u>スケジュール</u>を かくにんします。",
        tts: "しごとの スケジュールを かくにんします。",
        romaji: "Shigoto no sukejuuru o kakunin shimasu.",
        arti: "Saya memeriksa jadwal kerja.",
        opsi: ["jadwal", "anggaran", "laporan", "kontrak"],
        benar: "jadwal",
        opsiArti: {
          "jadwal": "schedule — benar",
          "anggaran": "予算 (よさん)",
          "laporan": "報告 (ほうこく) / レポート",
          "kontrak": "契約 (けいやく)"
        },
        penjelasan: "スケジュール = schedule. Perhatikan penulisan ジュ (ju) dengan ュ kecil, dan ー di akhir.",
        kata: [{ k: "スケジュール", b: "スケジュール", a: "jadwal" }, { k: "確認", b: "かくにん", a: "memeriksa" }]
      },
      {
        id: 1008, tipe: "pilih",
        teks: "あめなので <u>レインコート</u>を きます。",
        tts: "あめなので レインコートを きます。",
        romaji: "Ame na node reinkooto o kimasu.",
        arti: "Karena hujan, saya memakai jas hujan.",
        opsi: ["jas hujan", "payung", "sepatu bot", "jaket"],
        benar: "jas hujan",
        opsiArti: {
          "jas hujan": "raincoat — benar",
          "payung": "傘 (かさ)",
          "sepatu bot": "長靴 (ながぐつ)",
          "jaket": "ジャケット / 上着 (うわぎ)"
        },
        penjelasan: "レインコート = raincoat. Memakai pakaian di badan memakai 着る (きます); memakai di kaki 履く (はきます).",
        kata: [{ k: "レインコート", b: "レインコート", a: "jas hujan" }, { k: "着る", b: "きる", a: "memakai (badan)" }]
      },
      {
        id: 1009, tipe: "pilih",
        teks: "この <u>ボタン</u>を おすと、ドアが あきます。",
        tts: "この ボタンを おすと、ドアが あきます。",
        romaji: "Kono botan o osu to, doa ga akimasu.",
        arti: "Kalau menekan tombol ini, pintunya terbuka.",
        opsi: ["tombol", "pegangan", "kunci", "kaca"],
        benar: "tombol",
        opsiArti: {
          "tombol": "button — benar",
          "pegangan": "取っ手 (とって)",
          "kunci": "鍵 (かぎ)",
          "kaca": "ガラス"
        },
        penjelasan: "ボタン = button. Pola 〜と = 'kalau/jika ~, maka otomatis…' untuk sebab-akibat alami.",
        kata: [{ k: "ボタン", b: "ボタン", a: "tombol" }, { k: "押す", b: "おす", a: "menekan" }]
      },
      {
        id: 1010, tipe: "pilih",
        teks: "<u>ガソリンスタンド</u>は どこですか。",
        tts: "ガソリンスタンドは どこですか。",
        romaji: "Gasorin sutando wa doko desu ka.",
        arti: "Di mana pompa bensin?",
        opsi: ["pompa bensin", "bengkel", "parkiran", "toko ban"],
        benar: "pompa bensin",
        opsiArti: {
          "pompa bensin": "gas station — benar",
          "bengkel": "修理屋 (しゅうりや) / 整備工場",
          "parkiran": "駐車場 (ちゅうしゃじょう)",
          "toko ban": "タイヤ屋"
        },
        penjelasan: "ガソリンスタンド = gas(oline) + stand. Bahasa Jepang sering menggabungkan kata Inggris dengan makna yang sedikit bergeser.",
        kata: [{ k: "ガソリン", b: "ガソリン", a: "bensin" }, { k: "駐車場", b: "ちゅうしゃじょう", a: "parkiran" }]
      },
      {
        id: 1011, tipe: "pilih",
        teks: "プレゼントを <u>リボン</u>で つつみます。",
        tts: "プレゼントを リボンで つつみます。",
        romaji: "Purezento o ribon de tsutsumimasu.",
        arti: "Saya membungkus hadiah dengan pita.",
        opsi: ["pita", "kertas", "plastik", "tali"],
        benar: "pita",
        opsiArti: {
          "pita": "ribbon — benar",
          "kertas": "紙 (かみ)",
          "plastik": "ビニール / プラスチック",
          "tali": "紐 (ひも)"
        },
        penjelasan: "リボン = ribbon. つつむ (membungkus) memakai partikel で untuk alat/bahan.",
        kata: [{ k: "リボン", b: "リボン", a: "pita" }, { k: "包む", b: "つつむ", a: "membungkus" }]
      },
      {
        id: 1012, tipe: "pilih",
        teks: "<u>テレビゲーム</u>ばかり して いませんか。",
        tts: "テレビゲームばかり して いませんか。",
        romaji: "Terebi geemu bakari shite imasen ka.",
        arti: "Apa kamu tidak terus-menerus main video game?",
        opsi: ["permainan video", "menonton TV", "permainan kartu", "olahraga"],
        benar: "permainan video",
        opsiArti: {
          "permainan video": "video game — benar",
          "menonton TV": "テレビを見る",
          "permainan kartu": "トランプ / カードゲーム",
          "olahraga": "スポーツ"
        },
        penjelasan: "テレビゲーム = video game (game yang dimainkan lewat TV). ばかり = hanya/terus-menerus, sering bernada sedikit menegur.",
        kata: [{ k: "テレビゲーム", b: "テレビゲーム", a: "video game" }, { k: "ばかり", b: "ばかり", a: "hanya/terus" }]
      }
    ]
  },

  {
    kode: "doushi",
    nama: "動詞の形",
    judul: "Bentuk Kata Kerja",
    ikon: "動",
    ket: "Pilih bentuk kata kerja yang tepat untuk kalimat itu.",
    soal: [
      {
        id: 1101, tipe: "pilih",
        teks: "まいあさ 7時に <u>（　）</u>、あさごはんを たべます。",
        tts: "まいあさ しちじに おきて、あさごはんを たべます。",
        romaji: "Maiasa shichi-ji ni okite, asagohan o tabemasu.",
        arti: "Setiap pagi saya bangun jam 7 lalu sarapan.",
        opsi: ["おきて", "おきる", "おきた", "おきます"],
        benar: "おきて",
        opsiArti: {
          "おきて": "bentuk て — benar untuk menyambung dua kegiatan",
          "おきる": "bentuk kamus — tidak bisa menyambung di tengah",
          "おきた": "bentuk lampau — tidak nyambung dengan たべます",
          "おきます": "bentuk sopan — tidak dipakai di tengah kalimat seperti ini"
        },
        penjelasan: "Bentuk て menyambung dua kata kerja berurutan: 起きて、食べます. Urutan kejadian mengikuti urutan kata.",
        kata: [{ k: "起きる", b: "おきる", a: "bangun" }, { k: "朝ごはん", b: "あさごはん", a: "sarapan" }]
      },
      {
        id: 1102, tipe: "pilih",
        teks: "あしたは 雨が <u>（　）</u> そうです。",
        tts: "あしたは あめが ふるそうです。",
        romaji: "Ashita wa ame ga furu sou desu.",
        arti: "Katanya besok akan hujan.",
        opsi: ["ふる", "ふって", "ふった", "ふります"],
        benar: "ふる",
        opsiArti: {
          "ふる": "bentuk kamus — benar untuk 〜そうです (kabar)",
          "ふって": "bentuk て — tidak dipakai di sini",
          "ふった": "bentuk lampau — mengubah makna",
          "ふります": "bentuk sopan — そうです (kabar) butuh bentuk biasa"
        },
        penjelasan: "〜そうです yang berarti 'katanya' memakai bentuk biasa (kamus) di depannya: 降るそうです. Kalau 降りそうです berarti 'sepertinya akan turun' (dugaan dari penglihatan).",
        kata: [{ k: "降る", b: "ふる", a: "turun (hujan)" }, { k: "そう", b: "そう", a: "katanya/sepertinya" }]
      },
      {
        id: 1103, tipe: "pilih",
        teks: "しゅくだいを <u>（　）</u>から、テレビを みます。",
        tts: "しゅくだいを してから、テレビを みます。",
        romaji: "Shukudai o shite kara, terebi o mimasu.",
        arti: "Setelah mengerjakan PR, saya menonton TV.",
        opsi: ["して", "する", "した", "します"],
        benar: "して",
        opsiArti: {
          "して": "bentuk て dari する — benar untuk 〜てから",
          "する": "bentuk kamus — から di sini bukan 'karena'",
          "した": "bentuk lampau — 〜たから berarti 'karena'",
          "します": "bentuk sopan — tidak bisa langsung + から"
        },
        penjelasan: "〜てから = setelah. Bentuk た + から (〜たから) justru berarti 'karena'. Perhatikan bedanya: してから (setelah) vs したから (karena).",
        kata: [{ k: "宿題", b: "しゅくだい", a: "PR" }, { k: "てから", b: "てから", a: "setelah" }]
      },
      {
        id: 1104, tipe: "pilih",
        teks: "ここで 写真を <u>（　）</u> ください。",
        tts: "ここで しゃしんを とらないで ください。",
        romaji: "Koko de shashin o toranaide kudasai.",
        arti: "Tolong jangan memotret di sini.",
        opsi: ["とらないで", "とらなくて", "とらない", "とらずに"],
        benar: "とらないで",
        opsiArti: {
          "とらないで": "〜ないで ください = tolong jangan — benar",
          "とらなくて": "bentuk なくて — untuk sebab, bukan larangan",
          "とらない": "bentuk negatif biasa — kurang で",
          "とらずに": "〜ずに = tanpa melakukan — bukan larangan"
        },
        penjelasan: "Larangan sopan: 〜ないで ください. Bentuk なくて dipakai untuk menyatakan sebab (〜なくて、こまった).",
        kata: [{ k: "撮る", b: "とる", a: "memotret" }, { k: "撮らないで", b: "とらないで", a: "jangan memotret" }]
      },
      {
        id: 1105, tipe: "pilih",
        teks: "この ほんは とても <u>（　）</u> やすいです。",
        tts: "この ほんは とても よみやすいです。",
        romaji: "Kono hon wa totemo yomiyasui desu.",
        arti: "Buku ini sangat mudah dibaca.",
        opsi: ["よみ", "よむ", "よんで", "よんだ"],
        benar: "よみ",
        opsiArti: {
          "よみ": "bentuk ます-stem — benar untuk 〜やすい",
          "よむ": "bentuk kamus — tidak bisa langsung + やすい",
          "よんで": "bentuk て",
          "よんだ": "bentuk lampau"
        },
        penjelasan: "〜やすい (mudah) dan 〜にくい (sulit) menempel pada bentuk ます-stem: 読みやすい, 読みにくい, 分かりやすい.",
        kata: [{ k: "読む", b: "よむ", a: "membaca" }, { k: "易しい", b: "やさしい", a: "mudah" }]
      },
      {
        id: 1106, tipe: "pilih",
        teks: "わたしは 日本へ <u>（　）</u> ことが あります。",
        tts: "わたしは にほんへ いったことが あります。",
        romaji: "Watashi wa nihon e itta koto ga arimasu.",
        arti: "Saya pernah pergi ke Jepang.",
        opsi: ["いった", "いく", "いって", "いきます"],
        benar: "いった",
        opsiArti: {
          "いった": "bentuk lampau — benar untuk pengalaman 〜たことが ある",
          "いく": "bentuk kamus — 〜ことが ある berarti 'ada kalanya'",
          "いって": "bentuk て",
          "いきます": "bentuk sopan"
        },
        penjelasan: "Pengalaman: 〜た ことが ある (pernah). Kebiasaan/kemungkinan: 〜る ことが ある (kadang-kadang). Bentuk lampau yang menentukan artinya 'pernah'.",
        kata: [{ k: "経験", b: "けいけん", a: "pengalaman" }, { k: "ことがある", b: "ことがある", a: "pernah" }]
      },
      {
        id: 1107, tipe: "pilih",
        teks: "いま ごはんを <u>（　）</u> ところです。",
        tts: "いま ごはんを たべて いる ところです。",
        romaji: "Ima gohan o tabete iru tokoro desu.",
        arti: "Sekarang saya sedang makan.",
        opsi: ["たべて いる", "たべる", "たべた", "たべて"],
        benar: "たべて いる",
        opsiArti: {
          "たべて いる": "sedang melakukan — benar untuk 〜ところです",
          "たべる": "akan melakukan (これから たべる ところ)",
          "たべた": "baru saja selesai (たべた ところ)",
          "たべて": "bentuk て saja — tidak lengkap"
        },
        penjelasan: "〜ところです menunjukkan tahap: 食べる ところ (akan), 食べて いる ところ (sedang), 食べた ところ (baru selesai).",
        kata: [{ k: "所", b: "ところ", a: "tempat/saat" }, { k: "今", b: "いま", a: "sekarang" }]
      },
      {
        id: 1108, tipe: "pilih",
        teks: "先生に 名前を <u>（　）</u> もらいました。",
        tts: "せんせいに なまえを かいて もらいました。",
        romaji: "Sensei ni namae o kaite moraimashita.",
        arti: "Saya meminta guru menuliskan namanya untuk saya.",
        opsi: ["かいて", "かく", "かいた", "かきます"],
        benar: "かいて",
        opsiArti: {
          "かいて": "bentuk て — benar untuk 〜て もらう",
          "かく": "bentuk kamus",
          "かいた": "bentuk lampau",
          "かきます": "bentuk sopan"
        },
        penjelasan: "〜て もらう = menerima jasa/kebaikan dari seseorang. Selalu memakai bentuk て, bukan bentuk lain.",
        kata: [{ k: "書く", b: "かく", a: "menulis" }, { k: "もらう", b: "もらう", a: "menerima" }]
      },
      {
        id: 1109, tipe: "pilih",
        teks: "でんしゃの 中で 大きい 声で <u>（　）</u> ください。",
        tts: "でんしゃの なかで おおきい こえで はなさないで ください。",
        romaji: "Densha no naka de ookii koe de hanasanaide kudasai.",
        arti: "Tolong jangan berbicara dengan suara keras di dalam kereta.",
        opsi: ["はなさないで", "はなして", "はなさなくて", "はなさず"],
        benar: "はなさないで",
        opsiArti: {
          "はなさないで": "jangan berbicara — benar",
          "はなして": "bentuk て — justru menyuruh",
          "はなさなくて": "bentuk なくて — untuk sebab",
          "はなさず": "〜ず = tanpa melakukan (formal)"
        },
        penjelasan: "Pola larangan: 〜ないで ください. Perhatikan 話す → 話さない (bukan 話しない), karena 話す berakhiran す.",
        kata: [{ k: "話す", b: "はなす", a: "berbicara" }, { k: "声", b: "こえ", a: "suara" }]
      },
      {
        id: 1110, tipe: "pilih",
        teks: "日本へ 行く まえに、日本語を <u>（　）</u> おきます。",
        tts: "にほんへ いく まえに、にほんごを ならって おきます。",
        romaji: "Nihon e iku mae ni, nihongo o naratte okimasu.",
        arti: "Sebelum pergi ke Jepang, saya akan belajar bahasa Jepang lebih dulu.",
        opsi: ["ならって", "ならう", "ならった", "ならいます"],
        benar: "ならって",
        opsiArti: {
          "ならって": "bentuk て — benar untuk 〜て おく",
          "ならう": "bentuk kamus",
          "ならった": "bentuk lampau",
          "ならいます": "bentuk sopan"
        },
        penjelasan: "〜て おく = melakukan sesuatu sebagai persiapan. 習う → 習って (bentuk て dari kata kerja berakhiran う).",
        kata: [{ k: "習う", b: "ならう", a: "belajar (dari orang)" }, { k: "ておく", b: "ておく", a: "lakukan sebagai persiapan" }]
      },
      {
        id: 1111, tipe: "pilih",
        teks: "この ケーキは もう <u>（　）</u> しまいました。",
        tts: "この ケーキは もう たべて しまいました。",
        romaji: "Kono keeki wa mou tabete shimaimashita.",
        arti: "Kue ini sudah (habis) saya makan.",
        opsi: ["たべて", "たべる", "たべた", "たべます"],
        benar: "たべて",
        opsiArti: {
          "たべて": "bentuk て — benar untuk 〜て しまう",
          "たべる": "bentuk kamus",
          "たべた": "bentuk lampau",
          "たべます": "bentuk sopan"
        },
        penjelasan: "〜て しまう = menyelesaikan, atau menyatakan penyesalan ('terlanjur'). Sering dipendekkan jadi 〜ちゃう dalam percakapan.",
        kata: [{ k: "仕舞う", b: "しまう", a: "menyelesaikan (atau menyesal)" }, { k: "もう", b: "もう", a: "sudah" }]
      },
      {
        id: 1112, tipe: "pilih",
        teks: "A：あした 何を しますか。 B：ともだちに <u>（　）</u> つもりです。",
        tts: "ともだちに あう つもりです。",
        romaji: "Tomodachi ni au tsumori desu.",
        arti: "Saya berniat bertemu teman.",
        opsi: ["あう", "あって", "あった", "あいます"],
        benar: "あう",
        opsiArti: {
          "あう": "bentuk kamus — benar untuk 〜つもりです",
          "あって": "bentuk て",
          "あった": "bentuk lampau",
          "あいます": "bentuk sopan — つもり butuh bentuk biasa"
        },
        penjelasan: "〜つもりです (berniat) memakai bentuk kamus. Bentuk negatifnya 〜ない つもりです. Tidak bisa memakai bentuk sopan ます.",
        kata: [{ k: "会う", b: "あう", a: "bertemu" }, { k: "つもり", b: "つもり", a: "niat" }]
      }
    ]
  },

  {
    kode: "hantaigo",
    nama: "反対語",
    judul: "Lawan Kata",
    ikon: "反",
    ket: "Pilih kata yang berlawanan arti dengan kata bergaris bawah.",
    soal: [
      {
        id: 1201, tipe: "pilih",
        teks: "この へやは <u>ひろい</u>です。",
        tts: "この へやは ひろいです。",
        romaji: "Kono heya wa hiroi desu.",
        arti: "Kamar ini luas. — pilih lawan katanya.",
        opsi: ["せまい", "たかい", "ふるい", "くらい"],
        benar: "せまい",
        opsiArti: {
          "せまい": "sempit (狭い) — benar, lawan dari 広い",
          "たかい": "tinggi/mahal (高い)",
          "ふるい": "lama (古い)",
          "くらい": "gelap (暗い)"
        },
        penjelasan: "広い (luas) ↔ 狭い (sempit). Pasangan ini dipakai untuk ruangan, jalan, dan lahan.",
        kata: [{ k: "広い", b: "ひろい", a: "luas" }, { k: "狭い", b: "せまい", a: "sempit" }]
      },
      {
        id: 1202, tipe: "pilih",
        teks: "この みちは <u>あんぜん</u>です。",
        tts: "この みちは あんぜんです。",
        romaji: "Kono michi wa anzen desu.",
        arti: "Jalan ini aman. — pilih lawan katanya.",
        opsi: ["きけん", "あんしん", "べんり", "しんぱい"],
        benar: "きけん",
        opsiArti: {
          "きけん": "bahaya (危険) — benar, lawan dari 安全",
          "あんしん": "tenang/lega (安心) — masih bernada positif",
          "べんり": "praktis (便利)",
          "しんぱい": "kekhawatiran (心配) — kata benda/na, bukan lawan langsung"
        },
        penjelasan: "安全 (aman) ↔ 危険 (bahaya). Perhatikan 安心 (merasa tenang) berbeda dengan 安全 (secara objektif aman).",
        kata: [{ k: "安全", b: "あんぜん", a: "aman" }, { k: "危険", b: "きけん", a: "bahaya" }]
      },
      {
        id: 1203, tipe: "pilih",
        teks: "この にもつは <u>おもい</u>です。",
        tts: "この にもつは おもいです。",
        romaji: "Kono nimotsu wa omoi desu.",
        arti: "Barang ini berat. — pilih lawan katanya.",
        opsi: ["かるい", "ちいさい", "みじかい", "よわい"],
        benar: "かるい",
        opsiArti: {
          "かるい": "ringan (軽い) — benar, lawan dari 重い",
          "ちいさい": "kecil (小さい)",
          "みじかい": "pendek (短い)",
          "よわい": "lemah (弱い)"
        },
        penjelasan: "重い (berat) ↔ 軽い (ringan). Keduanya kata sifat い dan dipakai untuk benda maupun beban perasaan.",
        kata: [{ k: "重い", b: "おもい", a: "berat" }, { k: "軽い", b: "かるい", a: "ringan" }]
      },
      {
        id: 1204, tipe: "pilih",
        teks: "でんしゃは <u>あいています</u>。",
        tts: "でんしゃは あいています。",
        romaji: "Densha wa aite imasu.",
        arti: "Keretanya kosong. — pilih lawan katanya.",
        opsi: ["こんで います", "とまって います", "うごいて います", "おくれて います"],
        benar: "こんで います",
        opsiArti: {
          "こんで います": "penuh/sesak (込んでいます) — benar, lawan dari 空いています",
          "とまって います": "sedang berhenti",
          "うごいて います": "sedang bergerak",
          "おくれて います": "sedang terlambat"
        },
        penjelasan: "空く (あく) = kosong ↔ 込む (こむ) = penuh. Untuk kereta dan tempat, pasangan ini sangat sering muncul.",
        kata: [{ k: "空く", b: "あく", a: "kosong" }, { k: "込む", b: "こむ", a: "penuh" }]
      },
      {
        id: 1205, tipe: "pilih",
        teks: "この くだものは <u>あまい</u>です。",
        tts: "この くだものは あまいです。",
        romaji: "Kono kudamono wa amai desu.",
        arti: "Buah ini manis. — pilih lawan katanya.",
        opsi: ["からい", "すっぱい", "にがい", "しょっぱい"],
        benar: "からい",
        opsiArti: {
          "からい": "pedas (辛い) — lawan yang paling umum dalam pasangan 甘い↔辛い",
          "すっぱい": "asam (酸っぱい) — rasa lain, bukan lawan langsung",
          "にがい": "pahit (苦い)",
          "しょっぱい": "asin (塩っぱい)"
        },
        penjelasan: "甘い (manis) ↔ 辛い (pedas) adalah pasangan tetap dalam bahasa Jepang, walaupun secara rasa keduanya bukan kutub yang sama persis.",
        kata: [{ k: "甘い", b: "あまい", a: "manis" }, { k: "辛い", b: "からい", a: "pedas" }]
      },
      {
        id: 1206, tipe: "pilih",
        teks: "この しごとは <u>かんたん</u>です。",
        tts: "この しごとは かんたんです。",
        romaji: "Kono shigoto wa kantan desu.",
        arti: "Pekerjaan ini mudah. — pilih lawan katanya.",
        opsi: ["むずかしい", "たいへん", "めんどう", "ふくざつ"],
        benar: "むずかしい",
        opsiArti: {
          "むずかしい": "sulit (難しい) — benar, lawan dari 簡単",
          "たいへん": "berat (大変)",
          "めんどう": "merepotkan (面倒)",
          "ふくざつ": "rumit (複雑) — lawan dari 単純, bukan 簡単"
        },
        penjelasan: "簡単 (mudah/sederhana) ↔ 難しい (sulit). 複雑 (rumit) berpasangan dengan 単純 (sederhana), jadi hati-hati memilih.",
        kata: [{ k: "簡単", b: "かんたん", a: "mudah" }, { k: "難しい", b: "むずかしい", a: "sulit" }]
      },
      {
        id: 1207, tipe: "pilih",
        teks: "この みせは <u>やすい</u>です。",
        tts: "この みせは やすいです。",
        romaji: "Kono mise wa yasui desu.",
        arti: "Toko ini murah. — pilih lawan katanya.",
        opsi: ["たかい", "おいしい", "ちいさい", "とおい"],
        benar: "たかい",
        opsiArti: {
          "たかい": "mahal (高い) — benar, lawan dari 安い",
          "おいしい": "enak",
          "ちいさい": "kecil",
          "とおい": "jauh"
        },
        penjelasan: "安い (murah) ↔ 高い (mahal/tinggi). 高い punya dua makna: harga dan ketinggian.",
        kata: [{ k: "安い", b: "やすい", a: "murah" }, { k: "高い", b: "たかい", a: "mahal/tinggi" }]
      },
      {
        id: 1208, tipe: "pilih",
        teks: "あしたは <u>はやく</u> 起きます。",
        tts: "あしたは はやく おきます。",
        romaji: "Ashita wa hayaku okimasu.",
        arti: "Besok saya bangun awal. — pilih lawan katanya.",
        opsi: ["おそく", "ながく", "すこし", "ゆっくり"],
        benar: "おそく",
        opsiArti: {
          "おそく": "lambat (遅く) — benar, lawan dari 早く",
          "ながく": "lama (長く)",
          "すこし": "sedikit",
          "ゆっくり": "perlahan — bukan lawan waktu"
        },
        penjelasan: "早い (awal/cepat) ↔ 遅い (lambat/terlambat). Bentuk く dipakai sebagai keterangan: 早く 起きる / 遅く 起きる.",
        kata: [{ k: "早い", b: "はやい", a: "awal/cepat" }, { k: "遅い", b: "おそい", a: "lambat" }]
      },
      {
        id: 1209, tipe: "pilih",
        teks: "この くつは <u>あたらしい</u>です。",
        tts: "この くつは あたらしいです。",
        romaji: "Kono kutsu wa atarashii desu.",
        arti: "Sepatu ini baru. — pilih lawan katanya.",
        opsi: ["ふるい", "よわい", "きたない", "ちいさい"],
        benar: "ふるい",
        opsiArti: {
          "ふるい": "lama (古い) — benar, lawan dari 新しい",
          "よわい": "lemah",
          "きたない": "kotor — bukan lawan dari 'baru'",
          "ちいさい": "kecil"
        },
        penjelasan: "新しい (baru) ↔ 古い (lama). Untuk 'bekas' dipakai 中古 (ちゅうこ), dan 新古 bukan pasangan yang lazim.",
        kata: [{ k: "新しい", b: "あたらしい", a: "baru" }, { k: "古い", b: "ふるい", a: "lama" }]
      },
      {
        id: 1210, tipe: "pilih",
        teks: "この ビルは <u>たかい</u>です。",
        tts: "この ビルは たかいです。",
        romaji: "Kono biru wa takai desu.",
        arti: "Gedung ini tinggi. — pilih lawan katanya (ketinggian).",
        opsi: ["ひくい", "やすい", "みじかい", "ほそい"],
        benar: "ひくい",
        opsiArti: {
          "ひくい": "rendah (低い) — benar untuk ketinggian",
          "やすい": "murah — lawan dari 高い dalam arti harga",
          "みじかい": "pendek (untuk panjang benda)",
          "ほそい": "tipis (細い)"
        },
        penjelasan: "高い punya dua lawan: 低い untuk ketinggian, dan 安い untuk harga. Konteks kalimat menentukan mana yang benar.",
        kata: [{ k: "高い", b: "たかい", a: "tinggi" }, { k: "低い", b: "ひくい", a: "rendah" }]
      },
      {
        id: 1211, tipe: "pilih",
        teks: "きのうは とても <u>さむかった</u>です。",
        tts: "きのうは とても さむかったです。",
        romaji: "Kinou wa totemo samukatta desu.",
        arti: "Kemarin sangat dingin. — pilih lawan katanya.",
        opsi: ["あつかった", "すずしかった", "ぬるかった", "つめたかった"],
        benar: "あつかった",
        opsiArti: {
          "あつかった": "panas (暑かった) — benar, lawan dari 寒い",
          "すずしかった": "sejuk (涼しかった) — bukan lawan langsung",
          "ぬるかった": "hangat kuku (bukan kata lazim)",
          "つめたかった": "dingin (untuk benda, 冷たかった)"
        },
        penjelasan: "寒い (dingin, cuaca) ↔ 暑い (panas, cuaca). Untuk benda dipakai 冷たい ↔ 温かい, jadi jangan tertukar.",
        kata: [{ k: "寒い", b: "さむい", a: "dingin (cuaca)" }, { k: "暑い", b: "あつい", a: "panas (cuaca)" }]
      },
      {
        id: 1212, tipe: "pilih",
        teks: "この もんだいは <u>おおい</u>です。",
        tts: "この もんだいは おおいです。",
        romaji: "Kono mondai wa ooi desu.",
        arti: "Soalnya banyak. — pilih lawan katanya.",
        opsi: ["すくない", "ちいさい", "みじかい", "よわい"],
        benar: "すくない",
        opsiArti: {
          "すくない": "sedikit (少ない) — benar, lawan dari 多い",
          "ちいさい": "kecil (untuk ukuran)",
          "みじかい": "pendek",
          "よわい": "lemah"
        },
        penjelasan: "多い (banyak) ↔ 少ない (sedikit). Keduanya hanya dipakai untuk jumlah, bukan ukuran. Ukuran memakai 大きい ↔ 小さい.",
        kata: [{ k: "多い", b: "おおい", a: "banyak" }, { k: "少ない", b: "すくない", a: "sedikit" }]
      },
      {
        id: 1213, tipe: "pilih",
        teks: "この でんしゃは <u>おそい</u>です。",
        tts: "この でんしゃは おそいです。",
        romaji: "Kono densha wa osoi desu.",
        arti: "Kereta ini lambat. — pilih lawan katanya.",
        opsi: ["はやい", "みじかい", "ふるい", "やすい"],
        benar: "はやい",
        opsiArti: {
          "はやい": "cepat (速い/早い) — benar, lawan dari 遅い",
          "みじかい": "pendek",
          "ふるい": "lama",
          "やすい": "murah"
        },
        penjelasan: "遅い (lambat) ↔ 速い (cepat). Untuk kecepatan dipakai kanji 速い; untuk waktu yang lebih awal dipakai 早い.",
        kata: [{ k: "遅い", b: "おそい", a: "lambat" }, { k: "速い", b: "はやい", a: "cepat" }]
      },
      {
        id: 1214, tipe: "pilih",
        teks: "この みずは <u>きれい</u>です。",
        tts: "この みずは きれいです。",
        romaji: "Kono mizu wa kirei desu.",
        arti: "Air ini bersih. — pilih lawan katanya.",
        opsi: ["きたない", "にごって いる", "くらい", "つめたい"],
        benar: "きたない",
        opsiArti: {
          "きたない": "kotor (汚い) — benar, lawan dari きれい (bersih)",
          "にごって いる": "keruh (濁っている) — lebih khusus untuk air",
          "くらい": "gelap",
          "つめたい": "dingin"
        },
        penjelasan: "きれい punya dua arti: bersih dan indah. Lawannya bisa 汚い (kotor) atau 美しくない. Di sini konteksnya air, jadi 汚い.",
        kata: [{ k: "綺麗", b: "きれい", a: "bersih/indah" }, { k: "汚い", b: "きたない", a: "kotor" }]
      },
      {
        id: 1215, tipe: "pilih",
        teks: "わたしは あさ <u>よわい</u>です。",
        tts: "わたしは あさ よわいです。",
        romaji: "Watashi wa asa yowai desu.",
        arti: "Saya lemah di pagi hari (tidak bisa bangun pagi). — pilih lawan katanya.",
        opsi: ["つよい", "はやい", "げんき", "じょうぶ"],
        benar: "つよい",
        opsiArti: {
          "つよい": "kuat (強い) — benar, lawan dari 弱い",
          "はやい": "cepat/awal",
          "げんき": "sehat (元気)",
          "じょうぶ": "kuat fisik (丈夫) — untuk benda/tubuh"
        },
        penjelasan: "弱い (lemah) ↔ 強い (kuat). Ungkapan 朝に 弱い = tidak tahan bangun pagi; lawannya 朝に 強い.",
        kata: [{ k: "弱い", b: "よわい", a: "lemah" }, { k: "強い", b: "つよい", a: "kuat" }]
      }
    ]
  },

  {
    kode: "josuushi",
    nama: "助数詞",
    judul: "Kata Bantu Hitung",
    ikon: "数",
    ket: "Pilih kata bantu hitung yang tepat untuk benda itu.",
    soal: [
      {
        id: 1301, tipe: "pilih",
        teks: "つくえの 上に 本が 三<u>（　）</u> あります。",
        tts: "つくえの うえに ほんが さんさつ あります。",
        romaji: "Tsukue no ue ni hon ga sansatsu arimasu.",
        arti: "Di atas meja ada tiga buku.",
        opsi: ["さつ", "まい", "ほん", "こ"],
        benar: "さつ",
        opsiArti: {
          "さつ": "〜冊 — untuk buku, majalah, buku catatan (benda terjilid)",
          "まい": "〜枚 — untuk lembaran tipis (kertas, baju)",
          "ほん": "〜本 — untuk benda panjang (pensil, botol)",
          "こ": "〜個 — untuk benda kecil padat"
        },
        penjelasan: "Buku dan majalah memakai 〜冊 (さつ). Bunyinya berubah: 一冊 いっさつ, 三冊 さんさつ, 六冊 ろくさつ.",
        kata: [{ k: "冊", b: "さつ", a: "hitungan buku" }, { k: "机", b: "つくえ", a: "meja" }]
      },
      {
        id: 1302, tipe: "pilih",
        teks: "かみを 五<u>（　）</u> ください。",
        tts: "かみを ごまい ください。",
        romaji: "Kami o gomai kudasai.",
        arti: "Tolong beri saya lima lembar kertas.",
        opsi: ["まい", "さつ", "こ", "ほん"],
        benar: "まい",
        opsiArti: {
          "まい": "〜枚 — untuk benda tipis/lebar: kertas, baju, piring",
          "さつ": "〜冊 — untuk buku",
          "こ": "〜個 — untuk benda kecil padat",
          "ほん": "〜本 — untuk benda panjang"
        },
        penjelasan: "〜枚 dipakai untuk benda tipis dan lebar: 紙 (kertas), シャツ (kemeja), 皿 (piring), 切符 (tiket).",
        kata: [{ k: "枚", b: "まい", a: "hitungan lembar" }, { k: "紙", b: "かみ", a: "kertas" }]
      },
      {
        id: 1303, tipe: "pilih",
        teks: "えんぴつが 二<u>（　）</u> あります。",
        tts: "えんぴつが にほん あります。",
        romaji: "Enpitsu ga nihon arimasu.",
        arti: "Ada dua pensil.",
        opsi: ["ほん", "こ", "まい", "さつ"],
        benar: "ほん",
        opsiArti: {
          "ほん": "〜本 — untuk benda panjang dan tipis: pensil, botol, payung",
          "こ": "〜個 — untuk benda kecil padat",
          "まい": "〜枚 — untuk benda tipis lebar",
          "さつ": "〜冊 — untuk buku"
        },
        penjelasan: "〜本 (ほん) dipakai untuk benda panjang: 鉛筆 (pensil), 傘 (payung), ビール (botol bir). Hati-hati, 本 sebagai kata benda juga dibaca ほん.",
        kata: [{ k: "本", b: "ほん", a: "hitungan benda panjang" }, { k: "鉛筆", b: "えんぴつ", a: "pensil" }]
      },
      {
        id: 1304, tipe: "pilih",
        teks: "りんごを 三<u>（　）</u> かいました。",
        tts: "りんごを さんこ かいました。",
        romaji: "Ringo o mittsu kaimashita.",
        arti: "Saya membeli tiga apel.",
        opsi: ["こ", "ほん", "まい", "ひき"],
        benar: "こ",
        opsiArti: {
          "こ": "〜個 — untuk benda kecil padat, apel termasuk",
          "ほん": "〜本 — untuk benda panjang",
          "まい": "〜枚 — untuk benda tipis",
          "ひき": "〜匹 — untuk hewan kecil"
        },
        penjelasan: "〜個 dipakai untuk benda padat kecil: りんご, 卵, パン. 三個 dibaca さんこ. Hitungan Jepang asli 三つ (みっつ) juga lazim dalam percakapan.",
        kata: [{ k: "個", b: "こ", a: "hitungan benda kecil" }, { k: "林檎", b: "りんご", a: "apel" }]
      },
      {
        id: 1305, tipe: "pilih",
        teks: "この にわに 犬が 二<u>（　）</u> います。",
        tts: "この にわに いぬが にひき います。",
        romaji: "Kono niwa ni inu ga nihiki imasu.",
        arti: "Di halaman ini ada dua anjing.",
        opsi: ["ひき", "とう", "わ", "こ"],
        benar: "ひき",
        opsiArti: {
          "ひき": "〜匹 — untuk hewan kecil: anjing, kucing, ikan",
          "とう": "〜頭 — untuk hewan besar: sapi, kuda, gajah",
          "わ": "〜羽 — untuk burung dan kelinci",
          "こ": "〜個 — untuk benda, bukan hewan"
        },
        penjelasan: "〜匹 untuk hewan kecil. Perhatikan perubahan bunyi: 一匹 いっぴき, 二匹 にひき, 三匹 さんびき.",
        kata: [{ k: "匹", b: "ひき", a: "hitungan hewan kecil" }, { k: "犬", b: "いぬ", a: "anjing" }]
      },
      {
        id: 1306, tipe: "pilih",
        teks: "空を 鳥が 三<u>（　）</u> とんで います。",
        tts: "そらを とりが さんわ とんで います。",
        romaji: "Sora o tori ga sanwa tonde imasu.",
        arti: "Di langit ada tiga burung terbang.",
        opsi: ["わ", "ひき", "とう", "こ"],
        benar: "わ",
        opsiArti: {
          "わ": "〜羽 — untuk burung dan kelinci",
          "ひき": "〜匹 — untuk hewan kecil berkaki empat",
          "とう": "〜頭 — untuk hewan besar",
          "こ": "〜個 — untuk benda"
        },
        penjelasan: "〜羽 (わ) khusus untuk burung. 一羽 いちわ, 二羽 にわ, 三羽 さんわ (bukan さんば).",
        kata: [{ k: "羽", b: "わ", a: "hitungan burung" }, { k: "鳥", b: "とり", a: "burung" }]
      },
      {
        id: 1307, tipe: "pilih",
        teks: "こうえんに 人が 五<u>（　）</u> います。",
        tts: "こうえんに ひとが ごにん います。",
        romaji: "Kouen ni hito ga gonin imasu.",
        arti: "Di taman ada lima orang.",
        opsi: ["にん", "めい", "こ", "ひき"],
        benar: "にん",
        opsiArti: {
          "にん": "〜人 — untuk menghitung orang",
          "めい": "〜名 — juga untuk orang, tetapi lebih formal (biasanya 1–3 orang)",
          "こ": "〜個 — untuk benda",
          "ひき": "〜匹 — untuk hewan"
        },
        penjelasan: "〜人 (にん) dipakai untuk orang. Pengecualian: 一人 ひとり, 二人 ふたり, 四人 よにん (bukan よんにん).",
        kata: [{ k: "人", b: "にん", a: "hitungan orang" }, { k: "公園", b: "こうえん", a: "taman" }]
      },
      {
        id: 1308, tipe: "pilih",
        teks: "この ホテルに 三<u>（　）</u> とまりました。",
        tts: "この ホテルに みっか とまりました。",
        romaji: "Kono hoteru ni mikka tomarimashita.",
        arti: "Saya menginap tiga hari di hotel ini.",
        opsi: ["にち", "か", "ねん", "じかん"],
        benar: "か",
        opsiArti: {
          "か": "〜日 (か) — hitungan hari: 三日 みっか, 四日 よっか",
          "にち": "〜日 (にち) — dipakai untuk tanggal, bukan lama menginap",
          "ねん": "〜年 — tahun",
          "じかん": "〜時間 — jam (durasi)"
        },
        penjelasan: "Hitungan hari memakai 〜日 dengan bacaan khusus: 一日 ついたち (tanggal) / いちにち (satu hari), 二日 ふつか, 三日 みっか, 四日 よっか.",
        kata: [{ k: "三日", b: "みっか", a: "tiga hari" }, { k: "泊まる", b: "とまる", a: "menginap" }]
      },
      {
        id: 1309, tipe: "pilih",
        teks: "えきまで 電車で 三<u>（　）</u> かかります。",
        tts: "えきまで でんしゃで さんぷん かかります。",
        romaji: "Eki made densha de sanpun kakarimasu.",
        arti: "Ke stasiun perlu 3 menit naik kereta.",
        opsi: ["ぷん", "ふん", "じかん", "びょう"],
        benar: "ぷん",
        opsiArti: {
          "ぷん": "〜分 dibaca ぷん — 三分 さんぷん, benar",
          "ふん": "bacaan umum 〜分, tetapi 1, 3, 6, 10 menit memakai ぷん",
          "じかん": "〜時間 — jam",
          "びょう": "〜秒 — detik"
        },
        penjelasan: "〜分 berubah bunyi: 一分 いっぷん, 三分 さんぷん, 六分 ろっぷん, 十分 じゅっぷん; tetapi 二分 にふん, 五分 ごふん, 十五分 じゅうごふん.",
        kata: [{ k: "分", b: "ふん/ぷん", a: "menit" }, { k: "かかる", b: "かかる", a: "membutuhkan waktu" }]
      },
      {
        id: 1310, tipe: "pilih",
        teks: "ビールを 二<u>（　）</u> ください。",
        tts: "ビールを にほん ください。",
        romaji: "Biiru o nihon kudasai.",
        arti: "Tolong beri saya dua botol bir.",
        opsi: ["ほん", "はい", "こ", "まい"],
        benar: "ほん",
        opsiArti: {
          "ほん": "〜本 — untuk botol dan benda panjang, benar",
          "はい": "〜杯 — untuk gelas/cangkir",
          "こ": "〜個 — untuk benda kecil padat",
          "まい": "〜枚 — untuk benda tipis"
        },
        penjelasan: "Botol memakai 〜本. Kalau yang dipesan adalah gelas bir, dipakai 〜杯 (はい): ビールを 二杯 ください.",
        kata: [{ k: "杯", b: "はい", a: "hitungan gelas" }, { k: "瓶", b: "びん", a: "botol" }]
      },
      {
        id: 1311, tipe: "pilih",
        teks: "コーヒーを 二<u>（　）</u> おねがいします。",
        tts: "コーヒーを にはい おねがいします。",
        romaji: "Koohii o nihai onegaishimasu.",
        arti: "Tolong dua cangkir kopi.",
        opsi: ["はい", "ほん", "こ", "まい"],
        benar: "はい",
        opsiArti: {
          "はい": "〜杯 — untuk minuman dalam gelas/cangkir, benar",
          "ほん": "〜本 — untuk botol",
          "こ": "〜個 — untuk benda",
          "まい": "〜枚 — untuk benda tipis"
        },
        penjelasan: "〜杯 (はい) untuk isi gelas/cangkir: コーヒー二杯, ご飯一杯. Bunyinya berubah: 一杯 いっぱい, 三杯 さんばい.",
        kata: [{ k: "杯", b: "はい", a: "hitungan cangkir" }, { k: "コーヒー", b: "コーヒー", a: "kopi" }]
      },
      {
        id: 1312, tipe: "pilih",
        teks: "この たてものは 三<u>（　）</u> あります。",
        tts: "この たてものは さんがい あります。",
        romaji: "Kono tatemono wa sangai arimasu.",
        arti: "Bangunan ini punya tiga lantai.",
        opsi: ["かい", "かいだて", "そう", "まい"],
        benar: "かい",
        opsiArti: {
          "かい": "〜階 — untuk lantai bangunan, benar",
          "かいだて": "〜階建て — dipakai untuk menyebut jumlah lantai bangunan secara keseluruhan",
          "そう": "〜艘 — untuk kapal",
          "まい": "〜枚 — untuk benda tipis"
        },
        penjelasan: "〜階 (かい) untuk lantai: 三階 さんがい (berubah jadi がい), 一階 いっかい, 六階 ろっかい.",
        kata: [{ k: "階", b: "かい", a: "lantai" }, { k: "建物", b: "たてもの", a: "bangunan" }]
      }
    ]
  },

  {
    kode: "jita",
    nama: "自動詞・他動詞",
    judul: "Intransitif/Transitif",
    ikon: "自",
    ket: "Pilih kata kerja yang tepat: terjadi sendiri, atau dilakukan?",
    soal: [
      {
        id: 1401, tipe: "pilih",
        teks: "まどが <u>（　）</u> います。",
        tts: "まどが あいて います。",
        romaji: "Mado ga aite imasu.",
        arti: "Jendelanya terbuka.",
        opsi: ["あいて", "あけて", "あきて", "あけって"],
        benar: "あいて",
        opsiArti: {
          "あいて": "開いて — intransitif (terbuka sendiri), benar",
          "あけて": "開けて — transitif (membuka), butuh objek を",
          "あきて": "bentuk keliru",
          "あけって": "bentuk keliru"
        },
        penjelasan: "開く (あく) = terbuka sendiri, memakai が. 開ける (あける) = membuka, memakai を: 窓を あけて います.",
        kata: [{ k: "開く", b: "あく", a: "terbuka" }, { k: "開ける", b: "あける", a: "membuka" }]
      },
      {
        id: 1402, tipe: "pilih",
        teks: "わたしは まどを <u>（　）</u>。",
        tts: "わたしは まどを あけます。",
        romaji: "Watashi wa mado o akemasu.",
        arti: "Saya membuka jendela.",
        opsi: ["あけます", "あきます", "あけります", "あきります"],
        benar: "あけます",
        opsiArti: {
          "あけます": "開けます — transitif (membuka), benar karena ada を",
          "あきます": "開きます — intransitif, tidak cocok dengan を",
          "あけります": "bentuk keliru",
          "あきります": "bentuk keliru"
        },
        penjelasan: "Adanya partikel を menandakan kata kerja transitif: 窓を 開ける. Kalau 窓が 開く, maka jendela terbuka sendiri.",
        kata: [{ k: "開ける", b: "あける", a: "membuka" }, { k: "窓", b: "まど", a: "jendela" }]
      },
      {
        id: 1403, tipe: "pilih",
        teks: "でんきが <u>（　）</u> います。",
        tts: "でんきが ついて います。",
        romaji: "Denki ga tsuite imasu.",
        arti: "Lampunya menyala.",
        opsi: ["ついて", "つけて", "つきて", "ついって"],
        benar: "ついて",
        opsiArti: {
          "ついて": "点いて — intransitif (menyala sendiri), benar",
          "つけて": "点けて — transitif (menyalakan), butuh を",
          "つきて": "bentuk keliru",
          "ついって": "bentuk keliru"
        },
        penjelasan: "点く (つく) = menyala, memakai が. 点ける (つける) = menyalakan, memakai を: 電気を つける.",
        kata: [{ k: "点く", b: "つく", a: "menyala" }, { k: "点ける", b: "つける", a: "menyalakan" }]
      },
      {
        id: 1404, tipe: "pilih",
        teks: "こどもが おもちゃを <u>（　）</u>。",
        tts: "こどもが おもちゃを こわしました。",
        romaji: "Kodomo ga omocha o kowashimashita.",
        arti: "Anak itu merusakkan mainan.",
        opsi: ["こわしました", "こわれました", "こわしましたか", "こわれさせました"],
        benar: "こわしました",
        opsiArti: {
          "こわしました": "壊しました — transitif (merusakkan), benar karena ada を",
          "こわれました": "壊れました — intransitif (rusak), tidak cocok dengan を",
          "こわしましたか": "bentuk tanya — tidak sesuai kalimat berita",
          "こわれさせました": "membiarkan rusak — makna berbeda"
        },
        penjelasan: "壊す (こわす) = merusakkan (transitif, を). 壊れる (こわれる) = rusak (intransitif, が): おもちゃが こわれました.",
        kata: [{ k: "壊す", b: "こわす", a: "merusakkan" }, { k: "壊れる", b: "こわれる", a: "rusak" }]
      },
      {
        id: 1405, tipe: "pilih",
        teks: "コップが <u>（　）</u> しまいました。",
        tts: "コップが われて しまいました。",
        romaji: "Koppu ga warete shimaimashita.",
        arti: "Gelasnya pecah (terlanjur).",
        opsi: ["われて", "わって", "わりて", "わらせて"],
        benar: "われて",
        opsiArti: {
          "われて": "割れて — intransitif (pecah sendiri), benar",
          "わって": "割って — transitif (memecahkan), butuh を",
          "わりて": "bentuk keliru",
          "わらせて": "membiarkan pecah — makna berbeda"
        },
        penjelasan: "割れる (われる) = pecah, memakai が. 割る (わる) = memecahkan, memakai を: コップを わった.",
        kata: [{ k: "割れる", b: "われる", a: "pecah" }, { k: "割る", b: "わる", a: "memecahkan" }]
      },
      {
        id: 1406, tipe: "pilih",
        teks: "にもつが <u>（　）</u> きました。",
        tts: "にもつが とどいて きました。",
        romaji: "Nimotsu ga todoite kimashita.",
        arti: "Barangnya sudah sampai (tiba).",
        opsi: ["とどいて", "とどけて", "とどきて", "とどけって"],
        benar: "とどいて",
        opsiArti: {
          "とどいて": "届いて — intransitif (tiba), benar",
          "とどけて": "届けて — transitif (mengantarkan), butuh を",
          "とどきて": "bentuk keliru",
          "とどけって": "bentuk keliru"
        },
        penjelasan: "届く (とどく) = tiba/sampai, memakai が. 届ける (とどける) = mengantarkan, memakai を: にもつを とどける.",
        kata: [{ k: "届く", b: "とどく", a: "tiba" }, { k: "届ける", b: "とどける", a: "mengantarkan" }]
      },
      {
        id: 1407, tipe: "pilih",
        teks: "この みちは あめで <u>（　）</u> います。",
        tts: "この みちは あめで ぬれて います。",
        romaji: "Kono michi wa ame de nurete imasu.",
        arti: "Jalan ini basah karena hujan.",
        opsi: ["ぬれて", "ぬらして", "ぬれさせて", "ぬりて"],
        benar: "ぬれて",
        opsiArti: {
          "ぬれて": "濡れて — intransitif (basah), benar",
          "ぬらして": "濡らして — transitif (membasahi), butuh を",
          "ぬれさせて": "membiarkan basah",
          "ぬりて": "bentuk keliru"
        },
        penjelasan: "濡れる (ぬれる) = basah, memakai が. 濡らす (ぬらす) = membasahi, memakai を: タオルを ぬらす.",
        kata: [{ k: "濡れる", b: "ぬれる", a: "basah" }, { k: "濡らす", b: "ぬらす", a: "membasahi" }]
      },
      {
        id: 1408, tipe: "pilih",
        teks: "でんしゃが <u>（　）</u>。",
        tts: "でんしゃが とまりました。",
        romaji: "Densha ga tomarimashita.",
        arti: "Keretanya berhenti.",
        opsi: ["とまりました", "とめました", "とまらせました", "とまりて"],
        benar: "とまりました",
        opsiArti: {
          "とまりました": "止まりました — intransitif (berhenti sendiri), benar",
          "とめました": "止めました — transitif (menghentikan), butuh を",
          "とまらせました": "menyuruh berhenti",
          "とまりて": "bentuk keliru"
        },
        penjelasan: "止まる (とまる) = berhenti, memakai が. 止める (とめる) = menghentikan, memakai を: 車を とめる.",
        kata: [{ k: "止まる", b: "とまる", a: "berhenti" }, { k: "止める", b: "とめる", a: "menghentikan" }]
      },
      {
        id: 1409, tipe: "pilih",
        teks: "せんせいが じゅぎょうを <u>（　）</u>。",
        tts: "せんせいが じゅぎょうを はじめました。",
        romaji: "Sensei ga jugyou o hajimemashita.",
        arti: "Guru memulai pelajaran.",
        opsi: ["はじめました", "はじまりました", "はじめさせました", "はじまりて"],
        benar: "はじめました",
        opsiArti: {
          "はじめました": "始めました — transitif (memulai), benar karena ada を",
          "はじまりました": "始まりました — intransitif (dimulai), tidak cocok dengan を",
          "はじめさせました": "menyuruh memulai",
          "はじまりて": "bentuk keliru"
        },
        penjelasan: "始める (はじめる) = memulai (transitif). 始まる (はじまる) = dimulai (intransitif): じゅぎょうが はじまった.",
        kata: [{ k: "始める", b: "はじめる", a: "memulai" }, { k: "始まる", b: "はじまる", a: "dimulai" }]
      },
      {
        id: 1410, tipe: "pilih",
        teks: "かべに えが <u>（　）</u> あります。",
        tts: "かべに えが かけて あります。",
        romaji: "Kabe ni e ga kakete arimasu.",
        arti: "Di dinding terpasang (tergantung) lukisan.",
        opsi: ["かけて", "かかって", "かけさせて", "かきて"],
        benar: "かけて",
        opsiArti: {
          "かけて": "掛けて あります — bentuk transitif + ある untuk keadaan hasil tindakan, benar",
          "かかって": "掛かって います — intransitif, untuk keadaan yang berlangsung",
          "かけさせて": "menyuruh memasang",
          "かきて": "bentuk keliru"
        },
        penjelasan: "〜て あります = keadaan hasil tindakan orang (transitif + ある). 〜て います = keadaan berlangsung. Karena lukisan dipasang oleh seseorang, dipakai 掛けて あります.",
        kata: [{ k: "掛ける", b: "かける", a: "memasang/menggantung" }, { k: "壁", b: "かべ", a: "dinding" }]
      },
      {
        id: 1411, tipe: "pilih",
        teks: "あめが <u>（　）</u> きました。",
        tts: "あめが ふって きました。",
        romaji: "Ame ga futte kimashita.",
        arti: "Hujan mulai turun.",
        opsi: ["ふって", "ふらせて", "ふりて", "ふませて"],
        benar: "ふって",
        opsiArti: {
          "ふって": "降って きました — benar, 〜て くる untuk perubahan yang mulai terjadi",
          "ふらせて": "menyuruh hujan — tidak wajar",
          "ふりて": "bentuk keliru",
          "ふませて": "bentuk keliru"
        },
        penjelasan: "〜て くる menyatakan perubahan yang mendekat/mulai: 雨が 降って きた (mulai turun), 寒く なって きた (mulai dingin).",
        kata: [{ k: "降る", b: "ふる", a: "turun (hujan)" }, { k: "てくる", b: "てくる", a: "mulai/berubah ke arah sini" }]
      },
      {
        id: 1412, tipe: "pilih",
        teks: "この パンは よく <u>（　）</u> います。",
        tts: "この パンは よく やけて います。",
        romaji: "Kono pan wa yoku yakete imasu.",
        arti: "Roti ini terpanggang dengan baik.",
        opsi: ["やけて", "やいて", "やかせて", "やきて"],
        benar: "やけて",
        opsiArti: {
          "やけて": "焼けて — intransitif (terpanggang), benar untuk keadaan hasil",
          "やいて": "焼いて — transitif (memanggang), butuh を",
          "やかせて": "menyuruh memanggang",
          "やきて": "bentuk keliru"
        },
        penjelasan: "焼ける (やける) = terpanggang/matang, memakai が. 焼く (やく) = memanggang, memakai を: パンを やく.",
        kata: [{ k: "焼ける", b: "やける", a: "terpanggang" }, { k: "焼く", b: "やく", a: "memanggang" }]
      }
    ]
  },

  {
    kode: "youhou",
    nama: "語彙・使い方",
    judul: "Pemakaian Kata",
    ikon: "使",
    ket: "Pilih kalimat yang memakai kata itu dengan tepat.",
    soal: [
      {
        id: 1501, tipe: "youhou",
        teks: "ひろう（拾う）",
        tts: "ひろう",
        romaji: "hirou",
        arti: "memungut — pilih kalimat yang memakai 拾う dengan tepat.",
        opsi: [
          "こうえんで ごみを ひろいました。",
          "ひろい へやで ゆっくり 休みました。",
          "せんせいに しつもんを ひろいました。",
          "でんしゃの 中で しごとを ひろいました。"
        ],
        benar: "こうえんで ごみを ひろいました。",
        opsiArti: {
          "こうえんで ごみを ひろいました。": "memungut sampah di taman — benar, 拾う untuk benda yang jatuh",
          "ひろい へやで ゆっくり 休みました。": "beristirahat di kamar yang luas — itu 広い (luas), bukan 拾う",
          "せんせいに しつもんを ひろいました。": "memungut pertanyaan dari guru — 質問 tidak dipungut",
          "でんしゃの 中で しごとを ひろいました。": "memungut pekerjaan di kereta — 仕事 tidak dipungut"
        },
        penjelasan: "拾う (ひろう) = memungut benda yang jatuh atau tergeletak: ごみを 拾う, お金を 拾う, 石を 拾う. Jangan tertukar dengan 広い (ひろい) = luas, karena keduanya berbunyi hampir sama.",
        kata: [{ k: "拾う", b: "ひろう", a: "memungut" }, { k: "ごみ", b: "ごみ", a: "sampah" }]
      },
      {
        id: 1502, tipe: "youhou",
        teks: "とどける（届ける）",
        tts: "とどける",
        romaji: "todokeru",
        arti: "mengantarkan sampai tujuan — pilih kalimat yang memakai 届ける dengan tepat.",
        opsi: [
          "にもつを ともだちの いえに とどけました。",
          "にもつが ともだちの いえに とどけました。",
          "でんしゃが 9時に えきに とどけました。",
          "でんわを とどけて あげました。"
        ],
        benar: "にもつを ともだちの いえに とどけました。",
        opsiArti: {
          "にもつを ともだちの いえに とどけました。": "mengantarkan barang ke rumah teman — benar",
          "にもつが ともだちの いえに とどけました。": "partikel salah, 届ける transitif butuh を; kalau が dipakai, kata kerjanya 届く",
          "でんしゃが 9時に えきに とどけました。": "kereta tiba — untuk tiba dipakai 着く (つく)",
          "でんわを とどけて あげました。": "mengantarkan telepon — menelepon = 電話を かける"
        },
        penjelasan: "届ける = mengantarkan (transitif, memakai を). 届く = sampai (intransitif, memakai が): にもつが 届いた. Untuk menelepon dipakai 電話を かける, bukan 届ける.",
        kata: [{ k: "届ける", b: "とどける", a: "mengantarkan" }, { k: "荷物", b: "にもつ", a: "barang bawaan" }]
      },
      {
        id: 1503, tipe: "youhou",
        teks: "まにあう（間に合う）",
        tts: "まにあう",
        romaji: "maniau",
        arti: "sempat, tiba sebelum batas waktu — pilih kalimat yang memakai 間に合う dengan tepat.",
        opsi: [
          "7時の でんしゃに まにあいました。",
          "しゅくだいに まにあって、あそびました。",
          "ともだちに まにあって、かえりました。",
          "あめに まにあって、かさを かいました。"
        ],
        benar: "7時の でんしゃに まにあいました。",
        opsiArti: {
          "7時の でんしゃに まにあいました。": "sempat naik kereta jam 7 — benar",
          "しゅくだいに まにあって、あそびました。": "PR tidak punya jadwal, jadi tidak bisa 間に合う",
          "ともだちに まにあって、かえりました。": "orang bukan batas waktu",
          "あめに まにあって、かさを かいました。": "hujan bukan batas waktu"
        },
        penjelasan: "間に合う = tiba sebelum batas waktu, memakai に: 電車に 間に合う, 約束に 間に合う, 締め切りに 間に合う. Bentuk negatifnya 間に合わない = tidak sempat.",
        kata: [{ k: "間に合う", b: "まにあう", a: "sempat" }, { k: "約束", b: "やくそく", a: "janji" }]
      },
      {
        id: 1504, tipe: "youhou",
        teks: "よやく（予約）",
        tts: "よやく",
        romaji: "yoyaku",
        arti: "reservasi — pilih kalimat yang memakai 予約 dengan tepat.",
        opsi: [
          "ホテルを よやくしてから、りょこうに いきます。",
          "かさを よやくして、かいました。",
          "でんわを よやくして、はなしました。",
          "しゅくだいを よやくして、だしました。"
        ],
        benar: "ホテルを よやくしてから、りょこうに いきます。",
        opsiArti: {
          "ホテルを よやくしてから、りょこうに いきます。": "memesan hotel lalu pergi — benar",
          "かさを よやくして、かいました。": "payung dibeli, tidak direservasi",
          "でんわを よやくして、はなしました。": "menelepon bukan reservasi",
          "しゅくだいを よやくして、だしました。": "PR dikumpulkan, tidak direservasi"
        },
        penjelasan: "予約 = memesan tempat, kamar, atau tiket lebih dulu. Untuk makanan yang dipesan di restoran dipakai 注文 (ちゅうもん), bukan 予約.",
        kata: [{ k: "予約", b: "よやく", a: "reservasi" }, { k: "注文", b: "ちゅうもん", a: "pesanan" }]
      },
      {
        id: 1505, tipe: "youhou",
        teks: "つごう（都合）",
        tts: "つごう",
        romaji: "tsugou",
        arti: "keadaan waktu seseorang — pilih kalimat yang memakai 都合 dengan tepat.",
        opsi: [
          "あしたの ごごは つごうが わるいので、いけません。",
          "この りんごは つごうが いいです。",
          "つごうの いい てんきに なりました。",
          "この へやは つごうが あかるいです。"
        ],
        benar: "あしたの ごごは つごうが わるいので、いけません。",
        opsiArti: {
          "あしたの ごごは つごうが わるいので、いけません。": "besok siang waktunya tidak cocok — benar",
          "この りんごは つごうが いいです。": "apel tidak punya jadwal",
          "つごうの いい てんきに なりました。": "cuaca tidak memakai 都合",
          "この へやは つごうが あかるいです。": "都合 tidak berarti terang"
        },
        penjelasan: "都合 = keadaan waktu atau kondisi diri: 都合が いい / わるい, ご都合は いかがですか. Tidak dipakai untuk benda, cuaca, atau sifat ruangan.",
        kata: [{ k: "都合", b: "つごう", a: "keadaan waktu" }, { k: "天気", b: "てんき", a: "cuaca" }]
      },
      {
        id: 1506, tipe: "youhou",
        teks: "しらべる（調べる）",
        tts: "しらべる",
        romaji: "shiraberu",
        arti: "memeriksa, mencari tahu — pilih kalimat yang memakai 調べる dengan tepat.",
        opsi: [
          "じしょで ことばの いみを しらべました。",
          "かさを しらべてから、でかけました。",
          "ごはんを しらべて、たべました。",
          "へやを しらべて、そうじを しました。"
        ],
        benar: "じしょで ことばの いみを しらべました。",
        opsiArti: {
          "じしょで ことばの いみを しらべました。": "mencari arti kata di kamus — benar",
          "かさを しらべてから、でかけました。": "payung tidak diperiksa isinya",
          "ごはんを しらべて、たべました。": "nasi dimakan, bukan diperiksa",
          "へやを しらべて、そうじを しました。": "kamar dibersihkan, bukan diperiksa informasinya"
        },
        penjelasan: "調べる = mencari tahu atau memeriksa informasi: 意味を 調べる, 電話番号を 調べる, 時間を 調べる. Yang menjadi objek adalah informasi, bukan benda yang dimakan atau dipakai.",
        kata: [{ k: "調べる", b: "しらべる", a: "memeriksa" }, { k: "辞書", b: "じしょ", a: "kamus" }]
      },
      {
        id: 1507, tipe: "youhou",
        teks: "あんない（案内）",
        tts: "あんない",
        romaji: "annai",
        arti: "memandu, memperkenalkan tempat — pilih kalimat yang memakai 案内 dengan tepat.",
        opsi: [
          "ともだちに あたらしい まちを あんないしました。",
          "しゅくだいを あんないしました。",
          "ごはんを あんないして、たべました。",
          "でんしゃを あんないして、はしりました。"
        ],
        benar: "ともだちに あたらしい まちを あんないしました。",
        opsiArti: {
          "ともだちに あたらしい まちを あんないしました。": "memandu teman keliling kota baru — benar",
          "しゅくだいを あんないしました。": "PR tidak dipandu",
          "ごはんを あんないして、たべました。": "nasi tidak dipandu",
          "でんしゃを あんないして、はしりました。": "kereta tidak dipandu"
        },
        penjelasan: "案内する = memandu orang atau memperkenalkan tempat. 案内 juga berarti informasi, seperti dalam ご案内 (pemberitahuan).",
        kata: [{ k: "案内", b: "あんない", a: "panduan" }, { k: "町", b: "まち", a: "kota" }]
      },
      {
        id: 1508, tipe: "youhou",
        teks: "きを つける（気をつける）",
        tts: "きを つける",
        romaji: "ki o tsukeru",
        arti: "berhati-hati — pilih kalimat yang memakai 気をつける dengan tepat.",
        opsi: [
          "くるまに きを つけて、みちを わたって ください。",
          "しゅくだいに きを つけて、べんきょうしました。",
          "ごはんに きを つけて、たべました。",
          "へやを きを つけて、そうじしました。"
        ],
        benar: "くるまに きを つけて、みちを わたって ください。",
        opsiArti: {
          "くるまに きを つけて、みちを わたって ください。": "hati-hati terhadap mobil saat menyeberang — benar",
          "しゅくだいに きを つけて、べんきょうしました。": "PR bukan hal yang perlu diwaspadai",
          "ごはんに きを つけて、たべました。": "makan tidak butuh kewaspadaan seperti ini",
          "へやを きを つけて、そうじしました。": "partikelnya salah, 気をつける memakai に, bukan を"
        },
        penjelasan: "気をつける = berhati-hati terhadap sesuatu, memakai に: 車に 気をつける, 風邪に 気をつける, 足もとに 気をつける.",
        kata: [{ k: "気をつける", b: "きをつける", a: "berhati-hati" }, { k: "車", b: "くるま", a: "mobil" }]
      },
      {
        id: 1509, tipe: "youhou",
        teks: "かたづける（片付ける）",
        tts: "かたづける",
        romaji: "katadzukeru",
        arti: "merapikan — pilih kalimat yang memakai 片付ける dengan tepat.",
        opsi: [
          "つかった つくえを かたづけて ください。",
          "でんわを かたづけて、うちへ かえりました。",
          "あめを かたづけて、かさを さしました。",
          "でんしゃを かたづけて、えきを でました。"
        ],
        benar: "つかった つくえを かたづけて ください。",
        opsiArti: {
          "つかった つくえを かたづけて ください。": "tolong rapikan meja yang sudah dipakai — benar",
          "でんわを かたづけて、うちへ かえりました。": "telepon tidak dirapikan",
          "あめを かたづけて、かさを さしました。": "hujan tidak dirapikan",
          "でんしゃを かたづけて、えきを でました。": "kereta tidak dirapikan"
        },
        penjelasan: "片付ける = merapikan benda ke tempatnya: 部屋を 片付ける, 食器を 片付ける. Bisa juga berarti menyelesaikan pekerjaan (仕事を 片付ける).",
        kata: [{ k: "片付ける", b: "かたづける", a: "merapikan" }, { k: "部屋", b: "へや", a: "kamar" }]
      },
      {
        id: 1510, tipe: "youhou",
        teks: "なくす（無くす）",
        tts: "なくす",
        romaji: "nakusu",
        arti: "kehilangan benda — pilih kalimat yang memakai 無くす dengan tepat.",
        opsi: [
          "でんしゃの 中で さいふを なくしました。",
          "ごはんを なくして、おなかが すきました。",
          "でんしゃを なくして、あるいて かえりました。",
          "あめを なくして、かさを かいました。"
        ],
        benar: "でんしゃの 中で さいふを なくしました。",
        opsiArti: {
          "でんしゃの 中で さいふを なくしました。": "kehilangan dompet di kereta — benar",
          "ごはんを なくして、おなかが すきました。": "nasi tidak hilang, tetapi dimakan",
          "でんしゃを なくして、あるいて かえりました。": "kereta tidak hilang seperti benda kecil",
          "あめを なくして、かさを かいました。": "hujan tidak hilang"
        },
        penjelasan: "無くす = kehilangan benda: 財布を 無くす, かぎを 無くす. Hati-hati 亡くす (kanji berbeda, bacaan sama) = kehilangan orang karena meninggal.",
        kata: [{ k: "無くす", b: "なくす", a: "kehilangan" }, { k: "財布", b: "さいふ", a: "dompet" }]
      },
      {
        id: 1511, tipe: "youhou",
        teks: "ことわる（断る）",
        tts: "ことわる",
        romaji: "kotowaru",
        arti: "menolak ajakan — pilih kalimat yang memakai 断る dengan tepat.",
        opsi: [
          "いそがしいので、パーティーへの しょうたいを ことわりました。",
          "でんしゃを ことわって、あるいて かえりました。",
          "しゅくだいを ことわって、あそびに いきました。",
          "あめを ことわって、かさを かいました。"
        ],
        benar: "いそがしいので、パーティーへの しょうたいを ことわりました。",
        opsiArti: {
          "いそがしいので、パーティーへの しょうたいを ことわりました。": "menolak undangan pesta karena sibuk — benar",
          "でんしゃを ことわって、あるいて かえりました。": "kereta tidak bisa ditolak",
          "しゅくだいを ことわって、あそびに いきました。": "PR bukan ajakan",
          "あめを ことわって、かさを かいました。": "hujan bukan ajakan"
        },
        penjelasan: "断る = menolak ajakan atau permintaan. Lawannya 引き受ける (menerima). Saat menolak, orang Jepang biasanya menyebut alasan lebih dulu.",
        kata: [{ k: "断る", b: "ことわる", a: "menolak" }, { k: "招待", b: "しょうたい", a: "undangan" }]
      },
      {
        id: 1512, tipe: "youhou",
        teks: "まちがえる（間違える）",
        tts: "まちがえる",
        romaji: "machigaeru",
        arti: "salah dalam melakukan sesuatu — pilih kalimat yang memakai 間違える dengan tepat.",
        opsi: [
          "みちを まちがえて、おくれて しまいました。",
          "みちに まちがえて、おくれて しまいました。",
          "あめを まちがえて、かさを かいました。",
          "ごはんを まちがえて、ねました。"
        ],
        benar: "みちを まちがえて、おくれて しまいました。",
        opsiArti: {
          "みちを まちがえて、おくれて しまいました。": "salah jalan lalu terlambat — benar",
          "みちに まちがえて、おくれて しまいました。": "partikel salah, 間違える memakai を",
          "あめを まちがえて、かさを かいました。": "hujan tidak bisa salah",
          "ごはんを まちがえて、ねました。": "nasi tidak bisa salah"
        },
        penjelasan: "間違える = salah dalam melakukan sesuatu: 道を 間違える, 答えを 間違える, 電車を 間違える (naik kereta yang salah). Yang salah harus berupa hal yang bisa dipilih atau dikerjakan.",
        kata: [{ k: "間違える", b: "まちがえる", a: "salah" }, { k: "道", b: "みち", a: "jalan" }]
      }
    ]
  },

  {
    kode: "bunshou",
    nama: "文法・文章のなか",
    judul: "Lengkapi Teks",
    ikon: "文",
    ket: "Baca teksnya, lalu pilih kata yang tepat untuk bagian kosong.",
    soal: [
      {
        id: 1601, tipe: "bunshou",
        teks: "ひっこしを てつだって くれた【　】、5時までに ぜんぶ おわりました。",
        lengkap: "ひっこしを てつだって くれたおかげで、5時までに ぜんぶ おわりました。",
        wacana: "やまださん\n\nおげんきですか。きのうは いそがしい 中、わたしの ひっこしを てつだって くれた【　】、5時までに ぜんぶ おわりました。わたし 一人では ぜんぶ できませんでした。ほんとうに たすかりました。\n\nあたらしい へやは えきから ちかいので、とても べんりです。こんど ひまな とき、あそびに きて ください。おちゃを のみながら、ゆっくり はなしましょう。\n\nたなか",
        tts: "ひっこしを てつだって くれた おかげで、ごじまでに ぜんぶ おわりました。",
        romaji: "Hikkoshi o tetsudatte kureta okage de, go-ji made ni zenbu owarimashita.",
        arti: "Berkat bantuanmu saat pindahan, semuanya selesai sebelum jam 5.",
        opsi: ["おかげで", "せいで", "ために", "ように"],
        benar: "おかげで",
        opsiArti: {
          "おかげで": "berkat ~ — benar, hasilnya baik",
          "せいで": "gara-gara ~ — hanya untuk hasil buruk",
          "ために": "untuk/demi ~ — menyatakan tujuan",
          "ように": "supaya ~ — menyatakan harapan atau cara"
        },
        penjelasan: "〜おかげで dipakai saat hasilnya baik (berkat). Kalau hasilnya buruk dipakai 〜せいで. ために menyatakan tujuan, ように menyatakan harapan atau cara.",
        kata: [{ k: "お陰で", b: "おかげで", a: "berkat" }, { k: "引っ越し", b: "ひっこし", a: "pindahan" }]
      },
      {
        id: 1602, tipe: "bunshou",
        teks: "わたし 一人では ぜんぶ【　】。",
        lengkap: "わたし 一人では ぜんぶできませんでした。",
        wacana: "やまださん\n\nおげんきですか。きのうは いそがしい 中、わたしの ひっこしを てつだって くれた おかげで、5時までに ぜんぶ おわりました。わたし 一人では ぜんぶ【　】。ほんとうに たすかりました。\n\nあたらしい へやは えきから ちかいので、とても べんりです。こんど ひまな とき、あそびに きて ください。おちゃを のみながら、ゆっくり はなしましょう。\n\nたなか",
        tts: "わたし ひとりでは ぜんぶ できませんでした。",
        romaji: "Watashi hitori de wa zenbu dekimasen deshita.",
        arti: "Sendirian, saya tidak bisa menyelesaikan semuanya.",
        opsi: ["できませんでした", "できました", "しませんでした", "できるでしょう"],
        benar: "できませんでした",
        opsiArti: {
          "できませんでした": "tidak bisa (lampau) — benar, cerita sudah selesai",
          "できました": "bisa (lampau) — bertentangan dengan cerita",
          "しませんでした": "tidak melakukan — bukan soal kemampuan",
          "できるでしょう": "mungkin bisa — bukan cerita lampau"
        },
        penjelasan: "Kejadiannya sudah lewat (おわりました), jadi dipakai bentuk lampau できませんでした. できる adalah bentuk potensial dari する.",
        kata: [{ k: "出来る", b: "できる", a: "bisa" }, { k: "一人で", b: "ひとりで", a: "sendirian" }]
      },
      {
        id: 1603, tipe: "bunshou",
        teks: "こんど ひまな とき、【　】 ください。",
        lengkap: "こんど ひまな とき、あそびに きて ください。",
        wacana: "やまださん\n\nおげんきですか。きのうは いそがしい 中、わたしの ひっこしを てつだって くれた おかげで、5時までに ぜんぶ おわりました。わたし 一人では ぜんぶ できませんでした。ほんとうに たすかりました。\n\nあたらしい へやは えきから ちかいので、とても べんりです。こんど ひまな とき、【　】 ください。おちゃを のみながら、ゆっくり はなしましょう。\n\nたなか",
        tts: "こんど ひまな とき、あそびに きて ください。",
        romaji: "Kondo hima na toki, asobi ni kite kudasai.",
        arti: "Lain kali kalau ada waktu, datanglah bermain.",
        opsi: ["あそびに きて", "あそびに いって", "あそんで", "あそびます"],
        benar: "あそびに きて",
        opsiArti: {
          "あそびに きて": "datang bermain — benar, pembicara menunggu di rumahnya",
          "あそびに いって": "pergi bermain — arahnya salah",
          "あそんで": "bermain — tidak diikuti ください dengan pola yang benar",
          "あそびます": "akan bermain — bukan permintaan"
        },
        penjelasan: "Permintaan memakai 〜て ください. Karena pembicara yang menunggu di rumahnya, dipakai くる (datang ke sini), bukan いく (pergi ke sana).",
        kata: [{ k: "遊ぶ", b: "あそぶ", a: "bermain" }, { k: "暇", b: "ひま", a: "luang" }]
      },
      {
        id: 1604, tipe: "bunshou",
        teks: "わたしは おべんとうを 作って【　】。",
        lengkap: "わたしは おべんとうを 作っておきます。",
        wacana: "たなかさんへ\n\nあしたの りょこうの ことですが、あさ 7時に えきの まえに あつまりましょう。わたしは おべんとうを 作って【　】。たなかさんは のみものを おねがいします。\n\n天気が いいと いいですね。もし 雨が ふったら、かさを わすれないで ください。でんしゃの 中は すずしいですから、うすい 上着を もって いった ほうが いいですよ。\n\nさとう",
        tts: "わたしは おべんとうを つくって おきます。",
        romaji: "Watashi wa obentou o tsukutte okimasu.",
        arti: "Saya akan membuat bekal lebih dulu.",
        opsi: ["おきます", "あります", "しまいます", "みます"],
        benar: "おきます",
        opsiArti: {
          "おきます": "〜て おく = melakukan lebih dulu sebagai persiapan — benar",
          "あります": "〜て ある = keadaan hasil tindakan, tidak cocok dengan pelaku わたし",
          "しまいます": "〜て しまう = terlanjur atau selesai",
          "みます": "〜て みる = mencoba melakukan"
        },
        penjelasan: "〜て おく = melakukan sesuatu lebih dulu sebagai persiapan. 〜て ある menyatakan keadaan hasil tindakan orang lain, jadi tidak cocok karena di sini pelakunya わたし.",
        kata: [{ k: "お弁当", b: "おべんとう", a: "bekal" }, { k: "ておく", b: "ておく", a: "lakukan lebih dulu" }]
      },
      {
        id: 1605, tipe: "bunshou",
        teks: "もし 雨が【　】、かさを わすれないで ください。",
        lengkap: "もし 雨がふったら、かさを わすれないで ください。",
        wacana: "たなかさんへ\n\nあしたの りょこうの ことですが、あさ 7時に えきの まえに あつまりましょう。わたしは おべんとうを 作って おきます。たなかさんは のみものを おねがいします。\n\n天気が いいと いいですね。もし 雨が【　】、かさを わすれないで ください。でんしゃの 中は すずしいですから、うすい 上着を もって いった ほうが いいですよ。\n\nさとう",
        tts: "もし あめが ふったら、かさを わすれないで ください。",
        romaji: "Moshi ame ga futtara, kasa o wasurenaide kudasai.",
        arti: "Kalau hujan turun, jangan lupa payung.",
        opsi: ["ふったら", "ふっても", "ふるので", "ふりながら"],
        benar: "ふったら",
        opsiArti: {
          "ふったら": "kalau turun — benar, syarat yang berpasangan dengan もし",
          "ふっても": "meskipun turun",
          "ふるので": "karena turun — bukan syarat",
          "ふりながら": "sambil turun — tidak masuk akal untuk hujan"
        },
        penjelasan: "〜たら = kalau/jika, sering berpasangan dengan もし. ても = meskipun, ので = karena, ながら = sambil.",
        kata: [{ k: "もし", b: "もし", a: "kalau" }, { k: "降る", b: "ふる", a: "turun (hujan)" }]
      },
      {
        id: 1606, tipe: "bunshou",
        teks: "うすい 上着を もって いった【　】 いいですよ。",
        lengkap: "うすい 上着を もって いったほうが いいですよ。",
        wacana: "たなかさんへ\n\nあしたの りょこうの ことですが、あさ 7時に えきの まえに あつまりましょう。わたしは おべんとうを 作って おきます。たなかさんは のみものを おねがいします。\n\n天気が いいと いいですね。もし 雨が ふったら、かさを わすれないで ください。でんしゃの 中は すずしいですから、うすい 上着を もって いった【　】 いいですよ。\n\nさとう",
        tts: "うすい うわぎを もって いった ほうが いいですよ。",
        romaji: "Usui uwagi o motte itta hou ga ii desu yo.",
        arti: "Sebaiknya bawa jaket tipis.",
        opsi: ["ほうが", "ところが", "ものが", "ことが"],
        benar: "ほうが",
        opsiArti: {
          "ほうが": "〜た ほうが いい = sebaiknya — benar",
          "ところが": "〜た ところが = ternyata, bukan saran",
          "ものが": "bukan pola saran",
          "ことが": "〜た ことが ある = pernah, bukan saran"
        },
        penjelasan: "Saran memakai 〜た ほうが いいです (sebaiknya). Bentuk negatifnya 〜ない ほうが いいです (sebaiknya tidak).",
        kata: [{ k: "上着", b: "うわぎ", a: "jaket" }, { k: "ほうがいい", b: "ほうがいい", a: "sebaiknya" }]
      },
      {
        id: 1607, tipe: "bunshou",
        teks: "あつまりは 9時で、12時【　】 ごみを ひろったり、木を うえたり します。",
        lengkap: "あつまりは 9時で、12時まで ごみを ひろったり、木を うえたり します。",
        wacana: "みなさんへ\n\nらいしゅうの 金曜日に、こうえんで ボランティアの かつどうが あります。あつまりは 9時で、12時【　】 ごみを ひろったり、木を うえたり します。\n\nぼうしと のみものを もって きて ください。手ぶくろは こちらで ようい しますから、もって こなくても いいです。雨の 場合は ちゅうしします。その ときは 金曜日の あさ 8時までに メールで おしらせします。\n\nみなさんの さんかは とても たいせつです。ぜひ さんか して ください。\n\nボランティア グループ",
        tts: "あつまりは くじで、じゅうにじまで ごみを ひろったり、きを うえたり します。",
        romaji: "Atsumari wa ku-ji de, juuni-ji made gomi o hirottari, ki o uetari shimasu.",
        arti: "Kumpul jam 9, dan sampai jam 12 kami memungut sampah dan menanam pohon.",
        opsi: ["まで", "までに", "から", "ごろ"],
        benar: "まで",
        opsiArti: {
          "まで": "sampai — benar, kegiatan berlangsung terus sampai jam itu",
          "までに": "paling lambat — untuk satu tindakan, bukan kegiatan berlanjut",
          "から": "dari — arahnya terbalik",
          "ごろ": "sekitar — tidak dipakai untuk batas akhir kegiatan"
        },
        penjelasan: "まで = sampai (kegiatan berlanjut sampai waktu itu). までに = paling lambat (batas satu tindakan), seperti 8時までに メールして ください di teks yang sama.",
        kata: [{ k: "まで", b: "まで", a: "sampai" }, { k: "までに", b: "までに", a: "paling lambat" }]
      },
      {
        id: 1608, tipe: "bunshou",
        teks: "手ぶくろは こちらで ようい【　】から、もって こなくても いいです。",
        lengkap: "手ぶくろは こちらで よういしますから、もって こなくても いいです。",
        wacana: "みなさんへ\n\nらいしゅうの 金曜日に、こうえんで ボランティアの かつどうが あります。あつまりは 9時で、12時まで ごみを ひろったり、木を うえたり します。\n\nぼうしと のみものを もって きて ください。手ぶくろは こちらで ようい【　】から、もって こなくても いいです。雨の 場合は ちゅうしします。その ときは 金曜日の あさ 8時までに メールで おしらせします。\n\nみなさんの さんかは とても たいせつです。ぜひ さんか して ください。\n\nボランティア グループ",
        tts: "てぶくろは こちらで ようい しますから、もって こなくても いいです。",
        romaji: "Tebukuro wa kochira de youi shimasu kara, motte konakute mo ii desu.",
        arti: "Sarung tangan akan kami siapkan, jadi tidak perlu membawanya.",
        opsi: ["します", "なります", "あります", "おきます"],
        benar: "します",
        opsiArti: {
          "します": "kami menyiapkan — benar, こちらで menandai pelaku",
          "なります": "menjadi — tidak cocok dengan ようい",
          "あります": "ada — tidak butuh pelaku, jadi tidak cocok dengan こちらで",
          "おきます": "meletakkan — bukan kata kerja untuk ようい"
        },
        penjelasan: "用意します = menyiapkan. Karena ada こちらで (di pihak kami), pelakunya jelas, jadi dipakai bentuk aktif します, bukan 〜て あります.",
        kata: [{ k: "用意", b: "ようい", a: "persiapan" }, { k: "手袋", b: "てぶくろ", a: "sarung tangan" }]
      },
      {
        id: 1609, tipe: "bunshou",
        teks: "ぜひ さんか【　】。",
        lengkap: "ぜひ さんかして ください。",
        wacana: "みなさんへ\n\nらいしゅうの 金曜日に、こうえんで ボランティアの かつどうが あります。あつまりは 9時で、12時まで ごみを ひろったり、木を うえたり します。\n\nぼうしと のみものを もって きて ください。手ぶくろは こちらで ようい しますから、もって こなくても いいです。雨の 場合は ちゅうしします。その ときは 金曜日の あさ 8時までに メールで おしらせします。\n\nみなさんの さんかは とても たいせつです。ぜひ さんか【　】。\n\nボランティア グループ",
        tts: "ぜひ さんか して ください。",
        romaji: "Zehi sanka shite kudasai.",
        arti: "Tolong ikut serta, ya.",
        opsi: ["して ください", "します", "しました", "する"],
        benar: "して ください",
        opsiArti: {
          "して ください": "tolong lakukan — benar untuk mengajak pembaca",
          "します": "saya akan — bukan permintaan kepada pembaca",
          "しました": "sudah dilakukan — tidak nyambung",
          "する": "bentuk kamus — kurang sopan untuk pengumuman"
        },
        penjelasan: "ぜひ (sungguh, tolong) sering berpasangan dengan 〜て ください untuk mengajak dengan sopan: ぜひ 来て ください, ぜひ さんか して ください.",
        kata: [{ k: "参加", b: "さんか", a: "ikut serta" }, { k: "是非", b: "ぜひ", a: "sungguh, tolong" }]
      },
      {
        id: 1610, tipe: "bunshou",
        teks: "きょうは あさから 雨だった【　】、ずっと うちに いました。",
        lengkap: "きょうは あさから 雨だったので、ずっと うちに いました。",
        wacana: "日曜日\n\nきょうは あさから 雨だった【　】、ずっと うちに いました。ひるごろ、ともだちから でんわが あって、「いっしょに えいがを 見ない？」と 言われました。でも、雨が ひどかったので、ことわって しまいました。\n\nよるは 母と りょうりを 作りました。母の りょうりは わたしの より おいしかったです。",
        tts: "きょうは あさから あめだったので、ずっと うちに いました。",
        romaji: "Kyou wa asa kara ame datta node, zutto uchi ni imashita.",
        arti: "Karena sejak pagi hujan, saya di rumah terus.",
        opsi: ["ので", "のに", "でも", "ながら"],
        benar: "ので",
        opsiArti: {
          "ので": "karena — benar, menyatakan sebab",
          "のに": "padahal — menyatakan kejanggalan",
          "でも": "tetapi — tidak bisa langsung setelah だった",
          "ながら": "sambil — dipakai untuk dua kegiatan bersamaan"
        },
        penjelasan: "ので menyambung bentuk biasa (雨だった) dan menyatakan sebab. のに menyatakan 'padahal'. でも tidak bisa langsung menempel pada だった.",
        kata: [{ k: "ので", b: "ので", a: "karena" }, { k: "雨", b: "あめ", a: "hujan" }]
      },
      {
        id: 1611, tipe: "bunshou",
        teks: "雨が ひどかったので、ことわって【　】。",
        lengkap: "雨が ひどかったので、ことわってしまいました。",
        wacana: "日曜日\n\nきょうは あさから 雨だったので、ずっと うちに いました。ひるごろ、ともだちから でんわが あって、「いっしょに えいがを 見ない？」と 言われました。でも、雨が ひどかったので、ことわって【　】。\n\nよるは 母と りょうりを 作りました。母の りょうりは わたしの より おいしかったです。",
        tts: "あめが ひどかったので、ことわって しまいました。",
        romaji: "Ame ga hidokatta node, kotowatte shimaimashita.",
        arti: "Karena hujannya lebat, akhirnya saya menolak.",
        opsi: ["しまいました", "おきました", "ありました", "みました"],
        benar: "しまいました",
        opsiArti: {
          "しまいました": "〜て しまう = terlanjur, sedikit menyesal — benar",
          "おきました": "〜て おく = persiapan, tidak cocok",
          "ありました": "〜て ある = keadaan hasil, tidak cocok",
          "みました": "〜て みる = mencoba, tidak cocok"
        },
        penjelasan: "〜て しまう menyatakan sesuatu yang terlanjur terjadi, sering dengan rasa menyesal. Di sini penulis sebenarnya ingin pergi, tetapi menolak karena hujan.",
        kata: [{ k: "酷い", b: "ひどい", a: "lebat/parah" }, { k: "断る", b: "ことわる", a: "menolak" }]
      },
      {
        id: 1612, tipe: "bunshou",
        teks: "母の りょうりは わたしの【　】 おいしかったです。",
        lengkap: "母の りょうりは わたしのより おいしかったです。",
        wacana: "日曜日\n\nきょうは あさから 雨だったので、ずっと うちに いました。ひるごろ、ともだちから でんわが あって、「いっしょに えいがを 見ない？」と 言われました。でも、雨が ひどかったので、ことわって しまいました。\n\nよるは 母と りょうりを 作りました。母の りょうりは わたしの【　】 おいしかったです。",
        tts: "ははの りょうりは わたしの より おいしかったです。",
        romaji: "Haha no ryouri wa watashi no yori oishikatta desu.",
        arti: "Masakan ibu lebih enak daripada masakan saya.",
        opsi: ["より", "ほど", "くらい", "だけ"],
        benar: "より",
        opsiArti: {
          "より": "daripada — benar untuk perbandingan",
          "ほど": "se~ — dipakai dengan bentuk negatif (わたしの ほど おいしくない)",
          "くらい": "kira-kira — untuk perkiraan jumlah",
          "だけ": "hanya — bukan perbandingan"
        },
        penjelasan: "Perbandingan: A は B より 〜 = A lebih ~ daripada B. Kalau memakai ほど, kalimatnya harus negatif: わたしの ほど おいしくない.",
        kata: [{ k: "より", b: "より", a: "daripada" }, { k: "料理", b: "りょうり", a: "masakan" }]
      }
    ]
  },

  {
    kode: "joho",
    nama: "読解・情報さがし",
    judul: "Cari Informasi",
    ikon: "報",
    ket: "Baca pengumuman atau tabelnya, lalu cari jawaban yang benar.",
    soal: [
      {
        id: 1701, tipe: "dokkai",
        teks: "市の 図書館の おしらせ\n\n・あいている 時間\n　月曜日〜土曜日　9:00〜19:00\n　日曜日・祝日　10:00〜17:00\n・休みの 日　毎月 第3 月曜日\n・本は 一度に 10冊まで、2週間 借りられます。\n・返すのが おそくなると、1日 50円 かかります。",
        tanya: "日曜日の あさ 8時に 本を 返しに 行きます。本を 返せますか。",
        tts: "にちようびの あさ はちじに ほんを かえしに いきます。ほんを かえせますか。",
        romaji: "Nichiyoubi no asa hachi-ji ni hon o kaeshi ni ikimasu. Hon o kaesemasu ka.",
        arti: "Hari Minggu jam 8 pagi saya pergi mengembalikan buku. Apakah bisa?",
        opsi: [
          "はい、8時から あいて います。",
          "いいえ、日曜日は 10時からです。",
          "いいえ、日曜日は 休みです。",
          "はい、日曜日は 8時までです。"
        ],
        benar: "いいえ、日曜日は 10時からです。",
        opsiArti: {
          "はい、8時から あいて います。": "jam 8 buka — padahal hari Minggu buka jam 10",
          "いいえ、日曜日は 10時からです。": "benar, hari Minggu baru buka jam 10",
          "いいえ、日曜日は 休みです。": "yang tutup hanya 第3 月曜日, bukan hari Minggu",
          "はい、日曜日は 8時までです。": "jam 8 bukan jam buka"
        },
        penjelasan: "Hari Minggu buka 10:00〜17:00, jadi jam 8 belum bisa. Yang tutup hanya Senin pekan ke-3. Perhatikan juga denda 50円 per hari kalau terlambat mengembalikan.",
        kata: [{ k: "図書館", b: "としょかん", a: "perpustakaan" }, { k: "返す", b: "かえす", a: "mengembalikan" }]
      },
      {
        id: 1702, tipe: "dokkai",
        teks: "バス停「みどり公園」の じこくひょう\n\n平日　7:00／7:20／7:40／8:00／8:30／9:00／10:00\n土曜・日曜・祝日　9:00／10:00／11:00／12:00\n\n※ 12時から 14時までは 昼休みで バスが ありません。",
        tanya: "土曜日の あさ 8時半に バスに のりたいです。どう しますか。",
        tts: "どようびの あさ はちじはんに バスに のりたいです。どう しますか。",
        romaji: "Doyoubi no asa hachi-ji han ni basu ni noritai desu. Dou shimasu ka.",
        arti: "Sabtu jam 8.30 saya ingin naik bus. Bagaimana sebaiknya?",
        opsi: [
          "8時半の バスに のれます。",
          "9時の バスを まちます。",
          "10時まで まちます。",
          "土曜日は バスが ありません。"
        ],
        benar: "9時の バスを まちます。",
        opsiArti: {
          "8時半の バスに のれます。": "8:30 hanya ada di hari kerja",
          "9時の バスを まちます。": "benar, Sabtu mulai jam 9",
          "10時まで まちます。": "terlalu lama, bus pertama jam 9",
          "土曜日は バスが ありません。": "Sabtu tetap ada bus, mulai jam 9"
        },
        penjelasan: "Jadwal 8:30 hanya untuk hari kerja (平日). Hari Sabtu, Minggu, dan hari libur mulai jam 9, jadi harus menunggu sampai jam 9. Ingat juga tidak ada bus 12:00–14:00.",
        kata: [{ k: "時刻表", b: "じこくひょう", a: "jadwal keberangkatan" }, { k: "平日", b: "へいじつ", a: "hari kerja" }]
      },
      {
        id: 1703, tipe: "dokkai",
        teks: "スーパー「やまびこ」の チラシ\n\n・たまご（10個）　198円 → 150円\n・牛乳（1本）　　　180円 → 160円\n・りんご（1個）　　100円 → 80円\n\n※ セールは 今日の 午後 8時までです。\n※ 300円 いじょう 買うと、ポイントが 2ばいに なります。",
        tanya: "たまごを 1パックと りんごを 2個 買います。いくらですか。",
        tts: "たまごを いちパックと りんごを にこ かいます。いくらですか。",
        romaji: "Tamago o ippakku to ringo o niko kaimasu. Ikura desu ka.",
        arti: "Saya membeli 1 pak telur dan 2 apel. Berapa harganya?",
        opsi: ["310円", "350円", "398円", "300円"],
        benar: "310円",
        opsiArti: {
          "310円": "150 + 80 + 80 = 310 — benar",
          "350円": "memakai harga apel lama (150 + 100 + 100)",
          "398円": "memakai harga sebelum diskon (198 + 100 + 100)",
          "300円": "kurang 10円 dari jumlah sebenarnya"
        },
        penjelasan: "Harga setelah diskon: telur 150円, apel 80円. 150 + 80×2 = 310円. Karena belanja lebih dari 300円, poinnya juga menjadi dua kali.",
        kata: [{ k: "卵", b: "たまご", a: "telur" }, { k: "以上", b: "いじょう", a: "lebih dari" }]
      },
      {
        id: 1704, tipe: "dokkai",
        teks: "アパート「さくら荘」の ルール\n\n・ごみは 毎週 火曜日と 金曜日の あさ 8時までに 出して ください。\n・夜 10時から あさ 6時までは、大きい 音を 出さないで ください。\n・へやの 中で たばこを すわないで ください。\n・ともだちが とまる ときは、3日までです。",
        tanya: "水曜日の あさ、ごみを 出しても いいですか。",
        tts: "すいようびの あさ、ごみを だしても いいですか。",
        romaji: "Suiyoubi no asa, gomi o dashite mo ii desu ka.",
        arti: "Rabu pagi, bolehkah saya mengeluarkan sampah?",
        opsi: [
          "はい、水曜日に 出して ください。",
          "いいえ、火曜日か 金曜日に 出します。",
          "はい、毎日 出せます。",
          "いいえ、ごみは 出せません。"
        ],
        benar: "いいえ、火曜日か 金曜日に 出します。",
        opsiArti: {
          "はい、水曜日に 出して ください。": "hari pengambilan bukan Rabu",
          "いいえ、火曜日か 金曜日に 出します。": "benar, hanya Selasa dan Jumat",
          "はい、毎日 出せます。": "tidak benar, hanya dua hari",
          "いいえ、ごみは 出せません。": "terlalu jauh, sampah tetap boleh dikeluarkan pada harinya"
        },
        penjelasan: "Sampah dikeluarkan setiap Selasa dan Jumat sebelum jam 8 pagi. Aturan lain: jangan berisik jam 22.00–06.00, dilarang merokok di kamar, dan tamu menginap maksimal 3 hari.",
        kata: [{ k: "規則", b: "きそく", a: "aturan" }, { k: "集める", b: "あつめる", a: "mengumpulkan" }]
      },
      {
        id: 1705, tipe: "dokkai",
        teks: "さとう内科の 受付\n\n午前　9:00〜12:30（受付は 12:00まで）\n午後　15:00〜18:00（受付は 17:30まで）\n休み　水曜日の 午後、日曜日、祝日",
        tanya: "木曜日の 午後 5時40分に 病院に つきました。受付できますか。",
        tts: "もくようびの ごご ごじよんじゅっぷんに びょういんに つきました。うけつけできますか。",
        romaji: "Mokuyoubi no gogo go-ji yonjuppun ni byouin ni tsukimashita. Uketsuke dekimasu ka.",
        arti: "Kamis jam 17.40 saya tiba di klinik. Apakah bisa mendaftar?",
        opsi: [
          "はい、6時まで だいじょうぶです。",
          "いいえ、受付は 5時半までです。",
          "いいえ、木曜日は 休みです。",
          "はい、7時まで できます。"
        ],
        benar: "いいえ、受付は 5時半までです。",
        opsiArti: {
          "はい、6時まで だいじょうぶです。": "jam 18.00 adalah jam tutup, bukan batas pendaftaran",
          "いいえ、受付は 5時半までです。": "benar, pendaftaran sore sampai 17.30",
          "いいえ、木曜日は 休みです。": "yang libur Rabu sore, Minggu, dan hari libur",
          "はい、7時まで できます。": "klinik sudah tutup jam 18.00"
        },
        penjelasan: "Perhatikan beda jam buka dan jam pendaftaran. Sore buka sampai 18:00, tetapi pendaftaran ditutup 17:30. Karena datang 17:40, sudah tidak bisa mendaftar.",
        kata: [{ k: "受付", b: "うけつけ", a: "pendaftaran" }, { k: "内科", b: "ないか", a: "penyakit dalam" }]
      },
      {
        id: 1706, tipe: "dokkai",
        teks: "シネマ「ほしぞら」の 料金\n\n大人　1,800円\n大学生　1,500円\n高校生 以下　1,000円\n\n・毎週 水曜日は レディースデー：女性は 1,200円\n・毎月 1日は サービスデー：だれでも 1,200円\n・ポップコーンと 飲み物の セット　800円",
        tanya: "大学生の 男の 人が 水曜日に 映画を 見ます。チケットは いくらですか。",
        tts: "だいがくせいの おとこの ひとが すいようびに えいがを みます。チケットは いくらですか。",
        romaji: "Daigakusei no otoko no hito ga suiyoubi ni eiga o mimasu. Chiketto wa ikura desu ka.",
        arti: "Seorang mahasiswa laki-laki menonton film hari Rabu. Berapa harga tiketnya?",
        opsi: ["1,200円", "1,500円", "1,800円", "1,000円"],
        benar: "1,500円",
        opsiArti: {
          "1,200円": "harga hari Rabu hanya untuk perempuan (レディースデー)",
          "1,500円": "harga mahasiswa — benar",
          "1,800円": "harga dewasa umum",
          "1,000円": "harga pelajar SMA ke bawah"
        },
        penjelasan: "レディースデー hanya untuk perempuan, dan サービスデー hanya tanggal 1. Hari Rabu ini bukan tanggal 1, jadi ia membayar harga mahasiswa 1,500円.",
        kata: [{ k: "料金", b: "りょうきん", a: "tarif" }, { k: "大学生", b: "だいがくせい", a: "mahasiswa" }]
      },
      {
        id: 1707, tipe: "dokkai",
        teks: "日本語学校の 時間割（月曜日）\n\n9:00　漢字\n10:00　文法\n11:00　読解\n12:00　昼休み\n13:00　会話\n14:00　聴解\n\n※ 水曜日は 13:00 から パソコンの 授業が あります。",
        tanya: "月曜日の 午後 1時に 何の 授業が ありますか。",
        tts: "げつようびの ごご いちじに なんの じゅぎょうが ありますか。",
        romaji: "Getsuyoubi no gogo ichi-ji ni nan no jugyou ga arimasu ka.",
        arti: "Senin jam 13.00 ada pelajaran apa?",
        opsi: ["会話", "漢字", "読解", "パソコン"],
        benar: "会話",
        opsiArti: {
          "会話": "13:00 hari Senin — benar",
          "漢字": "jam 9:00",
          "読解": "jam 11:00",
          "パソコン": "hanya hari Rabu"
        },
        penjelasan: "Urutan hari Senin: 漢字 9:00, 文法 10:00, 読解 11:00, 昼休み 12:00, 会話 13:00, 聴解 14:00. Kelas komputer hanya hari Rabu.",
        kata: [{ k: "時間割", b: "じかんわり", a: "jadwal pelajaran" }, { k: "昼休み", b: "ひるやすみ", a: "istirahat siang" }]
      },
      {
        id: 1708, tipe: "dokkai",
        teks: "ごみの 出し方\n\nもえる ごみ　　月曜日・木曜日\nもえない ごみ　第2 水曜日\nびん・かん　　 第1・第3 金曜日\n\n※ 出す 時間は あさ 6時から 8時までです。\n※ きまった 日 以外に 出した ごみは 集めません。",
        tanya: "きょうは 9月の 第1 水曜日です。きょう 出せる ごみは ありますか。",
        tts: "きょうは くがつの だいいち すいようびです。きょう だせる ごみは ありますか。",
        romaji: "Kyou wa kugatsu no dai-ichi suiyoubi desu. Kyou daseru gomi wa arimasu ka.",
        arti: "Hari ini Rabu pertama bulan September. Apakah ada sampah yang bisa dikeluarkan hari ini?",
        opsi: ["もえない ごみ", "もえる ごみ", "びん・かん", "何も 出せません"],
        benar: "何も 出せません",
        opsiArti: {
          "もえない ごみ": "jadwalnya 第2 水曜日, bukan 第1",
          "もえる ごみ": "jadwalnya Senin dan Kamis",
          "びん・かん": "jadwalnya 第1・第3 金曜日",
          "何も 出せません": "benar, hari ini tidak ada jadwal"
        },
        penjelasan: "Rabu pertama bukan jadwal apa pun: もえない ごみ = Rabu ke-2, もえる ごみ = Senin/Kamis, びん・かん = Jumat ke-1 dan ke-3. Sampah di luar jadwal tidak diambil.",
        kata: [{ k: "燃える", b: "もえる", a: "terbakar" }, { k: "以外", b: "いがい", a: "selain" }]
      },
      {
        id: 1709, tipe: "dokkai",
        teks: "アルバイト 募集（カフェ「こもれび」）\n\n・時間　平日 17:00〜21:00（1日 4時間）\n・時給　1,100円（22時 以降は 1,300円）\n・週 3日から できます。学生 歓迎。\n・仕事　飲み物を 作る、そうじ、レジ\n・れんらく　店に 来るか、でんわで おねがいします。",
        tanya: "学生が 平日 17時から 21時まで、週 3日 働きます。1週間で いくら もらえますか。",
        tts: "がくせいが へいじつ じゅうしちじから にじゅういちじまで、しゅう みっか はたらきます。いっしゅうかんで いくら もらえますか。",
        romaji: "Gakusei ga heijitsu juu-shichi-ji kara ni-juuichi-ji made, shuu mikka hatarakimasu. Isshuukan de ikura moraemasu ka.",
        arti: "Seorang pelajar bekerja hari kerja 17.00–21.00, 3 hari seminggu. Berapa upahnya seminggu?",
        opsi: ["4,400円", "9,900円", "13,200円", "15,600円"],
        benar: "13,200円",
        opsiArti: {
          "4,400円": "upah 1 hari (4 jam × 1,100円)",
          "9,900円": "hitungan 3 jam per hari",
          "13,200円": "4,400 × 3 hari — benar",
          "15,600円": "memakai tarif 1,300円 untuk semua jam"
        },
        penjelasan: "4 jam × 1,100円 = 4,400円 per hari. Tiga hari: 4,400 × 3 = 13,200円. Tarif 1,300円 hanya berlaku setelah jam 22.00, sedangkan shift ini berakhir jam 21.00.",
        kata: [{ k: "時給", b: "じきゅう", a: "upah per jam" }, { k: "募集", b: "ぼしゅう", a: "lowongan" }]
      },
      {
        id: 1710, tipe: "dokkai",
        teks: "「あきまつり」の おしらせ\n\n日時　10月 18日（土）10:00〜20:00\n場所　みなと公園（えきから あるいて 10分）\n\n・ステージ　13:00 太鼓／17:00 ギター\n・食べ物　　たこやき、やきそば、かき氷\n・花火　　　19:30（雨の ときは 中止）\n\n※ 入り口は ひとつだけです。",
        tanya: "花火を 見たいです。何時に 行けば いいですか。",
        tts: "はなびを みたいです。なんじに いけば いいですか。",
        romaji: "Hanabi o mitai desu. Nanji ni ikeba ii desu ka.",
        arti: "Saya ingin melihat kembang api. Sebaiknya pergi jam berapa?",
        opsi: ["13時", "17時", "19時半", "10時"],
        benar: "19時半",
        opsiArti: {
          "13時": "jam mulai pertunjukan taiko",
          "17時": "jam mulai gitar",
          "19時半": "jam kembang api — benar",
          "10時": "jam acara dimulai"
        },
        penjelasan: "Kembang api mulai 19:30, tetapi dibatalkan kalau hujan. Acara berlangsung 10:00〜20:00 di みなと公園, sekitar 10 menit jalan kaki dari stasiun.",
        kata: [{ k: "花火", b: "はなび", a: "kembang api" }, { k: "中止", b: "ちゅうし", a: "pembatalan" }]
      }
    ]
  },

  {
    kode: "tsunagi",
    nama: "つなぎことば",
    judul: "Kata Sambung",
    ikon: "続",
    ket: "Pilih kata sambung yang membuat dua kalimat itu nyambung.",
    soal: [
      {
        id: 1801, tipe: "pilih",
        teks: "わたしは 毎朝 ジョギングを して います。【　】、雨の 日は うちで ストレッチを します。",
        tts: "わたしは まいあさ ジョギングを して います。でも、あめの ひは うちで ストレッチを します。",
        romaji: "Watashi wa maiasa jogingu o shite imasu. Demo, ame no hi wa uchi de sutoretchi o shimasu.",
        arti: "Saya jogging setiap pagi. Tetapi, kalau hujan saya melakukan peregangan di rumah.",
        opsi: ["でも", "だから", "そのため", "つまり"],
        benar: "でも",
        opsiArti: {
          "でも": "tetapi — benar, dua kebiasaan yang berlawanan",
          "だから": "karena itu — bukan hubungan sebab-akibat",
          "そのため": "oleh karena itu — juga sebab-akibat",
          "つまり": "yaitu — dipakai untuk merangkum, bukan mempertentangkan"
        },
        penjelasan: "でも menyambung dua hal yang berlawanan: biasanya jogging, tetapi kalau hujan tidak. だから dan そのため menyatakan akibat, つまり merangkum.",
        kata: [{ k: "毎朝", b: "まいあさ", a: "setiap pagi" }, { k: "雨の日", b: "あめのひ", a: "hari hujan" }]
      },
      {
        id: 1802, tipe: "pilih",
        teks: "あしたは ともだちの たんじょうびです。【　】、プレゼントを 買いました。",
        tts: "あしたは ともだちの たんじょうびです。だから、プレゼントを かいました。",
        romaji: "Ashita wa tomodachi no tanjoubi desu. Dakara, purezento o kaimashita.",
        arti: "Besok ulang tahun teman. Karena itu, saya membeli hadiah.",
        opsi: ["だから", "でも", "ところで", "たとえば"],
        benar: "だから",
        opsiArti: {
          "だから": "karena itu — benar, alasan lalu tindakan",
          "でも": "tetapi — tidak ada pertentangan",
          "ところで": "ngomong-ngomong — dipakai untuk mengganti topik",
          "たとえば": "misalnya — dipakai untuk memberi contoh"
        },
        penjelasan: "だから menyambung alasan dengan kesimpulan atau tindakan pembicara. Polanya: alasan → だから → tindakan.",
        kata: [{ k: "誕生日", b: "たんじょうび", a: "ulang tahun" }, { k: "だから", b: "だから", a: "karena itu" }]
      },
      {
        id: 1803, tipe: "pilih",
        teks: "A：あした テストが ありますね。\nB：ええ。【　】、もう べんきょうしましたか。",
        tts: "あした テストが ありますね。ええ。ところで、もう べんきょうしましたか。",
        romaji: "Ashita tesuto ga arimasu ne. Ee. Tokoro de, mou benkyou shimashita ka.",
        arti: "A: Besok ada ujian, ya. B: Iya. Ngomong-ngomong, kamu sudah belajar?",
        opsi: ["ところで", "だから", "しかし", "つまり"],
        benar: "ところで",
        opsiArti: {
          "ところで": "ngomong-ngomong — benar, mengalihkan topik",
          "だから": "karena itu — bukan sebab-akibat",
          "しかし": "namun — tidak ada pertentangan",
          "つまり": "yaitu — tidak merangkum apa pun"
        },
        penjelasan: "ところで dipakai untuk berpindah topik atau menanyakan hal lain dalam percakapan. Tidak menyatakan sebab, akibat, atau pertentangan.",
        kata: [{ k: "ところで", b: "ところで", a: "ngomong-ngomong" }, { k: "勉強", b: "べんきょう", a: "belajar" }]
      },
      {
        id: 1804, tipe: "pilih",
        teks: "日本には おいしい たべものが たくさん あります。【　】、すしや てんぷらが ゆうめいです。",
        tts: "にほんには おいしい たべものが たくさん あります。たとえば、すしや てんぷらが ゆうめいです。",
        romaji: "Nihon ni wa oishii tabemono ga takusan arimasu. Tatoeba, sushi ya tenpura ga yuumei desu.",
        arti: "Di Jepang banyak makanan enak. Misalnya, sushi dan tempura terkenal.",
        opsi: ["たとえば", "それで", "でも", "ところで"],
        benar: "たとえば",
        opsiArti: {
          "たとえば": "misalnya — benar, memberi contoh dari pernyataan sebelumnya",
          "それで": "oleh karena itu — bukan akibat",
          "でも": "tetapi — tidak ada pertentangan",
          "ところで": "ngomong-ngomong — dipakai untuk mengganti topik, bukan memberi contoh"
        },
        penjelasan: "たとえば dipakai saat menyebut contoh dari hal yang baru saja disebut. また menambah informasi baru yang setara, bukan contoh.",
        kata: [{ k: "例えば", b: "たとえば", a: "misalnya" }, { k: "天ぷら", b: "てんぷら", a: "tempura" }]
      },
      {
        id: 1805, tipe: "pilih",
        teks: "この みせの ケーキは おいしいです。【　】、ねだんも やすいです。",
        tts: "この みせの ケーキは おいしいです。また、ねだんも やすいです。",
        romaji: "Kono mise no keeki wa oishii desu. Mata, nedan mo yasui desu.",
        arti: "Kue toko ini enak. Selain itu, harganya juga murah.",
        opsi: ["また", "しかし", "だから", "つまり"],
        benar: "また",
        opsiArti: {
          "また": "selain itu — benar, menambah hal yang searah",
          "しかし": "namun — akan benar kalau isinya berlawanan",
          "だから": "karena itu — bukan sebab-akibat",
          "つまり": "yaitu — tidak merangkum"
        },
        penjelasan: "また menambahkan informasi yang searah: enak, dan juga murah. Perhatikan も pada ねだんも, yang memperkuat hubungan penambahan.",
        kata: [{ k: "値段", b: "ねだん", a: "harga" }, { k: "又", b: "また", a: "selain itu" }]
      },
      {
        id: 1806, tipe: "pilih",
        teks: "でんしゃが 30分 おくれました。【　】、かいぎに まにあいませんでした。",
        tts: "でんしゃが さんじゅっぷん おくれました。それで、かいぎに まにあいませんでした。",
        romaji: "Densha ga sanjuppun okuremashita. Sore de, kaigi ni maniaimasen deshita.",
        arti: "Kereta terlambat 30 menit. Akibatnya, saya tidak sempat ke rapat.",
        opsi: ["それで", "でも", "ところで", "たとえば"],
        benar: "それで",
        opsiArti: {
          "それで": "akibatnya/oleh karena itu — benar, akibat alami dari kejadian sebelumnya",
          "でも": "tetapi — tidak ada pertentangan",
          "ところで": "ngomong-ngomong — bukan untuk akibat",
          "たとえば": "misalnya — bukan contoh"
        },
        penjelasan: "それで menyatakan akibat yang wajar dari kejadian sebelumnya. Bedanya dengan だから: だから lebih menekankan penilaian pembicara, それで menekankan rangkaian kejadian.",
        kata: [{ k: "遅れる", b: "おくれる", a: "terlambat" }, { k: "会議", b: "かいぎ", a: "rapat" }]
      },
      {
        id: 1807, tipe: "pilih",
        teks: "この アパートは えきから ちかくて べんりです。【　】、よるは とても うるさいです。",
        tts: "この アパートは えきから ちかくて べんりです。しかし、よるは とても うるさいです。",
        romaji: "Kono apaato wa eki kara chikakute benri desu. Shikashi, yoru wa totemo urusai desu.",
        arti: "Apartemen ini dekat stasiun dan praktis. Namun, malamnya sangat berisik.",
        opsi: ["しかし", "ところで", "だから", "つまり"],
        benar: "しかし",
        opsiArti: {
          "しかし": "namun — benar, kelebihan diikuti kekurangan",
          "ところで": "ngomong-ngomong — dipakai untuk mengganti topik",
          "だから": "karena itu — bukan akibat",
          "つまり": "yaitu — tidak merangkum"
        },
        penjelasan: "しかし menyatakan pertentangan dalam bahasa tulis atau formal. Dalam percakapan, でも lebih sering dipakai untuk makna yang sama.",
        kata: [{ k: "便利", b: "べんり", a: "praktis" }, { k: "うるさい", b: "うるさい", a: "berisik" }]
      },
      {
        id: 1808, tipe: "pilih",
        teks: "この でんしゃは とちゅうの えきに とまりません。【　】、つぎは 終点です。",
        tts: "この でんしゃは とちゅうの えきに とまりません。つまり、つぎは しゅうてんです。",
        romaji: "Kono densha wa tochuu no eki ni tomarimasen. Tsumari, tsugi wa shuuten desu.",
        arti: "Kereta ini tidak berhenti di stasiun antara. Dengan kata lain, berikutnya adalah stasiun terakhir.",
        opsi: ["つまり", "たとえば", "でも", "それで"],
        benar: "つまり",
        opsiArti: {
          "つまり": "dengan kata lain — benar, mengulang dengan cara lain",
          "たとえば": "misalnya — bukan contoh",
          "でも": "tetapi — tidak ada pertentangan",
          "それで": "akibatnya — bukan penjelasan ulang"
        },
        penjelasan: "つまり dipakai untuk mengatakan hal yang sama dengan cara lain, atau menyimpulkan: A だから B, yaitu ....",
        kata: [{ k: "途中", b: "とちゅう", a: "di tengah perjalanan" }, { k: "終点", b: "しゅうてん", a: "stasiun terakhir" }]
      },
      {
        id: 1809, tipe: "pilih",
        teks: "あさ おきて、かおを あらいました。【　】、あさごはんを たべました。",
        tts: "あさ おきて、かおを あらいました。そして、あさごはんを たべました。",
        romaji: "Asa okite, kao o araimashita. Soshite, asagohan o tabemashita.",
        arti: "Pagi saya bangun lalu mencuci muka. Setelah itu, saya sarapan.",
        opsi: ["そして", "しかし", "だから", "つまり"],
        benar: "そして",
        opsiArti: {
          "そして": "lalu/dan — benar, melanjutkan urutan kegiatan",
          "しかし": "namun — tidak ada pertentangan",
          "だから": "karena itu — bukan sebab-akibat",
          "つまり": "yaitu — tidak merangkum"
        },
        penjelasan: "そして menyambung kegiatan yang berurutan atau menambahkan hal searah. Untuk urutan waktu yang lebih tegas, dipakai それから.",
        kata: [{ k: "顔", b: "かお", a: "wajah" }, { k: "洗う", b: "あらう", a: "mencuci" }]
      },
      {
        id: 1810, tipe: "pilih",
        teks: "わたしは この パンやが すきです。【　】、パンが とても おいしいからです。",
        tts: "わたしは この パンやが すきです。なぜなら、パンが とても おいしいからです。",
        romaji: "Watashi wa kono pan-ya ga suki desu. Nazenara, pan ga totemo oishii kara desu.",
        arti: "Saya suka toko roti ini. Alasannya, rotinya sangat enak.",
        opsi: ["なぜなら", "ところで", "また", "そして"],
        benar: "なぜなら",
        opsiArti: {
          "なぜなら": "alasannya — benar, diikuti からです di akhir",
          "ところで": "ngomong-ngomong — bukan alasan",
          "また": "selain itu — bukan alasan",
          "そして": "lalu — bukan alasan"
        },
        penjelasan: "なぜなら selalu berpasangan dengan 〜からです di akhir kalimat. Pola ini menyatakan alasan secara eksplisit, berbeda dengan だから yang menyatakan akibat.",
        kata: [{ k: "何故なら", b: "なぜなら", a: "alasannya" }, { k: "パン屋", b: "パンや", a: "toko roti" }]
      },
      {
        id: 1811, tipe: "pilih",
        teks: "エレベーターの ボタンを おしました。【　】、ドアが あきました。",
        tts: "エレベーターの ボタンを おしました。すると、ドアが あきました。",
        romaji: "Erebeeetaa no botan o oshimashita. Suruto, doa ga akimashita.",
        arti: "Saya menekan tombol lift. Ternyata pintunya terbuka.",
        opsi: ["すると", "だから", "でも", "たとえば"],
        benar: "すると",
        opsiArti: {
          "すると": "ternyata/lalu — benar, kejadian yang langsung menyusul",
          "だから": "karena itu — menyatakan akibat yang disimpulkan pembicara",
          "でも": "tetapi — tidak ada pertentangan",
          "たとえば": "misalnya — bukan contoh"
        },
        penjelasan: "すると menyambung tindakan dengan kejadian yang langsung terjadi setelahnya, sering dengan nuansa 'ternyata'. Berbeda dengan だから yang berupa kesimpulan.",
        kata: [{ k: "押す", b: "おす", a: "menekan" }, { k: "ドア", b: "ドア", a: "pintu" }]
      },
      {
        id: 1812, tipe: "pilih",
        teks: "コーヒーに しますか。【　】、こうちゃに しますか。",
        tts: "コーヒーに しますか。それとも、こうちゃに しますか。",
        romaji: "Koohii ni shimasu ka. Soretomo, koucha ni shimasu ka.",
        arti: "Mau kopi? Atau mau teh?",
        opsi: ["それとも", "そして", "だから", "しかし"],
        benar: "それとも",
        opsiArti: {
          "それとも": "atau — benar, menawarkan pilihan dalam pertanyaan",
          "そして": "lalu — menyambung hal searah, bukan pilihan",
          "だから": "karena itu — bukan pilihan",
          "しかし": "namun — bukan pilihan"
        },
        penjelasan: "それとも dipakai dalam kalimat tanya untuk menawarkan pilihan: A ですか。それとも B ですか. Untuk pilihan dalam kalimat berita dipakai または.",
        kata: [{ k: "それとも", b: "それとも", a: "atau (dalam pertanyaan)" }, { k: "紅茶", b: "こうちゃ", a: "teh" }]
      }
    ]
  }
];
