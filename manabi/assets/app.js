/* 学び — Manabi
   Mesin latihan: 26 tangga (stage), mode tangga, 復習, campur, ujian kilat, dan 書き取り. */

/* ---------- gabung paket soal tambahan ---------- */
(function gabungSoal() {
  // 1) daftarkan tangga baru lebih dulu
  const daftarBaru = [];
  if (typeof STAGES_BARU !== "undefined") daftarBaru.push(...STAGES_BARU);
  if (typeof STAGES_BARU_2 !== "undefined") daftarBaru.push(...STAGES_BARU_2);
  if (typeof STAGES_BARU_3 !== "undefined") daftarBaru.push(...STAGES_BARU_3);
  if (typeof STAGES_BARU_4 !== "undefined") daftarBaru.push(...STAGES_BARU_4);
  const kodeAda = new Set(STAGES.map(s => s.kode));
  for (const st of daftarBaru) if (!kodeAda.has(st.kode)) { STAGES.push(st); kodeAda.add(st.kode); }

  // 2) baru gabungkan soal tambahan ke tangga yang sesuai
  const paket = [];
  if (typeof TAMBAHAN_1 !== "undefined") paket.push(TAMBAHAN_1);
  if (typeof TAMBAHAN_2 !== "undefined") paket.push(TAMBAHAN_2);
  if (typeof TAMBAHAN_3 !== "undefined") paket.push(TAMBAHAN_3);
  if (typeof TAMBAHAN_4 !== "undefined") paket.push(TAMBAHAN_4);
  if (typeof TAMBAHAN_5 !== "undefined") paket.push(TAMBAHAN_5);

  for (const p of paket) {
    for (const kode in p) {
      const st = STAGES.find(s => s.kode === kode);
      if (!st) continue;
      const ada = new Set(st.soal.map(q => q.id));
      for (const q of p[kode]) if (!ada.has(q.id)) st.soal.push(q);
    }
  }
})();

const $ = id => document.getElementById(id);
const acak = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const totalSoal = STAGES.reduce((n, s) => n + s.soal.length, 0);

/* ---------- penyimpanan ---------- */
const KUNCI = "kotobanokaidan_v1";
let S = { v: 1, m: {}, b: {}, k: {}, terakhir: {}, tema: null,
  hari: { terakhir: null, runtun: 0, total: 0, benar: 0, target: 10 },
  ketik: false };
let bisaSimpan = false;

function muat() {
  try {
    const d = localStorage.getItem(KUNCI);
    if (d) S = Object.assign({}, S, JSON.parse(d));
    if (S.v !== 1) S = { v: 1, m: {}, b: {}, k: {}, terakhir: {}, tema: null,
      hari: { terakhir: null, runtun: 0, total: 0, benar: 0, target: 10 }, ketik: false };
    S.m = S.m || {}; S.b = S.b || {}; S.k = S.k || {}; S.terakhir = S.terakhir || {};
    S.hari = Object.assign({ terakhir: null, runtun: 0, total: 0, benar: 0, target: 10 }, S.hari || {});
    if (typeof S.ketik !== "boolean") S.ketik = false;
    bisaSimpan = true;
  } catch (e) { /* localStorage diblokir: main tetap jalan tanpa simpan */ }
  if (!S.tema) {
    let gelap = false;
    try { gelap = matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) {}
    S.tema = gelap ? "malam" : "terang";
  }
}
function simpan() {
  if (!bisaSimpan) return;
  try { localStorage.setItem(KUNCI, JSON.stringify(S)); } catch (e) {}
}

/* ---------- runtun & target harian ---------- */
function tanggalKunci(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/* Pastikan hitungan "hari ini" kembali ke nol saat tanggal berganti. */
function segarkanHari() {
  const t = tanggalKunci(new Date());
  if (S.hari.hitungan !== t) { S.hari.hitungan = t; S.hari.benar = 0; }
  if (typeof S.hari.target !== "number" || S.hari.target < 1) S.hari.target = 10;
}

function catatHarian() {
  const t = tanggalKunci(new Date());
  segarkanHari();
  S.hari.benar = (S.hari.benar || 0) + 1;
  if (S.hari.terakhir !== t) {
    const kemarin = tanggalKunci(new Date(Date.now() - 86400000));
    S.hari.runtun = S.hari.terakhir === kemarin ? (S.hari.runtun || 0) + 1 : 1;
    S.hari.terakhir = t;
    S.hari.total = (S.hari.total || 0) + 1;
  }
  simpan();
}

/* Berapa soal benar hari ini, dan apakah target sudah tercapai. */
function progresHari() {
  segarkanHari();
  const benar = S.hari.benar || 0;
  const target = S.hari.target || 10;
  return { benar, target, selesai: benar >= target, sisa: Math.max(0, target - benar) };
}

/* ---------- tema ---------- */
function pasangTema(t) {
  S.tema = t === "malam" ? "malam" : "terang";
  document.documentElement.dataset.tema = S.tema;
  document.documentElement.style.colorScheme = S.tema === "malam" ? "dark" : "light";
  const warnaBar = document.querySelector('meta[name="theme-color"]');
  if (warnaBar) warnaBar.content = S.tema === "malam" ? "#111f33" : "#eaf6ff";
  const b = $("tema");
  if (b) {
    b.textContent = S.tema === "malam" ? "☀" : "🌙";
    b.setAttribute("aria-label", S.tema === "malam" ? "Ganti ke tema terang" : "Ganti ke tema malam");
  }
}
function gantiTema() {
  pasangTema(S.tema === "malam" ? "terang" : "malam");
  simpan();
}

/* ---------- bunyi ---------- */
let suara = true, ac = null, pelan = false;
function bunyi(ok) {
  if (!suara) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume();
    const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime;
    o.type = "triangle";
    o.frequency.setValueAtTime(ok ? 660 : 180, t);
    if (ok) o.frequency.setValueAtTime(990, t + 0.09);
    v.gain.setValueAtTime(0.14, t);
    v.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    o.connect(v).connect(ac.destination);
    o.start(); o.stop(t + 0.3);
  } catch (e) {}
}

