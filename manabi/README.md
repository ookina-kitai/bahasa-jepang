# 学び — Manabi

Aplikasi latihan bahasa Jepang level **N4.5** (di antara N5 dan N4). Semua soal, kalimat, pilihan, dan penjelasan ditulis orisinal — tidak ada yang disalin dari PDF mana pun.

Nama **学び** (manabi) berarti "belajar". Logo maskot diambil dari `おおきない きたい 日本語学習バッジ.png` — potongan karakter berjempol — dan palet warnanya (langit biru, merah kuas, sakura pink, kuning) dipakai untuk seluruh antarmuka, baik tema terang maupun malam.

## Cara pakai

Buka `index.html` di browser (klik dua kali). Tidak butuh server, tidak butuh internet.

Kalau ingin lewat server lokal:

```
npx serve .
```

## Isi

- **431 soal** dalam 26 tangga:
  | Tangga | Jenis | Soal |
  |---|---|---|
  | 1 | 漢字の読み — baca kanji | 20 |
  | 2 | 漢字の書き — tulis kanji | 20 |
  | 3 | 語彙 — pilih kata | 20 |
  | 4 | 文法 — tata bahasa | 20 |
  | 5 | 読解 — baca teks pendek | 14 |
  | 6 | 聴解 — menyimak | 14 |
  | 7 | 文法・ならべかえ — susun kalimat | 16 |
  | 8 | 語彙・同じ意味 — kata searti | 19 |
  | 9 | 会話表現 — respon percakapan | 16 |
  | 10 | カタカナ語 — kata serapan | 16 |
  | 11 | 動詞の形 — bentuk kata kerja | 16 |
  | 12 | 反対語 — lawan kata | 19 |
  | 13 | 助数詞 — kata bantu hitung | 16 |
  | 14 | 自動詞・他動詞 — intransitif/transitif | 16 |
  | 15 | 語彙・使い方 — pemakaian kata | 16 |
  | 16 | 文法・文章のなか — lengkapi teks | 16 |
  | 17 | 読解・情報さがし — cari informasi | 13 |
  | 18 | つなぎことば — kata sambung | 16 |
  | 19 | こそあど言葉 — kata penunjuk | 16 |
  | 20 | 可能形 — bentuk "bisa" | 16 |
  | 21 | 受身形 — bentuk pasif | 16 |
  | 22 | 位置・方向 — posisi & arah | 16 |
  | 23 | 副詞 — adverbia | 16 |
  | 24 | 授受表現 — memberi & menerima | 16 |
  | 25 | 接尾辞・様子 — akhiran & kesan | 16 |
  | 26 | 依頼・勧誘 — minta & mengajak | 16 |

- **Panel evaluasi** setiap jawaban: kalimat lengkap, romaji, arti, alasan, arti semua pilihan, dan daftar kosakata.
- **単語帳** (buku kosakata): kumpulan kata dari soal yang sudah kamu jawab benar, bisa dicari.
- **Mode 復習**: soal yang pernah salah dikumpulkan lagi.
- **Mode campur**: 30 soal acak dari tangga yang sudah kamu buka.
- **Ujian Kilat (腕だめし)**: 20 soal acak, waktu 15 menit, dengan timer di kanan atas.
- **Mode 書き取り**: jawab dengan mengetik, bukan memilih. Ada papan kana untuk perangkat tanpa IME Jepang. Cocok untuk 263 soal yang jawabannya kana pendek.
- **Target harian**: tentukan berapa soal benar per hari; progres muncul di header peta dan di panel Statistik.
- **Statistik**: ringkasan pernah benar / hafal / perlu 復習 per tangga, plus total bintang.
- **Tema malam**: tombol 🌙/☀ di header; tema awal mengikuti pengaturan sistem.
- **Progres** disimpan di `localStorage` browser.

## Aturan

