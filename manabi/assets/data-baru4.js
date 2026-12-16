/* 学び — Tangga baru (paket 6)
   26. 依頼・勧誘 — meminta, mengajak, mengizinkan, melarang
   Semua soal orisinal, level N4.5. */

const STAGES_BARU_4 = [
  {
    kode: "irai",
    nama: "依頼・勧誘",
    judul: "Minta & Mengajak",
    ikon: "依頼",
    ket: "〜てください (minta), 〜ませんか (mengajak), 〜てもいい (boleh), 〜てはいけない (tidak boleh).",
    soal: [
      {
        id: 2601, tipe: "pilih",
        teks: "すみません、しおを <u>（　）</u> ください。",
        tts: "すみません、しおを とって ください。",
        romaji: "Sumimasen, shio o totte kudasai.",
        arti: "Permisi, tolong ambilkan garam.",
        opsi: ["とって", "とる", "とった", "とります"],
        benar: "とって",
        opsiArti: {
          "とって": "bentuk て — benar untuk 〜て ください",
          "とる": "bentuk kamus — tidak bisa langsung + ください",
          "とった": "bentuk lampau — salah",
          "とります": "bentuk sopan — salah sebelum ください"
        },
        penjelasan: "Permintaan memakai 〜て ください, jadi kata kerjanya bentuk て: とる → とって ください.",
        kata: [{ k: "取る", b: "とる", a: "mengambil" }, { k: "塩", b: "しお", a: "garam" }]
      },
      {
        id: 2602, tipe: "pilih",
        teks: "いっしょに おひるごはんを 食べ<u>（　）</u>。",
        tts: "いっしょに おひるごはんを たべませんか。",
        romaji: "Issho ni ohirugohan o tabemasen ka.",
        arti: "Mau makan siang bersama?",
        opsi: ["ませんか", "ましょう", "ますか", "てください"],
        benar: "ませんか",
        opsiArti: {
          "ませんか": "maukah ~? — benar, ajakan halus yang menunggu jawaban",
          "ましょう": "mari ~ — mengajak, tetapi tidak menanyakan keinginan lawan",
          "ますか": "apakah ~? — pertanyaan biasa, bukan ajakan",
          "てください": "tolong ~ — perintah halus, bukan ajakan"
        },
        penjelasan: "〜ませんか = ajakan halus yang memberi kesempatan lawan untuk menolak. 〜ましょう = mari, lebih sepihak.",
        kata: [{ k: "一緒に", b: "いっしょに", a: "bersama" }, { k: "昼ご飯", b: "ひるごはん", a: "makan siang" }]
      },
      {
        id: 2603, tipe: "pilih",
        teks: "つかれましたね。すこし 休み<u>（　）</u>。",
        tts: "つかれましたね。すこし やすみましょう。",
        romaji: "Tsukaremashita ne. Sukoshi yasumimashou.",
        arti: "Kita lelah, ya. Mari istirahat sebentar.",
        opsi: ["ましょう", "ませんか", "ますか", "てください"],
        benar: "ましょう",
        opsiArti: {
          "ましょう": "mari ~ — benar, mengajak bersama-sama",
          "ませんか": "maukah ~? — bentuk bertanya, kurang cocok setelah つかれましたね",
          "ますか": "apakah ~? — pertanyaan biasa",
          "てください": "tolong ~ — menyuruh, bukan mengajak"
        },
        penjelasan: "〜ましょう = mari kita ~, dipakai saat pembicara ikut serta dalam kegiatan. 〜ませんか lebih bertanya.",
        kata: [{ k: "疲れる", b: "つかれる", a: "lelah" }, { k: "休む", b: "やすむ", a: "istirahat" }]
      },
      {
        id: 2604, tipe: "pilih",
        teks: "「ここで たばこを すっても いいですか。」「いいえ、<u>（　）</u>。」",
        tts: "ここで たばこを すっても いいですか。いいえ、すっては いけません。",
        romaji: "Koko de tabako o sutte mo ii desu ka. Iie, sutte wa ikemasen.",
        arti: "“Boleh merokok di sini?” “Tidak, tidak boleh.”",
        opsi: ["すっては いけません", "すっても いいです", "すって ください", "すみません"],
        benar: "すっては いけません",
        opsiArti: {
          "すっては いけません": "tidak boleh — benar, jawaban untuk larangan",
          "すっても いいです": "boleh — bertentangan dengan いいえ",
          "すって ください": "silakan merokok — bertentangan dengan いいえ",
          "すみません": "maaf — bukan jawaban izin"
        },
        penjelasan: "〜ては いけません = tidak boleh. Pertanyaan 〜ても いいですか (boleh?) dijawab dengan はい、いいです atau いいえ、〜ては いけません.",
        kata: [{ k: "煙草", b: "たばこ", a: "rokok" }, { k: "吸う", b: "すう", a: "menghisap" }]
      },
      {
        id: 2605, tipe: "pilih",
        teks: "「この ペン、<u>（　）</u> いいですか。」「ええ、どうぞ。」",
        tts: "この ペン、つかっても いいですか。ええ、どうぞ。",
        romaji: "Kono pen, tsukatte mo ii desu ka. Ee, douzo.",
        arti: "“Boleh saya pakai pulpen ini?” “Ya, silakan.”",
        opsi: ["つかっても", "つかっては", "つかうと", "つかえば"],
        benar: "つかっても",
        opsiArti: {
          "つかっても": "〜ても いい = boleh — benar",
          "つかっては": "〜ては いけない = tidak boleh — berlawanan dengan どうぞ",
          "つかうと": "kalau dipakai — bukan izin",
          "つかえば": "kalau memakai — bukan izin"
        },
        penjelasan: "Meminta izin memakai 〜ても いいですか. Jawaban mengizinkan: ええ、どうぞ / はい、いいですよ.",
        kata: [{ k: "使う", b: "つかう", a: "memakai" }, { k: "どうぞ", b: "どうぞ", a: "silakan" }]
      },
      {
        id: 2606, tipe: "pilih",
        teks: "ここに 車を とめ<u>（　）</u>。",
        tts: "ここに くるまを とめては いけません。",
        romaji: "Koko ni kuruma o tomete wa ikemasen.",
        arti: "Tidak boleh memarkir mobil di sini.",
        opsi: ["ては いけません", "ても いいです", "てください", "ませんか"],
        benar: "ては いけません",
        opsiArti: {
          "ては いけません": "tidak boleh — benar, larangan",
          "ても いいです": "boleh — kebalikannya",
          "てください": "tolong ~ — menyuruh melakukan, bukan melarang",
          "ませんか": "maukah ~? — ajakan"
        },
        penjelasan: "〜ては いけません = larangan. Di rambu sering muncul bentuk ringkas 駐車禁止.",
        kata: [{ k: "止める", b: "とめる", a: "memarkir/menghentikan" }, { k: "車", b: "くるま", a: "mobil" }]
      },
      {
        id: 2607, tipe: "pilih",
        teks: "この ボタンを 押し<u>（　）</u> ください。",
        tts: "この ボタンを おして ください。",
        romaji: "Kono botan o oshite kudasai.",
        arti: "Tolong tekan tombol ini.",
        opsi: ["て", "た", "る", "ます"],
        benar: "て",
        opsiArti: {
          "て": "bentuk て — benar sebelum ください",
          "た": "bentuk lampau — salah",
          "る": "bentuk kamus — salah",
          "ます": "bentuk sopan — salah"
        },
        penjelasan: "Pola permintaan: kata kerja bentuk て + ください. 押す → 押して ください.",
        kata: [{ k: "押す", b: "おす", a: "menekan" }, { k: "ボタン", b: "ぼたん", a: "tombol" }]
      },
      {
        id: 2608, tipe: "pilih",
        teks: "あした ひまだったら、えいがを 見に <u>（　）</u>。",
        tts: "あした ひまだったら、えいがを みに いきませんか。",
        romaji: "Ashita hima dattara, eiga o mi ni ikimasen ka.",
        arti: "Kalau besok luang, mau pergi menonton film?",
        opsi: ["いきませんか", "いきましょう", "いきますか", "いってください"],
        benar: "いきませんか",
        opsiArti: {
          "いきませんか": "mau pergi ~? — benar, ajakan halus",
          "いきましょう": "mari pergi — lebih memutuskan sendiri",
          "いきますか": "apakah pergi? — pertanyaan informasi",
          "いってください": "tolong pergi — perintah"
        },
        penjelasan: "Ajakan halus memakai 〜ませんか, terutama bila belum tahu keinginan lawan. 〜ましょう dipakai bila keduanya sudah sepakat.",
        kata: [{ k: "暇", b: "ひま", a: "luang" }, { k: "映画", b: "えいが", a: "film" }]
      },
      {
        id: 2609, tipe: "pilih",
        teks: "ここで 写真を とって<u>（　）</u> いいですか。",
        tts: "ここで しゃしんを とっても いいですか。",
        romaji: "Koko de shashin o totte mo ii desu ka.",
        arti: "Bolehkah saya berfoto di sini?",
        opsi: ["も", "は", "が", "を"],
        benar: "も",
        opsiArti: {
          "も": "〜ても いい = boleh — benar",
          "は": "〜ては いけない = tidak boleh — berlawanan",
          "が": "tidak membentuk pola izin",
          "を": "tidak membentuk pola izin"
        },
        penjelasan: "Pola izin: 〜ても いいですか. Jangan tertukar dengan larangan 〜ては いけません.",
        kata: [{ k: "写真", b: "しゃしん", a: "foto" }, { k: "撮る", b: "とる", a: "memotret" }]
      },
      {
        id: 2610, tipe: "pilih",
        teks: "まだ しゅくだいが あるので、<u>（　）</u>。",
        tts: "まだ しゅくだいが あるので、あそびに いけません。",
        romaji: "Mada shukudai ga aru node, asobi ni ikemasen.",
        arti: "Karena masih ada PR, saya tidak bisa pergi bermain.",
        opsi: ["あそびに いけません", "あそびに いきませんか", "あそびに いきましょう", "あそびに いってください"],
        benar: "あそびに いけません",
        opsiArti: {
          "あそびに いけません": "tidak bisa pergi — benar, alasan しゅくだいが ある",
          "あそびに いきませんか": "mau pergi? — ajakan, bukan penolakan",
          "あそびに いきましょう": "mari pergi — berlawanan dengan alasan",
          "あそびに いってください": "tolong pergi — tidak masuk akal"
        },
        penjelasan: "Bentuk potensial negatif いけません = tidak bisa pergi. Karena ada halangan (PR), ini penolakan halus.",
        kata: [{ k: "宿題", b: "しゅくだい", a: "PR" }, { k: "遊ぶ", b: "あそぶ", a: "bermain" }]
      },
      {
        id: 2611, tipe: "pilih",
        teks: "「お茶を もう いかがですか。」「いいえ、もう <u>（　）</u>。」",
        tts: "おちゃを もう いかがですか。いいえ、もう けっこうです。",
        romaji: "Ocha o mou ikaga desu ka. Iie, mou kekkou desu.",
        arti: "“Mau teh lagi?” “Tidak, terima kasih (sudah cukup).”",
        opsi: ["けっこうです", "ください", "いりませんか", "どうぞ"],
        benar: "けっこうです",
        opsiArti: {
          "けっこうです": "sudah cukup / tidak perlu — benar, penolakan sopan",
          "ください": "tolong beri — menerima, bukan menolak",
          "いりませんか": "apakah tidak perlu? — pertanyaan, bukan jawaban",
          "どうぞ": "silakan — memberi, bukan menolak"
        },
        penjelasan: "けっこうです dipakai untuk menolak tawaran dengan sopan. Padanan lainnya: もう 十分です, いりません.",
        kata: [{ k: "結構", b: "けっこう", a: "cukup/baik" }, { k: "如何", b: "いかが", a: "bagaimana" }]
      },
      {
        id: 2612, tipe: "pilih",
        teks: "この へやで 大きな 声を <u>（　）</u> ください。",
        tts: "この へやで おおきな こえを ださないで ください。",
        romaji: "Kono heya de ookina koe o dasanai de kudasai.",
        arti: "Tolong jangan bersuara keras di ruangan ini.",
        opsi: ["出さないで", "出して", "出さなくて", "出さない"],
        benar: "出さないで",
        opsiArti: {
          "出さないで": "〜ないで ください = tolong jangan — benar",
          "出して": "〜て ください = tolong lakukan — kebalikannya",
          "出さなくて": "bentuk negatif て — bukan pola permintaan",
          "出さない": "bentuk negatif biasa — belum menjadi permintaan"
        },
        penjelasan: "Permintaan negatif: kata kerja bentuk ない + で ください. 出す → 出さない → 出さないで ください.",
        kata: [{ k: "声", b: "こえ", a: "suara" }, { k: "出す", b: "だす", a: "mengeluarkan" }]
      },
      {
        id: 2613, tipe: "pilih",
        teks: "「しゃしんを とっても いいですか。」「すみません、ここでは <u>（　）</u>。」",
        tts: "しゃしんを とっても いいですか。すみません、ここでは とらないで ください。",
        romaji: "Shashin o totte mo ii desu ka. Sumimasen, koko de wa toranai de kudasai.",
        arti: "“Boleh berfoto?” “Maaf, di sini tolong jangan.”",
        opsi: ["とらないで ください", "とって ください", "とっても いいです", "とりましょう"],
        benar: "とらないで ください",
        opsiArti: {
          "とらないで ください": "tolong jangan ~ — benar, penolakan halus",
          "とって ください": "tolong foto — kebalikannya",
          "とっても いいです": "boleh — bertentangan dengan すみません",
          "とりましょう": "mari foto — tidak masuk akal"
        },
        penjelasan: "Menolak izin dengan sopan: すみません + 〜ないで ください. Lebih halus daripada 〜ては いけません.",
        kata: [{ k: "撮る", b: "とる", a: "memotret" }, { k: "写真", b: "しゃしん", a: "foto" }]
      },
      {
        id: 2614, tipe: "pilih",
        teks: "のどが かわきましたね。なにか 飲み<u>（　）</u>。",
        tts: "のどが かわきましたね。なにか のみませんか。",
        romaji: "Nodo ga kawakimashita ne. Nanika nomimasen ka.",
        arti: "Kita haus, ya. Mau minum sesuatu?",
        opsi: ["ませんか", "ましょう", "ますか", "てください"],
        benar: "ませんか",
        opsiArti: {
          "ませんか": "mau ~? — benar, menawarkan pilihan",
          "ましょう": "mari ~ — sedikit memaksa",
          "ますか": "apakah ~? — pertanyaan biasa",
          "てください": "tolong ~ — perintah"
        },
        penjelasan: "Menawarkan sesuatu kepada lawan memakai 〜ませんか. なにか 飲みませんか = mau minum sesuatu?",
        kata: [{ k: "喉", b: "のど", a: "tenggorokan" }, { k: "乾く", b: "かわく", a: "kering/haus" }]
      },
      {
        id: 2615, tipe: "pilih",
        teks: "でんしゃの 中では 大きな 音で 音楽を 聞い<u>（　）</u>。",
        tts: "でんしゃの なかでは おおきな おとで おんがくを きいては いけません。",
        romaji: "Densha no naka de wa ookina oto de ongaku o kiite wa ikemasen.",
        arti: "Di dalam kereta, tidak boleh mendengarkan musik dengan suara keras.",
        opsi: ["ては いけません", "ても いいです", "てください", "ませんか"],
        benar: "ては いけません",
        opsiArti: {
          "ては いけません": "tidak boleh — benar, aturan",
          "ても いいです": "boleh — kebalikannya",
          "てください": "tolong ~ — bukan larangan",
          "ませんか": "maukah ~? — ajakan"
        },
        penjelasan: "Aturan larangan memakai 〜ては いけません. Bentuk tulisannya sering 〜てはいけません tanpa spasi.",
        kata: [{ k: "音楽", b: "おんがく", a: "musik" }, { k: "聞く", b: "きく", a: "mendengar" }]
      },
      {
        id: 2616, tipe: "pilih",
        teks: "「いっしょに 帰りませんか。」「ええ、<u>（　）</u>。」",
        tts: "いっしょに かえりませんか。ええ、かえりましょう。",
        romaji: "Issho ni kaerimasen ka. Ee, kaerimashou.",
        arti: "“Mau pulang bersama?” “Ya, ayo.”",
        opsi: ["かえりましょう", "かえりません", "かえりますか", "かえってください"],
        benar: "かえりましょう",
        opsiArti: {
          "かえりましょう": "mari pulang — benar, menerima ajakan",
          "かえりません": "tidak pulang — menolak",
          "かえりますか": "apakah pulang? — balik bertanya",
          "かえってください": "tolong pulang — menyuruh"
        },
        penjelasan: "Ajakan 〜ませんか diterima dengan 〜ましょう. Kalau menolak: すみません、ちょっと….",
        kata: [{ k: "帰る", b: "かえる", a: "pulang" }, { k: "一緒に", b: "いっしょに", a: "bersama" }]
      }
    ]
  }
];
