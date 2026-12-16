/* 学び — Paket soal tambahan 2 (tangga 5–10). */

const TAMBAHAN_2 = {

  /* ================= 5. 読解 ================= */
  "dokkai": [
    {
      id: 511, tipe: "dokkai",
      teks: "忘れものの おしらせ\n\n昨日の 午後、図書館の 2階で 青い かさを あずかって います。お心あたりの 方は、1階の 受付まで 来て ください。お名前と かさの とくちょうを おしえて ください。\n\n※ 1か月 たっても 持ち主が 見つからない ときは、どうぶつえんに おくります。",
      tanya: "青い かさを なくした 人は 何を しますか。",
      tts: "わすれものの おしらせ。きのうの ごご、としょかんの にかいで あおい かさを あずかって います。おこころあたりの かたは、いっかいの うけつけまで きて ください。おなまえと かさの とくちょうを おしえて ください。いっかげつ たっても もちぬしが みつからない ときは、どうぶつえんに おくります。",
      romaji: "Wasuremono no oshirase: kinou no gogo, toshokan no ni-kai de aoi kasa o azukatte imasu...",
      arti: "Pemberitahuan barang tertinggal: kemarin siang kami menyimpan payung biru di lantai 2 perpustakaan. Yang merasa memiliki, datang ke resepsionis lantai 1 dan sebutkan nama serta ciri payungnya. Kalau sebulan tidak diambil, akan dikirim ke kebun binatang.",
      opsi: [
        "1階の 受付で 名前と かさの とくちょうを つたえる",
        "2階で かさを さがして、そのまま 持って 帰る",
        "1か月 まってから 図書館に 来る",
        "どうぶつえんに かさを とりに 行く"
      ],
      benar: "1階の 受付で 名前と かさの とくちょうを つたえる",
      opsiArti: {
        "1階の 受付で 名前と かさの とくちょうを つたえる": "datang ke resepsionis lantai 1 dan sebutkan nama + ciri payung — benar",
        "2階で かさを さがして、そのまま 持って 帰る": "payung disimpan di resepsionis, bukan diambil sendiri",
        "1か月 まってから 図書館に 来る": "menunggu sebulan justru berisiko payung dikirim",
        "どうぶつえんに かさを とりに 行く": "kebun binatang hanya tempat pengiriman setelah sebulan"
      },
      penjelasan: "Teks meminta dua hal: datang ke 受付 lantai 1 dan menyebutkan 名前 serta とくちょう. Kalimat お心あたりの 方は = 'yang merasa memiliki'. Bagian どうぶつえん adalah konsekuensi, bukan instruksi.",
      kata: [{ k: "忘れ物", b: "わすれもの", a: "barang tertinggal" }, { k: "受付", b: "うけつけ", a: "resepsionis" }]
    },
    {
      id: 512, tipe: "dokkai",
      teks: "田中さん\n\nこんにちは。土曜日の ハイキングの ことですが、朝 7時に 駅の 北口に 集まりましょう。天気が わるい ときは、次の 日曜日に します。\n\n水と おべんとうは 自分で もって きて ください。くつは 歩きやすい ものを はいて きて くださいね。\n\n金曜日の 夜までに、来られるか どうか メールを ください。\n\n山田",
      tanya: "この メールを 読んだ 人は、金曜日の 夜までに 何を しますか。",
      tts: "たなかさん。こんにちは。どようびの ハイキングの ことですが、あさ しちじに えきの きたぐちに あつまりましょう。てんきが わるい ときは、つぎの にちようびに します。みずと おべんとうは じぶんで もって きて ください。くつは あるきやすい ものを はいて きて くださいね。きんようびの よるまでに、こられるか どうか メールを ください。やまだ。",
      romaji: "Tanaka-san, konnichiwa. Doyoubi no haikingu no koto desu ga...",
      arti: "Halo Tanaka. Soal hiking hari Sabtu, ayo berkumpul jam 7 pagi di pintu utara stasiun. Kalau cuaca buruk, kita ganti hari Minggu. Bawa air dan bekal sendiri. Pakai sepatu yang mudah dipakai berjalan. Kirim email apakah bisa datang, paling lambat Jumat malam.",
      opsi: [
        "来られるか どうか メールで 知らせる",
        "駅の 北口に 集まる",
        "水と おべんとうを 買って おく",
        "歩きやすい くつを かいに 行く"
      ],
      benar: "来られるか どうか メールで 知らせる",
      opsiArti: {
        "来られるか どうか メールで 知らせる": "mengabari lewat email apakah bisa datang — benar",
        "駅の 北口に 集まる": "itu hari Sabtu, bukan sebelum Jumat malam",
        "水と おべんとうを 買って おく": "dianjurkan membawa, tetapi tenggat yang ditanya bukan ini",
        "歩きやすい くつを かいに 行く": "hanya saran alas kaki, bukan tenggat"
      },
      penjelasan: "Pertanyaannya 'sebelum Jumat malam'. Kalimat yang menyebut 金曜日の 夜までに hanya satu: メールを ください. Pola 〜か どうか = apakah ~ atau tidak.",
      kata: [{ k: "集まる", b: "あつまる", a: "berkumpul" }, { k: "弁当", b: "べんとう", a: "bekal" }]
    },
    {
      id: 513, tipe: "dokkai",
      teks: "わたしは 漢字が にがてでした。日本に 来た ばかりの ころは、毎日 ノートに 同じ 漢字を 20回ずつ 書いて いました。でも、テストの とき、読めない 漢字が たくさん ありました。\n\nそれから、書き方ではなく、言葉と いっしょに 覚える ように しました。たとえば「料理」を 覚える ときは、台所で「りょうりを つくる」と 声に 出して 言います。すると、漢字が 絵のように 頭に のこるのです。",
      tanya: "この 人は どう やって 漢字を 覚える ように しましたか。",
      tts: "わたしは かんじが にがてでした。にほんに きた ばかりの ころは、まいにち ノートに おなじ かんじを にじゅっかいずつ かいて いました。でも、テストの とき、よめない かんじが たくさん ありました。それから、かきかたではなく、ことばと いっしょに おぼえる ように しました。たとえば りょうりを おぼえる ときは、だいどころで りょうりを つくると こえに だして いいます。すると、かんじが えのように あたまに のこるのです。",
      romaji: "Watashi wa kanji ga nigate deshita...",
      arti: "Saya lemah dalam kanji. Saat baru datang ke Jepang, setiap hari saya menulis kanji yang sama 20 kali di buku. Tetapi saat tes, banyak kanji yang tidak bisa saya baca. Sejak itu, bukan cara menulis, melainkan saya mengingatnya bersama kata. Misalnya saat mengingat 料理, di dapur saya ucapkan 'ryouri o tsukuru' dengan suara. Hasilnya, kanji tertinggal di kepala seperti gambar.",
      opsi: [
        "言葉と いっしょに、声に 出して 覚える",
        "同じ 漢字を 毎日 20回 書く",
        "テストの まえに ノートを 読む",
        "漢字を 絵に かいて おぼえる"
      ],
      benar: "言葉と いっしょに、声に 出して 覚える",
      opsiArti: {
        "言葉と いっしょに、声に 出して 覚える": "mengingat bersama kata sambil bersuara — benar",
        "同じ 漢字を 毎日 20回 書く": "cara lama yang gagal",
        "テストの まえに ノートを 読む": "tidak disebutkan",
        "漢字を 絵に かいて おぼえる": "kanji terbayang seperti gambar, bukan digambar"
      },
      penjelasan: "Penanda perubahan ada di それから、書き方ではなく、言葉と いっしょに 覚える ように しました. '絵のように 頭に のこる' adalah perumpamaan, bukan kegiatan menggambar.",
      kata: [{ k: "苦手", b: "にがて", a: "lemah/tidak suka" }, { k: "覚える", b: "おぼえる", a: "mengingat" }]
    },
    {
      id: 514, tipe: "dokkai",
      teks: "わたしの 兄は 料理人です。毎朝 5時に 起きて、6時から 店で 魚を さばきます。兄は「おいしい 料理は、いい 材料から 生まれる」と よく 言います。だから、休みの 日も 市場へ 行って、魚や 野菜を 見て くるそうです。\n\nわたしは 兄の ように は なれませんが、いつか 兄の 店で 食事を したいと 思って います。",
      tanya: "兄は 休みの 日、何を して いますか。",
      tts: "わたしの あには りょうりにんです。まいあさ ごじに おきて、ろくじから みせで さかなを さばきます。あには おいしい りょうりは、いい ざいりょうから うまれると よく いいます。だから、やすみの ひも いちばへ いって、さかなや やさいを みて くるそうです。わたしは あの ように は なれませんが、いつか あの みせで しょくじを したいと おもって います。",
      romaji: "Watashi no ani wa ryouri-nin desu...",
      arti: "Kakak saya seorang juru masak. Setiap pagi bangun jam 5, mulai jam 6 memotong ikan di restoran. Kakak sering berkata 'masakan enak lahir dari bahan yang baik'. Karena itu, hari libur pun ia pergi ke pasar melihat ikan dan sayur. Saya tidak bisa menjadi seperti kakak, tetapi suatu hari ingin makan di restorannya.",
      opsi: [
        "市場へ 行って、魚や 野菜を 見て くる",
        "店で 魚を さばく",
        "家で ゆっくり 休む",
        "わたしと いっしょに 食事を する"
      ],
      benar: "市場へ 行って、魚や 野菜を 見て くる",
      opsiArti: {
        "市場へ 行って、魚や 野菜を 見て くる": "pergi ke pasar melihat ikan dan sayur — benar",
        "店で 魚を さばく": "itu setiap pagi kerja, bukan hari libur",
        "家で ゆっくり 休む": "tidak disebutkan",
        "わたしと いっしょに 食事を する": "itu keinginan penulis, belum terjadi"
      },
      penjelasan: "Kunci: だから、休みの 日も 市場へ 行って… 〜そうです. Pola 〜そうです di sini berarti 'kabarnya/katanya', karena penulis menceritakan kebiasaan kakaknya.",
      kata: [{ k: "料理人", b: "りょうりにん", a: "juru masak" }, { k: "材料", b: "ざいりょう", a: "bahan" }]
    }
  ],

  /* ================= 6. 聴解 ================= */
  "choukai": [
    {
      id: 611, tipe: "choukai",
      teks: "",
      tanya: "この 人は これから 何を しますか。",
      skrip: "「ただいま、大雨の ため、電車が 止まって おります。運転を 再開する 見こみは、あと 30分ほどです。」「えっ、30分も？ じゃ、バスで 行こうかな。」「でも、バスも 止まって いますよ。」「じゃ、コーヒーでも 飲みながら 待ちましょう。」",
      tts: "ただいま、おおあめの ため、でんしゃが とまって おります。うんてんを さいかいする みこみは、あと さんじゅっぷんほどです。えっ、さんじゅっぷんも？ じゃ、バスで いこうかな。でも、バスも とまって いますよ。じゃ、コーヒーでも のみながら まちましょう。",
      romaji: "Tadaima, ooame no tame, densha ga tomatte orimasu...",
      arti: "Saat ini karena hujan lebat, kereta berhenti. Perkiraan beroperasi lagi sekitar 30 menit. Hah, 30 menit? Kalau begitu saya naik bus saja. Tapi bus juga berhenti. Ya sudah, sambil minum kopi kita tunggu.",
      opsi: ["コーヒーを 飲みながら 待つ", "バスで 行く", "タクシーで 行く", "家に 帰る"],
      benar: "コーヒーを 飲みながら 待つ",
      opsiArti: {
        "コーヒーを 飲みながら 待つ": "menunggu sambil minum kopi — benar, keputusan terakhir",
        "バスで 行く": "dibatalkan karena bus juga berhenti",
        "タクシーで 行く": "tidak disebutkan",
        "家に 帰る": "tidak disebutkan"
      },
      penjelasan: "Perhatikan alur keputusan: 電車 → バス → (dibatalkan) → コーヒー. Jawaban benar adalah rencana terakhir, yaitu menunggu sambil minum kopi (〜ながら).",
      kata: [{ k: "再開", b: "さいかい", a: "mulai lagi" }, { k: "見込み", b: "みこみ", a: "perkiraan" }]
    },
    {
      id: 612, tipe: "choukai",
      teks: "",
      tanya: "何日の 何時に 予約しましたか。",
      skrip: "「はい、レストラン さくらです。」「すみません、金曜日の 夜、4人で 予約したいのですが。」「金曜日は いっぱいです。土曜日でしたら、7時から おへやが あります。」「じゃ、土曜日の 7時に おねがいします。」",
      tts: "はい、レストラン さくらです。すみません、きんようびの よる、よにんで よやくしたいのですが。きんようびは いっぱいです。どようびでしたら、しちじから おへやが あります。じゃ、どようびの しちじに おねがいします。",
      romaji: "Hai, resutoran Sakura desu. Sumimasen, kin'youbi no yoru, yo-nin de yoyaku shitai no desu ga...",
      arti: "Ya, Restoran Sakura. Maaf, saya ingin memesan untuk Jumat malam, 4 orang. Jumat penuh. Kalau Sabtu, ada ruangan mulai jam 7. Kalau begitu, Sabtu jam 7 ya.",
      opsi: ["土曜日の 7時", "金曜日の 7時", "土曜日の 4時", "金曜日の 4時"],
      benar: "土曜日の 7時",
      opsiArti: {
        "土曜日の 7時": "Sabtu jam 7 — benar, hasil kesepakatan akhir",
        "金曜日の 7時": "Jumat penuh, tidak bisa",
        "土曜日の 4時": "4人 adalah jumlah orang, bukan jam",
        "金曜日の 4時": "hari dan angkanya salah dua-duanya"
      },
      penjelasan: "Jebakan klasik: 4人 (よにん) adalah jumlah orang. Waktu yang disepakati adalah 土曜日の 7時. Perhatikan でしたら = kalimat syarat sopan 'kalau ~'.",
      kata: [{ k: "予約", b: "よやく", a: "reservasi" }, { k: "一杯", b: "いっぱい", a: "penuh" }]
    },
    {
      id: 613, tipe: "choukai",
      teks: "",
      tanya: "あしたの 天気は どう なりますか。",
      skrip: "「あしたの 天気です。午前中は くもりですが、午後から 雨が ふるでしょう。夜には やみますが、風が 強く なるでしょう。」「じゃ、かさを もって 出かけないと。」",
      tts: "あしたの てんきです。ごぜんちゅうは くもりですが、ごごから あめが ふるでしょう。よるには やみますが、かぜが つよく なるでしょう。じゃ、かさを もって でかけないと。",
      romaji: "Ashita no tenki desu. Gozenchuu wa kumori desu ga, gogo kara ame ga furu deshou...",
      arti: "Cuaca besok: pagi berawan, sore mulai hujan. Malam berhenti, tetapi angin akan kencang. Kalau begitu, saya harus keluar membawa payung.",
      opsi: ["午後から 雨", "朝から 雨", "一日中 雪", "夜も 雨が つづく"],
      benar: "午後から 雨",
      opsiArti: {
        "午後から 雨": "hujan mulai sore — benar",
        "朝から 雨": "pagi hanya berawan (くもり)",
        "一日中 雪": "salju tidak disebutkan sama sekali",
        "夜も 雨が つづく": "malam justru berhenti (やみます)"
      },
      penjelasan: "Urutan informasi: 午前 = くもり, 午後 = 雨, 夜 = やむ + 風が 強い. Pilihan yang sesuai hanya 'mulai sore hujan'. 〜ないと di akhir = 'harus'.",
      kata: [{ k: "曇り", b: "くもり", a: "berawan" }, { k: "止む", b: "やむ", a: "berhenti (hujan)" }]
    },
    {
      id: 614, tipe: "choukai",
      teks: "",
      tanya: "この 人は いつから 働きますか。",
      skrip: "「アルバイトは 来週の 月曜日から おねがいしたいのですが、だいじょうぶですか。」「すみません、月曜日は 大学が あるので…。水曜日なら 一日中 だいじょうぶです。」「では、水曜日の 9時から おねがいします。」",
      tts: "アルバイトは らいしゅうの げつようびから おねがいしたいのですが、だいじょうぶですか。すみません、げつようびは だいがくが あるので。すいようびなら いちにちじゅう だいじょうぶです。では、すいようびの くじから おねがいします。",
      romaji: "Arubaito wa raishuu no getsuyoubi kara onegai shitai no desu ga, daijoubu desu ka...",
      arti: "Kerja sambilan ingin dimulai Senin depan, apakah bisa? Maaf, Senin saya ada kuliah. Kalau Rabu, sepanjang hari saya bisa. Kalau begitu, mulai Rabu jam 9 ya.",
      opsi: ["水曜日の 9時から", "月曜日の 9時から", "水曜日の 1時から", "来週の 月曜日から"],
      benar: "水曜日の 9時から",
      opsiArti: {
        "水曜日の 9時から": "Rabu jam 9 — benar",
        "月曜日の 9時から": "Senin ditolak karena ada kuliah",
        "水曜日の 1時から": "一日中 = sepanjang hari, bukan jam 1",
        "来週の 月曜日から": "usulan awal yang dibatalkan"
      },
      penjelasan: "Dua kali ada koreksi: 月曜日 → 水曜日, lalu 9時. 一日中 (いちにちじゅう) sering disalahpahami sebagai 'jam satu'. Jawaban akhir selalu yang dipakai.",
      kata: [{ k: "一日中", b: "いちにちじゅう", a: "sepanjang hari" }, { k: "都合", b: "つごう", a: "kondisi/waktu luang" }]
    }
  ],

  /* ================= 7. 文法・ならべかえ ================= */
  "susun": [
    {
      id: 713, tipe: "susun",
      teks: "",
      arti: "Bolehkah saya meminjam pena ini?",
      potongan: ["この", "ペンを", "かりても", "いいですか"],
      benar: "この ペンを かりても いいですか",
      tts: "この ペンを かりても いいですか。",
      romaji: "Kono pen o karite mo ii desu ka.",
      penjelasan: "Pola izin: bentuk て + も いいですか. 借りる (かりる) → 借りて. Objek memakai を karena 借りる transitif.",
      kata: [{ k: "借りる", b: "かりる", a: "meminjam" }, { k: "許可", b: "きょか", a: "izin" }]
    },
    {
      id: 714, tipe: "susun",
      teks: "",
      arti: "Tolong jangan membuka jendela itu.",
      potongan: ["その", "まどを", "あけないで", "ください"],
      benar: "その まどを あけないで ください",
      tts: "その まどを あけないで ください。",
      romaji: "Sono mado o akenaide kudasai.",
      arti: "Tolong jangan membuka jendela itu.",
      penjelasan: "Larangan halus: bentuk ない + で ください. 開ける → 開けない → 開けないで ください. Jangan tertukar dengan 開かないで (juga benar bentuknya, tetapi 開ける yang transitif sesuai を).",
      kata: [{ k: "開ける", b: "あける", a: "membuka" }, { k: "窓", b: "まど", a: "jendela" }]
    },
    {
      id: 715, tipe: "susun",
      teks: "",
      arti: "Kereta lebih cepat daripada bus.",
      potongan: ["でんしゃの", "ほうが", "バスより", "はやいです"],
      benar: "でんしゃの ほうが バスより はやいです",
      tts: "でんしゃの ほうが バスより はやいです。",
      romaji: "Densha no hou ga basu yori hayai desu.",
      arti: "Kereta lebih cepat daripada bus.",
      penjelasan: "Perbandingan: A の ほうが B より 〜. Kedua urutan A/B bisa dibalik, tetapi の ほうが selalu menempel pada yang lebih unggul. Di sini でんしゃ yang lebih cepat.",
      kata: [{ k: "方", b: "ほう", a: "pihak (yang lebih)" }, { k: "速い", b: "はやい", a: "cepat" }]
    },
    {
      id: 716, tipe: "susun",
      teks: "",
      arti: "Saya pernah melihat gunung Fuji dua kali.",
      potongan: ["富士山を", "二回", "見た", "ことが あります"],
      benar: "富士山を 二回 見た ことが あります",
      tts: "ふじさんを にかい みた ことが あります。",
      romaji: "Fujisan o nikai mita koto ga arimasu.",
      arti: "Saya pernah melihat gunung Fuji dua kali.",
      penjelasan: "Pengalaman: bentuk た + ことが ある. Urutan: objek → jumlah frekuensi → kata kerja lampau → ことが あります.",
      kata: [{ k: "富士山", b: "ふじさん", a: "gunung Fuji" }, { k: "二回", b: "にかい", a: "dua kali" }]
    }
  ],

  /* ================= 8. 語彙・同じ意味 ================= */
  "douigi": [
    {
      id: 816, tipe: "pilih",
      teks: "「<u>すぐに</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>すぐに 出かけます。</small>",
      tts: "すぐに でかけます。",
      romaji: "Sugu ni dekakemasu.",
      arti: "Saya segera keluar. — pilih kata yang searti dengan すぐに.",
      opsi: ["ただちに", "ゆっくり", "あとで", "しばらく"],
      benar: "ただちに",
      opsiArti: {
        "ただちに": "segera (直ちに) — searti dengan すぐに",
        "ゆっくり": "pelan-pelan — kebalikannya",
        "あとで": "nanti — tidak segera",
        "しばらく": "beberapa lama — kebalikannya"
      },
      penjelasan: "すぐに dan 直ちに (ただちに) sama-sama 'segera'. 直ちに lebih formal dan sering dipakai dalam pengumuman atau instruksi tertulis.",
      kata: [{ k: "直ちに", b: "ただちに", a: "segera (formal)" }, { k: "出かける", b: "でかける", a: "keluar" }]
    },
    {
      id: 817, tipe: "pilih",
      teks: "「<u>おおぜい</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>公園に 人が おおぜい います。</small>",
      tts: "こうえんに ひとが おおぜい います。",
      romaji: "Kouen ni hito ga oozei imasu.",
      arti: "Di taman ada banyak orang. — pilih kata yang searti dengan おおぜい.",
      opsi: ["たくさんの 人", "すこしの 人", "一人の 人", "ちがう 人"],
      benar: "たくさんの 人",
      opsiArti: {
        "たくさんの 人": "banyak orang — searti",
        "すこしの 人": "sedikit orang",
        "一人の 人": "satu orang",
        "ちがう 人": "orang yang berbeda"
      },
      penjelasan: "大勢 (おおぜい) hanya dipakai untuk jumlah orang yang banyak. Untuk benda dipakai たくさん, untuk hewan たくさん atau いっぱい.",
      kata: [{ k: "大勢", b: "おおぜい", a: "banyak orang" }, { k: "公園", b: "こうえん", a: "taman" }]
    },
    {
      id: 818, tipe: "pilih",
      teks: "「<u>けっこう</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>この テストは けっこう むずかしかったです。</small>",
      tts: "この テストは けっこう むずかしかったです。",
      romaji: "Kono tesuto wa kekkou muzukashikatta desu.",
      arti: "Tes ini lumayan sulit. — pilih kata yang searti dengan けっこう.",
      opsi: ["なかなか", "ぜんぜん", "ちっとも", "すこしも"],
      benar: "なかなか",
      opsiArti: {
        "なかなか": "lumayan/cukup — searti dengan けっこう",
        "ぜんぜん": "sama sekali (dengan negatif)",
        "ちっとも": "tidak sedikit pun (dengan negatif)",
        "すこしも": "tidak sedikit pun (dengan negatif)"
      },
      penjelasan: "けっこう dan なかなか sama-sama berarti 'lumayan/cukup'. Hati-hati: なかなか + negatif berarti 'susah sekali untuk'. Tiga pilihan lain hanya dipakai dengan kalimat negatif.",
      kata: [{ k: "結構", b: "けっこう", a: "lumayan" }, { k: "随分", b: "ずいぶん", a: "cukup banyak" }]
    },
    {
      id: 819, tipe: "pilih",
      teks: "「<u>しばらく</u>」と だいたい 同じ 意味の ものを えらんで ください。<small>しばらく ここで 待って ください。</small>",
      tts: "しばらく ここで まって ください。",
      romaji: "Shibaraku koko de matte kudasai.",
      arti: "Tolong tunggu di sini sebentar. — pilih kata yang searti dengan しばらく.",
      opsi: ["しばらくの あいだ", "すぐに", "ずっと", "いつも"],
      benar: "しばらくの あいだ",
      opsiArti: {
        "しばらくの あいだ": "untuk sementara waktu — searti",
        "すぐに": "segera — berlawanan dengan menunggu",
        "ずっと": "selamanya — terlalu lama",
        "いつも": "selalu — bukan durasi"
      },
      penjelasan: "しばらく = untuk sementara/beberapa waktu. しばらくの あいだ menegaskan durasinya. しばらくぶり = setelah lama tidak bertemu.",
      kata: [{ k: "暫く", b: "しばらく", a: "sementara" }, { k: "間", b: "あいだ", a: "selama/selang" }]
    }
  ],

  /* ================= 9. 会話表現 ================= */
  "kaiwa": [
    {
      id: 913, tipe: "kaiwa",
      teks: "1000円で おねがいします。",
      tts: "せんえんで おねがいします。",
      romaji: "Sen-en de onegai shimasu.",
      arti: "Saya bayar dengan 1000 yen. — jawaban kasir yang wajar?",
      opsi: ["はい、1000円 おあずかりします。", "はい、1000円 いただきます。", "いいえ、1000円です。", "はい、おつりは いりません。"],
      benar: "はい、1000円 おあずかりします。",
      opsiArti: {
        "はい、1000円 おあずかりします。": "Ya, saya terima 1000 yen. — benar, ungkapan kasir",
        "はい、1000円 いただきます。": "dipakai sebelum makan, bukan untuk uang",
        "いいえ、1000円です。": "tidak menjawab pembayaran",
        "はい、おつりは いりません。": "justru menyatakan tidak ada kembalian"
      },
      penjelasan: "お預かりします (おあずかりします) adalah ungkapan kasir saat menerima uang. Setelah itu muncul おつり (kembalian). いただきます dipakai sebelum makan.",
      kata: [{ k: "預かる", b: "あずかる", a: "menerima titipan" }, { k: "お釣り", b: "おつり", a: "kembalian" }]
    },
    {
      id: 914, tipe: "kaiwa",
      teks: "あのう、この ペンを かりても いいですか。",
      tts: "あのう、この ペンを かりても いいですか。",
      romaji: "Anou, kono pen o karite mo ii desu ka.",
      arti: "Permisi, bolehkah saya meminjam pena ini? — jawaban yang wajar?",
      opsi: ["ええ、どうぞ。", "ええ、かりました。", "いいえ、かりません。", "はい、ペンです。"],
      benar: "ええ、どうぞ。",
      opsiArti: {
        "ええ、どうぞ。": "Ya, silakan. — benar, memberi izin",
        "ええ、かりました。": "Ya, sudah meminjam — bukan jawaban izin",
        "いいえ、かりません。": "Tidak, tidak meminjam — tidak menjawab",
        "はい、ペンです。": "Ya, ini pena — tidak nyambung"
      },
      penjelasan: "Untuk memberi izin cukup ええ、どうぞ atau いいですよ. Untuk menolak halus: すみません、いま つかって います (maaf, sedang saya pakai).",
      kata: [{ k: "借りる", b: "かりる", a: "meminjam" }, { k: "どうぞ", b: "どうぞ", a: "silakan" }]
    },
    {
      id: 915, tipe: "kaiwa",
      teks: "もしもし、田中さんのおたくですか。山田ですが。",
      tts: "もしもし、たなかさんの おたくですか。やまだですが。",
      romaji: "Moshi moshi, Tanaka-san no otaku desu ka. Yamada desu ga.",
      arti: "Halo, apakah ini rumah Tanaka? Saya Yamada. — jawaban di telepon yang wajar?",
      opsi: ["はい、田中ですが、いつも おせわに なって います。", "はい、田中さんは いません。", "いいえ、でんわは ありません。", "はい、山田さん ですね。"],
      benar: "はい、田中ですが、いつも おせわに なって います。",
      opsiArti: {
        "はい、田中ですが、いつも おせわに なって います。": "Ya, saya Tanaka, terima kasih selalu dibantu — benar dan sopan",
        "はい、田中さんは いません。": "kalau Tanaka sendiri yang mengangkat, tidak wajar",
        "いいえ、でんわは ありません。": "tidak menjawab",
        "はい、山田さん ですね。": "mengira penelepon adalah Yamada padahal yang menelepon Yamada"
      },
      penjelasan: "Saat menelepon, 〜ですが dipakai untuk membuka percakapan dengan sopan. Jika yang mengangkat adalah orang yang dituju, jawab はい、田中ですが. おせわに なって います = salam untuk orang yang sudah dikenal.",
      kata: [{ k: "お宅", b: "おたく", a: "rumah (orang lain)" }, { k: "世話", b: "せわ", a: "bantuan/perhatian" }]
    },
    {
      id: 916, tipe: "kaiwa",
      teks: "すみません、しつもんが あるのですが。",
      tts: "すみません、しつもんが あるのですが。",
      romaji: "Sumimasen, shitsumon ga aru no desu ga.",
      arti: "Maaf, saya ada pertanyaan. — jawaban staff yang wajar?",
      opsi: ["はい、なんでしょう。", "はい、しつもんです。", "いいえ、しつもんは ありません。", "はい、しつれいします。"],
      benar: "はい、なんでしょう。",
      opsiArti: {
        "はい、なんでしょう。": "Ya, ada apa? — benar, mengundang pertanyaan",
        "はい、しつもんです。": "Ya, ini pertanyaan — hanya mengulang",
        "いいえ、しつもんは ありません。": "menolak padahal ada pertanyaan",
        "はい、しつれいします。": "Ya, permisi — dipakai saat keluar ruangan"
      },
      penjelasan: "なんでしょう (atau 何でしょうか) adalah cara sopan menanyakan isi pertanyaan. Bentuk 〜のですが di akhir kalimat berfungsi membuka topik dengan halus.",
      kata: [{ k: "質問", b: "しつもん", a: "pertanyaan" }, { k: "何でしょう", b: "なんでしょう", a: "ada apa ya" }]
    }
  ],

  /* ================= 10. カタカナ語 ================= */
  "katakana": [
    {
      id: 1013, tipe: "pilih",
      teks: "エレベーターより <u>エスカレーター</u>の ほうが すきです。",
      tts: "エレベーターより エスカレーターの ほうが すきです。",
      romaji: "Erebeeetaa yori esukareetaa no hou ga suki desu.",
      arti: "Saya lebih suka eskalator daripada lift.",
      opsi: ["eskalator", "lift", "tangga darurat", "pintu otomatis"],
      benar: "eskalator",
      opsiArti: {
        "eskalator": "escalator — benar",
        "lift": "エレベーター",
        "tangga darurat": "非常階段 (ひじょうかいだん)",
        "pintu otomatis": "自動ドア (じどうドア)"
      },
      penjelasan: "エスカレーター = eskalator, エレベーター = lift. Perhatikan pola より〜の ほうが すき untuk membandingkan kesukaan.",
      kata: [{ k: "エスカレーター", b: "エスカレーター", a: "eskalator" }, { k: "階段", b: "かいだん", a: "tangga" }]
    },
    {
      id: 1014, tipe: "pilih",
      teks: "3時に <u>ミーティング</u>が あります。",
      tts: "さんじに ミーティングが あります。",
      romaji: "San-ji ni miitingu ga arimasu.",
      arti: "Jam 3 ada rapat.",
      opsi: ["rapat", "pesta", "perjalanan", "wawancara"],
      benar: "rapat",
      opsiArti: {
        "rapat": "meeting — benar",
        "pesta": "パーティー",
        "perjalanan": "旅行 / ツアー",
        "wawancara": "面接 (めんせつ) / インタビュー"
      },
      penjelasan: "ミーティング = rapat (meeting). Padanan Jepangnya 会議 (かいぎ). 面接 = wawancara kerja, インタビュー = wawancara media.",
      kata: [{ k: "会議", b: "かいぎ", a: "rapat" }, { k: "面接", b: "めんせつ", a: "wawancara" }]
    },
    {
      id: 1015, tipe: "pilih",
      teks: "この みせは <u>サービス</u>が いいです。",
      tts: "この みせは サービスが いいです。",
      romaji: "Kono mise wa saabisu ga ii desu.",
      arti: "Pelayanan toko ini bagus.",
      opsi: ["pelayanan", "harga", "barang", "tempat"],
      benar: "pelayanan",
      opsiArti: {
        "pelayanan": "service — benar",
        "harga": "値段 (ねだん)",
        "barang": "商品 (しょうひん)",
        "tempat": "場所 (ばしょ)"
      },
      penjelasan: "サービス dalam bahasa Jepang sehari-hari paling sering berarti 'pelayanan', bukan 'gratis'. Untuk gratis dipakai 無料 (むりょう).",
      kata: [{ k: "無料", b: "むりょう", a: "gratis" }, { k: "値段", b: "ねだん", a: "harga" }]
    },
    {
      id: 1016, tipe: "pilih",
      teks: "この シャツは サイズが あいません。もう 少し 大きい<u>サイズ</u>は ありますか。",
      tts: "この シャツは サイズが あいません。もう すこし おおきい サイズは ありますか。",
      romaji: "Kono shatsu wa saizu ga aimasen. Mou sukoshi ookii saizu wa arimasu ka.",
      arti: "Kemeja ini ukurannya tidak pas. Ada ukuran yang lebih besar?",
      opsi: ["ukuran", "warna", "harga", "bahan"],
      benar: "ukuran",
      opsiArti: {
        "ukuran": "size — benar",
        "warna": "色 (いろ)",
        "harga": "値段 (ねだん)",
        "bahan": "材料 (ざいりょう) / 生地 (きじ)"
      },
      penjelasan: "サイズ = ukuran. サイズが 合う (あう) = ukurannya pas. Perhatikan もう 少し = sedikit lagi.",
      kata: [{ k: "合う", b: "あう", a: "cocok/pas" }, { k: "色", b: "いろ", a: "warna" }]
    }
  ]
};
