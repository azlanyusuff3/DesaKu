/* DAULAT Fasa 2: pelabuhan antarabangsa. Tiada DOM. Dipasang oleh sim.js: PELABUHAN(api) pulangkan fungsi, semua keadaan dalam S.plb.
   Muatan dikira sekali: setiap unit berpindah satu demi satu antara kapal, pengkalan dan stok pelabuhan asal, dan setiap langkah disimpan.
   Semua pelabuhan, harga, angin dan kejutan ialah reka bentuk senario, bukan rekod sejarah. */
(function (G) {
'use strict';
// jual: barang yang dibawa kapal, beli: barang yang dicari. asas = stok biasa di sana, h = harga berbanding harga dasar
const PORT = {
  pasai: { nama: 'Pasai', kapal: ['Mutiara Pasai', 'Seri Samudera'], jarak: 2, angin: '', berat: 3, jual: { lada: { asas: 90, h: .8 } }, beli: { beras: { asas: 40, h: 1.35 }, kain: { asas: 30, h: 1.2 }, ikan: { asas: 40, h: 1.15 } } },
  kedah: { nama: 'Kedah', kapal: ['Bayu Kedah', 'Seri Langkasuka'], jarak: 2, angin: '', berat: 3, jual: { beras: { asas: 70, h: 1.1 }, papan: { asas: 60, h: 1.05 } }, beli: { ikan: { asas: 40, h: 1.2 }, kain: { asas: 25, h: 1.25 }, lada: { asas: 30, h: 1.15 } } },
  palembang: { nama: 'Palembang', kapal: ['Seri Musi', 'Camar Hitam'], jarak: 2, angin: '', berat: 2, jual: { papan: { asas: 70, h: .95 }, batu: { asas: 50, h: 1.1 }, lada: { asas: 50, h: .9 } }, beli: { beras: { asas: 45, h: 1.25 }, timah: { asas: 30, h: 1.1 } } },
  jawa: { nama: 'Jawa', kapal: ['Jong Tuban', 'Jong Gresik'], jarak: 4, angin: 'timur', berat: 4, besar: 1, jual: { beras: { asas: 140, h: .8 }, papan: { asas: 60, h: 1 } }, beli: { kain: { asas: 35, h: 1.35 }, timah: { asas: 35, h: 1.25 }, ikan: { asas: 50, h: 1.2 } } },
  gujarat: { nama: 'Gujarat', kapal: ['Bintang Kambay', 'Angin Barat'], jarak: 6, angin: 'barat', berat: 4, besar: 1, jual: { kain: { asas: 110, h: .75 } }, beli: { lada: { asas: 35, h: 1.55 }, timah: { asas: 30, h: 1.5 } } },
};
const KEJUTAN = [
  { k: 'kemarau', t: 'Kemarau di Jawa', x: 'Sawah Jawa kering. Kapal Jawa bawa sedikit beras dan harganya naik di semua pelabuhan.', port: 'jawa', g: 'beras', gandaJual: .2, gandaBeli: .5 },
  { k: 'lada', t: 'Lada berkurang', x: 'Hasil lada Pasai dan Palembang merosot. Siapa ada simpanan lada boleh jual mahal.', g: 'lada', gandaJual: .25, gandaBeli: .45 },
  { k: 'timah', t: 'Lambakan timah', x: 'Terlalu banyak timah di pasaran. Harga belian jatuh, elok simpan dulu.', g: 'timah', gandaJual: 2, gandaBeli: 3 },
];
const C = { musim: 180, sela: [170, 290], lamaK: 170, muat: 30, muatBesar: 48, sabar: 110, had: 6, pusing: 400, lancang: { kos: 400, papan: 25, t: 60, had: 3, upah: 6 }, kontrak: 360, bekal: 4 };
// tempat menunggu di laut, dalam petak. Jauh dari pulau di (13,51)
const SAUH = [[22, 49.5], [27, 51], [32, 50], [24, 54], [37, 52], [30, 55]];
const had = (a, b, v) => Math.max(a, Math.min(b, v)), bul = Math.round;
G.PELABUHAN = api => {
  const S = () => api.S(), D = api.D, B = D.BANGUNAN, q = () => S().plb, barang = g => D.BARANG[g], beri = api.beri;
  const rawak = () => { const s = q(); s.sd = Math.imul(s.sd ^ (s.sd >>> 15), 2246822519) + 0x6d2b79f5 | 0; return ((s.sd ^ (s.sd >>> 13)) >>> 0) / 4294967296; };
  const asal = () => ({ v: 1, sd: 4177, kp: [], t: 12, stok: Object.fromEntries(Object.entries(PORT).map(([p, d]) => [p, Object.fromEntries([...Object.entries(d.jual), ...Object.entries(d.beli)].map(([g, o]) => [g, o.asas]))])), dasar: { dutiM: 6, dutiK: 6, yuran: 20, larang: 0 }, sah: 0, kontrak: null, rep: 0, lawat: 0, rajuk: 0, hasil: 0, lewat: 0, lancang: 0, bina: 0, kej: null, kt: 150, ki: 0, rugi: 0 });
  const ofis = () => S().b.find(b => b.k == 'syahbandar' && b.w > 0 && api.pintu(b).length), buka = () => !!(q() && ofis());
  const bil = k => S().b.filter(b => b.k == k && b.w > 0 && api.pintu(b).length).length;
  const jeti = () => S().b.filter(b => b.k == 'jeti' && b.w > 0 && api.pintu(b).length);
  const angin = () => Math.floor(S().t / C.musim) % 2 ? 'timur' : 'barat', tukarAngin = () => C.musim - S().t % C.musim;
  const bolehBelayar = p => !PORT[p].angin || PORT[p].angin == angin();
  // ---------- harga: stok terhad, permintaan, gangguan, jarak
  const gandaK = (p, g, arah) => { const k = q().kej; if (!k) return 1; const e = KEJUTAN.find(e => e.k == k.k); if (!e || e.g != g) return 1; return arah == 'jual' ? (e.port && e.port != p ? .6 : e.gandaJual) : e.gandaBeli; };
  const info = (p, g) => PORT[p].jual[g] ? { ...PORT[p].jual[g], arah: 'jual' } : PORT[p].beli[g] ? { ...PORT[p].beli[g], arah: 'beli' } : null;
  function harga(p, g, tambah = 0) { const o = info(p, g); if (!o) return 0; const s = Math.max(1, (q().stok[p][g] ?? o.asas) + tambah), k = q().kontrak, h = barang(g).harga * o.h * had(.55, 1.9, Math.sqrt(o.asas / s)), mesra = k && k.p == p ? .1 : 0; return Math.max(1, bul(o.arah == 'jual' ? h * (1 - mesra) + PORT[p].jarak : h * (1 + mesra) - PORT[p].jarak)); }
  function pasaran(dt) { const s = q(); for (const p in s.stok) for (const g in s.stok[p]) { const o = info(p, g); if (!o) continue; const sasar = o.asas * gandaK(p, g, o.arah); s.stok[p][g] += (sasar - s.stok[p][g]) * Math.min(1, dt / (s.kej && s.kej.t > C.lamaK - 40 ? 40 : C.pusing / 3)); } }
  // ---------- daya tarikan dan risiko
  function bahaya(d = {}) { const s = q(); const J = S().b.filter(b => b.k == 'jeti'), kawal = S().b.filter(b => b.k == 'kawal' && b.w > 0 && J.some(j => Math.hypot(b.x - j.x, b.y - j.y) < 17)).length; const ombak = 46 + 12 * Math.sin(S().t / 210 + 1); return bul(had(0, 100, ombak - Math.min(2, kawal) * 9 - (bil('api') ? 8 : 0) - s.lancang * 9)); }
  function tarikan(d) { const s = q(), P = { ...s.dasar, ...d }, K = d && 'kontrak' in d ? d.kontrak : s.kontrak; const L = [['Muara yang dalam', 74], ['Nama baik', bul(s.rep)], ['Rumah tumpangan', Math.min(2, bil('tumpangan')) * 6], ['Menara api', bil('api') ? 7 : 0], ['Duti masuk', -bul(P.dutiM * .9)], ['Duti keluar', -bul(P.dutiK * .8)], ['Yuran labuh', -bul(P.yuran * .2)], ['Larangan jual beras', P.larang ? -4 : 0], ['Janji khas', K ? -3 : 0], ['Bahaya selat', -bul(bahaya() * .3)], ['Giliran lambat', -bul(Math.min(16, s.lewat / 5))]].filter(e => e[1]); return { L, n: had(5, 100, L.reduce((a, e) => a + e[1], 0)) }; }
  const syer = n => bul(n / (n + 48) * 100), sela = n => had(38, 420, 72 * 52 / n);
  const swasta = P => { const ramai = api.pop() * 10 + Math.min(2, bil('tumpangan')) * 180; return { masuk: ramai * had(0, 1, 1 - P.dutiM / 42), keluar: ramai * .8 * had(0, 1, 1 - P.dutiK / 42) * (P.larang ? .75 : 1) }; };
  // anggaran sebelum tandatangan: hasil setahun permainan dan apa yang mungkin kurang
  function anggaran(d) { const s = q(), P = { ...s.dasar, ...d }, a = tarikan(d), lawat = D.ini.setahun / sela(a.n), v = swasta(P), duti = (v.masuk * P.dutiM + v.keluar * P.dutiK) / 100, makan = api.makanan(), guna = api.pop() * D.MAKAN * 60, simpan = S().dagang.pesan.beras.simpan, bekal = P.larang ? 0 : lawat * C.bekal, kurang = [];
    if (makan < guna * 4) kurang.push('Makanan sendiri cukup kira-kira ' + Math.floor(makan / Math.max(.1, guna)) + ' minit sahaja'); if (!P.larang && simpan < 15) kurang.push('Simpanan beras untuk bandar cuma ' + simpan + '. Kapal boleh beli selebihnya'); if (P.larang) kurang.push('Kapal tak dapat bekalan, nama baik turun setiap kunjungan'); if (sela(a.n) * jeti().length < 45) kurang.push('Pengkalan mungkin sesak, tambah satu lagi');
    return { tarikan: a.n, syer: syer(a.n), lawat: bul(lawat), duti: bul(duti * lawat), yuran: bul(P.yuran * lawat), jumlah: bul((duti + P.yuran) * lawat), bekal: bul(bekal), kurang }; }
  function setDasar(d) { const s = q(); if (!buka()) return { ok: false, sebab: 'Perlu Rumah Syahbandar yang berfungsi' }; const P = { dutiM: +d.dutiM, dutiK: +d.dutiK, yuran: +d.yuran, larang: d.larang ? 1 : 0 }; if (![P.dutiM, P.dutiK].every(v => v >= 0 && v <= 30) || !(P.yuran >= 0 && P.yuran <= 120)) return { ok: false, sebab: 'Kadar tak sah' }; s.dasar = P; s.sah++; beri('dasar', { ...P }); return { ok: true }; }
  function kontrak(p) { const s = q(); if (!buka() || !PORT[p]) return { ok: false, sebab: 'Tak boleh sekarang' }; if (s.kontrak) return { ok: false, sebab: 'Masih terikat dengan ' + PORT[s.kontrak.p].nama }; s.kontrak = { p, t: C.kontrak }; beri('kontrak', { p, nama: PORT[p].nama }); return { ok: true }; }
  // ---------- kapal
  function pilihPort() { const s = q(), L = Object.keys(PORT).filter(p => bolehBelayar(p) && !s.kp.some(k => k.p == p && k.f != 'pergi')), w = p => PORT[p].berat * (s.kontrak ? s.kontrak.p == p ? 2.2 : .6 : 1); let t = L.reduce((a, p) => a + w(p), 0) * rawak(); for (const p of L) if ((t -= w(p)) <= 0) return p; return L[0]; }
  function lepas(p) { const s = q(), d = PORT[p]; if (!d) return null; const muat = d.besar ? C.muatBesar : C.muat, m = {}; let baki = muat; for (const g in d.jual) { const n = Math.min(baki, Math.floor(s.stok[p][g] * .35)); if (n > 0) { m[g] = n; s.stok[p][g] -= n; baki -= n; } } const k = { id: S().idn++, p, nama: d.kapal[s.lawat % 2], f: 'datang', u: 0, m, b: {}, had: muat, tg: 0, slot: -1, jt: 0, r: { jual: {}, beli: {}, duti: 0, yuran: 0, bekal: 0, untung: 0 } };
    k.slot = SAUH.findIndex((_, i) => !s.kp.some(o => o.slot == i)); if (k.slot < 0) { for (const g in m) s.stok[p][g] += m[g]; return null; } s.kp.push(k); beri('layar', { nama: k.nama, p: d.nama }); return k; }
  const cat = (r, g, w) => { const e = r[g] ??= [0, 0]; e[0]++; e[1] += w; };
  // satu unit setiap kali. Pulang false bila tiada lagi kerja pada peringkat ini
  function unit(k, j) { const s = q(), pes = S().dagang.pesan, d = PORT[k.p];
    if (k.w == 'punggah') { for (const g in k.m) { const p = pes[g]; if (k.m[g] < 1 || (p.m != 'beli' && p.m != 'transit')) continue; const ada = p.m == 'transit' ? j.s[g] || 0 : api.jumlah(g), h = harga(k.p, g); if (ada >= p.simpan || api.ruang(j, g) < 1 || S().wang < h) continue; k.m[g]--; j.s[g] = (j.s[g] || 0) + 1; S().wang -= h; cat(k.r.beli, g, h); k.r.untung -= h; return true; } return false; }
    if (k.w == 'muat') { let penuh = Object.values(k.b).reduce((a, n) => a + n, 0); if (penuh >= k.had) return false; for (const g in d.beli) { const p = pes[g]; if ((p.m != 'jual' && p.m != 'transit') || (j.s[g] || 0) < 1 || (k.b[g] || 0) >= 20) continue; const h = harga(k.p, g, k.b[g] || 0); if (p.m == 'transit' && h <= barang(g).harga * .8) continue; j.s[g]--; k.b[g] = (k.b[g] || 0) + 1; S().wang += h; S().jualan += h; cat(k.r.jual, g, h); k.r.untung += h; return true; } return false; }
    return false; }
  function labuh(k, dt) { const s = q(), j = api.dgn(k.jt), P = s.dasar; if (!j || j.k != 'jeti') { tutup(k); return; } k.kr = (k.kr || 0) + dt * (.35 + 1.1 * j.w / B.jeti.kerja); let n = 0; while (k.kr >= 1 && n++ < 8) { k.kr--; if (unit(k, j)) continue;
      if (k.w == 'punggah') { k.w = 'muat'; const v = swasta(P), cukai = bul((v.masuk * P.dutiM + v.keluar * P.dutiK) / 100); k.r.duti += cukai; k.r.untung += cukai; S().wang += cukai; s.hasil += cukai;
        // bekalan pelayaran: dari barang jualan di pengkalan dulu, kemudian lebihan stor. Simpanan untuk bandar tak disentuh
        let dapat = 0; if (!P.larang) for (let i = 0; i < C.bekal; i++) { const g = ['ikan', 'beras'].find(g => (j.s[g] || 0) >= 1 || api.darat(g) > S().dagang.pesan[g].simpan + 1); if (!g) break; if ((j.s[g] || 0) >= 1) j.s[g]--; else if (!api.ambil(g, 1)) break; const h = bul(barang(g).runcit * 1.5); S().wang += h; k.r.bekal += h; k.r.untung += h; dapat++; } s.rep = had(-20, 20, s.rep + (dapat ? .8 : -1)); }
      else { tutup(k); return; } } }
  function tutup(k) { const s = q(); if (k.f != 'pergi') { k.f = 'pergi'; k.u = 0; k.dari = k.jt ? 'jeti' : 'sauh'; const j = api.dgn(k.jt); k.px = j ? [j.x + 1.6, j.y + 4.7] : k.jt ? k.px || SAUH[0] : SAUH[Math.max(0, k.slot)]; k.slot = -1; if (k.w) { s.lawat++; s.lewat += (k.tg - s.lewat) * .3; s.hasil += k.r.yuran; const r = { t: S().t, p: PORT[k.p].nama, nama: k.nama, ...k.r }; api.rekod(r); } } }
  function langkahKapal(k, dt) { const s = q();
    if (k.f == 'datang') { if ((k.u += dt / 20) >= 1) { k.u = 1; k.f = 'tunggu'; } }
    else if (k.f == 'tunggu') { k.tg += dt; const J = jeti().find(j => !s.kp.some(o => o.jt == j.id && (o.f == 'rapat' || o.f == 'labuh'))), dulu = s.kp.find(o => o.f == 'tunggu'); if (J && dulu == k && buka()) { k.f = 'rapat'; k.u = 0; k.jt = J.id; k.px = [J.x + 1.6, J.y + 4.7]; k.ps = k.slot; k.slot = -1; } else if (k.tg > C.sabar) { s.rep = had(-20, 20, s.rep - 3); s.rajuk++; s.lewat += (C.sabar - s.lewat) * .3; beri('rajuk', { nama: k.nama, p: PORT[k.p].nama }); tutup(k); } }
    else if (k.f == 'rapat') { if ((k.u += dt / 7) >= 1) { k.u = 1; k.f = 'labuh'; k.w = 'punggah'; k.r.yuran = s.dasar.yuran; k.r.untung += k.r.yuran; S().wang += k.r.yuran; S().tiba++; beri('tiba', { ke: S().tiba, nama: k.nama, p: PORT[k.p].nama }); } }
    else if (k.f == 'labuh') labuh(k, dt);
    else if ((k.u += dt / 20) >= 1) { for (const o of [k.m, k.b]) for (const g in o) if (s.stok[k.p][g] !== undefined) s.stok[k.p][g] += o[g]; k.mati = 1; } }
  function langkah(dt) { const s0 = S(); if (!s0.plb) { if (!S().b.some(b => b.k == 'syahbandar')) return; s0.plb = asal(); if (!ofis()) return; } const s = q(), b = buka();
    for (const k of s.kp) langkahKapal(k, dt); if (s.kp.some(k => k.mati)) s.kp = s.kp.filter(k => !k.mati); pasaran(dt);
    if (b && S().kapal.f == 'laut' && (s.t -= dt) <= 0) { s.t = sela(tarikan().n) * (.8 + rawak() * .4); if (s.kp.length < C.had && jeti().length) lepas(pilihPort()); }
    if (s.kontrak && (s.kontrak.t -= dt) <= 0) { beri('kontrakTamat', { nama: PORT[s.kontrak.p].nama }); s.kontrak = null; }
    if (s.bina > 0) { if (bil('limbungan') && (s.bina -= dt) <= 0) { s.bina = 0; s.lancang++; beri('lancang', { n2: s.lancang }); } } if (s.lancang) S().wang = Math.max(0, S().wang - s.lancang * C.lancang.upah * dt / 60);
    if (s.kej) { if ((s.kej.t -= dt) <= 0) { const e = KEJUTAN.find(e => e.k == s.kej.k); s.kej = null; s.kt = C.sela[0] + rawak() * (C.sela[1] - C.sela[0]); beri('pulih', { k: e.k, t: e.t }); } } else if (b && (s.kt -= dt) <= 0) kejut(KEJUTAN[s.ki++ % KEJUTAN.length].k); }
  function kejut(k) { const e = KEJUTAN.find(e => e.k == k); if (!e || q().kej) return false; q().kej = { k, t: C.lamaK }; beri('kejutan', { k, t: e.t, x: e.x }); return true; }
  function binaLancang() { const s = q(), L = C.lancang; if (!s || !bil('limbungan')) return { ok: false, sebab: 'Perlu Limbungan dengan pekerja' }; if (s.bina > 0) return { ok: false, sebab: 'Satu lancang sedang dibina' }; if (s.lancang >= L.had) return { ok: false, sebab: 'Dah cukup ' + L.had + ' lancang' }; if (S().wang < L.kos) return { ok: false, sebab: 'Duit tak cukup, perlu ' + D.duit(L.kos) }; if (api.jumlah('papan') < L.papan) return { ok: false, sebab: 'Papan tak cukup, perlu ' + L.papan }; S().wang -= L.kos; api.ambil('papan', L.papan); s.bina = L.t; return { ok: true }; }
  // semakan simpanan
  function masalah(p) { const no = Number.isFinite; if (!p || p.v !== 1 || !Array.isArray(p.kp) || p.kp.length > C.had || !p.stok || !p.dasar || ![p.t, p.sd, p.rep, p.lawat, p.lancang, p.bina, p.kt, p.lewat, p.hasil].every(no) || p.lancang < 0 || p.lancang > C.lancang.had) return 'pelabuhan'; for (const k in PORT) if (!p.stok[k] || !Object.values(p.stok[k]).every(n => no(n) && n >= 0)) return 'pelabuhan'; const d = p.dasar; if (![d.dutiM, d.dutiK, d.yuran].every(n => no(n) && n >= 0) || d.dutiM > 30 || d.dutiK > 30 || d.yuran > 120) return 'pelabuhan'; if (p.kontrak && (!PORT[p.kontrak.p] || !no(p.kontrak.t)) || p.kej && (!KEJUTAN.some(e => e.k == p.kej.k) || !no(p.kej.t))) return 'pelabuhan';
    for (const k of p.kp) if (!k || !PORT[k.p] || !['datang', 'tunggu', 'rapat', 'labuh', 'pergi'].includes(k.f) || !no(k.u) || !no(k.tg) || !k.r || ![k.m, k.b].every(o => o && Object.values(o).every(n => no(n) && n >= 0)) || (k.f == 'pergi' && !Array.isArray(k.px)) || (['datang', 'tunggu'].includes(k.f) && !SAUH[k.slot])) return 'kapal'; return ''; }
  return { PORT, KEJUTAN, C, SAUH, langkah, buka, ada: () => !!q(), aktif: () => !!q() && (buka() || q().kp.length > 0), harga, info, tarikan, syer, sela, bahaya, anggaran, setDasar, kontrak, kejut, lepas, binaLancang, angin, tukarAngin, bolehBelayar, masalah, bil, jeti, asal };
};
})(typeof globalThis !== 'undefined' ? globalThis : self);
