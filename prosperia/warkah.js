/* DAULAT: Warkah Melaka. Menyusun rekod lama dan baru menjadi khabar, catatan dan warkah. Tiada DOM.
   Membaca S.smb.log sahaja. Mesej lama kekal dalam simpanan dan ditukar rupa semasa dipapar. */
(function (G) {
'use strict';
const M = G.SIM, C = () => G.SEMBANG;
const JENIS = { kampung: 'Khabar Kampung', dagang: 'Catatan Syahbandar', istana: 'Warkah Istana', bahaya: 'Utusan Segera', negeri: 'Catatan Negeri' };
// tajuk notis -> jenis. Notis baru membawa jenis sendiri (g.j); yang lama dikenal dari tajuknya
const POLA = [
  ['bahaya', /^(api|musuh|lanun|makanan hampir|pagar pecah|stor dirompak|melaka dirompak|kapal dirompak|lancang dirompak|feringgi kembali|pertempuran|armada tewas|tewas|perang|zaman|awas|ribut|banjir|kebakaran|wabak|demam|kemarau)/i],
  ['dagang', /(kapal|pelabuhan|pasaran|janji khas|lancang|jong|limbungan|pangkalan|pengkalan|kontrak|lautan|dagang|tebusan|harga|lada|penaja)/i],
  ['istana', /(istana|utusan|tuntutan|tawaran|hadiah|pelantikan|jawatan|persaraan|siasat|diraja|pewaris|baginda|raja|perdamaian|khabar rahsia|perisik|nusantara|gencatan|sekutu|belot|ekspedisi|pasukan mendarat|wilayah|berita selat|berundur|kemenangan)/i],
];
function jenis(g) { if (g.j && JENIS[g.j]) return g.j; if (g.w != 'jalan') return 'kampung'; const t = String(g.nama || ''); if (orangNama(t)) return 'kampung'; for (const [k, r] of POLA) if (r.test(t)) return k; return 'negeri'; }
const orangNama = t => { const X = G.SEMBANG_DAULAT; return !!X && (Object.values(X.PANGGIL).includes(t) || Object.values(X.NAMA).includes(t)) || /^(Penduduk|Pak Abu|Mak Cik Senah|Cikgu Aina|Pekerja|Petani|Nelayan|Murid|Atuk)/.test(t); };
// buang tanda yang tiada tempat dalam surat: emoji dan simbol sembang
const bersih = x => String(x ?? '').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D]/gu, '').replace(/\s{2,}/g, ' ').trim();
const tahun = t => 1400 + Math.floor((Number.isFinite(t) ? Math.max(0, t) : 0) / 360), musim = t => ['awal', 'pertengahan', 'hujung'][Math.min(2, Math.floor((Math.max(0, t || 0) % 360) / 120))];
// ucapan berturut-turut jadi satu khabar; notis jadi satu catatan
function susun(log, n = 400) { const o = []; for (const g of (log || []).slice(-n)) { if (!g || typeof g != 'object') continue; const x = bersih(g.x), W = C().WATAK; if (!x) continue; const j = jenis(g); if (g.w == 'jalan' && j != 'kampung') { o.push({ j, t: g.t || 0, tajuk: bersih(g.nama), x, kali: g.kali || 1, g }); continue; }
    const s = g.w == 'kau' ? 'Titah Tuanku' : g.w == 'jalan' ? bersih(g.nama) : W[g.w] ? W[g.w].nama : 'Penduduk', a = o[o.length - 1]; if (a && a.j == 'kampung' && (g.t || 0) - a.t2 < 30 && a.kata.length < 6 && !(a.jalan !== (g.w == 'jalan'))) { a.kata.push([s, x]); a.t2 = g.t || 0; } else o.push({ j: 'kampung', t: g.t || 0, t2: g.t || 0, jalan: g.w == 'jalan', w: g.w == 'jalan' ? '' : g.w, tajuk: s, kata: [[s, x]], g }); } return o.reverse(); }
function ikutTahun(L) { const o = []; for (const e of L) { const t = tahun(e.t), a = o[o.length - 1]; a && a.t == t ? a.L.push(e) : o.push({ t, L: [e] }); } return o; }
const tapis = (L, k) => k == 'semua' ? L : L.filter(e => e.j == k);
// aduan rakyat ikut punca sebenar kepuasan
function aduan() { return M.suasana().filter(q => !q.ok).map(q => ({ nama: q.nama, x: q.saran || '', k: q.k, kurang: q.had - q.mata })); }
// nama bahagian surat mengikut institusi yang dah ada
const juru = () => { const S = M.S, ada = k => S.b.some(b => b.k == k); return ada('istana') ? 'Dicatat oleh jurutulis istana' : ada('syahbandar') ? 'Dicatat di Rumah Syahbandar' : 'Dicatat oleh jurutulis kampung'; };
G.WARKAH = { JENIS, jenis, bersih, tahun, musim, susun, ikutTahun, tapis, aduan, juru };
})(typeof globalThis !== 'undefined' ? globalThis : self);