- Lulus tangga jika benar ≥80%.
- ⭐⭐⭐ jika sempurna, ⭐⭐ jika salah paling banyak 2, ⭐ jika lulus.
- Soal yang benar dua kali beruntun dihitung **hafal**.
- Tekan angka `1`–`9` untuk memilih jawaban dengan keyboard.
- Bagian rumpang ditandai kotak bergaris putus-putus; setelah dijawab, kotak langsung terisi jawabanmu (hijau = tepat, merah = belum).
- **Ujian Kilat** memakai 20 soal acak dengan batas waktu 15 menit; hasilnya tidak mengubah bintang tangga, tetapi soal yang salah masuk 復習.
- Tombol 🌙/☀ di header mengganti tema; pilihan tema ikut tersimpan.
- Menjawab benar minimal satu soal per hari menambah runtun 🔥 harian.
- **Mode 書き取り** hanya untuk soal yang jawabannya kana pendek (≤12 huruf, tanpa kanji). Jawaban berkanji dikecualikan karena butuh IME Jepang. Spasi, tanda baca, dan perbedaan hiragana/katakana diabaikan saat memeriksa.
- **Target harian** bisa diubah di panel Statistik (1–200 soal). Hitungan kembali ke nol setiap hari; runtun 🔥 tetap tersimpan.
- Di panel **Statistik** ada tombol untuk menghapus semua progres (dengan konfirmasi).

## Suara

Menyimak dan tombol 🔊 memakai **Web Speech API** (`speechSynthesis`, `ja-JP`) dari perangkatmu. Kalau perangkat tidak punya suara Jepang, teks tetap bisa dibaca lewat tombol **👁 Lihat teks**.

## Struktur

```
kotoba-no-kaidan/
├── index.html              # kerangka layar
├── assets/
│   ├── style.css           # palet ceria dari logo (terang & malam)
│   ├── logo.png            # logo 学び (256 px, bulat)
│   ├── logo-192.png        # ikon apple-touch
│   ├── favicon.png         # ikon tab browser
│   ├── data.js             # 18 tangga inti (STAGES)
│   ├── data-tambahan.js    # paket soal tambahan 1 — tangga 1–4
│   ├── data-tambahan2.js   # paket soal tambahan 2 — tangga 5–10
│   ├── data-tambahan3.js   # paket soal tambahan 3 — tangga 11–14
│   ├── data-tambahan4.js   # paket soal tambahan 4 — tangga 15–18
│   ├── data-baru.js        # tangga baru 19–22 (STAGES_BARU)
│   ├── data-tambahan5.js   # paket soal tambahan 5 — pelengkap tangga 19–22
│   ├── data-baru2.js       # tangga baru 23 (STAGES_BARU_2)
│   ├── data-baru3.js       # tangga baru 24–25 (STAGES_BARU_3)
│   ├── data-baru4.js       # tangga baru 26 (STAGES_BARU_4)
│   └── app.js              # mesin latihan
└── README.md
```

Urutan `<script>` di `index.html` penting: semua file data dimuat **sebelum** `app.js`. `app.js` mendaftarkan semua `STAGES_BARU*` lebih dulu, lalu menggabungkan setiap `TAMBAHAN_*` ke tangga dengan `kode` yang sama (id yang sudah ada dilewati, jadi aman dimuat dua kali).

## Menambah soal

### Cara cepat: paket tambahan

Buat file baru, misalnya `assets/data-tambahan6.js`:

```js
const TAMBAHAN_6 = {
  "kanji-baca": [ /* soal… */ ],
  "goi": [ /* soal… */ ]
};
```

Lalu tambahkan `<script src="assets/data-tambahan6.js"></script>` sebelum `app.js` dan daftarkan di fungsi `gabungSoal()` pada `app.js`. Kunci objek adalah `kode` tangga, bukan nomor tangga.

### Menambah tangga baru

Tambahkan objek stage ke salah satu array `STAGES_BARU*` (mis. `assets/data-baru.js`) lalu daftarkan array itu di `gabungSoal()`:

```js
{
  kode: "kode-unik",
  nama: "日本語の名前",
  judul: "Judul Indonesia",
  ikon: "字",
  ket: "Penjelasan singkat untuk tooltip kartu tangga.",
  soal: [ /* soal… */ ]
}
```

Kartu di peta, statistik, dan hitungan total soal akan menyesuaikan otomatis.

### Penanda bagian kosong

Tiga bentuk penanda ini diperlakukan sama dan dirender sebagai **kotak kosong bergaris putus-putus** yang mencolok:

