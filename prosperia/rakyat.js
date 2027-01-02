/* DAULAT Fasa 4 sambungan: kampung saudagar, keadilan, ilmu dan keramaian. Tiada DOM. Keadaan dalam S.rky.
   Saudagar menetap kerana kapal dan hubungan, bukan kerana butang. Semua tokoh, kes dan angka ialah senario permainan. */
(function (G) {
'use strict';
const KAUM = {
  jawa: { nama: 'Saudagar Jawa', kg: 'kgjawa', muka: ['kp_kgjawa', 'utus_jawa'], ketua: 'Ki Wira', suka: 'Surau berdekatan', d: 'Membawa beras, kayu dan pandai besi.' },
  gujarat: { nama: 'Saudagar Gujarat', kg: 'kggujarat', muka: ['kp_kggujarat', 'utus_gujarat'], ketua: 'Khoja Daud', suka: 'Masjid', d: 'Membawa kain dan mengira harga dengan teliti.' },
  cina: { nama: 'Saudagar Cina', kg: 'kgcina', muka: ['kp_kgcina', 'utus_cina'], ketua: 'Tuan Lim', suka: 'Dua gudang', d: 'Membawa tembikar dan mahu gudang yang selamat.' },
};
const HAL = {
  mohon: { t: 'Permohonan kampung', x: '{k} mahu membuka kampung sendiri di Melaka.', lama: 150, p: { izin: ['Beri tanah', 'Kampung mereka boleh dibina. Kepuasan +10'], tangguh: ['Tangguhkan', 'Kepuasan -12, mereka akan minta lagi'] }, biasa: 'tangguh' },
  curi: { t: 'Kecurian di pasar', x: 'Peti seorang peniaga dipecahkan pada waktu malam.', lama: 90, p: { siasat: ['Hantar Temenggung, 80 keping', 'Jenayah turun, barang dipulangkan'], ganti: ['Ganti dari khazanah, 140 keping', 'Kestabilan +2, jenayah kekal'], biar: ['Tak cukup bukti', 'Kestabilan -3, jenayah naik'] }, biasa: 'biar' },
  timbang: { t: 'Dacing palsu', x: '{k} dituduh memakai dacing yang berat sebelah.', lama: 90, p: { denda: ['Denda mereka', 'Khazanah +150, kepuasan mereka -10'], amaran: ['Beri amaran dan periksa dacing', 'Jenayah turun sedikit'], biar: ['Biarkan pasar selesaikan', 'Kestabilan -2, jenayah naik'] }, biasa: 'biar' },
  gaduh: { t: 'Pergaduhan di pengkalan', x: 'Buruh tempatan dan {k} bertengkar tentang giliran memunggah.', lama: 90, p: { runding: ['Dudukkan kedua-dua pihak', 'Selalunya berjaya, lebih baik kalau ada Kadi'], tahan: ['Tahan kedua-duanya', 'Jenayah turun, kepuasan mereka -6'], biar: ['Biarkan reda', 'Kepuasan mereka -8, jenayah naik'] }, biasa: 'biar' },
};
const ILMU = {
  kanun: { nama: 'Hukum kanun', ikon: 'ikon_kanun', d: 'Jenayah jauh berkurang, kestabilan +3' },
  ubat: { nama: 'Ilmu perubatan', ikon: 'ikon_ubat', d: 'Kesan demam tinggal separuh' },
  layar: { nama: 'Ilmu pelayaran', ikon: 'ikon_layar', d: 'Bahaya selat -6' },
  kira: { nama: 'Kira-kira dagang', ikon: 'ikon_kira', d: 'Cukai rumah +10%' },
  hikayat: { nama: 'Hikayat dan sastera', ikon: 'ikon_hikayat', d: 'Daya tarikan +4, kestabilan +2' },
};
const C = { tahap: 2, hadA: 12, hadK: 40, mohon: 8, ilmu: 40, naik: 20, ramai: { kos: 300, beras: 20, t: 60, sejuk: 720 } };
const had = (a, b, v) => Math.max(a, Math.min(b, v)), no = Number.isFinite, KK = Object.keys(KAUM), KI = Object.keys(ILMU);
G.RAKYAT = (api, pel, alam, ist, drt, hdp) => {
  const S = () => api.S(), q = () => S().rky, beri = api.beri, D = api.D, aktif = () => !!q();
  const rawak = () => { const s = q(); s.sd = Math.imul(s.sd ^ (s.sd >>> 15), 2246822519) + 0x6d2b79f5 | 0; return ((s.sd ^ (s.sd >>> 13)) >>> 0) / 4294967296; };
  const luar = { ilmu: () => 1, jenayah: () => 0 };
  const asal = () => ({ v: 1, sd: 9931, t: 0, km: Object.fromEntries(KK.map(k => [k, { n: 0, ps: 55, lw: 0, iz: 0, mt: 0 }])), jy: 12, kt: 240, hal: null, il: [], kj: '', mi: 0, rt: 0, rs: 0, kes: 0, log: [] });
  const jadi = k => S().b.filter(b => b.k == k && (b.w > 0 || !D.BANGUNAN[k].kerja) && api.pintu(b).length), bil = k => jadi(k).length, tahu = k => aktif() && q().il.includes(k), kg = k => bil(KAUM[k].kg) > 0;
  const hati = n => S().restu = had(-20, 20, (S().restu || 0) + n), catat = x => { const s = q(); s.log.unshift({ t: S().t, x }); s.log.length = Math.min(8, s.log.length); }, puas = (k, n) => { const r = q().km[k]; r.ps = had(0, 100, r.ps + n); }, jy = n => q().jy = had(0, 100, q().jy + n);
  // ---------- kampung saudagar
  const minat = k => { const r = q().km[k]; if (k != 'cina') return Math.min(1, r.lw / 4); const J = S().jauh, a = S().alam.r.cina; return Math.min(1, (J ? J.tj.cina.n * .5 + J.tj.cina.lv * .4 : 0) + (a.dg || a.sb ? .5 : 0) + Math.max(0, a.h - 20) / 70); };
  function sebab(k) { const s = q(), P = S().plb.dasar, d = (P.dutiM + P.dutiK) / 2, h = S().alam.r[k].h; return [['Duti', d <= 8 ? 12 : d <= 15 ? 0 : -18], ['Hubungan negeri', Math.round(had(-15, 15, h / 4))], ['Keselamatan', Math.round(12 - s.jy * .5)], [KAUM[k].suka, (k == 'jawa' ? bil('surau') || bil('masjid') : k == 'gujarat' ? bil('masjid') : S().b.filter(b => b.k == 'gudang').length > 1) ? 8 : 0], ['Kampung sendiri', kg(k) ? 12 : 0]]; }
  const sasar = k => had(0, 100, 50 + sebab(k).reduce((a, e) => a + e[1], 0));
  const penduduk = () => aktif() ? Math.floor(KK.reduce((a, k) => a + q().km[k].n, 0)) : 0;
  // ---------- jenayah: punca sebenar, bukan nombor rawak
  function punca() { const W = S(), kj = api.kerja(), ng = kj.ada ? had(0, 1, 1 - kj.guna / kj.ada) : 0; return [['Orang tanpa kerja', Math.round(ng * 45)], ['Rakyat tak puas hati', Math.round(Math.max(0, 70 - (W.hati || 0)) * .6)], ['Pelabuhan sesak', Math.round(Math.min(18, api.pop() / 12 + penduduk() / 8))], ['Temenggung', -Math.round(ist.kuasa('temenggung') * 14)], ['Balai Temenggung', bil('pengadilan') ? -14 : 0], ['Hukum kanun', tahu('kanun') ? -12 : 0], ['Penjara', luar.jenayah()]].filter(e => e[0] != 'Penjara' || e[1]); }
  const arah = () => had(0, 100, 8 + punca().reduce((a, e) => a + e[1], 0));
  // ---------- kesan kepada bahagian lain
  const kesan = { tarikan: () => aktif() ? Math.min(8, Math.round(penduduk() / 12)) + (tahu('hikayat') ? 4 : 0) + (q().rt > 0 ? 6 : 0) : 0, bahaya: () => tahu('layar') ? -6 : 0, cukai: () => tahu('kira') ? 1.1 : 1, demam: () => tahu('ubat') ? .5 : 1,
    hati: () => { if (!aktif()) return 0; const s = q(), R = S().b.filter(b => b.k == 'rumah'), m = jadi('masjid'), r = D.BANGUNAN.masjid ? D.BANGUNAN.masjid.jejari : 14, dk = m.length && R.length ? R.filter(b => m.some(p => Math.hypot(p.x - b.x, p.y - b.y) <= r)).length / R.length : 0; return Math.round(dk * 4) + (tahu('kanun') ? 3 : 0) + (tahu('hikayat') ? 2 : 0) + (s.rt > 0 ? 6 : 0) - (s.jy > 45 ? 5 : s.jy > 28 ? 2 : 0); } };
  const pendapatan = () => aktif() ? penduduk() * .7 : 0;
  function lawat(p) { if (aktif() && q().km[p]) q().km[p].lw++; }
  // ---------- kes dan jawapan
  const isiX = h => HAL[h.j].x.replace('{k}', h.k ? KAUM[h.k].nama : '');
  const bolehJawab = p => { const h = aktif() && q().hal; return !h || !HAL[h.j].p[p] ? 'Tiada kes' : p == 'siasat' && S().wang < 80 ? 'Duit tak cukup, perlu ' + D.duit(80) : p == 'ganti' && S().wang < 140 ? 'Duit tak cukup, perlu ' + D.duit(140) : ''; };
  function jawab(p) { const m = bolehJawab(p); if (m) return { ok: false, sebab: m }; const s = q(), h = s.hal, k = h.k, nm = k && KAUM[k].nama, W = S(); let x; s.hal = null; s.kes++;
    if (p == 'izin') { s.km[k].iz = 1; puas(k, 10); x = nm + ' mendapat tanah. Kampung mereka kini boleh dibina.'; } else if (p == 'tangguh') { puas(k, -12); s.km[k].mt = 1500; x = 'Permohonan ' + nm + ' ditangguhkan.'; }
    else if (p == 'siasat') { W.wang -= 80; jy(-6); hati(1); x = 'Pencuri ditemui dan barang dipulangkan.'; } else if (p == 'ganti') { W.wang -= 140; hati(2); x = 'Peniaga menerima ganti rugi daripada khazanah.'; }
    else if (p == 'denda') { W.wang += 150; puas(k, -10); jy(-5); x = nm + ' membayar denda 150 keping.'; } else if (p == 'amaran') { jy(-2); x = 'Semua dacing di pasar diperiksa semula.'; }
    else if (p == 'runding') { if (rawak() < .6 + ist.kuasa('kadi') * .35) { puas(k, 6); jy(-4); hati(1); x = 'Kedua-dua pihak berdamai dan giliran ditulis.'; } else { puas(k, -4); jy(2); x = 'Rundingan gagal. Kedua-duanya pulang dengan marah.'; } } else if (p == 'tahan') { puas(k, -6); jy(-6); x = 'Kedua-dua pihak ditahan semalaman.'; }
    else { jy(5); hati(h.j == 'curi' ? -3 : -2); if (h.j == 'gaduh') puas(k, -8); x = 'Kes dibiarkan. Orang mula bercakap.'; } catat(x); beri('kesJawab', { x }); return { ok: true, x }; }
  function kes(j, k) { const s = q(); s.hal = { j, k: k || '', t: HAL[j].lama }; beri('kesTiba', { j, t: HAL[j].t, x: isiX(s.hal) }); }
  // ---------- ilmu
  const kosI = () => C.ilmu + q().il.length * C.naik, lajuI = () => luar.ilmu() * bil('madrasah') * .11 * (1 + ist.kuasa('kadi') * .5);
  function kaji(k) { if (!aktif() || !ILMU[k] || tahu(k)) return { ok: false, sebab: 'Dah dikuasai' }; if (!bil('madrasah')) return { ok: false, sebab: 'Perlu Madrasah dengan pekerja' }; q().kj = k; beri('kajiMula', { x: ILMU[k].nama }); return { ok: true }; }
  // ---------- keramaian
  const bolehRamai = () => { const s = q(), R = C.ramai; return !s ? 'Belum sampai masanya' : s.rt > 0 ? 'Sedang berlangsung' : s.rs > 0 ? 'Orang masih penat dari keramaian lepas' : S().drt && S().drt.serang ? 'Bandar sedang diserang' : S().hdp && S().hdp.h && S().hdp.h.j != 'hujan' ? 'Tunggu keadaan tenang' : S().wang < R.kos ? 'Duit tak cukup, perlu ' + D.duit(R.kos) : api.jumlah('beras') < R.beras ? 'Beras tak cukup, perlu ' + R.beras : ''; };
  function ramai() { const m = bolehRamai(); if (m) return { ok: false, sebab: m }; const s = q(), R = C.ramai; S().wang -= R.kos; api.ambil('beras', R.beras); s.rt = R.t; s.rs = R.sejuk; for (const k of KK) puas(k, 5); beri('ramai', {}); return { ok: true }; }
  function langkah(dt) { const W = S(); if (!W.rky) { if (W.tahap < C.tahap || !W.plb || !W.alam) return; W.rky = asal(); beri('rakyatBuka', {}); } const s = q(); W.wang += pendapatan() * dt / 60; if (s.rs > 0) s.rs -= dt; if (s.rt > 0 && (s.rt -= dt) <= 0) { s.rt = 0; hati(2); catat('Keramaian tamat dengan kenduri besar.'); beri('ramaiTamat', {}); }
    if (s.kj) { s.mi += lajuI() * dt; if (s.mi >= kosI()) { s.mi = 0; const k = s.kj; s.kj = ''; s.il.push(k); catat(ILMU[k].nama + ' kini dikuasai.'); beri('ilmu', { nama: ILMU[k].nama, x: ILMU[k].d }); } }
    if (s.hal) { if (!(W.drt && W.drt.serang) && (s.hal.t -= dt) <= 0) jawab(HAL[s.hal.j].biasa); } else if (s.kt > 0) s.kt -= dt;
    if ((s.t += dt) < 5) return; s.t -= 5; s.jy += had(-.6, .6, (arah() - s.jy) * .03);
    for (const k of KK) { const r = s.km[k]; r.ps += had(-1, 1, (sasar(k) - r.ps) * .05); if (r.mt > 0) r.mt -= 5; const hd = kg(k) ? C.hadK : C.hadA; if (r.ps < 28) r.n = Math.max(0, r.n - .25); else if (r.ps >= 42 && r.n < hd && pel.buka()) r.n = Math.min(hd, r.n + minat(k) * .16 * r.ps / 60); else if (r.n > hd) r.n -= .1; }
    if (s.hal || s.kt > 0) return; const mt = KK.find(k => s.km[k].n >= C.mohon && !s.km[k].iz && !(s.km[k].mt > 0)); if (mt) { kes('mohon', mt); s.kt = 120; return; }
    s.kt = 170 + rawak() * 200; if (rawak() * 70 > s.jy + 4) return; const L = KK.filter(k => s.km[k].n >= 4), k = L[Math.floor(rawak() * L.length)], J = k ? ['curi', 'timbang', 'gaduh'] : ['curi']; kes(J[Math.floor(rawak() * J.length)], k); if (s.hal.j == 'curi') s.hal.k = ''; }
  function masalah(a) { if (!a || a.v !== 1 || ![a.sd, a.t, a.jy, a.kt, a.mi, a.rt, a.rs, a.kes].every(no) || !a.km || !Array.isArray(a.il) || !a.il.every(k => ILMU[k]) || new Set(a.il).size != a.il.length || a.kj && !ILMU[a.kj] || !Array.isArray(a.log)) return 'rakyat'; for (const k of KK) { const r = a.km[k]; if (!r || ![r.n, r.ps, r.lw, r.iz, r.mt].every(no) || r.n < 0 || r.n > C.hadK) return 'rakyat'; } const h = a.hal; return h && (!HAL[h.j] || !no(h.t) || h.k && !KAUM[h.k] || h.j != 'curi' && !h.k) ? 'rakyat' : ''; }
  return { luar, KAUM, HAL, ILMU, C, aktif, kg, izin: k => aktif() && !!q().km[k] && !!q().km[k].iz, sebab, penduduk, pendapatan, punca, kesan, lawat, kes, isiX, bolehJawab, jawab, kosI, lajuI, kaji, tahu, bolehRamai, ramai, langkah, masalah };
};
})(typeof globalThis !== 'undefined' ? globalThis : self);