/* ---------- suara bahasa Jepang ---------- */
let audioSoal = null;
function stopSuara() {
  if (audioSoal) { audioSoal.pause(); audioSoal = null; }
  if (window.speechSynthesis) speechSynthesis.cancel();
}
function ucapTeks(teks) {
  if (!suara || !teks || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(teks);
  u.lang = "ja-JP";
  u.rate = pelan ? 0.6 : 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
function ucapApa(teks) {
  stopSuara();
  if (!suara) return;
  ucapTeks(teks);
}

/* ---------- state permainan ---------- */
let stage = 0, mode = "tangga", ronde = [], n = 0, hasil = [], beruntun = 0, terkunci = false;
let batasWaktu = 0, timerUjian = null;

const nilai = id => S.m[id] || 0;
const benarStage = i => STAGES[i].soal.filter(q => nilai(q.id) >= 1).length;
const hafalStage = i => STAGES[i].soal.filter(q => nilai(q.id) >= 2).length;
const hafalSemua = () => Object.values(S.m).filter(v => v >= 2).length;

function sisaWaktu() { return Math.max(0, Math.ceil((batasWaktu - Date.now()) / 1000)); }
function formatWaktu(d) {
  const m = Math.floor(d / 60), s = d % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function info() {
  const q = `soal ${n + 1}/${ronde.length}`;
  let baris;
  if (mode === "tangga") {
    baris = `Tangga ${stage + 1} · ${q}\nHafal ${hafalStage(stage)}/${STAGES[stage].soal.length}\nBeruntun: ${beruntun}`;
  } else if (mode === "ujian") {
    const d = sisaWaktu();
    baris = `腕だめし · ${q}\n⏱ ${formatWaktu(d)}\nBenar: ${hasil.filter(Boolean).length}`;
  } else {
    baris = `${mode === "campur" ? "Campur" : mode === "ulang" ? "復習" : mode} · ${q}\nBeruntun: ${beruntun}`;
  }
  $("info").textContent = baris;
  $("info").classList.toggle("kritis", mode === "ujian" && sisaWaktu() <= 60);
}

function mulaiTimerUjian() {
  clearInterval(timerUjian);
  timerUjian = setInterval(() => {
    if (mode !== "ujian") { clearInterval(timerUjian); return; }
    if (sisaWaktu() <= 0) {
      clearInterval(timerUjian);
      selesaiUjian(true);
      return;
    }
    info();
  }, 500);
}

function selesaiUjian(habis) {
  clearInterval(timerUjian);
  terkunci = true;
  const b = hasil.filter(Boolean).length;
  const dijawab = hasil.filter(v => v !== undefined).length;
  simpan();
  $("info").textContent = habis ? "⏱ Waktu habis" : "✓ Ujian selesai";
  $("info").classList.remove("kritis");
  lembar(`<h2>${habis ? "⏱ Waktu habis" : "Ujian selesai"}</h2>
    <p>Benar <b>${b}</b> dari <b>${ronde.length}</b> soal${dijawab < ronde.length ? ` (${ronde.length - dijawab} soal tidak sempat dijawab)` : ""}.</p>
    <p style="margin-top:6px">${b / ronde.length >= 0.8 ? "Bagus! Pertahankan ritmenya." : "Soal yang salah sudah masuk 復習. Ulangi pelan-pelan, tidak perlu buru-buru."}</p>
    <button class="aksi biru" id="lagiUjian">⏱ Ujian lagi</button>
    <button class="aksi" id="keSalah">復習 soal yang salah</button>
    <button class="aksi abu" id="ganti">Kembali ke peta</button>`);
  $("lagiUjian").onclick = () => mulaiUjian();
  const lm = semuaSoal().filter(q => nilai(q.id) < 0);
  $("keSalah").hidden = !lm.length;
  $("keSalah").onclick = () => mulaiRonde(lm.slice(0, 15), "ulang");
  $("ganti").onclick = peta;
}

function mulaiUjian() {
  const pool = semuaSoal();
  const daftar = acak(pool).slice(0, Math.min(20, pool.length));
  batasWaktu = Date.now() + 15 * 60 * 1000;
  mulaiRonde(daftar, "ujian", true);
  mulaiTimerUjian();
}

function labelSoal(q) {
  const st = STAGES.find(s => s.soal.some(x => x.id === q.id));
  return st ? st.judul : "Soal";
}

/* ---------- mode 書き取り (menulis jawaban) ---------- */
let ketikAktif = false;

/* Soal yang cocok untuk diketik: jawabannya pendek dan bisa ditulis dengan kana.
   Jawaban berkanji butuh IME Jepang, jawaban latin (arti kata serapan) bukan latihan Jepang. */
function bisaDiketik(q) {
  if (q.tipe === "susun" || q.tipe === "dokkai" || q.tipe === "choukai" || q.tipe === "bunshou") return false;
  if (q.tipe === "youhou") return false;          // jawabannya kalimat utuh
  const b = String(q.benar || "");
  if (!b || b.length > 12) return false;
  if (/[。、！？「」…]/.test(b)) return false;
  if (/[\u4e00-\u9fff]/.test(b)) return false;    // kanji: perlu IME, tidak adil untuk diketik
  if (/[A-Za-z0-9]/.test(b)) return false;        // arti bahasa Indonesia / romaji
  return /[\u3041-\u309f\u30a1-\u30fa\u30fc]/.test(b); // harus ada kana
}

/* Normalkan jawaban: buang spasi, samakan bentuk katakana/hiragana, abaikan tanda baca kecil. */
function normalKetik(s) {
  return String(s || "")
    .trim()
    .replace(/[\s　]+/g, "")
    .replace(/[。、,.!！?？]/g, "")
    .replace(/[Ａ-Ｚａ-ｚ０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
}

/* Katakana → hiragana, supaya ひく dan ヒク dianggap sama. */
function kanaSama(s) {
  return String(s || "").replace(/[\u30a1-\u30f6]/g,
    c => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

function cocokKetik(jawaban, benar) {
  const a = normalKetik(jawaban), b = normalKetik(benar);
  if (!a) return false;
  return a === b || kanaSama(a) === kanaSama(b);
}

/* ---------- penanda bagian kosong ---------- */
function jumlahRumpang(teks) {
  const s = String(teks || "");
  const dalamU = (s.match(/<u>\s*[（(]　?[)）]\s*<\/u>/g) || []).length;
  const sisa = s.replace(/<u>\s*[（(]　?[)）]\s*<\/u>/g, "");
  let total = dalamU;
  total += (sisa.match(/【　】/g) || []).length;
  total += (sisa.match(/（　）/g) || []).length;
  total += (sisa.match(/\(　\)/g) || []).length;
  return total;
}

/* Ganti semua penanda rumpang jadi kotak kosong yang mencolok. */
function tandaiRumpang(teks) {
  const total = jumlahRumpang(teks);
  let nomor = 0;
  const kotak = () => {
    nomor++;
    const label = `bagian kosong ${nomor} dari ${total}`;
    return total > 1
      ? `<b class="kosong" role="img" aria-label="${label}"><i>${nomor}</i></b>`
      : `<b class="kosong satu" role="img" aria-label="${label}"></b>`;
  };
  let s = String(teks || "").replace(/<u>\s*[（(]　?[)）]\s*<\/u>/g, kotak);
  s = s.replace(/【　】/g, kotak).replace(/（　）/g, kotak).replace(/\(　\)/g, kotak);
  return s;
}

/* Isi bagian rumpang dengan jawaban (untuk panel evaluasi & kartu soal setelah dijawab). */
function isiRumpang(teks, jawaban, status) {
  const kelas = status === false ? "terisi salah" : "terisi";
  const isi = `<b class="${kelas}">${jawaban}</b>`;
  let s = String(teks || "").replace(/<u>\s*[（(]　?[)）]\s*<\/u>/g, isi);
  return s.replace(/【　】/g, isi).replace(/（　）/g, isi).replace(/\(　\)/g, isi);
}

/* Petunjuk singkat di atas soal. */
function petunjukSoal(q) {
  const t = String(q.teks || "");
  const jml = jumlahRumpang(t);
  const ketik = ketikAktif && bisaDiketik(q);
  if (jml > 1) {
    return `<small class="petunjuk">Ada ${jml} kotak kosong — semuanya diisi dengan pilihan yang sama.</small>`;
  }
  if (jml === 1) {
    return ketik
      ? `<small class="petunjuk">Tulis jawaban untuk <b>kotak kosong</b> di bawah.</small>`
      : `<small class="petunjuk">Isi <b>kotak kosong</b> di bawah dengan satu pilihan.</small>`;
  }
  if (q.tipe === "kanji-baca") {
    return ketik
      ? `<small class="petunjuk">Tulis cara baca bagian yang <u>bergaris merah</u>.</small>`
      : `<small class="petunjuk">Pilih cara baca bagian yang <u>bergaris merah</u>.</small>`;
  }
  if (q.tipe === "kanji-tulis") {
    return ketik
      ? `<small class="petunjuk">Tulis kanji untuk bagian yang <u>bergaris merah</u>.</small>`
      : `<small class="petunjuk">Pilih tulisan kanji untuk bagian yang <u>bergaris merah</u>.</small>`;
  }
  if (/<u>/.test(t)) {
    return `<small class="petunjuk">Perhatikan bagian yang <u>bergaris merah</u>.</small>`;
  }
  return "";
}

/* ---------- render ---------- */
function soal() {
  document.querySelectorAll(".papan, .soal, #tori").forEach(el => el.scrollTop = 0);
  const q = ronde[n];
  terkunci = false;
  $("jelas").className = "";
  $("jelas").innerHTML = "";
  $("jejak").innerHTML = ronde.map((_, i) =>
    `<i class="${hasil[i] === true ? "b" : hasil[i] === false ? "s" : ""}"></i>`).join("");
  info();
  $("gelembung").textContent = "どれかな？";
  $("labelSoal").textContent = labelSoal(q);
  const k = $("kata");
  k.className = "";
  k.lang = "ja";
  k.innerHTML = "";

  if (q.tipe === "dokkai") {
    // teks bacaan panjang: tampilkan di kartu bantuan agar kotak utama tetap untuk pertanyaan
    k.innerHTML = `<small style="margin-top:0">📖 Baca teks berikut, lalu jawab pertanyaan di bawah.</small>`;
  }
  if (q.tipe === "youhou") {
    k.innerHTML = `<small style="margin-top:0">Kata ini dipakai bagaimana? Pilih kalimat yang paling tepat.</small>
      <span class="kepalaKata" lang="ja">${q.teks}</span>`;
  }
  if (q.tipe === "bunshou") {
    k.innerHTML = `${petunjukSoal(q)}
      <span class="kalimatKosong" lang="ja">${tandaiRumpang(q.teks)}</span>`;
  }
  const card = $("kartuBantuan");
  if (q.tipe === "choukai") {
    k.innerHTML = `<small style="margin-top:0">🎧 Dengarkan percakapan, lalu jawab pertanyaan di bawah.</small>`;
    card.hidden = false;
    card.innerHTML = `<span class="subjudul">Tanya</span><span class="tanya" lang="ja">${q.tanya}</span>
      <div class="barisSuara">
        <button type="button" class="suara-eval" id="putarSoal">▶ Putar percakapan</button>
        <button type="button" class="suara-eval ghost" id="putarPelan">🐢 Pelan</button>
        <button type="button" class="suara-eval ghost" id="lihatSkrip">👁 Lihat teks</button>
      </div>
      <p class="skrip" id="skrip" lang="ja" hidden>${q.skrip}</p>`;
  } else if (q.tipe === "dokkai") {
    card.hidden = false;
    card.innerHTML = `<span class="subjudul">Teks Bacaan</span><span class="teks" lang="ja">${q.teks.replace(/\n/g, "<br>")}</span>
      <span class="subjudul">Tanya</span><span class="tanya" lang="ja">${q.tanya}</span>
      <div class="barisSuara"><button type="button" class="suara-eval" id="putarSoal">🔊 Dengarkan teks</button></div>`;
  } else if (q.tipe === "kaiwa") {
    k.innerHTML = `<span class="dialog" lang="ja">「${q.teks}」</span>
      <small style="margin-top:4px">${q.arti}</small>`;
    card.hidden = false;
    card.innerHTML = `<span class="subjudul">Tanya</span><span class="tanya">Bagaimana kamu menjawab?</span>
      <div class="barisSuara"><button type="button" class="suara-eval" id="putarSoal">🔊 Dengarkan</button></div>`;
  } else if (q.tipe === "bunshou") {
    card.hidden = false;
    card.innerHTML = `<span class="subjudul">Teks</span>
      <span class="teks wacana" lang="ja">${tandaiRumpang(q.wacana).replace(/\n/g, "<br>")}</span>
      <div class="barisSuara"><button type="button" class="suara-eval" id="putarSoal">🔊 Dengarkan teks</button></div>`;
  } else if (q.tipe === "susun") {
    k.innerHTML = `<small style="margin-top:0">Susun potongan kata di bawah menjadi kalimat yang benar.</small>
      <span class="artiSusun" lang="id">${q.arti}</span>`;
    card.hidden = false;
    card.innerHTML = `<span class="subjudul">Kalimatmu</span>
      <div class="susunJawab" id="susunJawab"></div>
      <div class="barisSuara">
        <button type="button" class="suara-eval" id="periksaSusun">✓ Periksa</button>
        <button type="button" class="suara-eval ghost" id="resetSusun">↺ Susun ulang</button>
      </div>`;
  } else if (q.tipe === "youhou") {
    card.hidden = true;
    card.innerHTML = "";
  } else {
    const t = String(q.teks);
    k.innerHTML = petunjukSoal(q) + tandaiRumpang(t).replace(/\n/g, "<br>");
    card.hidden = true;
    card.innerHTML = "";
  }

  $("tori").innerHTML = "";
  if (q.tipe === "susun") {
    $("tori").className = "susun";
    susunMulai(q);
  } else if (ketikAktif && bisaDiketik(q)) {
    ketikNilai = "";
    gambarKetik(q);
  } else {
    $("tori").className = q.opsi.some(o => o.length > 9) ? "panjang" : "";
    acak(q.opsi).forEach(opt => {
      const b = document.createElement("button");
      b.className = "kartu";
      b.textContent = opt;
      b.lang = /^[\x00-\x7F]*$/.test(opt) ? "id" : "ja";
      b.opt = opt;
      b.onclick = () => jawab(b);
      $("tori").append(b);
    });
  }

  if (q.tipe === "choukai") putarSoal(q, false); // putar otomatis, sekali
  $("putarSoal") && ($("putarSoal").onclick = () => putarSoal(q, pelan ? "pelan" : false));
  $("putarPelan") && ($("putarPelan").onclick = () => putarSoal(q, "pelan"));
  $("lihatSkrip") && ($("lihatSkrip").onclick = () => {
    const s = $("skrip");
    s.hidden = !s.hidden;
    $("lihatSkrip").textContent = s.hidden ? "👁 Lihat teks" : "🙈 Sembunyikan teks";
  });
}

function putarSoal(q, cara) {
  stopSuara();
  if (!suara) return;
  if (cara === "pelan") {
    pelan = true;
    ucapTeks(q.tts || q.skrip || "");
    pelan = false;
  } else {
    ucapTeks(q.tts || q.skrip || "");
  }
}

/* ---------- 書き取り: tulis jawaban sendiri ---------- */
let ketikNilai = "";
let ketikAktifBaru = false;

function gambarKetik(q) {
  const tori = $("tori");
  tori.className = "ketik";
  tori.innerHTML = `
    <div class="ketikKotak">
      <label class="ketikLabel" for="ketikInput">Tulis jawabanmu (kana / kanji)</label>
      <input id="ketikInput" class="ketikInput" type="text" lang="ja" autocomplete="off"
             autocapitalize="off" spellcheck="false" enterkeyhint="done"
             placeholder="contoh: いきます" value="${ketikNilai.replace(/"/g, "&quot;")}">
      <div class="ketikBantuan">
        <button type="button" class="suara-eval ghost" id="ketikIme">あ ひらがな</button>
        <button type="button" class="suara-eval ghost" id="ketikDengar">🔊 Dengar soalnya</button>
      </div>
      <button type="button" class="aksi" id="ketikPeriksa">✓ Periksa jawaban</button>
      <p class="ketikCatatan">Spasi dan tanda baca diabaikan. Katakana juga diterima.</p>
    </div>`;
  const inp = $("ketikInput");
  ketikNilai = inp.value;
  inp.addEventListener("input", e => { ketikNilai = e.target.value; });
  inp.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); periksaKetik(q); }
  });
  $("ketikDengar").onclick = () => putarSoal(q, false);
  $("ketikIme").onclick = () => {
    // bantu pengguna tanpa IME Jepang: salin petunjuk ke clipboard tidak selalu tersedia,
    // jadi tampilkan tombol kana yang bisa diklik untuk menyisipkan huruf
    const papan = $("ketikPapan");
    if (papan) { papan.remove(); return; }
    const baris = ["あいうえお", "かきくけこ", "さしすせそ", "たちつてと", "なにぬねの",
      "はひふへほ", "まみむめも", "やゆよ", "らりるれろ", "わをん", "がぎぐげご", "ざじずぜぞ", "だでど", "ばびぶべぼ", "ぱぴぷぺぽ", "ゃゅょっー"];
    const div = document.createElement("div");
    div.className = "ketikPapan";
    div.id = "ketikPapan";
    div.innerHTML = baris.map(b => `<div>${[...b].map(c => `<button type="button" class="kana" data-k="${c}">${c}</button>`).join("")}</div>`).join("");
    tori.appendChild(div);
    [...div.querySelectorAll(".kana")].forEach(b => {
      b.onclick = () => {
        const i = inp.selectionStart ?? inp.value.length;
        inp.value = inp.value.slice(0, i) + b.dataset.k + inp.value.slice(i);
        ketikNilai = inp.value;
        inp.focus();
        inp.setSelectionRange(i + 1, i + 1);
      };
    });
  };
  $("ketikPeriksa").onclick = () => periksaKetik(q);
  if (!ketikAktifBaru) inp.focus({ preventScroll: true });
  ketikAktifBaru = false;
}

function periksaKetik(q) {
  if (terkunci) return;
  const inp = $("ketikInput");
  const isi = inp ? inp.value : ketikNilai;
  if (!normalKetik(isi)) {
    const kotak = document.querySelector(".ketikKotak");
    if (kotak) { kotak.classList.add("goyang"); setTimeout(() => kotak.classList.remove("goyang"), 400); }
    $("gelembung").textContent = "なにか 書いてね";
    return;
  }
  if (mode === "ujian" && sisaWaktu() <= 0) return selesaiUjian(true);
  terkunci = true;
  const ok = cocokKetik(isi, q.benar);
  if (inp) inp.disabled = true;
  const btn = $("ketikPeriksa");
  if (btn) { btn.disabled = true; btn.textContent = ok ? "✓ Tepat" : "✗ Belum tepat"; btn.classList.add(ok ? "benar" : "salah"); }
  isiKotakSoal(q, ok, isi);
  hasil[n] = ok;
  beruntun = ok ? beruntun + 1 : 0;
  S.m[q.id] = ok ? Math.max(0, S.m[q.id] || 0) + 1 : -1;
  S.k[q.id] = ok ? Math.min(2, (S.k[q.id] || 0) + 1) : 0;
  if (ok) catatHarian();
  bunyi(ok);
  simpan();
  info();
  $("gelembung").textContent = ok ? "やった！" : "おしい！";
  setTimeout(() => tampilJelasKetik(q, ok, isi), 500);
}

/* Panel evaluasi khusus mode ketik: tampilkan apa yang kamu tulis vs jawaban benar. */
function tampilJelasKetik(q, ok, isi) {
  tampilJelas(q, ok, { opt: isi });
}

/* ---------- susun kalimat ---------- */
let susunPilih = [], susunSisa = [];

function susunMulai(q) {
  susunPilih = [];
  susunSisa = acak(q.potongan.slice());
  gambarSusun(q);
  const periksa = $("periksaSusun"), reset = $("resetSusun");
  if (periksa) periksa.onclick = () => periksaSusun(q);
  if (reset) reset.onclick = () => {
    if (terkunci) return;
    susunPilih = [];
    susunSisa = acak(q.potongan.slice());
    gambarSusun(q);
  };
}

function gambarSusun(q) {
  const tori = $("tori"), jawab = $("susunJawab");
  tori.innerHTML = "";
  if (jawab) {
    jawab.innerHTML = susunPilih.length
      ? susunPilih.map((p, i) => `<button type="button" class="serpih dipilih" data-i="${i}" lang="ja">${p}</button>`).join("")
      : `<span class="kosongSusun">ketuk potongan di bawah…</span>`;
    [...jawab.querySelectorAll(".serpih")].forEach(b => {
      b.onclick = () => {
        if (terkunci) return;
        const i = Number(b.dataset.i);
        susunSisa.push(susunPilih.splice(i, 1)[0]);
        gambarSusun(q);
      };
    });
  }
  susunSisa.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "kartu serpih";
    b.textContent = p;
    b.lang = "ja";
    b.onclick = () => {
      if (terkunci) return;
      susunPilih.push(susunSisa.splice(i, 1)[0]);
      gambarSusun(q);
    };
    tori.append(b);
  });
}

function periksaSusun(q) {
  if (terkunci) return;
  if (mode === "ujian" && sisaWaktu() <= 0) return selesaiUjian(true);
  if (susunSisa.length) {
    $("gelembung").textContent = "まだ のこってる！";
    const jawab = $("susunJawab");
    jawab.classList.add("goyang");
    setTimeout(() => jawab.classList.remove("goyang"), 400);
    return;
  }
  const kalimat = susunPilih.join(" ");
  const ok = kalimat === q.benar;
  susunSelesai(q, ok, kalimat);
}

function susunSelesai(q, ok, kalimat) {
  terkunci = true;
  hasil[n] = ok;
  beruntun = ok ? beruntun + 1 : 0;
  S.m[q.id] = ok ? Math.max(0, S.m[q.id] || 0) + 1 : -1;
  S.k[q.id] = ok ? Math.min(2, (S.k[q.id] || 0) + 1) : 0;
  if (ok) catatHarian();
  bunyi(ok);
  simpan();
  info();
  $("gelembung").textContent = ok ? "やった！" : "おしい！";
  const kartu = $("susunJawab");
  if (kartu) {
    kartu.classList.add(ok ? "tepat" : "kurang");
    if (!ok) kartu.querySelectorAll(".serpih").forEach(b => b.disabled = true);
  }
  setTimeout(() => tampilJelas(q, ok, { opt: kalimat }), 600);
}

/* Setelah dijawab, isi kotak kosong di kartu soal dengan jawaban yang dipilih. */
function isiKotakSoal(q, ok, pilihan) {
  const t = String(q.teks || "");
  if (!jumlahRumpang(t)) return;
  const k = $("kata");
  const catatan = ok
    ? `<small class="petunjuk benar">✓ Kotak terisi dengan jawabanmu — tepat.</small>`
    : `<small class="petunjuk salah">✗ Jawabanmu belum tepat. Jawaban benar: <b lang="ja">${q.benar}</b>.</small>`;
  k.innerHTML = `${catatan}
    <span class="kalimatKosong" lang="ja">${isiRumpang(t, pilihan, ok).replace(/\n/g, "<br>")}</span>`;
  if (q.tipe === "bunshou") {
    // ganti hanya kotak kosong di teks panjang, tombol suara tetap utuh
    const c = $("kartuBantuan");
    const isi = `<b class="${ok ? "terisi" : "terisi salah"}">${pilihan}</b>`;
    c.innerHTML = c.innerHTML.replace(/<b class="kosong[^"]*"[^>]*>[\s\S]*?<\/b>/, isi);
  }
}

function jawab(btn) {
  if (terkunci) return;
  if (mode === "ujian" && sisaWaktu() <= 0) return selesaiUjian(true);
  terkunci = true;
  const q = ronde[n];
  const ok = btn.opt === q.benar;
  [...$("tori").children].forEach(b => {
    b.disabled = true;
    if (b.opt === q.benar) b.classList.add("benar");
  });
  if (!ok) btn.classList.add("salah");
  isiKotakSoal(q, ok, btn.opt);
  hasil[n] = ok;
  beruntun = ok ? beruntun + 1 : 0;
  S.m[q.id] = ok ? Math.max(0, S.m[q.id] || 0) + 1 : -1;
  const tahap = (S.k[q.id] || 0) + (ok ? 1 : 0);
  S.k[q.id] = ok ? Math.min(2, tahap) : 0;
  if (ok) catatHarian();
  bunyi(ok);
  simpan();
  info();
  $("gelembung").textContent = ok ? "やった！" : "おしい！";

  setTimeout(() => tampilJelas(q, ok, btn), 600);
}

/* ---------- panel evaluasi ---------- */
function tampilJelas(q, ok, btn) {
  let isi = "";

  const kotakKalimat = `
    <div class="kotak-evaluasi">
      <div class="furi" lang="ja">${teksLengkap(q)}</div>
      <div class="romaji">${q.romaji || ""}</div>
      <div class="artiLengkap"><strong>Arti:</strong> ${q.arti}</div>
      ${(q.tipe === "dokkai" || q.tipe === "choukai") && q.tanya ? `<div class="tanyaEval"><strong>Pertanyaan:</strong> <span lang="ja">${q.tanya}</span></div>` : ""}
      <div class="barisSuara">
        <button type="button" class="suara-eval" id="evalSuara">🔊 Dengarkan</button>
        <button type="button" class="suara-eval ghost" id="evalPelan">🐢 Pelan</button>
        ${ok ? "" : `<button type="button" class="suara-eval ghost" id="ulangSoal">↻ Coba lagi nanti</button>`}
      </div>
    </div>`;

  const kartuBenar = q.tipe === "susun" ? `
    <div class="kembar">
      <div><small>Kalimat benar</small><b lang="ja" style="font-size:14px;line-height:1.5">${q.benar}</b><span>${q.arti}</span></div>
      <div><small>${ok ? "Status" : "Susunanmu"}</small><b lang="ja" style="font-size:14px;line-height:1.5">${ok ? "Tepat ✓" : btn.opt}</b><span>${ok ? "Urutan sesuai" : "Urutan belum sesuai"}</span></div>
    </div>` : ketikAktif && bisaDiketik(q) ? `
    <div class="kembar">
      <div><small>Jawaban benar</small><b lang="ja">${q.benar}</b><span>${q.opsiArti[q.benar] || ""}</span></div>
      <div><small>${ok ? "Status" : "Tulisanmu"}</small><b lang="ja">${ok ? "Tepat ✓" : (btn.opt || "—")}</b><span>${ok ? "Ejaan sesuai" : "Periksa ejaan kana/kanjinya"}</span></div>
    </div>` : `
    <div class="kembar">
      <div><small>Jawaban benar</small><b lang="ja">${q.benar}</b><span>${q.opsiArti[q.benar] || ""}</span></div>
      <div><small>${ok ? "Status" : "Pilihanmu"}</small><b lang="ja">${ok ? "Tepat ✓" : btn.opt}</b><span>${ok ? "Sesuai konteks" : (q.opsiArti[btn.opt] || "-")}</span></div>
    </div>`;

  const daftarOpsi = q.tipe === "susun" ? `
    <p style="margin-top:8px;font-weight:800">Urutan yang benar:</p>
    <div class="urutanBenar">${q.potongan.map((p, i) => `<span><b>${i + 1}</b><span lang="ja">${p}</span></span>`).join("")}</div>` : `
    <p style="margin-top:8px;font-weight:800">Arti semua pilihan:</p>
    <ul>${q.opsi.map(o => `<li><b lang="ja">${o}</b>: ${q.opsiArti[o] || "-"}</li>`).join("")}</ul>`;

  const daftarKata = (q.kata && q.kata.length) ? `
    <p style="margin-top:10px;font-weight:800">単語帳 · kosakata dari soal ini</p>
    <div class="kataBaru">${q.kata.map(w => `<div><b lang="ja">${w.k}</b><em lang="ja">${w.b}</em> — ${w.a}</div>`).join("")}</div>` : "";

  isi = kotakKalimat + kartuBenar +
    `<p style="margin-top:10px">${q.penjelasan}</p>` +
    daftarOpsi + daftarKata +
    `<button class="aksi" id="nextBtn">${n < ronde.length - 1 ? "Soal berikutnya" : "Lihat hasil"}</button>`;

  const j = $("jelas");
  j.innerHTML = `<h2>${ok ? (beruntun > 2 ? `Benar, ${beruntun}× beruntun!` : "Benar!") : "Belum tepat"}</h2>${isi}`;
  j.className = "buka";
  j.scrollTop = 0;

  const suaraTeks = q.tts || q.skrip || "";
  $("evalSuara").onclick = () => { stopSuara(); if (suara) ucapTeks(suaraTeks); };
  $("evalPelan").onclick = () => { stopSuara(); if (suara) { pelan = true; ucapTeks(suaraTeks); pelan = false; } };
  const ul = $("ulangSoal");
  if (ul) ul.onclick = () => { $("jelas").className = ""; tampilKosong(); };
  $("nextBtn").onclick = lanjut;
  $("nextBtn").focus({ preventScroll: true });
}

function teksLengkap(q) {
  if (q.tipe === "dokkai") return q.teks.replace(/\n/g, "<br>");
  if (q.tipe === "choukai") return q.skrip;
  if (q.tipe === "susun") return q.benar;
  if (q.tipe === "kaiwa") return `「${q.teks}」`;
  if (q.tipe === "youhou") return q.benar;
  // semua soal rumpang: tampilkan kalimat dengan jawaban terisi di kotaknya
  if (q.tipe === "bunshou" || jumlahRumpang(q.teks)) {
    return isiRumpang(q.teks, q.benar).replace(/\n/g, "<br>");
  }
  return q.teks;
}

function tampilKosong() {
  const q = ronde[n];
  $("jelas").className = "";
  $("gelembung").textContent = "もう一度！";
  // izinkan user mencoba lagi soal yang sama
  hasil[n] = undefined;
  terkunci = false;
  $("tori").innerHTML = "";
  if (q.tipe === "susun") {
    $("tori").className = "susun";
    susunMulai(q);
  } else if (ketikAktif && bisaDiketik(q)) {
    ketikNilai = "";
    ketikAktifBaru = true;
    gambarKetik(q);
  } else {
    $("tori").className = q.opsi.some(o => o.length > 9) ? "panjang" : "";
    acak(q.opsi).forEach(opt => {
      const b = document.createElement("button");
      b.className = "kartu";
      b.textContent = opt;
      b.lang = /^[\x00-\x7F]*$/.test(opt) ? "id" : "ja";
      b.opt = opt;
      b.onclick = () => jawab(b);
      $("tori").append(b);
    });
  }
  $("jejak").innerHTML = ronde.map((_, i) =>
    `<i class="${hasil[i] === true ? "b" : hasil[i] === false ? "s" : ""}"></i>`).join("");
  info();
}

/* ---------- alur ---------- */
function mulaiRonde(daftar, namaMode, tanpaAcak) {
  ronde = tanpaAcak ? daftar.slice() : acak(daftar);
  n = 0; hasil = []; beruntun = 0; terkunci = false;
  mode = namaMode;
  if (mode !== "ujian") { clearInterval(timerUjian); timerUjian = null; }
  $("awal").hidden = true;
  $("bukuPanel").hidden = true;
  $("statPanel").hidden = true;
  stopSuara();
  soal();
}

function mulaiStage(i) {
  stage = i;
  $("awal").hidden = true;
  mulaiRonde(STAGES[i].soal.slice(), "tangga");
}

function lanjut() {
  stopSuara();
  if (mode === "ujian" && sisaWaktu() <= 0) return selesaiUjian(true);
  if (++n < ronde.length) return soal();
  if (mode === "ujian") {
    clearInterval(timerUjian);
    return selesaiUjian(false);
  }
  if (mode !== "tangga") {
    const b = hasil.filter(Boolean).length;
    simpan();
    lembar(`<h2>Sesi selesai</h2><p>Benar <b>${b}</b> dari <b>${ronde.length}</b> (${Math.round(b / ronde.length * 100)}%).</p>
      <p style="margin-top:6px">${mode === "campur" ? "Mode campur menggabungkan tangga yang sudah kamu jawab minimal sekali." : "Soal pada mode 復習 adalah soal yang pernah kamu jawab salah. Soal yang benar dua kali beruntun dihitung hafal."}</p>
      <button class="aksi" id="lagi">${mode === "campur" ? "🎲 Campur lagi" : "↻ Ulangi yang salah"}</button>
      <button class="aksi biru" id="ganti">Kembali ke peta</button>`);
    $("lagi").onclick = () => {
      const lm = semuaSoal().filter(q => nilai(q.id) < 0);
      if (mode === "campur") mulaiRonde(semuaSoal().filter(q => sudahTerbuka(q)), "campur");
      else if (lm.length) mulaiRonde(lm.slice(0, 15), "ulang");
      else peta();
    };
    $("ganti").onclick = peta;
    return;
  }
  const skor = hasil.filter(Boolean).length;
  const target = Math.ceil(ronde.length * 0.8);
  const lulus = skor >= target;
  const bint = skor === ronde.length ? 3 : skor >= ronde.length - 2 ? 2 : 1;
  if (lulus) {
    S.b = S.b || {};
    S.b[stage] = Math.max(S.b[stage] || 0, bint);
    S.terakhir = S.terakhir || {};
    S.terakhir[stage] = Date.now();
    simpan();
  }
  setTimeout(() => hasilAkhir(skor, target, lulus, bint), 150);
}

function hasilAkhir(skor, target, lulus, bint) {
  const adaBerikut = stage + 1 < STAGES.length;
  const salah = ronde.map((w, i) => ({ w, i })).filter(x => !hasil[x.i])
    .map(x => `<li><b lang="ja">${x.w.benar}</b> — <span lang="ja">${x.w.tts || x.w.tanya || ""}</span><br><em>${x.w.arti}</em></li>`).join("");
  lembar(`<h2>${lulus ? (adaBerikut ? `Lulus Tangga ${stage + 1}!` : "Semua tangga selesai!") : "Belum lulus"} ${lulus ? "⭐".repeat(bint) : ""}</h2>
    <p>Benar <b>${skor}</b> dari <b>${ronde.length}</b> (${Math.round(skor / ronde.length * 100)}%). Syarat lulus ${target} benar (80%). ⭐⭐⭐ jika sempurna, ⭐⭐ jika salah paling banyak 2.</p>
    ${salah ? `<p style="margin-top:10px;font-weight:800">Evaluasi soal yang belum tepat:</p><ul>${salah}</ul>` : ""}
    ${lulus ? `<button class="aksi biru" id="bukaHafal">📖 Rangkuman Tangga ${stage + 1}</button>` : ""}
    <button class="aksi" id="terus">${lulus && adaBerikut ? `Lanjut ke Tangga ${stage + 2}` : "Ulangi tangga ini"}</button>
    <button class="aksi abu" id="ganti">Pilih tangga</button>`);
  if (lulus && $("bukaHafal")) $("bukaHafal").onclick = () => rangkuman(stage);
  $("terus").onclick = () => mulaiStage(lulus && adaBerikut ? stage + 1 : stage);
  $("ganti").onclick = peta;
}

function lembar(html) {
  const j = $("jelas");
  j.innerHTML = html;
  j.className = "buka";
  j.scrollTop = 0;
}

function rangkuman(i) {
  const list = STAGES[i].soal;
  lembar(`<h2>Rangkuman Tangga ${i + 1} · ${STAGES[i].nama}</h2>
    <p style="margin-bottom:8px">Selamat! Kamu mencapai minimal 80%. Ini semua soal di tangga ini untuk diulang:</p>
    <div class="daftar">${list.map(w => `<div><b lang="ja">${w.benar}</b><span lang="ja">${(w.tts || w.tanya || "").slice(0, 90)}</span><br><small>${w.romaji || ""}</small><br><strong>${w.arti}</strong></div>`).join("")}</div>
    <button class="aksi" id="tutupHafal">Kembali ke hasil</button>`);
  $("tutupHafal").onclick = () => hasilAkhir(hasil.filter(Boolean).length, Math.ceil(ronde.length * 0.8), true, S.b[i] || 1);
}

/* ---------- peta tangga ---------- */
function semuaSoal() { return STAGES.flatMap(s => s.soal); }
function sudahTerbuka(q) {
  // sudah terbuka kalau pernah benar di tangganya
  return nilai(q.id) >= 1;
}

function peta() {
  mode = "tangga";
  clearInterval(timerUjian);
  stopSuara();
  $("jelas").className = "";
  $("jelas").innerHTML = "";
  $("awal").hidden = false;
  $("bukuPanel").hidden = true;
  $("statPanel").hidden = true;
  $("info").textContent = `学び · Manabi\n${STAGES.length} tangga · ${totalSoal} soal`;
  $("info").classList.remove("kritis");

  const p = $("peta");
  p.innerHTML = "";
  STAGES.forEach((st, i) => {
    const jml = st.soal.length;
    const lulus = !!(S.b && S.b[i]);
    const b = document.createElement("button");
    b.innerHTML = lulus
      ? `<small>Tangga</small><b>${i + 1}</b><span>${"⭐".repeat(S.b[i] || 1)}</span><i><u style="width:${Math.round(hafalStage(i) / jml * 100)}%"></u></i><em>${benarStage(i)}/${jml} benar<br>${hafalStage(i)} hafal</em>`
      : `<small>Tangga</small><b>${i + 1}</b><span>▶ Main</span><i><u style="width:${Math.round(hafalStage(i) / jml * 100)}%"></u></i><em>${st.nama}<br>${jml} soal</em>`;
    b.title = `${st.judul} — ${st.ket}`;
    b.onclick = () => mulaiStage(i);
    p.append(b);
  });

  const lulusTotal = STAGES.filter((_, i) => S.b && S.b[i]).length;
  const runtun = S.hari.runtun || 0;
  const ph = progresHari();
  $("lulusinfo").textContent = `Lulus ${lulusTotal} dari ${STAGES.length} tangga` +
    (runtun > 1 ? ` · 🔥 ${runtun} hari` : "") +
    ` · hari ini ${ph.benar}/${ph.target}`;
  $("kiri").onclick = () => p.scrollBy({ left: -260, behavior: "smooth" });
  $("kanan").onclick = () => p.scrollBy({ left: 260, behavior: "smooth" });

  // tombol lanjut: tangga pertama yang belum lulus, atau yang terakhir dimainkan
  let cs = STAGES.findIndex((_, i) => !(S.b && S.b[i]));
  if (cs === -1) cs = STAGES.length - 1;
  const L = $("lanjut"), jmlCs = STAGES[cs].soal.length;
  L.innerHTML = `${cs === 0 && benarStage(0) === 0 ? "▶ Mulai Tangga 1" : `▶ Lanjutkan Tangga ${cs + 1}`}<small>${STAGES[cs].judul} · ${benarStage(cs)}/${jmlCs} pernah benar · ${hafalStage(cs)} hafal (benar 2×)</small>`;
  L.onclick = () => mulaiStage(cs);
  $("menu").onclick = () => { peta(); };
  const cur = p.children[cs];
  if (cur) p.scrollLeft = cur.offsetLeft - (p.clientWidth - cur.offsetWidth) / 2;

  // 復習: soal yang terakhir dijawab salah
  const lm = semuaSoal().filter(q => nilai(q.id) < 0);
  const t = $("lemah");
  t.hidden = !lm.length;
  t.innerHTML = `復習 Soal salah <small>${lm.length} soal menunggu</small>`;
  t.onclick = () => mulaiRonde(lm.slice(0, 15), "ulang");

  // campur: buka setelah minimal 1 tangga lulus
  const c = $("campur");
  const adaTerbuka = STAGES.some(s => s.soal.some(q => nilai(q.id) >= 1));
  c.hidden = !adaTerbuka;
  c.innerHTML = `🎲 Campur <small>soal dari tangga yang sudah kamu jawab</small>`;
  c.onclick = () => mulaiRonde(acak(semuaSoal().filter(sudahTerbuka)).slice(0, 30), "campur");

  // ujian kilat
  const u = $("ujian");
  u.disabled = semuaSoal().length < 10;
  $("ujianInfo").textContent = u.disabled
    ? "Butuh minimal 10 soal untuk memulai"
    : `20 soal acak dari ${totalSoal} · waktu 15 menit`;
  u.onclick = () => { if (!u.disabled) mulaiUjian(); };

  // statistik
  $("statistik").onclick = bukaStat;

  // mode 書き取り
  const kt = $("ketik");
  if (kt) {
    const jml = semuaSoal().filter(bisaDiketik).length;
    kt.disabled = jml < 5;
    kt.setAttribute("aria-pressed", S.ketik ? "true" : "false");
    kt.classList.toggle("aktif", !!S.ketik);
    $("ketikInfo").textContent = kt.disabled
      ? "Butuh minimal 5 soal pendek"
      : S.ketik ? "Aktif — jawaban diketik" : `${jml} soal bisa diketik`;
    kt.onclick = () => {
      S.ketik = !S.ketik;
      ketikAktif = S.ketik;
      simpan();
      peta();
    };
  }

  // buku
  const hafal = hafalSemua();
  $("bukuInfo").textContent = hafal
    ? `${hafal} dari ${totalSoal} soal sudah hafal`
    : "Kosakata yang sudah kamu kalahkan";
}

/* ---------- statistik ---------- */
function bukaStat() {
  stopSuara();
  $("statPanel").hidden = false;
  gambarStat();
}
function gambarStat() {
  const semua = semuaSoal();
  const total = semua.length;
  const pernah = semua.filter(q => nilai(q.id) >= 1).length;
  const hafal = semua.filter(q => nilai(q.id) >= 2).length;
  const salah = semua.filter(q => nilai(q.id) < 0).length;
  const belum = total - pernah;
  const lulus = STAGES.filter((_, i) => S.b && S.b[i]).length;
  const bintang = Object.values(S.b || {}).reduce((n, v) => n + (v || 0), 0);
  const maksBintang = STAGES.length * 3;

  const baris = STAGES.map((st, i) => {
    const jml = st.soal.length;
    const b = st.soal.filter(q => nilai(q.id) >= 1).length;
    const h = st.soal.filter(q => nilai(q.id) >= 2).length;
    const s = st.soal.filter(q => nilai(q.id) < 0).length;
    const pct = jml ? Math.round(h / jml * 100) : 0;
    const bintangStage = (S.b && S.b[i]) || 0;
    return `<div class="statBaris">
      <div class="statNama"><b>${i + 1}</b><span>${st.nama}<small>${st.judul}</small></span>
        <em>${bintangStage ? "⭐".repeat(bintangStage) : "—"}</em></div>
      <div class="statJalur"><i style="width:${pct}%"></i></div>
      <div class="statAngka">${h}/${jml} hafal · ${b} benar${s ? ` · <u>${s} salah</u>` : ""}</div>
    </div>`;
  }).join("");

  const ph = progresHari();
  const h = Math.min(ph.benar, ph.target);
  const pctHari = Math.round(Math.min(1, h / ph.target) * 100);

  $("isiStat").innerHTML = `
    <div class="statAtas">
      <div><b>${pernah}</b><span>pernah benar</span></div>
      <div><b>${hafal}</b><span>hafal (2×)</span></div>
      <div><b>${salah}</b><span>perlu 復習</span></div>
      <div><b>${lulus}/${STAGES.length}</b><span>tangga lulus</span></div>
    </div>
    <div class="statHari">
      <div class="statHariAtas">
        <b>${ph.selesai ? "🎯 Target hari ini tercapai!" : `Target hari ini: ${ph.benar}/${ph.target}`}</b>
        <span>${ph.selesai ? "besok lanjut lagi" : `kurang ${ph.sisa} soal benar`}</span>
      </div>
      <div class="statJalur hari"><i style="width:${pctHari}%"></i></div>
      <div class="statTarget">
        <label for="targetInput">Target harian</label>
        <input id="targetInput" type="number" min="1" max="200" step="1" value="${ph.target}" inputmode="numeric">
        <span>soal benar/hari</span>
      </div>
    </div>
    <p class="muted kecil">${bintang} dari ${maksBintang} bintang terkumpul · ${belum} soal belum pernah dijawab benar</p>
    <p class="muted kecil">🔥 Runtun belajar: <b>${S.hari.runtun || 0} hari</b> · total ${S.hari.total || 0} hari belajar · ${kataUnik()} kosakata di 単語帳</p>
    <div class="statDaftar">${baris}</div>
    <button class="aksi" id="statSalah" ${salah ? "" : "hidden"}>復習 ${salah} soal yang salah</button>
    <button class="aksi abu" id="statTutup2">Kembali ke peta</button>
    <button class="aksi abu" id="statReset">🗑 Hapus semua progres</button>`;

  const ti = $("targetInput");
  if (ti) ti.onchange = () => {
    const v = Math.max(1, Math.min(200, Math.round(Number(ti.value) || 10)));
    S.hari.target = v;
    ti.value = v;
    simpan();
    gambarStat();
  };

  const ss = $("statSalah");
  if (ss) ss.onclick = () => {
    $("statPanel").hidden = true;
    mulaiRonde(semuaSoal().filter(q => nilai(q.id) < 0).slice(0, 15), "ulang");
  };
  $("statTutup2").onclick = () => { $("statPanel").hidden = true; };
  $("statReset").onclick = () => {
    if (!confirm("Hapus semua progres (bintang, hafalan, 復習, runtun harian)? Tindakan ini tidak bisa dibatalkan.")) return;
    const tema = S.tema, target = S.hari.target || 10, ketik = S.ketik;
    S = { v: 1, m: {}, b: {}, k: {}, terakhir: {}, tema,
      hari: { terakhir: null, runtun: 0, total: 0, benar: 0, target }, ketik };
    simpan();
    gambarStat();
  };
}

/* ---------- 単語帳 ---------- */
function kataUnik() {
  const s = new Set();
  for (const st of STAGES) for (const q of st.soal) {
    if (nilai(q.id) < 1) continue;
    for (const w of (q.kata || [])) s.add(w.k);
  }
  return s.size;
}

function kumpulanKata() {
  const map = new Map();
  for (const st of STAGES) for (const q of st.soal) {
    if (nilai(q.id) < 1) continue;
    for (const w of (q.kata || [])) {
      if (!map.has(w.k)) map.set(w.k, { ...w, s: st.nama, n: 0 });
      map.get(w.k).n++;
    }
  }
  return [...map.values()].sort((a, b) => b.n - a.n || String(a.k).localeCompare(String(b.k)));
}

function bukaBuku() {
  $("bukuPanel").hidden = false;
  $("cari").value = "";
  tampilKata("");
  $("cari").focus();
}
function tampilKata(f) {
  const semua = kumpulanKata();
  const kunci = f.trim().toLowerCase();
  const hasil = kunci
    ? semua.filter(w => `${w.k} ${w.b} ${w.a} ${w.s}`.toLowerCase().includes(kunci))
    : semua;
  $("bukuJumlah").textContent = semua.length
    ? `${hasil.length} dari ${semua.length} kata · muncul setelah soalnya kamu jawab benar`
    : "Belum ada kata. Jawab soal dengan benar dan kosakatanya akan muncul di sini.";
  $("daftarKata").innerHTML = hasil.length
    ? hasil.map(w => `<article>
        <b lang="ja">${w.k}</b>
        <span class="baca" lang="ja">${w.b}</span> — ${w.a}
        <div class="sumber">${w.s} · muncul ${w.n}×</div>
      </article>`).join("")
    : `<p class="kosong">Tidak ada kata yang cocok dengan “${f}”.</p>`;
}

/* ---------- tombol & event ---------- */
$("tutupBuku").onclick = () => { $("bukuPanel").hidden = true; };
$("tutupStat").onclick = () => { $("statPanel").hidden = true; };
$("cari").addEventListener("input", e => tampilKata(e.target.value));
$("buku").onclick = bukaBuku;
$("menu").onclick = peta;
$("tema").onclick = gantiTema;
$("info").title = "Progres beruntun dan hafalan";

// angka 1-4 untuk memilih jawaban saat panel evaluasi tertutup
addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  // jangan bentrok saat pengguna sedang mengetik jawaban
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  if (!$("bukuPanel").hidden || !$("statPanel").hidden) return;
  if (!$("awal").hidden || $("jelas").classList.contains("buka")) return;
  const idx = Number(e.key) - 1;
  if (idx < 0 || idx > 9) return;
  const b = $("tori").children[idx];
  if (b && !b.disabled) b.click();
});