| Penanda di data | Dipakai untuk |
|---|---|
| `<u>（　）</u>` | soal pilihan / tata bahasa / kata bantu hitung |
| `（　）` (tanpa `<u>`) | tetap dikenali dan tetap jadi kotak |
| `【　】` | soal `bunshou` (teks panjang) dan kata sambung |

Aturan penulisan:

- Satu soal = satu kotak. Kalau ada lebih dari satu, kotak diberi nomor kecil dan petunjuk di atas soal menyebutkan jumlahnya.
- Jangan menaruh tag HTML di dalam `tts` — `tts` dibaca mesin suara, jadi tulis kalimat lengkap tanpa penanda.
- Panel evaluasi otomatis mengisi kotak dengan `benar` (kelas `.terisi`, hijau). Tidak perlu menulis ulang kalimat di `penjelasan`.
- Untuk `bunshou`, pastikan `teks` dan `wacana` memakai penanda yang sama, dan `lengkap` = `teks` dengan penanda diganti `benar`.

### Skema soal

Tambahkan objek ke `soal` pada salah satu stage:

```js
{
  id: 999,                 // harus unik
  tipe: "pilih",           // kanji-baca | kanji-tulis | pilih | dokkai | choukai | susun | kaiwa | youhou | bunshou
  teks: "わたしは 毎日 日本語<u>（　）</u>べんきょうします。",
  tts: "わたしは まいにち にほんごを べんきょうします。",
  romaji: "Watashi wa mainichi nihongo o benkyou shimasu.",
  arti: "Saya belajar bahasa Jepang setiap hari.",
  opsi: ["を", "が", "に", "で"],
  benar: "を",
  opsiArti: { "を": "penanda objek — benar", "が": "...", "に": "...", "で": "..." },
  penjelasan: "Penjelasan singkat kenapa jawabannya itu.",
  kata: [{ k: "勉強する", b: "べんきょうする", a: "belajar" }]
}
```

Untuk `dokkai` tambahkan `tanya`; untuk `choukai` isi `teks: ""`, `tanya`, dan `skrip`; untuk `kaiwa` isi `teks` dengan kalimat lawan bicara (tanpa tanda kutip — aplikasi menambahkannya).

Untuk `youhou` (pemakaian kata), `teks` berisi kata yang diuji dan opsi berisi kalimat utuh:

```js
{
  id: 999, tipe: "youhou",
  teks: "ひろう（拾う）",         // tampil besar di kartu soal
  opsi: ["こうえんで ごみを ひろいました。", "…", "…", "…"],
  benar: "こうえんで ごみを ひろいました。",
  opsiArti: { "こうえんで ごみを ひろいました。": "…", … },
  penjelasan: "…",
  kata: [{ k: "拾う", b: "ひろう", a: "memungut" }]
}
```

Untuk `bunshou` (lengkapi teks), `teks` adalah kalimat dengan penanda `【　】`, `wacana` adalah teks utuh dengan penanda yang sama, dan `lengkap` adalah kalimat setelah diisi:

```js
{
  id: 999, tipe: "bunshou",
  teks: "12時【　】 ごみを ひろいます。",
  wacana: "みなさんへ\n\nあつまりは 9時で、12時【　】 ごみを ひろいます。…",
  lengkap: "12時まで ごみを ひろいます。",
  opsi: ["まで", "までに", "から", "ごろ"],
  benar: "まで",
  opsiArti: { … }, penjelasan: "…", kata: [ … ]
}
```

Untuk `susun` (susun kalimat), isi `teks: ""` dan gunakan `potongan` — kalimat `benar` dibentuk dari potongan yang digabung dengan spasi:

```js
{
  id: 999, tipe: "susun",
  teks: "",
  arti: "Saya belajar bahasa Jepang setiap hari.",
  potongan: ["わたしは", "毎日", "日本語を", "べんきょうします"],
  benar: "わたしは 毎日 日本語を べんきょうします",   // harus = potongan.join(" ")
  tts: "わたしは まいにち にほんごを べんきょうします。",
  romaji: "Watashi wa mainichi nihongo o benkyou shimasu.",
  penjelasan: "Urutan: subjek → waktu → objek → kata kerja.",
  kata: [{ k: "毎日", b: "まいにち", a: "setiap hari" }]
}
```
