/* DAULAT Fasa 8: dunia hidup. Siang dan malam, hujan monsun, ribut, banjir, kemarau, kebakaran dan demam. Tiada DOM. Keadaan dalam S.hdp.
   Setiap bencana ada amaran, satu persediaan dan jalan pulih. Tiada bangunan, pedati atau penduduk yang hilang kerana cuaca. */
(function (G) {
'use strict';
const C = { hari: 240, mula: 150, sela: [170, 300], amaran: 45, baiki: 170, duitB: 40, papanB: 5, tepi: 2, perigi: 8 };
// angin timur membawa hujan lebat, angin barat membawa panas dan ribut pendek
const JENIS = {
  hujan: { nama: 'Hujan', lama: 55, tahap: 1, am: 0, w: { timur: 4, barat: 2 }, jadi: 'Hujan turun di muara. Tiada apa yang perlu dibuat.' },
  ribut: { nama: 'Ribut', lama: 35, tahap: 2, am: 1, w: { timur: 2, barat: 2 }, am_t: 'Awan hitam di kuala', am_x: 'Ribut akan sampai. Bumbung atap mudah terangkat.', sedia: 'Ikat bumbung', kos: 60, papan: 4, guna: 'Tiada bangunan rosak', biar: 'Dua bangunan mungkin rosak', jadi: 'Angin kencang melanda bandar. Nelayan tak turun ke laut.' },
  banjir: { nama: 'Banjir', lama: 60, tahap: 2, am: 1, w: { timur: 3, barat: 0 }, am_t: 'Air sungai naik', am_x: 'Hujan di hulu belum berhenti. Air akan melimpah ke kedua-dua tebing.', sedia: 'Angkat stok ke tempat tinggi', kos: 90, papan: 0, guna: 'Stok makanan selamat, kerja tinggal separuh', biar: 'Seperempat makanan di tepi sungai hilang, kerja berhenti', jadi: 'Air melimpah ke tebing sungai.' },
  kemarau: { nama: 'Kemarau', lama: 95, tahap: 2, am: 1, w: { timur: 0, barat: 3 }, am_t: 'Lama tak hujan', am_x: 'Petak sawah mula merekah.', sedia: 'Gali parit air ke sawah', kos: 110, papan: 0, guna: 'Sawah kekal 80%', biar: 'Sawah tinggal 40%', jadi: 'Musim kering bermula. Sawah kekurangan air.' },
  api: { nama: 'Kebakaran', lama: 48, tahap: 2, am: 0, w: { timur: 1, barat: 3 }, sedia: 'Bentuk barisan baldi', kos: 0, papan: 0, guna: 'Api padam cepat, tenaga kerja kurang sekejap', biar: 'Bangunan rosak dan api boleh merebak', jadi: 'Api marak di ' },
  demam: { nama: 'Demam', lama: 80, tahap: 2, am: 1, w: { timur: 2, barat: 1 }, am_t: 'Ramai yang sakit', am_x: 'Beberapa keluarga demam selepas musim lembap.', sedia: 'Panggil tabib dan edar ubat', kos: 100, papan: 0, guna: 'Tenaga kerja kekal 92%', biar: 'Tenaga kerja tinggal 75%', jadi: 'Demam merebak. Sebahagian pekerja berehat di rumah.' },
};
const no = Number.isFinite;
G.HIDUP = (api, pel, arm, drt) => {
  const luar = { air: () => false, sawah: () => false };
  const S = () => api.S(), q = () => S().hdp, D = api.D, beri = api.beri, SUNGAI = G.PETA.SUNGAI, N = G.PETA.N;
  const rawak = () => { const s = q(); s.sd = Math.imul(s.sd ^ (s.sd >>> 15), 2246822519) + 0x6d2b79f5 | 0; return ((s.sd ^ (s.sd >>> 13)) >>> 0) / 4294967296; };
  const aktif = () => !!q(), kini = (j, f = 'jadi') => { const h = q() && q().h; return h && h.f == f && (!j || h.j == j) ? h : null; };
  // 0 siang, 1 malam. Hiasan semata-mata, dikira terus dari masa permainan
  const malam = () => { const u = S().t % C.hari / C.hari; return u < .6 ? 0 : u < .7 ? (u - .6) / .1 : u < .9 ? 1 : (1 - u) / .1; };
  // petak darat yang dilimpahi: dalam dua petak dari sungai, dikira sekali sahaja
  let limpah = null, limpahT = null; const petakBanjir = () => { const T = api.grid().T; if (limpahT == T) return limpah; limpahT = T; limpah = new Set(); for (let i = 0; i < N * N; i++) if (T[i] == SUNGAI) for (let b = -C.tepi; b <= C.tepi; b++) for (let a = -C.tepi; a <= C.tepi; a++) { const x = i % N + a, y = (i / N | 0) + b, k = y * N + x; if (x >= 0 && y >= 0 && x < N && y < N && a * a + b * b <= C.tepi * C.tepi && T[k] != SUNGAI && T[k] != G.PETA.LAUT && T[k] != G.PETA.TBUKIT) limpah.add(k); } return limpah; };
  const rendah = b => { const L = petakBanjir(), s = D.BANGUNAN[b.k].s; let n = 0; for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) if (L.has((b.y + j) * N + b.x + i)) n++; return n * 2 >= s * s; };
  const boleh = b => !['balai', 'istana', 'sawah', 'jeti'].includes(b.k) && !q().rosak.some(r => r.id == b.id), rosak = b => aktif() && q().rosak.find(r => r.id == b.id) || null, membakar = b => { const h = kini('api'); return !!h && h.L.includes(b.id); };
  const jarak = (a, b) => { const e = D.BANGUNAN[a.k].s / 2, f = D.BANGUNAN[b.k].s / 2; return Math.hypot(a.x + e - b.x - f, a.y + e - b.y - f); };
  const catat = x => { const s = q(); s.log.unshift({ t: S().t, x }); s.log.length = Math.min(6, s.log.length); }, rosakkan = id => { const s = q(); if (api.dgn(id) && !s.rosak.some(r => r.id == id)) s.rosak.push({ id, t: C.baiki }); };
  // bahagian rumah yang dekat dengan perigi: kurangkan peluang demam
  const bersih = () => { const W = S().b, R = W.filter(b => b.k == 'rumah'), L = W.filter(b => b.k == 'perigi' && api.pintu(b).length); return R.length ? R.filter(r => L.some(p => jarak(p, r) <= C.perigi)).length / R.length : 0; };
  // ---------- kesan kepada bandar
  function kadar(b) { if (!aktif()) return 1; const h = kini(); let k = rosak(b) ? .5 : 1; if (!h) return k; if (h.j == 'ribut' && b.k == 'nelayan' || membakar(b)) return 0; if (h.j == 'banjir' && rendah(b)) k *= h.sd ? .5 : 0; if (h.j == 'kemarau' && b.k == 'sawah') k *= luar.sawah(b) ? .9 : h.sd ? .8 : .4; return k; }
  const tenaga = () => { const h = kini(); return !h ? 1 : h.j == 'demam' ? h.sd ? .92 : .75 : h.j == 'api' && h.sd ? .85 : 1; };
  const hati = () => { const h = kini(); return (!h || h.sd ? 0 : { banjir: -3, kemarau: -2, demam: -4, api: -2 }[h.j] || 0) - (aktif() && q().rosak.length > 1 ? 2 : 0); };
  const status = b => { if (!aktif()) return null; if (membakar(b)) return ['merah', 'Sedang terbakar']; if (rosak(b)) return ['merah', 'Rosak, kerja tinggal separuh']; const h = kini(); return h && h.j == 'ribut' && b.k == 'nelayan' ? ['rehat', 'Menunggu ribut reda'] : h && h.j == 'banjir' && rendah(b) ? ['rehat', h.sd ? 'Banjir, kerja separuh' : 'Banjir, kerja berhenti'] : h && h.j == 'kemarau' && b.k == 'sawah' && !luar.sawah(b) ? ['rehat', 'Kekurangan air'] : h && h.j == 'demam' ? null : null; };
  // ---------- pilihan pemain
  const bolehSedia = () => { const h = aktif() && q().h, d = h && JENIS[h.j]; return !d || !d.sedia || h.sd || (h.j == 'api' ? h.f != 'jadi' : h.f != 'amaran') ? 'Tiada yang perlu disediakan' : S().wang < d.kos ? 'Duit tak cukup, perlu ' + D.duit(d.kos) : api.jumlah('papan') < d.papan ? 'Papan tak cukup, perlu ' + d.papan : ''; };
  function sedia() { const m = bolehSedia(); if (m) return { ok: false, sebab: m }; const h = q().h, d = JENIS[h.j]; S().wang -= d.kos; if (d.papan) api.ambil('papan', d.papan); h.sd = 1; if (h.j == 'api') h.t = Math.min(h.t, 12); beri('cuacaSedia', { j: h.j, x: d.guna + '.' }); return { ok: true }; }
  const bolehBaiki = b => !rosak(b) ? 'Tak rosak' : S().wang < C.duitB ? 'Duit tak cukup, perlu ' + D.duit(C.duitB) : api.jumlah('papan') < C.papanB ? 'Papan tak cukup, perlu ' + C.papanB : '';
  function baiki(b) { const m = bolehBaiki(b); if (m) return { ok: false, sebab: m }; S().wang -= C.duitB; api.ambil('papan', C.papanB); q().rosak = q().rosak.filter(r => r.id != b.id); beri('baikPulih', { x: b.x, y: b.y }); return { ok: true }; }
  // ---------- jalan cerita satu cuaca
  const perang = () => { const W = S(); return !!(W.drt && W.drt.serang || W.arm && (W.arm.serang || W.arm.temp)); };
  function pilihJ() { const s = q(), W = S(), a = pel.angin(), L = Object.entries(JENIS).filter(([k, d]) => W.tahap >= d.tahap && d.w[a] && (k == 'hujan' || k != s.lepas) && (k != 'kemarau' || W.b.some(b => b.k == 'sawah')) && (k != 'banjir' || W.b.some(rendah)) && (k != 'api' || W.b.some(boleh))); const w = ([k, d]) => d.w[a] * (k == 'demam' ? 1 - bersih() * .7 : 1); let n = rawak() * L.reduce((t, e) => t + w(e), 0); for (const e of L) if ((n -= w(e)) < 0) return e[0]; return 'hujan'; }
  function mula(j) { const s = q(), d = JENIS[j]; s.h = { j, f: d.am ? 'amaran' : 'jadi', t: d.am ? C.amaran : d.lama, sd: 0, L: [], mr: 0 }; if (d.am) beri('cuacaAmaran', { j, t: d.am_t, x: d.am_x }); else jadi(); }
  function jadi() { const s = q(), h = s.h, d = JENIS[h.j], W = S(); h.f = 'jadi'; h.t = d.lama; let x = d.jadi; const L = W.b.filter(boleh);
    if (h.j == 'ribut' && !h.sd) for (let i = 0; i < 2 && L.length; i++) if (rawak() < .75) { const b = L.splice(Math.floor(rawak() * L.length), 1)[0]; rosakkan(b.id); }
    if (h.j == 'banjir' && !h.sd) { let n = 0; for (const b of W.b) if (rendah(b)) for (const o of [b.s, b.o]) for (const g of ['ikan', 'beras', 'padi']) if (o && o[g] > 0) { const m = Math.floor(o[g] * .25); o[g] -= m; n += m; } if (n) x += ' ' + n + ' makanan hanyut.'; }
    if (h.j == 'api') { const b = L[Math.floor(rawak() * L.length)]; if (!b) { s.h = null; s.t = C.sela[0]; return; } h.L = [b.id]; const air = W.b.some(p => p.k == 'perigi' && api.pintu(p).length && jarak(p, b) <= C.perigi) || luar.air(b); if (air) { h.t = 14; h.sd = 1; } x += (b.k == 'rumah' ? D.RUMAH[b.lv].nama : D.BANGUNAN[b.k].nama) + '.' + (air ? ' ' + 'Air dekat, jadi orang terus menyiram.' : ''); }
    beri('cuacaJadi', { j: h.j, nama: d.nama, x, sd: h.sd, id: h.L[0] || 0 }); }
  function tamat() { const s = q(), h = s.h, n = s.rosak.length; if (h.j == 'api' && !h.sd) h.L.forEach(rosakkan); const r = s.rosak.length; s.lepas = h.j; s.h = null; s.t = C.sela[0] + rawak() * (C.sela[1] - C.sela[0]); s.n++; if (h.j == 'hujan') return; if (h.sd) S().restu = Math.min(20, (S().restu || 0) + 1); const x = h.j == 'api' ? h.sd ? 'Api dapat dipadamkan tanpa kerosakan.' : 'Api padam sendiri. ' + h.L.length + ' bangunan rosak.' : JENIS[h.j].nama + ' berakhir.' + (r ? ' ' + r + ' bangunan perlu dibaiki.' : ''); catat(x); beri('cuacaTamat', { j: h.j, x, rosak: r }); }
  function langkah(dt) { const W = S(); if (!W.hdp) { if (W.tahap < 1) return; W.hdp = { v: 1, sd: 5171, t: C.mula, h: null, lepas: '', n: 0, rosak: [], log: [] }; }
    const s = q(); for (const r of s.rosak) r.t -= dt; if (s.rosak.some(r => r.t <= 0 || !api.dgn(r.id))) s.rosak = s.rosak.filter(r => r.t > 0 && api.dgn(r.id));
    const h = s.h; if (!h) { if (perang()) { s.t = Math.max(s.t, 40); return; } if ((s.t -= dt) <= 0) mula(pilihJ()); return; }
    if (h.j == 'api') { h.L = h.L.filter(id => api.dgn(id)); if (!h.L.length) { h.sd = 1; h.t = 0; } else if (!h.sd && !h.mr && h.t < 22) { h.mr = 1; const a = api.dgn(h.L[0]), b = W.b.filter(b => b != a && boleh(b) && jarak(a, b) < 4.2).sort((p, r) => jarak(a, p) - jarak(a, r) || p.id - r.id)[0]; if (b) { h.L.push(b.id); beri('apiMerebak', { id: b.id, x: 'Api merebak ke ' + (b.k == 'rumah' ? D.RUMAH[b.lv].nama : D.BANGUNAN[b.k].nama) + '.' }); } } }
    if ((h.t -= dt) <= 0) h.f == 'amaran' ? jadi() : tamat(); }
  const ramalan = () => pel.angin() == 'timur' ? 'Angin timur: musim hujan. Ribut dan banjir lebih kerap.' : 'Angin barat: musim panas. Kemarau dan kebakaran lebih kerap.';
  function masalah(a) { const J = h => !!h && !!JENIS[h.j] && ['amaran', 'jadi'].includes(h.f) && [h.t, h.sd, h.mr].every(no) && Array.isArray(h.L) && h.L.every(no); return !a || a.v !== 1 || ![a.sd, a.t, a.n].every(no) || a.h && !J(a.h) || !Array.isArray(a.log) || !Array.isArray(a.rosak) || a.rosak.some(r => !r || !no(r.id) || !no(r.t)) ? 'hidup' : ''; }
  return { luar, C, JENIS, aktif, kini, malam, petakBanjir, rendah, bersih, rosak, membakar, kadar, tenaga, hati, status, bolehSedia, sedia, bolehBaiki, baiki, mula, ramalan, langkah, masalah };
};
})(typeof globalThis !== 'undefined' ? globalThis : self);