// jeda suara saat tab disembunyikan
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { stopSuara(); if (ac && ac.state === "running") ac.suspend(); }
  else if (ac && ac.state === "suspended") ac.resume();
});

// tema mengikuti sistem saat pertama kali dibuka (ditangani di muat())
/* ---------- mulai ---------- */
muat();
ketikAktif = !!S.ketik;
pasangTema(S.tema);
peta();


// tombol "↓ Pilihan jawaban": muncul selama pilihan terbawah belum terlihat (teks soal panjang)
(function () {
  const btn = document.getElementById("keBawah"), tori = document.getElementById("tori"),
    papan = document.querySelector(".papan"), soalEl = document.querySelector(".soal");
  if (!btn || !tori || !papan) return;
  const atur = () => {
    const awal = document.getElementById("awal"), jelas = document.getElementById("jelas");
    const dasar = tori.lastElementChild ? tori.lastElementChild.getBoundingClientRect().bottom : 0;
    const batas = Math.min(papan.getBoundingClientRect().bottom, innerHeight - 40);
    const sembunyi = !awal.hidden || jelas.classList.contains("buka") || !tori.firstElementChild || dasar <= batas + 4;
    if (btn.hidden !== sembunyi) btn.hidden = sembunyi;
  };
  [papan, soalEl, tori].forEach(el => el && el.addEventListener("scroll", atur, { passive: true }));
  addEventListener("resize", atur);
  new MutationObserver(atur).observe(document.body, { attributes: true, subtree: true, childList: true, attributeFilter: ["class", "hidden"] });
  btn.onclick = () => tori.scrollIntoView({ behavior: "smooth", block: "start" });
})();
