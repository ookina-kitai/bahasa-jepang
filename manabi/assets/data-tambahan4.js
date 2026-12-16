/* 学び — Paket soal tambahan 4 (tangga 15–18). */

const TAMBAHAN_4 = {

  /* ================= 15. 語彙・使い方 ================= */
  "youhou": [
    {
      id: 1513, tipe: "youhou",
      teks: "かよう（通う）",
      tts: "かよう",
      romaji: "kayou",
      arti: "bolak-balik/berangkat ke tempat yang sama secara rutin — pilih kalimat yang tepat.",
      opsi: [
        "まいあさ 電車で 会社に かよって います。",
        "まいあさ 電車で 会社を かよって います。",
        "まいあさ 電車に 会社を かよって います。",
        "まいあさ 電車を 会社に かよわせます。"
      ],
      benar: "まいあさ 電車で 会社に かよって います。",
      opsiArti: {
        "まいあさ 電車で 会社に かよって います。": "setiap pagi saya bolak-balik ke kantor naik kereta — benar",
        "まいあさ 電車で 会社を かよって います。": "通う memakai に untuk tujuan, bukan を",
        "まいあさ 電車に 会社を かよって います。": "partikel で dan に tertukar",
        "まいあさ 電車を 会社に かよわせます。": "bentuk kausatif, artinya 'menyuruh pergi' — tidak sesuai"
      },
      penjelasan: "通う = bolak-balik secara rutin ke tempat yang sama: 学校に 通う, 病院に 通う. Tujuan memakai に, alat transportasi memakai で.",
      kata: [{ k: "通う", b: "かよう", a: "bolak-balik rutin" }, { k: "会社", b: "かいしゃ", a: "kantor" }]
    },
    {
      id: 1514, tipe: "youhou",
      teks: "ためる（貯める）",
      tts: "ためる",
      romaji: "tameru",
      arti: "menyimpan/mengumpulkan (uang, tenaga) — pilih kalimat yang tepat.",
      opsi: [
        "りょこうの ために、まい月 おかねを ためて います。",
        "りょこうの ために、まい月 おかねが ためて います。",
        "りょこうの ために、まい月 おかねに ためて います。",
        "りょこうの ために、まい月 おかねを たまりました。"
      ],
      benar: "りょこうの ために、まい月 おかねを ためて います。",
      opsiArti: {
        "りょこうの ために、まい月 おかねを ためて います。": "menabung uang setiap bulan untuk perjalanan — benar",
        "りょこうの ために、まい月 おかねが ためて います。": "貯める transitif, harus を; kalau が dipakai 貯まる",
        "りょこうの ために、まい月 おかねに ためて います。": "partikel に tidak tepat",
        "りょこうの ために、まい月 おかねを たまりました。": "たまる intransitif, tidak bisa dengan を"
      },
      penjelasan: "貯める (transitif, を) = menabung/mengumpulkan. 貯まる (intransitif, が) = terkumpul sendiri. Bandingkan pasangan 集める/集まる.",
      kata: [{ k: "貯める", b: "ためる", a: "menabung" }, { k: "貯まる", b: "たまる", a: "terkumpul" }]
    },
    {
      id: 1515, tipe: "youhou",
      teks: "よる（寄る）",
      tts: "よる",
      romaji: "yoru",
      arti: "mampir/singgah — pilih kalimat yang tepat.",
      opsi: [
        "かえりに スーパーに よって、パンを 買いました。",
        "かえりに スーパーで よって、パンを 買いました。",
        "かえりに スーパーを よって、パンを 買いました。",
        "かえりに スーパーへ よんで、パンを 買いました。"
      ],
      benar: "かえりに スーパーに よって、パンを 買いました。",
      opsiArti: {
        "かえりに スーパーに よって、パンを 買いました。": "mampir ke supermarket saat pulang lalu membeli roti — benar",
        "かえりに スーパーで よって、パンを 買いました。": "寄る memakai に untuk tempat yang disinggahi",
        "かえりに スーパーを よって、パンを 買いました。": "を dipakai untuk tempat yang dilewati, bukan disinggahi",
        "かえりに スーパーへ よんで、パンを 買いました。": "よんで berasal dari 呼ぶ (memanggil)"
      },
      penjelasan: "寄る (よる) = mampir. Tempat yang disinggahi memakai に. Jangan tertukar dengan 呼ぶ (よぶ, memanggil) yang bentuk て-nya よんで.",
      kata: [{ k: "寄る", b: "よる", a: "mampir" }, { k: "帰り", b: "かえり", a: "perjalanan pulang" }]
    },
    {
      id: 1516, tipe: "youhou",
      teks: "ひきだす（引き出す）",
      tts: "ひきだす",
      romaji: "hikidasu",
      arti: "menarik keluar / mengambil (uang) — pilih kalimat yang tepat.",
      opsi: [
        "ぎんこうで おかねを ひきだしました。",
        "ぎんこうに おかねを ひきだしました。",
        "ぎんこうで おかねが ひきだしました。",
        "ぎんこうへ おかねを ひきだして いました。"
      ],
      benar: "ぎんこうで おかねを ひきだしました。",
      opsiArti: {
        "ぎんこうで おかねを ひきだしました。": "mengambil uang di bank — benar",
        "ぎんこうに おかねを ひきだしました。": "tempat kegiatan memakai で",
        "ぎんこうで おかねが ひきだしました。": "引き出す transitif, harus を",
        "ぎんこうへ おかねを ひきだして いました。": "へ menandai arah, bukan tempat kegiatan"
      },
      penjelasan: "引き出す = menarik keluar; dipakai untuk menarik uang tabungan (お金を 引き出す) atau menarik kesimpulan. Tempat kegiatan memakai で, objek memakai を.",
      kata: [{ k: "引き出す", b: "ひきだす", a: "menarik keluar" }, { k: "銀行", b: "ぎんこう", a: "bank" }]
    }
  ],

  /* ================= 16. 文法・文章のなか ================= */
  "bunshou": [
    {
      id: 1613, tipe: "bunshou",
      teks: "あめが 【　】、しあいは つづきます。",
      lengkap: "あめが ふっても、しあいは つづきます。",
      wacana: "みなさんへ\n\nきょうの サッカーの しあいについて おしらせします。あめが 【　】、しあいは つづきます。かさと タオルを もって きて ください。\n\nただし、かみなりが なった ときは、あんぜんの ため、しあいを やめます。その ときは、また メールで おしらせします。",
      tts: "あめが ふっても、しあいは つづきます。",
      romaji: "Ame ga futte mo, shiai wa tsuzukimasu.",
      arti: "Meskipun hujan, pertandingan tetap berlanjut.",
      opsi: ["ふっても", "ふったら", "ふるので", "ふるより"],
      benar: "ふっても",
      opsiArti: {
        "ふっても": "meskipun turun — benar, pertandingan tetap jalan",
        "ふったら": "kalau turun — tidak menyatakan 'tetap berlanjut'",
        "ふるので": "karena turun — akan dihentikan, bukan dilanjutkan",
        "ふるより": "daripada turun — tidak nyambung"
      },
      penjelasan: "〜ても = meskipun. Kalimat utama つづきます (tetap berlanjut) menandakan konsesi, jadi ふっても. Perhatikan pengecualian di paragraf kedua: ただし、かみなりが なった ときは やめます.",
      kata: [{ k: "続く", b: "つづく", a: "berlanjut" }, { k: "雷", b: "かみなり", a: "petir" }]
    },
    {
      id: 1614, tipe: "bunshou",
      teks: "この へやは ひろい 【　】、あまり 明るく ありません。",
      lengkap: "この へやは ひろい ですが、あまり 明るく ありません。",
      wacana: "わたしの あたらしい へや\n\nわたしは 先月、えきの ちかくに ひっこしました。この へやは ひろい 【　】、あまり 明るく ありません。まどが 一つしか ないからです。\n\nでも、えきまで あるいて 5分で、スーパーも ちかいので、とても べんりです。こんど あそびに きて ください。",
      tts: "この へやは ひろい ですが、あまり あかるく ありません。",
      romaji: "Kono heya wa hiroi desu ga, amari akaruku arimasen.",
      arti: "Kamar ini luas, tetapi tidak begitu terang.",
      opsi: ["ですが", "なので", "くて", "たら"],
      benar: "ですが",
      opsiArti: {
        "ですが": "tetapi — benar, pertentangan antara luas dan gelap",
        "なので": "karena itu — luas bukan penyebab gelap",
        "くて": "dan — menyambung searah, tidak ada pertentangan",
        "たら": "kalau — bukan penghubung di sini"
      },
      penjelasan: "Kalimat menyambung sifat い (ひろい) dengan です, lalu が untuk pertentangan. Alasan gelap dijelaskan kalimat berikutnya: まどが 一つしか ないからです.",
      kata: [{ k: "広い", b: "ひろい", a: "luas" }, { k: "明るい", b: "あかるい", a: "terang" }]
    },
    {
      id: 1615, tipe: "bunshou",
      teks: "時間が ある 【　】、ぜひ おたちより ください。",
      lengkap: "時間が ある ときは、ぜひ おたちより ください。",
      wacana: "お客さまへ\n\nいつも 当店を ご利用 いただき、ありがとう ございます。来月、新しい メニューが できました。時間が ある 【　】、ぜひ おたちより ください。\n\nなお、毎週 月曜日は 休みです。どうぞ よろしく おねがい いたします。",
      tts: "じかんが ある ときは、ぜひ おたちより ください。",
      romaji: "Jikan ga aru toki wa, zehi otachiyori kudasai.",
      arti: "Kalau ada waktu, silakan mampir.",
      opsi: ["ときは", "まえは", "あとは", "ほどは"],
      benar: "ときは",
      opsiArti: {
        "ときは": "saat/kalau — benar",
        "まえは": "sebelum — tidak sesuai",
        "あとは": "sesudah — tidak sesuai",
        "ほどは": "sebatas — tidak sesuai"
      },
      penjelasan: "〜とき = saat/kalau. Bentuk sebelum とき memakai bentuk biasa: 時間が ある とき. おたちより ください = ungkapan sopan 'silakan mampir'.",
      kata: [{ k: "利用", b: "りよう", a: "penggunaan" }, { k: "寄る", b: "よる", a: "mampir" }]
    },
    {
      id: 1616, tipe: "bunshou",
      teks: "しゅくだいを 出さなかった 【　】、先生に しかられました。",
      lengkap: "しゅくだいを 出さなかった ので、先生に しかられました。",
      wacana: "きのうの わたし\n\nきのうは とても いそがしくて、しゅくだいを 出さなかった 【　】、先生に しかられました。\n\nでも、先生は「つぎは かならず 出して ください」と やさしく 言いました。これからは、まいにち 少しずつ やろうと 思います。",
      tts: "しゅくだいを ださなかった ので、せんせいに しかられました。",
      romaji: "Shukudai o dasanakatta node, sensei ni shikararemashita.",
      arti: "Karena tidak mengumpulkan PR, saya dimarahi guru.",
      opsi: ["ので", "のに", "でも", "ほど"],
      benar: "ので",
      opsiArti: {
        "ので": "karena — benar, sebab akibat",
        "のに": "padahal — menyatakan hal yang bertentangan, tidak cocok",
        "でも": "tetapi — tidak bermakna sebab",
        "ほど": "sebatas — tidak cocok"
      },
      penjelasan: "ので menyambung sebab dengan bentuk biasa (出さなかった). Kalau memakai のに, maknanya 'padahal tidak mengumpulkan, tetapi justru tidak dimarahi' — bertentangan dengan isi teks.",
      kata: [{ k: "叱る", b: "しかる", a: "memarahi" }, { k: "宿題", b: "しゅくだい", a: "PR" }]
    }
  ],

  /* ================= 17. 読解・情報さがし ================= */
  "joho": [
    {
      id: 1711, tipe: "dokkai",
      teks: "アルバイトの ぼしゅう\n\nカフェ「こもれび」\n・時間　平日 17:00〜21:00（週 2日から）\n・時給　1,100円（夜 18時から は 1,200円）\n・しごと　ちゅうもんを とる、飲み物を つくる、そうじ\n・交通費　1日 500円まで\n\n※ 学生 大かんげい。まずは お電話 ください。",
      tanya: "大学生が 月曜日の 18時から 21時まで 働きました。時給は いくらですか。",
      tts: "アルバイトの ぼしゅう。カフェ こもれび。じかん へいじつ じゅうしちじから にじゅういちじまで、しゅう ふつかから。じきゅう せんひゃくえん、よる じゅうはちじから は せんにひゃくえん。しごと ちゅうもんを とる、のみものを つくる、そうじ。こうつうひ いちにち ごひゃくえんまで。がくせい だいかんげい。まずは おでんわ ください。",
      romaji: "Arubaito no boshuu: Kafe 'Komorebi'...",
      arti: "Lowongan kerja sambilan di kafe Komorebi: hari kerja 17.00–21.00, minimal 2 hari per minggu. Upah 1.100 yen per jam, tetapi setelah jam 18.00 menjadi 1.200 yen. Transport maksimal 500 yen per hari.",
      opsi: ["1,200円", "1,100円", "1,700円", "500円"],
      benar: "1,200円",
      opsiArti: {
        "1,200円": "upah setelah jam 18.00 — benar",
        "1,100円": "upah sebelum jam 18.00",
        "1,700円": "1,200 + 500 (transport) — bukan upah per jam",
        "500円": "itu biaya transport, bukan upah"
      },
      penjelasan: "Karena mulai jam 18.00, berlaku tarif malam 1,200円. Transport 500円 adalah tambahan terpisah, bukan upah per jam. Soal tipe ini menguji ketelitian membaca dua angka.",
      kata: [{ k: "時給", b: "じきゅう", a: "upah per jam" }, { k: "交通費", b: "こうつうひ", a: "biaya transport" }]
    },
    {
      id: 1712, tipe: "dokkai",
      teks: "市民プールの おしらせ\n\n・開館　10:00〜20:00（入場は 19:30まで）\n・休館　毎週 火曜日\n・料金　大人 500円、中学生 以下 200円\n・水曜日の 18時から は、初心者レッスンが あります（別に 300円）。\n\n※ 水着と キャップが ない 人は、入れません。",
      tanya: "大人が 水曜日の 18時半に プールに 行き、初心者レッスンに 出ます。ぜんぶで いくら はらいますか。",
      tts: "しみんプールの おしらせ。かいかん じゅうじから にじゅうじまで、にゅうじょうは じゅうくじはんまで。きゅうかん まいしゅう かようび。りょうきん おとな ごひゃくえん、ちゅうがくせい いか にひゃくえん。すいようびの じゅうはちじから は、しょしんしゃレッスンが あります（べつに さんびゃくえん）。みずぎと キャップが ない ひとは、はいれません。おとなが すいようびの じゅうはちじはんに プールに いき、しょしんしゃレッスンに でます。ぜんぶで いくら はらいますか。",
      romaji: "Shimin puuru no oshirase... Otona ga suiyoubi no juuhachi-ji han ni puuru ni iki, shoshinsha ressun ni demasu. Zenbu de ikura haraimasu ka.",
      arti: "Pemberitahuan kolam renang kota: buka 10.00–20.00 (masuk sampai 19.30), tutup setiap Selasa. Tarif dewasa 500 yen, SMP ke bawah 200 yen. Rabu pukul 18.00 ada kelas pemula (tambahan 300 yen). Tanpa baju renang dan topi tidak boleh masuk. Seorang dewasa datang Rabu pukul 18.30 dan ikut kelas pemula. Berapa total yang dibayar?",
      opsi: ["800円", "500円", "300円", "200円"],
      benar: "800円",
      opsiArti: {
        "800円": "500 (dewasa) + 300 (kelas pemula) — benar",
        "500円": "hanya tarif masuk dewasa, biaya kelas terlupa",
        "300円": "hanya biaya kelas pemula",
        "200円": "itu tarif SMP ke bawah, bukan dewasa"
      },
      penjelasan: "Tarif dewasa 500円, dan kelas pemula dikenakan 別に 300円 (terpisah). Jadi totalnya 800円. Perhatikan kata 別に — itu penanda bahwa biaya kelas ditambahkan di luar tarif masuk.",
      kata: [{ k: "水着", b: "みずぎ", a: "baju renang" }, { k: "別に", b: "べつに", a: "terpisah" }]
    },
    {
      id: 1713, tipe: "dokkai",
      teks: "でんしゃの りょうきん\n\nみどり町 → 中央駅\n・きっぷ　320円\n・ICカード　318円\n・こども（小学生）　160円\n\n※ 土曜・日曜・祝日は、こどもは 100円です。\n※ 6歳 未満は 無料です。",
      tanya: "日曜日に、小学生の こども 2人と 大人 1人が きっぷを 買って 行きます。いくらですか。",
      tts: "でんしゃの りょうきん。みどりまちから ちゅうおうえき。きっぷ さんびゃくにじゅうえん。ICカード さんびゃくじゅうはちえん。こども しょうがくせい ひゃくろくじゅうえん。どよう、にちよう、しゅくじつは、こどもは ひゃくえんです。ろくさい みまんは むりょうです。",
      romaji: "Densha no ryoukin: Midorimachi kara Chuuou-eki...",
      arti: "Tarif kereta dari Midorimachi ke stasiun Chuuou: tiket 320 yen, kartu IC 318 yen, anak SD 160 yen. Sabtu, Minggu, dan hari libur tarif anak 100 yen. Di bawah 6 tahun gratis.",
      opsi: ["520円", "640円", "740円", "420円"],
      benar: "520円",
      opsiArti: {
        "520円": "320 + 100 + 100 = 520 — benar",
        "640円": "320 + 160 + 160 (tarif anak hari biasa)",
        "740円": "320×2 + 100 (salah hitung jumlah orang)",
        "420円": "320 + 100 (hanya satu anak)"
      },
      penjelasan: "Hari Minggu → tarif anak 100円. Dua anak = 200円, satu dewasa = 320円. Total 520円. Perhatikan juga bahwa membeli きっぷ (bukan IC) berarti memakai harga 320円.",
      kata: [{ k: "料金", b: "りょうきん", a: "tarif" }, { k: "未満", b: "みまん", a: "kurang dari" }]
    }
  ],

  /* ================= 18. つなぎことば ================= */
  "tsunagi": [
    {
      id: 1813, tipe: "pilih",
      teks: "わたしは 毎日 日本語を べんきょうして います。【　】、まだ かんじが あまり 読めません。",
      tts: "わたしは まいにち にほんごを べんきょうして います。しかし、まだ かんじが あまり よめません。",
      romaji: "Watashi wa mainichi nihongo o benkyou shite imasu. Shikashi, mada kanji ga amari yomemasen.",
      arti: "Saya belajar bahasa Jepang setiap hari. Namun, saya masih belum bisa membaca kanji dengan baik.",
      opsi: ["しかし", "だから", "そして", "たとえば"],
      benar: "しかし",
      opsiArti: {
        "しかし": "namun — benar, ada pertentangan",
        "だから": "karena itu — tidak ada hubungan sebab",
        "そして": "dan — menyambung searah",
        "たとえば": "misalnya — bukan contoh"
      },
      penjelasan: "Kalimat pertama positif (belajar setiap hari), kalimat kedua hasil yang berlawanan (masih belum bisa membaca). Hubungan ini memakai しかし atau でも.",
      kata: [{ k: "しかし", b: "しかし", a: "namun" }, { k: "未だ", b: "まだ", a: "masih" }]
    },
    {
      id: 1814, tipe: "pilih",
      teks: "この へやは えきから ちかいです。【　】、よるは とても しずかです。",
      tts: "この へやは えきから ちかいです。そのうえ、よるは とても しずかです。",
      romaji: "Kono heya wa eki kara chikai desu. Sonoue, yoru wa totemo shizuka desu.",
      arti: "Kamar ini dekat dari stasiun. Selain itu, malamnya sangat tenang.",
      opsi: ["そのうえ", "ところが", "つまり", "なぜなら"],
      benar: "そのうえ",
      opsiArti: {
        "そのうえ": "selain itu/tambahan lagi — benar, menambah hal positif",
        "ところが": "namun/tetapi — pertentangan",
        "つまり": "dengan kata lain — merangkum",
        "なぜなら": "sebab — memberi alasan"
      },
      penjelasan: "そのうえ menambahkan informasi yang searah, biasanya hal positif. そのうえ、さらに、しかも semuanya menambah.",
      kata: [{ k: "その上", b: "そのうえ", a: "selain itu" }, { k: "静か", b: "しずか", a: "tenang" }]
    },
    {
      id: 1815, tipe: "pilih",
      teks: "A：この みせは いつも こんで いますね。\nB：ええ。【　】、ケーキが おいしいからです。",
      tts: "この みせは いつも こんで いますね。ええ。なぜなら、ケーキが おいしいからです。",
      romaji: "Kono mise wa itsumo konde imasu ne. Ee. Nazenara, keeki ga oishii kara desu.",
      arti: "Toko ini selalu penuh ya. Ya. Sebabnya, kuenya enak.",
      opsi: ["なぜなら", "そこで", "または", "しかし"],
      benar: "なぜなら",
      opsiArti: {
        "なぜなら": "sebab — benar, diikuti からです",
        "そこで": "oleh karena itu — menyatakan tindakan lanjutan",
        "または": "atau — pilihan",
        "しかし": "namun — pertentangan"
      },
      penjelasan: "なぜなら selalu berpasangan dengan 〜からです di akhir. Pola ini menjelaskan alasan dari pernyataan sebelumnya. そこで dipakai untuk tindakan yang diambil karena situasi.",
      kata: [{ k: "何故なら", b: "なぜなら", a: "sebab" }, { k: "混む", b: "こむ", a: "penuh" }]
    },
    {
      id: 1816, tipe: "pilih",
      teks: "でんしゃが とまって います。【　】、バスで 行く ことに しました。",
      tts: "でんしゃが とまって います。そこで、バスで いく ことに しました。",
      romaji: "Densha ga tomatte imasu. Sokode, basu de iku koto ni shimashita.",
      arti: "Keretanya berhenti. Karena itu, saya memutuskan pergi dengan bus.",
      opsi: ["そこで", "それでも", "なぜなら", "たとえば"],
      benar: "そこで",
      opsiArti: {
        "そこで": "oleh karena itu (lalu mengambil tindakan) — benar",
        "それでも": "meskipun begitu — masih melakukan hal yang sama",
        "なぜなら": "sebab — perlu からです",
        "たとえば": "misalnya — bukan contoh"
      },
      penjelasan: "そこで dipakai saat pembicara mengambil tindakan berdasarkan situasi: 'karena itu saya memutuskan…'. Berbeda dengan だから yang lebih umum untuk sebab-akibat.",
      kata: [{ k: "そこで", b: "そこで", a: "karena itu (tindakan)" }, { k: "決める", b: "きめる", a: "memutuskan" }]
    }
  ]
};
