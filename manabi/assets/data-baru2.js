/* 学び — Tangga baru (paket 6)
   23. 副詞 — adverbia
   Semua soal orisinal, level N4.5. */

const STAGES_BARU_2 = [
  {
    kode: "fukushi",
    nama: "副詞",
    judul: "Adverbia",
    ikon: "副",
    ket: "Pilih adverbia yang tepat: selalu, sering, jarang, belum, mungkin, dan sebagainya.",
    soal: [
      {
        id: 2301, tipe: "pilih",
        teks: "わたしは 毎朝 <u>（　）</u> コーヒーを 飲みます。",
        tts: "わたしは まいあさ いつも コーヒーを のみます。",
        romaji: "Watashi wa maiasa itsumo koohii o nomimasu.",
        arti: "Saya selalu minum kopi setiap pagi.",
        opsi: ["いつも", "ぜんぜん", "まだ", "あまり"],
        benar: "いつも",
        opsiArti: {
          "いつも": "selalu — benar, kebiasaan yang tidak berubah",
          "ぜんぜん": "sama sekali — harus dengan bentuk negatif",
          "まだ": "masih/belum — bukan 'selalu'",
          "あまり": "tidak begitu — harus dengan bentuk negatif"
        },
        penjelasan: "いつも = selalu, untuk kebiasaan yang berulang. ぜんぜん dan あまり hanya dipakai dengan kata kerja negatif: ぜんぜん 飲みません.",
        kata: [{ k: "毎朝", b: "まいあさ", a: "setiap pagi" }, { k: "飲む", b: "のむ", a: "minum" }]
      },
      {
        id: 2302, tipe: "pilih",
        teks: "日曜日は <u>（　）</u> えいがを 見ます。",
        tts: "にちようびは よく えいがを みます。",
        romaji: "Nichiyoubi wa yoku eiga o mimasu.",
        arti: "Hari Minggu saya sering menonton film.",
        opsi: ["よく", "めったに", "ぜんぜん", "もう"],
        benar: "よく",
        opsiArti: {
          "よく": "sering — benar, frekuensi yang tinggi",
          "めったに": "jarang — harus dengan bentuk negatif",
          "ぜんぜん": "sama sekali — harus dengan bentuk negatif",
          "もう": "sudah — menyatakan waktu, bukan frekuensi"
        },
        penjelasan: "よく = sering. めったに dan ぜんぜん butuh bentuk negatif: めったに 見ません = jarang menonton.",
        kata: [{ k: "日曜日", b: "にちようび", a: "hari Minggu" }, { k: "映画", b: "えいが", a: "film" }]
      },
      {
        id: 2303, tipe: "pilih",
        teks: "父とは <u>（　）</u> 会いません。",
        tts: "ちちとは めったに あいません。",
        romaji: "Chichi to wa mettani aimasen.",
        arti: "Saya jarang bertemu ayah.",
        opsi: ["めったに", "よく", "いつも", "ぜひ"],
        benar: "めったに",
        opsiArti: {
          "めったに": "jarang — benar, berpasangan dengan 会いません",
          "よく": "sering — kebalikannya",
          "いつも": "selalu — kebalikannya",
          "ぜひ": "silakan/sungguh — dipakai untuk ajakan"
        },
        penjelasan: "めったに + bentuk negatif = jarang. Bandingkan よく 会います (sering bertemu) dan めったに 会いません (jarang bertemu).",
        kata: [{ k: "父", b: "ちち", a: "ayah" }, { k: "会う", b: "あう", a: "bertemu" }]
      },
      {
        id: 2304, tipe: "pilih",
        teks: "この へやは <u>（　）</u> ひろくないです。",
        tts: "この へやは あまり ひろくないです。",
        romaji: "Kono heya wa amari hirokunai desu.",
        arti: "Kamar ini tidak begitu luas.",
        opsi: ["あまり", "とても", "たいへん", "よく"],
        benar: "あまり",
        opsiArti: {
          "あまり": "tidak begitu — benar, berpasangan dengan bentuk negatif",
          "とても": "sangat — hanya untuk kalimat positif",
          "たいへん": "sangat — hanya untuk kalimat positif",
          "よく": "sering/baik — tidak menyatakan tingkat"
        },
        penjelasan: "あまり + bentuk negatif = tidak begitu. とても dan たいへん dipakai pada kalimat positif: とても ひろいです.",
        kata: [{ k: "部屋", b: "へや", a: "kamar" }, { k: "広い", b: "ひろい", a: "luas" }]
      },
      {
        id: 2305, tipe: "pilih",
        teks: "朝から 夜まで <u>（　）</u> 雨が ふって いました。",
        tts: "あさから よるまで ずっと あめが ふって いました。",
        romaji: "Asa kara yoru made zutto ame ga futte imashita.",
        arti: "Dari pagi sampai malam hujan terus turun.",
        opsi: ["ずっと", "すぐ", "もう", "まだ"],
        benar: "ずっと",
        opsiArti: {
          "ずっと": "terus-menerus — benar, tanpa berhenti",
          "すぐ": "segera — menyatakan cepatnya waktu",
          "もう": "sudah — menyatakan waktu selesai",
          "まだ": "masih — menyatakan belum berubah"
        },
        penjelasan: "ずっと = terus-menerus. 朝から 夜まで menegaskan lamanya, jadi ずっと yang paling cocok.",
        kata: [{ k: "朝", b: "あさ", a: "pagi" }, { k: "夜", b: "よる", a: "malam" }]
      },
      {
        id: 2306, tipe: "pilih",
        teks: "「<u>（　）</u> しゅくだいが 終わりましたか。」「いいえ、まだです。」",
        tts: "もう しゅくだいが おわりましたか。いいえ、まだです。",
        romaji: "Mou shukudai ga owarimashita ka. Iie, mada desu.",
        arti: "“PR-nya sudah selesai?” “Belum.”",
        opsi: ["もう", "まだ", "すぐ", "たぶん"],
        benar: "もう",
        opsiArti: {
          "もう": "sudah — benar, menanyakan apakah sudah terjadi",
          "まだ": "belum — jawabannya sendiri sudah memakai まだ",
          "すぐ": "segera — tidak dipakai untuk menanyakan hasil",
          "たぶん": "mungkin — bukan pertanyaan waktu"
        },
        penjelasan: "もう dipakai untuk menanyakan apakah sesuatu sudah terjadi. Jawaban まだです (belum) berpasangan dengan もう pada pertanyaan.",
        kata: [{ k: "宿題", b: "しゅくだい", a: "PR" }, { k: "終わる", b: "おわる", a: "selesai" }]
      },
      {
        id: 2307, tipe: "pilih",
        teks: "わたしは 日本語が <u>（　）</u> じょうずでは ありません。",
        tts: "わたしは にほんごが まだ じょうずでは ありません。",
        romaji: "Watashi wa nihongo ga mada jouzu de wa arimasen.",
        arti: "Saya belum mahir bahasa Jepang.",
        opsi: ["まだ", "もう", "いつも", "きっと"],
        benar: "まだ",
        opsiArti: {
          "まだ": "belum — benar, berpasangan dengan bentuk negatif",
          "もう": "sudah — berlawanan dengan negatif di sini",
          "いつも": "selalu — bukan soal waktu belajar",
          "きっと": "pasti — menyatakan keyakinan"
        },
        penjelasan: "まだ + bentuk negatif = belum. Sebaliknya もう + bentuk afirmatif = sudah: もう じょうずです.",
        kata: [{ k: "上手", b: "じょうず", a: "mahir" }, { k: "日本語", b: "にほんご", a: "bahasa Jepang" }]
      },
      {
        id: 2308, tipe: "pilih",
        teks: "あしたは <u>（　）</u> 雨が ふるでしょう。",
        tts: "あしたは たぶん あめが ふるでしょう。",
        romaji: "Ashita wa tabun ame ga furu deshou.",
        arti: "Besok mungkin akan hujan.",
        opsi: ["たぶん", "ぜったいに", "ぜひ", "いつも"],
        benar: "たぶん",
        opsiArti: {
          "たぶん": "mungkin — benar, berpasangan dengan でしょう",
          "ぜったいに": "pasti — terlalu kuat untuk でしょう",
          "ぜひ": "silakan — dipakai untuk ajakan",
          "いつも": "selalu — bukan perkiraan"
        },
        penjelasan: "たぶん (mungkin) sering berpasangan dengan でしょう. ぜったいに terlalu pasti, jadi tidak cocok dengan でしょう.",
        kata: [{ k: "明日", b: "あした", a: "besok" }, { k: "降る", b: "ふる", a: "turun (hujan)" }]
      },
      {
        id: 2309, tipe: "pilih",
        teks: "この 本は <u>（　）</u> おもしろいです。ぜひ 読んで ください。",
        tts: "この ほんは とても おもしろいです。ぜひ よんで ください。",
        romaji: "Kono hon wa totemo omoshiroi desu. Zehi yonde kudasai.",
        arti: "Buku ini sangat menarik. Silakan baca.",
        opsi: ["とても", "あまり", "ぜんぜん", "めったに"],
        benar: "とても",
        opsiArti: {
          "とても": "sangat — benar untuk kalimat positif",
          "あまり": "tidak begitu — harus dengan negatif",
          "ぜんぜん": "sama sekali — harus dengan negatif",
          "めったに": "jarang — harus dengan negatif"
        },
        penjelasan: "とても = sangat, dipakai pada kalimat positif. Tiga pilihan lain hanya muncul bersama bentuk negatif.",
        kata: [{ k: "本", b: "ほん", a: "buku" }, { k: "面白い", b: "おもしろい", a: "menarik" }]
      },
      {
        id: 2310, tipe: "pilih",
        teks: "日本語は <u>（　）</u> むずかしく なって きました。",
        tts: "にほんごは だんだん むずかしく なって きました。",
        romaji: "Nihongo wa dandan muzukashiku natte kimashita.",
        arti: "Bahasa Jepang berangsur-angsur menjadi sulit.",
        opsi: ["だんだん", "いきなり", "ぜんぜん", "けっして"],
        benar: "だんだん",
        opsiArti: {
          "だんだん": "berangsur-angsur — benar, perubahan bertahap",
          "いきなり": "tiba-tiba — bertentangan dengan proses bertahap",
          "ぜんぜん": "sama sekali — harus dengan negatif",
          "けっして": "tidak akan pernah — harus dengan negatif"
        },
        penjelasan: "だんだん 〜く なって きました = berangsur-angsur menjadi ~. いきなり = tiba-tiba, jadi tidak cocok.",
        kata: [{ k: "難しい", b: "むずかしい", a: "sulit" }, { k: "段々", b: "だんだん", a: "berangsur-angsur" }]
      },
      {
        id: 2311, tipe: "pilih",
        teks: "バスが なかなか <u>（　）</u>。",
        tts: "バスが なかなか きません。",
        romaji: "Basu ga nakanaka kimasen.",
        arti: "Busnya tidak kunjung datang.",
        opsi: ["来ません", "来ます", "来ました", "来るでしょう"],
        benar: "来ません",
        opsiArti: {
          "来ません": "tidak datang — benar, なかなか butuh bentuk negatif",
          "来ます": "datang — positif, tidak cocok",
          "来ました": "sudah datang — berlawanan dengan なかなか",
          "来るでしょう": "mungkin datang — bukan bentuk negatif"
        },
        penjelasan: "なかなか + bentuk negatif = tidak kunjung. なかなか 来ません = busnya lama tidak datang, padahal sudah ditunggu.",
        kata: [{ k: "なかなか", b: "なかなか", a: "tidak kunjung" }, { k: "来る", b: "くる", a: "datang" }]
      },
      {
        id: 2312, tipe: "pilih",
        teks: "テストの 前に <u>（　）</u> 復習して ください。",
        tts: "テストの まえに しっかり ふくしゅうして ください。",
        romaji: "Tesuto no mae ni shikkari fukushuu shite kudasai.",
        arti: "Sebelum ujian, ulangilah pelajaran dengan sungguh-sungguh.",
        opsi: ["しっかり", "そろそろ", "たまに", "めったに"],
        benar: "しっかり",
        opsiArti: {
          "しっかり": "dengan sungguh-sungguh — benar",
          "そろそろ": "sebentar lagi — menyatakan waktu",
          "たまに": "kadang-kadang — frekuensi",
          "めったに": "jarang — harus dengan negatif"
        },
        penjelasan: "しっかり = dengan sungguh-sungguh, rapi, tidak setengah-setengah. Cocok untuk nasihat belajar.",
        kata: [{ k: "復習", b: "ふくしゅう", a: "mengulang pelajaran" }, { k: "試験", b: "しけん", a: "ujian" }]
      },
      {
        id: 2313, tipe: "pilih",
        teks: "しんぱいで、ゆうべは <u>（　）</u> ねむれませんでした。",
        tts: "しんぱいで、ゆうべは ほとんど ねむれませんでした。",
        romaji: "Shinpai de, yuube wa hotondo nemuremasen deshita.",
        arti: "Karena khawatir, tadi malam saya hampir tidak bisa tidur.",
        opsi: ["ほとんど", "たいへん", "とても", "よく"],
        benar: "ほとんど",
        opsiArti: {
          "ほとんど": "hampir — benar, dengan bentuk negatif berarti 'hampir tidak'",
          "たいへん": "sangat — hanya untuk kalimat positif",
          "とても": "sangat — hanya untuk kalimat positif",
          "よく": "sering/baik — tidak cocok dengan negatif ini"
        },
        penjelasan: "ほとんど + negatif = hampir tidak. ほとんど ねむれませんでした = hampir tidak bisa tidur sama sekali.",
        kata: [{ k: "心配", b: "しんぱい", a: "khawatir" }, { k: "眠る", b: "ねむる", a: "tidur" }]
      },
      {
        id: 2314, tipe: "pilih",
        teks: "「<u>（　）</u> しつれいします。」と 言って、へやを 出ました。",
        tts: "そろそろ しつれいします と いって、へやを でました。",
        romaji: "Sorosoro shitsurei shimasu to itte, heya o demashita.",
        arti: "Saya berkata “Saya permisi dulu,” lalu keluar ruangan.",
        opsi: ["そろそろ", "いきなり", "ぜんぜん", "けっして"],
        benar: "そろそろ",
        opsiArti: {
          "そろそろ": "sebentar lagi — benar, sopan untuk mengakhiri kunjungan",
          "いきなり": "tiba-tiba — tidak sopan untuk pamit",
          "ぜんぜん": "sama sekali — harus dengan negatif",
          "けっして": "tidak akan — harus dengan negatif"
        },
        penjelasan: "そろそろ 失礼します = permisi, saya pulang sekarang. そろそろ menandai bahwa waktunya sudah tepat untuk berhenti.",
        kata: [{ k: "失礼します", b: "しつれいします", a: "permisi" }, { k: "部屋", b: "へや", a: "kamar" }]
      },
      {
        id: 2315, tipe: "pilih",
        teks: "この ケーキは <u>（　）</u> おいしいです。もう 一つ ください。",
        tts: "この ケーキは すごく おいしいです。もう ひとつ ください。",
        romaji: "Kono keeki wa sugoku oishii desu. Mou hitotsu kudasai.",
        arti: "Kue ini enak sekali. Tolong satu lagi.",
        opsi: ["すごく", "あまり", "めったに", "ぜんぜん"],
        benar: "すごく",
        opsiArti: {
          "すごく": "sangat — benar, bahasa percakapan sehari-hari",
          "あまり": "tidak begitu — harus dengan negatif",
          "めったに": "jarang — harus dengan negatif",
          "ぜんぜん": "sama sekali — harus dengan negatif"
        },
        penjelasan: "すごく = sangat (percakapan sehari-hari), padanan santai dari とても. Tiga pilihan lain menuntut bentuk negatif.",
        kata: [{ k: "おいしい", b: "おいしい", a: "enak" }, { k: "一つ", b: "ひとつ", a: "satu buah" }]
      },
      {
        id: 2316, tipe: "pilih",
        teks: "毎日 練習して、<u>（　）</u> じょうずに なりました。",
        tts: "まいにち れんしゅうして、ずいぶん じょうずに なりました。",
        romaji: "Mainichi renshuu shite, zuibun jouzu ni narimashita.",
        arti: "Karena berlatih setiap hari, saya menjadi jauh lebih mahir.",
        opsi: ["ずいぶん", "ぜんぜん", "まだ", "めったに"],
        benar: "ずいぶん",
        opsiArti: {
          "ずいぶん": "jauh lebih / cukup banyak — benar, menekankan perubahan besar",
          "ぜんぜん": "sama sekali — harus dengan negatif",
          "まだ": "belum — tidak cocok dengan なりました",
          "めったに": "jarang — harus dengan negatif"
        },
        penjelasan: "ずいぶん 〜く なりました = menjadi jauh lebih ~. Menekankan bahwa perubahannya besar.",
        kata: [{ k: "練習", b: "れんしゅう", a: "latihan" }, { k: "上手", b: "じょうず", a: "mahir" }]
      }
    ]
  }
];
