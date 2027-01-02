/* DAULAT: belanja negeri, warisan pemerintahan dan penamat kempen. Tiada DOM. Keadaan dalam S.wrs. */
(function (G) {
'use strict';
const C = { tahap: 2, bgn: [0, 0, 7, 10, 13, 16], rumah: 2, lantai: 500, lebih: 10000, kadar: .01, lulus: 360, hati: 70 }, no = Number.isFinite, had = (a, b, v) => Math.max(a, Math.min(b, v)), bul = Math.round;
const TIANG = {
  makmur: { nama: 'Kemakmuran', gelar: 'Bandar Dagang Selat', x: 'Kapal dari semua penjuru tahu jalan ke Melaka.', cara: 'Jualan, simpanan, pangkalan dagang dan barang mewah' },
  rakyat: { nama: 'Rakyat', gelar: 'Negeri yang Disayangi', x: 'Anak cucu mereka kekal tinggal di muara ini.', cara: 'Kestabilan, penduduk dan kemahiran keluarga' },
  ilmu: { nama: 'Ilmu', gelar: 'Serambi Ilmu', x: 'Guru dan pelajar datang dari jauh membawa kitab.', cara: 'Lima ilmu, masjid, madrasah, pustaka dan keadilan' },
  pengaruh: { nama: 'Pengaruh', gelar: 'Mahkota Selat', x: 'Utusan menghadap dahulu sebelum kapal mereka berlayar.', cara: 'Sahabat, naungan dan pangkalan seberang laut' },
  daulat: { nama: 'Kedaulatan', gelar: 'Kota yang Tak Ditawan', x: 'Tembok dan armada Melaka disebut dengan hormat.', cara: 'Kemenangan, tembok batu, kubu, pasukan dan kapal' },
};
G.WARISAN = (api, m) => {
  const S = () => api.S(), q = () => S().wrs, D = api.D, beri = api.beri, aktif = () => !!q();
  // belanja seminit: penyelenggaraan bangunan, dan belanja istana yang membesar bila khazanah menimbun
  function belanja() { const W = S(), t = W.tahap; if (t < C.tahap) return { L: [], n: 0 }; const b = W.b.filter(b => b.k != 'rumah').length * C.bgn[t], r = W.b.filter(b => b.k == 'rumah').length * C.rumah, jimat = 1 - m.ist.kuasa('bendahari') * .3, a = Math.max(0, W.wang - C.lebih) * C.kadar * jimat, L = W.wang < C.lantai ? [] : [['Jaga bangunan', bul(b)], ['Jalan dan rumah', bul(r)], ['Adat, sedekah dan istana', bul(a)]].filter(e => e[1] > 0); return { L, n: L.reduce((x, e) => x + e[1], 0) }; }
  function nilai() { const W = S(), h = W.hati || 0, J = W.jauh, rk = W.rky, R = m.klg && W.klg ? Object.values(W.klg.r) : [], mh = R.length ? R.reduce((a, r) => a + r.m, 0) / R.length : 0, ada = k => W.b.some(b => b.k == k), mg = (W.arm ? W.arm.menang : 0) + (W.drt ? W.drt.menang : 0) + (W.eks ? W.eks.menang : 0), bt = W.drt && W.drt.bt ? W.drt.bt.length : 0;
    const P = { makmur: Math.min(40, W.jualan / 2500) + Math.min(25, W.wang / 1600) + (J ? m.jauh.bilP() * 6 + m.jauh.jenis() * 2 : 0), rakyat: h * .5 + Math.min(25, api.pop() / 6) + mh * .25, ilmu: (rk ? rk.il.length * 13 : 0) + (ada('masjid') ? 15 : 0) + (ada('madrasah') ? 8 : 0) + (ada('pustaka') ? 10 : 0) + (rk ? Math.max(0, 12 - rk.jy * .3) : 0), pengaruh: J && W.alam && W.eks && m.eks ? m.jauh.pengaruh().n * .6 : W.alam ? Object.values(W.alam.r).filter(r => r.sb).length * 8 : 0, daulat: Math.min(40, mg * 4) + Math.min(15, bt * .5) + (ada('kububatu') ? 12 : 0) + (W.drt ? Math.min(20, W.drt.pas.length * 4) : 0) + (W.plb ? Math.min(13, W.plb.lancang * 2 + (W.arm && W.arm.pjj || 0) * 3) : 0) + (W.arm && W.arm.kl ? W.arm.kl.h * 3 + W.arm.kl.m * 4 : 0) + (W.zmn ? Object.values(W.zmn.er).filter(r => r.m == 1).length * 4 : 0) + Math.min(10, (W.lt ? W.lt.menang : 0) * 2) };
    for (const k in P) P[k] = bul(had(0, 100, P[k])); const n = Object.values(P).reduce((a, b) => a + b, 0), atas = Object.keys(P).sort((a, b) => P[b] - P[a])[0]; return { P, n, atas, taraf: n >= 430 ? 'Gemilang' : n >= 340 ? 'Harum' : n >= 220 ? 'Dikenang' : 'Baru bermula' }; }
  const syarat = () => { const W = S(), v = nilai(), B = W.brt; return [['Kuasa Dunia', W.tahap >= 5, D.TAHAP[W.tahap].nama], ['Jawab empat kuasa dari jauh', !!B && Object.values(B.r).every(r => r.f == 'tamat'), B ? Object.values(B.r).filter(r => r.f == 'tamat').length + '/4' : '0/4'], ['Warisan', v.n >= C.lulus, v.n + '/' + C.lulus], ['Kestabilan', (W.hati || 0) >= C.hati, (W.hati || 0) + '/' + C.hati]]; };
  const layak = () => syarat().every(e => e[1]);
  function langkah(dt) { const W = S(); if (W.tahap < C.tahap) return; if (!W.wrs) { W.wrs = { v: 1, t: 0, belanja: 0, tamat: null }; beri('belanjaMula', {}); } const s = q(), b = belanja().n * dt / 60, n = Math.min(W.wang, b); W.wang -= n; s.belanja += n; if ((s.t += dt) < 5) return; s.t -= 5; if (!s.tamat && layak()) { const v = nilai(); s.tamat = { t: W.t, n: v.n, atas: v.atas, taraf: v.taraf, P: v.P }; beri('wariskan', { gelar: TIANG[v.atas].gelar, taraf: v.taraf, mata: v.n }); } }
  const masalah = a => !a || a.v !== 1 || ![a.t, a.belanja].every(no) || a.tamat && (!TIANG[a.tamat.atas] || ![a.tamat.t, a.tamat.n].every(no) || typeof a.tamat.taraf != 'string' || !a.tamat.P) ? 'warisan' : '';
  return { C, TIANG, aktif, belanja, nilai, syarat, layak, langkah, masalah };
};
})(typeof globalThis !== 'undefined' ? globalThis : self);
