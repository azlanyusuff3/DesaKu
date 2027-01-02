/* DAULAT: suara dan permintaan rakyat (dipapar melalui Warkah Melaka). Tiada DOM. Cakap ikut keadaan sebenar bandar; pilihan jawapan kau jadi janji yang diingat.
   Keadaan disimpan dalam S.smb. Satu topik, satu soalan sahaja, lepas tu diorang diam sampai topik lain. */
(function (G) {
'use strict';
const M = G.SIM, D = G.DATA, B = D.BANGUNAN;
const WATAK = { senah: {}, abu: {}, aina: {}, din: {}, yati: {}, farid: {}, lina: {} };
const ada = k => M.S.b.some(b => b.k == k), kira = k => M.S.b.filter(b => b.k == k).length;
function rujuk() { const S = M.S, rm = S.b.filter(b => b.k == 'rumah'), j = M.kerja; return { S, rm, pop: M.pop(), ikan: M.jumlah('ikan'), beras: M.jumlah('beras'), papan: M.jumlah('papan'), makan: M.jumlah('ikan') + M.jumlah('beras'), lapar: rm.filter(b => b.kny < .4).length, ngangur: j.ada - j.guna, kurang: j.minta - j.ada, putus: S.k.some(k => k.f == 'putus'), tanpaJalan: S.b.find(b => b.k != 'rumah' && !M.pintu(b).length), naik: rm.find(b => M.bolehNaik(b)), hati: S.hati ?? 60, wang: S.wang }; }

/* Topik: id, bila (syarat) atau e (peristiwa), p keutamaan, r rehat saat sebelum boleh ulang, m mesej [siapa, ayat, muka], q pilihan [ayat kau, balasan, kesan]
   muka: 0 biasa, 1 gembira, 2 risau. kesan: { h: suka hati, janji: bangunan } */
const NAMAJ = { pokok: 'Tanam pokok' };

const X = G.SEMBANG_DAULAT, tp = () => X.T, SALAM = () => X.SALAM, TUNAI = () => X.TUNAI, TAGIH = () => X.TAGIH, HADLOG = () => 240;
const WATAK_D = Object.fromEntries(Object.keys(WATAK).map(k => [k, { ...WATAK[k], nama: X.NAMA[k], di: X.DI[k] }])), wtk = () => WATAK_D;
let mz = Math.random; const pilih = a => a[Math.floor(mz() * a.length)];
const asal = () => ({ log: [], q: [], tanya: null, lalu: {}, janji: [], belum: 0, u: 0, tidur: 6, bonus: 0, ac: [], mula: 0 });
function kini() { const S = M.S; let s = S.smb; if (!s || !Array.isArray(s.log) || !Array.isArray(s.q) || !Array.isArray(s.janji) || !s.lalu) s = S.smb = asal(); s.ac ??= []; return s; }
function isi(x, c, d) { return x.replace('{untung}', Math.round(d && d.untung || 0).toLocaleString('en-US')).replace('{bgn}', c.tanpaJalan ? B[c.tanpaJalan.k].nama.toLowerCase() : 'bangunan').replace('{rungut}', () => { const r = M.suasana().filter(q => !q.ok); return r.length ? r[0].saran : 'Dengar dulu orang cakap apa. Itu pun dah cukup'; }); }
function acara(a) { const s = kini(), S = M.S; let k = a.n; if (a.n == 'bina') { k = 'bina:' + a.k; tunai(B[a.k] && B[a.k].pokok ? 'pokok' : a.k); } else if (a.n == 'naik') k = 'naik:' + a.lv; else if (a.n == 'roboh') k = a.k == 'rumah' ? 'roboh:rumah' : 'roboh'; else if (a.n == 'niaga') { if (!(a.untung > 0)) return; } else if (a.n == 'jawabUtusan') k = 'utusan:' + a.pilih; else if (a.n == 'kejutan') k = 'kejutan:' + a.k; else if (a.n == 'cuacaJadi') k = 'cuaca:' + a.j; else if (a.n == 'kesTiba') k = 'kes:' + a.j; else if (a.n == 'baratTiba') k = 'barat:' + a.k; else if (!['bantuan', 'tahap', 'seberang', 'tiba', 'utusan', 'rajuk', 'lancang', 'pagar', 'ilmu', 'ramai', 'waris', 'risikAsing', 'apiMerebak', 'wariskan', 'mendarat', 'perangMula', 'zamanTiba', 'zamanTamat', 'saingMula', 'terusan', 'perangTamat', 'cegat', 'negeriBaru', 'penaja', 'kapalBesar', 'jongPulang'].includes(a.n)) return; if (tp().some(t => t.e == k) && !s.ac.some(q => q.k == k)) { s.ac.push({ k, untung: a.untung, u: s.u }); if (s.ac.length > 5) s.ac.shift(); } }
function tunai(k) { const s = kini(), i = s.janji.findIndex(j => j.k == k); if (i < 0) return; if (!TUNAI()[k]) return; s.janji.splice(i, 1); s.bonus = Math.min(15, s.bonus + 6); s.q.push([...TUNAI()[k], 5]); s.lalu['e_' + k] = s.u; }
// satu detik masa sebenar bermain (bukan masa simulasi, supaya 5x tak jadi spam). Pulang mesej baru atau null
function detik(dt) { const s = kini(); s.u += dt; s.bonus *= Math.exp(-dt / 420); if (!s.mula) { s.mula = 1; s.q = SALAM().map((m, i) => [...m, i ? 3.2 : 2]); }
  if (s.q.length) { const m = s.q[0]; if ((m[3] -= dt) > 0) return null; s.q.shift(); const g=hantar(m[0], m[1], m[2]);
    if(s.tanya && !s.tanya.asal && g.w!='kau') s.tanya.asal=g;
    return g; }
  if (s.tanya && s.u - s.tanya.u > 240) s.tanya = null; if ((s.tidur -= dt) > 0 && !(s.ac.length && s.tidur < 40)) return null;
  const c = rujuk(), d = t => s.u - (s.lalu[t.id] ?? -1e9) > t.r; s.ac = s.ac.filter(a => s.u - a.u < 90);
  const j = s.janji.find(j => s.u - j.u > 280 && !j.tagih); if (j && !s.ac.length) { j.tagih = 1; s.bonus = Math.max(-15, s.bonus - 3); s.tidur = 40; s.q = [[...TAGIH()[j.k], 1]]; return null; }
  let L = []; for (const a of s.ac) for (const t of tp()) if (t.e == a.k && d(t)) L.push([t, a]); if (!L.length) { s.ac = []; L = tp().filter(t => !t.e && d(t) && (!t.bila || t.bila(c)) && !(t.q && s.tanya) && !(t.q && t.q.some(q => q[2].janji && s.janji.some(j => j.k == q[2].janji)))).map(t => [t]); }
  if (!L.length) { s.tidur = 20; return null; } const p = Math.max(...L.map(q => q[0].p)), [t, a] = pilih(L.filter(q => q[0].p == p)); if (a) s.ac = s.ac.filter(q => q != a);
  // topik biasa kadang-kadang mengalah kepada sembang kosong supaya tak merungut sahaja
  let tt = t; if (!a && p < 7 && p > 1 && mz() < .34) { const K = L.filter(q => q[0].p == 1); if (K.length) tt = pilih(K)[0]; }
  s.lalu[tt.id] = s.u; s.tidur = tt.p >= 7 ? 30 : 34 + mz() * 26; const v = tt.m.length > 1 ? tt.m[(s.lalu['#' + tt.id] = ((s.lalu['#' + tt.id] ?? Math.floor(mz() * tt.m.length)) + 1) % tt.m.length)] : tt.m[0]; s.q = v.map((m, i) => [m[0], isi(m[1], c, a), m[2], i ? 1.6 + Math.min(3, m[1].length / 22) : .5]); if (tt.q) s.tanya = { id: tt.id, u: s.u, n: s.q.length }; return null; }
function hantar(w, x, m) { const s = kini(), g = { w, x, m, t: M.S.t }; s.log.push(g); if (s.log.length > HADLOG()) s.log.splice(0, s.log.length - HADLOG()); if (w != 'kau') s.belum = Math.min(99, s.belum + 1); return g; }
// pilihan jawapan hanya keluar selepas soalan habis dihantar
function pilihan() { const s = kini(); if (!s.tanya || s.q.length) return null; const t = tp().find(t => t.id == s.tanya.id); return t && t.q ? t.q.map(q => q[0]) : null; }
function jawab(i) { const s = kini(), P = pilihan(); if (!P || !P[i]) return null; const q = tp().find(t => t.id == s.tanya.id).q[i], k = q[2], c = rujuk(); s.tanya = null; hantar('kau', q[0], 0); s.bonus = Math.max(-15, Math.min(15, s.bonus + (k.h || 0))); if (k.janji && !s.janji.some(j => j.k == k.janji)) s.janji.push({ k: k.janji, u: s.u }); s.q = q[1].map((m, i) => [m[0], isi(m[1], c), m[2], 1.4 + i * 1.2]); s.tidur = Math.max(s.tidur, 30); return k; }
const menaip = () => { const s = kini(); return s.q.length && s.q[0][0] != 'kau' && s.q[0][3] < 3 ? s.q[0][0] : null; };
// bangunan tempat seseorang "bercakap"
function tempat(w) { const S = M.S; for (const k of wtk()[w].di) { const b = S.b.find(b => b.k == k); if (b) return b; } const R = S.b.filter(b => b.k == 'rumah'); return R.length ? R[Object.keys(WATAK).indexOf(w) % R.length] : null; }
// ayat penghuni sebuah rumah, untuk panel rumah
function kata(b) { const w = Object.keys(WATAK)[b.id % 7], K = M.keperluan(b), g = k => K.some(q => q.k == k && !q.ok); const a = b.kny < .4 ? ['Lapar. Tu je nak cakap', 2] : g('pasar') ? ['Nak ke pasar pun takde jalan', 2] : M.bolehNaik(b) ? ['Kami dah sedia kalau nak baiki rumah ni', 1] : g('beras') ? ['Teringin nak makan nasi', 0] : g('kerja') ? ['Kalau ada kerja kosong, bagitahu ye', 0] : g('ikan') ? ['Dah lama tak rasa ikan segar', 0] : g('air') ? ['Air telaga keruh sikit kebelakangan ni', 2] : g('warung') ? ['Jauh sangat nak pergi minum', 0] : g('surau') ? ['Kalau surau dekat, senang', 0] : [['Selesa duduk sini', 'Jiran pun baik-baik', 'Petang-petang angin sedap', 'Takde nak merungut hari ni'][b.id % 4], 1]; return { w, x: a[0], m: a[1] }; }
G.SEMBANG = { get WATAK() { return wtk(); }, get T() { return tp(); }, get TUNAI() { return TUNAI(); }, get TAGIH() { return TAGIH(); }, get HADLOG() { return HADLOG(); }, NAMAJ, kini, acara, detik, pilihan, jawab, menaip, tempat, kata, set rawak(f) { mz = f; } };
})(typeof globalThis !== 'undefined' ? globalThis : self);
