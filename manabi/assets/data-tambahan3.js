/* 学び — Paket soal tambahan 3 (tangga 11–14). */

const TAMBAHAN_3 = {

  /* ================= 11. 動詞の形 ================= */
  "doushi": [
    {
      id: 1113, tipe: "pilih",
      teks: "まいばん 11時に <u>（　）</u> ように して います。",
      tts: "まいばん じゅういちじに ねる ように して います。",
      romaji: "Maiban juuichi-ji ni neru you ni shite imasu.",
      arti: "Saya berusaha tidur jam 11 setiap malam.",
      opsi: ["ねる", "ねて", "ねた", "ねます"],
      benar: "ねる",
      opsiArti: {
        "ねる": "bentuk kamus — benar untuk 〜ように して います",
        "ねて": "bentuk て — tidak cocok dengan ように",
        "ねた": "bentuk lampau — tidak cocok untuk kebiasaan",
        "ねます": "bentuk sopan — tidak dipakai sebelum ように"
      },
      penjelasan: "〜ように して います = berusaha/berkebiasaan melakukan ~. Kata kerja sebelum ように memakai bentuk kamus (bukan bentuk sopan).",
      kata: [{ k: "寝る", b: "ねる", a: "tidur" }, { k: "習慣", b: "しゅうかん", a: "kebiasaan" }]
    },
    {
      id: 1114, tipe: "pilih",
      teks: "この ボタンを <u>（　）</u> ドアが あきます。",
      tts: "この ボタンを おすと ドアが あきます。",
      romaji: "Kono botan o osu to doa ga akimasu.",
      arti: "Kalau menekan tombol ini, pintunya terbuka.",
      opsi: ["おすと", "おして", "おしたら", "おしながら"],
      benar: "おすと",
      opsiArti: {
        "おすと": "kalau menekan, maka… — benar untuk hasil otomatis",
        "おして": "menekan lalu… — menyambung tindakan berurutan",
        "おしたら": "kalau menekan — lebih menekankan syarat/percakapan",
        "おしながら": "sambil menekan — bersamaan"
      },
      penjelasan: "〜と menyatakan hasil yang otomatis/pasti: 押すと 開く. Untuk mesin dan aturan alam, 〜と paling tepat. 〜たら lebih menekankan syarat dalam percakapan.",
      kata: [{ k: "押す", b: "おす", a: "menekan" }, { k: "自動", b: "じどう", a: "otomatis" }]
    },
    {
      id: 1115, tipe: "pilih",
      teks: "先生に しゅくだいを <u>（　）</u> もらいました。",
      tts: "せんせいに しゅくだいを みて もらいました。",
      romaji: "Sensei ni shukudai o mite moraimashita.",
      arti: "Saya meminta guru memeriksa PR saya.",
      opsi: ["みて", "みる", "みた", "みます"],
      benar: "みて",
      opsiArti: {
        "みて": "bentuk て — benar untuk 〜て もらう",
        "みる": "bentuk kamus — tidak cocok dengan もらう",
        "みた": "bentuk lampau — tidak cocok",
        "みます": "bentuk sopan — tidak cocok sebelum もらう"
      },
      penjelasan: "〜て もらう = menerima jasa/kebaikan dari orang lain. Pola: [pemberi] に [benda] を 〜て もらう. Karena guru yang melakukan, dipakai に.",
      kata: [{ k: "見てもらう", b: "みてもらう", a: "meminta diperiksa" }, { k: "先生", b: "せんせい", a: "guru" }]
    },
    {
      id: 1116, tipe: "pilih",
      teks: "つぎの バスが <u>（　）</u> まで、ここで 待ちます。",
      tts: "つぎの バスが くるまで、ここで まちます。",
      romaji: "Tsugi no basu ga kuru made, koko de machimasu.",
      arti: "Saya menunggu di sini sampai bus berikutnya datang.",
      opsi: ["くる", "きて", "きた", "きます"],
      benar: "くる",
      opsiArti: {
        "くる": "bentuk kamus — benar untuk 〜まで",
        "きて": "bentuk て — tidak cocok",
        "きた": "bentuk lampau — peristiwanya belum terjadi",
        "きます": "bentuk sopan — tidak dipakai di tengah kalimat begini"
      },
      penjelasan: "〜まで = sampai (kejadian itu terjadi). Kata kerja sebelum まで memakai bentuk kamus. Bandingkan 〜までに = paling lambat (batas satu tindakan).",
      kata: [{ k: "来る", b: "くる", a: "datang" }, { k: "待つ", b: "まつ", a: "menunggu" }]
    }
  ],

  /* ================= 12. 反対語 ================= */
  "hantaigo": [
    {
      id: 1216, tipe: "pilih",
      teks: "この スープは <u>あつい</u>です。",
      tts: "この スープは あついです。",
      romaji: "Kono suupu wa atsui desu.",
      arti: "Sup ini panas. — pilih lawan katanya.",
      opsi: ["つめたい", "さむい", "あまい", "からい"],
      benar: "つめたい",
      opsiArti: {
        "つめたい": "dingin (冷たい) — benar untuk benda/sentuhan",
        "さむい": "dingin (寒い) — untuk udara/cuaca",
        "あまい": "manis (甘い)",
        "からい": "pedas (辛い)"
      },
      penjelasan: "熱い (panas untuk benda) ↔ 冷たい (dingin untuk benda). Untuk cuaca dipakai 暑い ↔ 寒い. Jangan tertukar 冷たい dan 寒い.",
      kata: [{ k: "熱い", b: "あつい", a: "panas (benda)" }, { k: "冷たい", b: "つめたい", a: "dingin (benda)" }]
    },
    {
      id: 1217, tipe: "pilih",
      teks: "この まちは <u>にぎやか</u>です。",
      tts: "この まちは にぎやかです。",
      romaji: "Kono machi wa nigiyaka desu.",
      arti: "Kota ini ramai. — pilih lawan katanya.",
      opsi: ["しずか", "きれい", "ゆうめい", "べんり"],
      benar: "しずか",
      opsiArti: {
        "しずか": "tenang/sepi (静か) — benar",
        "きれい": "bersih/indah (きれい)",
        "ゆうめい": "terkenal (有名)",
        "べんり": "praktis (便利)"
      },
      penjelasan: "にぎやか (ramai) ↔ 静か (tenang). Keduanya kata sifat な, jadi disambung dengan で: にぎやかで たのしい まち.",
      kata: [{ k: "賑やか", b: "にぎやか", a: "ramai" }, { k: "静か", b: "しずか", a: "tenang" }]
    },
    {
      id: 1218, tipe: "pilih",
      teks: "この テストは <u>かんたん</u>でした。",
      tts: "この テストは かんたんでした。",
      romaji: "Kono tesuto wa kantan deshita.",
      arti: "Tes ini mudah. — pilih lawan katanya.",
      opsi: ["むずかしかった", "やさしかった", "おもかった", "ながかった"],
      benar: "むずかしかった",
      opsiArti: {
        "むずかしかった": "sulit (lampau) — benar, bentuk waktu harus sama",
        "やさしかった": "mudah/lembut (lampau) — searti, bukan lawan",
        "おもかった": "berat (lampau)",
        "ながかった": "panjang (lampau)"
      },
      penjelasan: "簡単 (mudah) ↔ 難しい (sulit). Perhatikan bentuk waktu: kalimat でした (lampau), jadi lawannya juga harus bentuk lampau むずかしかったです.",
      kata: [{ k: "簡単", b: "かんたん", a: "mudah" }, { k: "難しい", b: "むずかしい", a: "sulit" }]
    },
    {
      id: 1219, tipe: "pilih",
      teks: "でんしゃの 中は <u>すいて</u> います。",
      tts: "でんしゃの なかは すいて います。",
      romaji: "Densha no naka wa suite imasu.",
      arti: "Di dalam kereta sepi (tidak penuh). — pilih lawan katanya.",
      opsi: ["こんで います", "あいて います", "とまって います", "うごいて います"],
      benar: "こんで います",
      opsiArti: {
        "こんで います": "penuh/sesak (混んで います) — benar",
        "あいて います": "terbuka (空いて います) — mirip tapi beda kanji dengan すいて",
        "とまって います": "berhenti",
        "うごいて います": "bergerak"
      },
      penjelasan: "空いて いる (すいて いる, kosong/lapang) ↔ 混んで いる (こんで いる, penuh). Dua kata ini memakai kanji berbeda: 空 (kosong) dan 混 (tercampur).",
      kata: [{ k: "空く", b: "すく", a: "menjadi lapang" }, { k: "混む", b: "こむ", a: "menjadi penuh" }]
    }
  ],

  /* ================= 13. 助数詞 ================= */
  "josuushi": [
    {
      id: 1313, tipe: "pilih",
      teks: "この へやに いすが 四<u>（　）</u> あります。",
      tts: "この へやに いすが よっつ あります。",
      romaji: "Kono heya ni isu ga yottsu arimasu.",
      arti: "Di kamar ini ada empat kursi.",
      opsi: ["よっつ", "よんほん", "よんまい", "よんさつ"],
      benar: "よっつ",
      opsiArti: {
        "よっつ": "hitungan Jepang asli 四つ — benar dan lazim untuk kursi",
        "よんほん": "empat batang — untuk benda panjang",
        "よんまい": "empat lembar — untuk benda tipis",
        "よんさつ": "empat buku"
      },
      penjelasan: "Kursi bisa dihitung dengan 〜脚 (きゃく) untuk perabot, tetapi dalam percakapan sehari-hari bentuk Jepang asli 一つ・二つ・三つ・四つ (よっつ) paling sering dipakai untuk benda campuran.",
      kata: [{ k: "椅子", b: "いす", a: "kursi" }, { k: "四つ", b: "よっつ", a: "empat (hitungan asli)" }]
    },
    {
      id: 1314, tipe: "pilih",
      teks: "えきで 電車を 二<u>（　）</u> 見ました。",
      tts: "えきで でんしゃを にだい みました。",
      romaji: "Eki de densha o nidai mimashita.",
      arti: "Di stasiun saya melihat dua kereta.",
      opsi: ["だい", "ひき", "まい", "こ"],
      benar: "だい",
      opsiArti: {
        "だい": "〜台 — untuk mesin dan kendaraan: mobil, kereta",
        "ひき": "〜匹 — untuk hewan kecil",
        "まい": "〜枚 — untuk benda tipis",
        "こ": "〜個 — untuk benda kecil padat"
      },
      penjelasan: "〜台 (だい) dipakai untuk kendaraan dan mesin: 車, 電車, 自転車, パソコン, テレビ. 二台 dibaca にだい, 一台 いちだい.",
      kata: [{ k: "台", b: "だい", a: "hitungan kendaraan/mesin" }, { k: "電車", b: "でんしゃ", a: "kereta" }]
    },
    {
      id: 1315, tipe: "pilih",
      teks: "この アパートの 三<u>（　）</u>に 住んで います。",
      tts: "この アパートの さんがいに すんで います。",
      romaji: "Kono apaato no san-gai ni sunde imasu.",
      arti: "Saya tinggal di lantai 3 apartemen ini.",
      opsi: ["がい", "かい", "まい", "ほん"],
      benar: "がい",
      opsiArti: {
        "がい": "〜階 — benar, tetapi perhatikan perubahan bunyi setelah 三",
        "かい": "bentuk dasar 〜階 — berubah menjadi がい setelah 三",
        "まい": "〜枚 — untuk benda tipis",
        "ほん": "〜本 — untuk benda panjang"
      },
      penjelasan: "〜階 dibaca かい, tetapi setelah 三 menjadi さんがい (rendaku). Contoh: 一階 いっかい, 二階 にかい, 三階 さんがい, 何階 なんがい.",
      kata: [{ k: "階", b: "かい", a: "lantai" }, { k: "住む", b: "すむ", a: "tinggal" }]
    },
    {
      id: 1316, tipe: "pilih",
      teks: "コーヒーを 三<u>（　）</u> ください。",
      tts: "コーヒーを さんばい ください。",
      romaji: "Koohii o sanbai kudasai.",
      arti: "Tolong tiga cangkir kopi.",
      opsi: ["はい", "ばい", "こ", "まい"],
      benar: "ばい",
      opsiArti: {
        "はい": "〜杯 — bentuk dasar, berubah menjadi ばい setelah 三",
        "ばい": "〜杯 — benar, 三杯 dibaca さんばい",
        "こ": "〜個 — untuk benda padat",
        "まい": "〜枚 — untuk benda tipis"
      },
      penjelasan: "〜杯 (はい) untuk minuman dalam cangkir/gelas: 一杯 いっぱい, 二杯 にはい, 三杯 さんばい. Perhatikan 一杯 juga berarti 'penuh'.",
      kata: [{ k: "杯", b: "はい", a: "hitungan cangkir/gelas" }, { k: "注文", b: "ちゅうもん", a: "pesanan" }]
    }
  ],

  /* ================= 14. 自動詞・他動詞 ================= */
  "jita": [
    {
      id: 1413, tipe: "pilih",
      teks: "でんしゃが えきに <u>（　）</u>。",
      tts: "でんしゃが えきに つきました。",
      romaji: "Densha ga eki ni tsukimashita.",
      arti: "Kereta tiba di stasiun.",
      opsi: ["つきました", "つけました", "とどけました", "だしました"],
      benar: "つきました",
      opsiArti: {
        "つきました": "着きました — intransitif (tiba), benar dengan が",
        "つけました": "点けました/付けました — transitif, arti berbeda",
        "とどけました": "届けました — mengantarkan, butuh を",
        "だしました": "出しました — mengeluarkan, butuh を"
      },
      penjelasan: "着く (つく) = tiba, intransitif, memakai が. 着ける (つける) = menempelkan/menyalakan. 届ける = mengantarkan (transitif).",
      kata: [{ k: "着く", b: "つく", a: "tiba" }, { k: "駅", b: "えき", a: "stasiun" }]
    },
    {
      id: 1414, tipe: "pilih",
      teks: "おさらが われて、かけらが ゆかに <u>（　）</u> いました。",
      tts: "おさらが われて、かけらが ゆかに ちって いました。",
      romaji: "Osara ga warete, kakera ga yuka ni chitte imashita.",
      arti: "Piring pecah dan pecahannya berserakan di lantai.",
      opsi: ["ちって", "ちらして", "わって", "こわして"],
      benar: "ちって",
      opsiArti: {
        "ちって": "散って — intransitif (berserakan), benar",
        "ちらして": "散らして — transitif (menyebabkan berserakan), butuh を",
        "わって": "割って — transitif (memecahkan), butuh を",
        "こわして": "壊して — transitif (merusak), butuh を"
      },
      penjelasan: "散る (ちる) = berserakan sendiri (intransitif) → 散って いる. Padanan transitifnya 散らす (ちらす). Karena subjeknya おさらが (bukan pelaku), dipakai bentuk intransitif.",
      kata: [{ k: "散る", b: "ちる", a: "berserakan" }, { k: "割れる", b: "われる", a: "pecah" }]
    },
    {
      id: 1415, tipe: "pilih",
      teks: "わたしは でんきを <u>（　）</u>。",
      tts: "わたしは でんきを つけます。",
      romaji: "Watashi wa denki o tsukemasu.",
      arti: "Saya menyalakan lampu.",
      opsi: ["つけます", "つきます", "きえます", "けします"],
      benar: "つけます",
      opsiArti: {
        "つけます": "点けます — transitif (menyalakan), benar dengan を",
        "つきます": "点きます — intransitif (menyala sendiri)",
        "きえます": "消えます — intransitif (padam)",
        "けします": "消します — transitif (mematikan)"
      },
      penjelasan: "Pasangan: 点く (menyala) ↔ 点ける (menyalakan); 消える (padam) ↔ 消す (mematikan). Kalimat memakai を, jadi harus transitif つけます.",
      kata: [{ k: "点ける", b: "つける", a: "menyalakan" }, { k: "消す", b: "けす", a: "mematikan" }]
    },
    {
      id: 1416, tipe: "pilih",
      teks: "この はこは おもくて、<u>（　）</u> いません。",
      tts: "この はこは おもくて、うごいて いません。",
      romaji: "Kono hako wa omokute, ugoite imasen.",
      arti: "Kotak ini berat dan tidak bergerak.",
      opsi: ["うごいて", "うごかして", "はこんで", "おとして"],
      benar: "うごいて",
      opsiArti: {
        "うごいて": "動いて — intransitif (bergerak sendiri), benar",
        "うごかして": "動かして — transitif (menggerakkan), butuh を",
        "はこんで": "運んで — mengangkut, butuh を",
        "おとして": "落として — menjatuhkan, butuh を"
      },
      penjelasan: "動く (bergerak sendiri) ↔ 動かす (menggerakkan). Karena subjeknya この はこ dan tidak ada を, dipakai bentuk intransitif 動いて.",
      kata: [{ k: "動く", b: "うごく", a: "bergerak" }, { k: "動かす", b: "うごかす", a: "menggerakkan" }]
    }
  ]
};
