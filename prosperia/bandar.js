/* DAULAT: rumah bertingkat kedudukan, terusan, tukang besi, pustaka, penjara dan taman istana. Tiada DOM.
   Terusan disimpan dalam S.tr (senarai petak). Kesan lain dikira terus dari bangunan, jadi simpanan lama tak perlu diubah. */
(function (G) {
'use strict';
const C = { sawah: 3.6, hasil: 1.25, kering: .9, api: 4, kos: 60, batu: 1, besi: 1.06, pas: 1.1, taman: 13, dekat: 9 };
G.BANDAR = (api, hdp) => {
  const S = () => api.S(), D = api.D, N = G.PETA.N, P = G.PETA, jarak = (b, x, y) => { const s = D.BANGUNAN[b.k].s / 2; return Math.hypot(b.x + s - x, b.y + s - y); };
  const kerja = k => S().b.some(b => b.k == k && (b.w > 0 || !D.BANGUNAN[k].kerja) && !b.rehat && api.pintu(b).length);
  const jiran = i => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [i % N + a, (i / N | 0) + b]).filter(([x, y]) => x >= 0 && y >= 0 && x < N && y < N).map(([x, y]) => y * N + x);
  // pintu air di tepi sungai mengalirkan air ke terusan yang menyentuhnya. Kiraan disimpan sampai peta berubah
  let kunci = '', hidup = new Set(); const sungai = i => { const x = i % N, y = i / N | 0, T = api.grid().T; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if (x + a >= 0 && y + b >= 0 && x + a < N && y + b < N && T[(y + b) * N + x + a] == P.SUNGAI) return true; return false; };
  function alir() { const W = S(), L = W.tr || [], k = L.length + ':' + W.idn + ':' + api.grid().vj; if (k == kunci && alir.s == W) return hidup; kunci = k; alir.s = W; hidup = new Set(); if (!L.length) return hidup; const ada = new Set(L), q = []; for (const b of W.b) if (b.k == 'pintuair') for (const i of jiran(b.y * N + b.x)) if (ada.has(i) && !hidup.has(i)) { hidup.add(i); q.push(i); } while (q.length) for (const i of jiran(q.pop())) if (ada.has(i) && !hidup.has(i)) { hidup.add(i); q.push(i); } return hidup; }
  const air = (b, r) => { for (const i of alir()) if (jarak(b, i % N + .5, (i / N | 0) + .5) <= r) return true; return false; }, basah = b => b.k == 'sawah' && air(b, C.sawah), disiram = b => air(b, C.api);
  const kadar = b => (basah(b) ? C.hasil : 1) * (b.k != 'besi' && kerja('besi') ? C.besi : 1), pas = () => kerja('besi') ? C.pas : 1, ilmu = () => kerja('pustaka') ? 1.35 : 1, jenayah = () => kerja('penjara') ? -12 : 0;
  const hati = () => { const W = S(), T = W.b.filter(b => b.k == 'taman' && api.pintu(b).length); if (!T.length) return 0; const R = W.b.filter(b => b.k == 'rumah'), n = R.filter(r => T.some(t => Math.hypot(t.x + .5 - r.x, t.y + .5 - r.y) <= C.taman)).length; return 1 + Math.round(2 * (R.length ? n / R.length : 0)); };
  const perigi = b => S().b.some(p => p.k == 'perigi' && api.pintu(p).length && Math.hypot(p.x - b.x - .5, p.y - b.y - .5) <= C.dekat) || disiram(b);
  // keperluan rumah selepas Rumah Kampung
  function perlu(b, dekat, segar) { const n = D.RUMAH[b.lv + 1], o = [{ k: 'ikan', t: 'Dapat ikan', ok: segar, baiki: 'nelayan' }, { k: 'tahap', t: 'Melaka jadi ' + D.TAHAP[n.tahap].nama, ok: S().tahap >= n.tahap }, { k: 'air', t: 'Perigi atau terusan dekat', ok: perigi(b), baiki: 'perigi' }]; if (b.lv == 1) { o.push({ k: 'warung', t: 'Gerai makan dekat', ok: dekat(b, 'warung'), baiki: 'warung' }, { k: 'surau', t: 'Surau atau masjid dekat', ok: dekat(b, 'surau') || dekat(b, 'masjid'), baiki: 'surau' }); } else { o.push({ k: 'masjid', t: 'Masjid dekat', ok: dekat(b, 'masjid'), baiki: 'masjid' }, { k: 'madrasah', t: 'Madrasah berjalan', ok: kerja('madrasah'), baiki: 'madrasah' }, { k: 'besi', t: 'Tukang besi berjalan', ok: kerja('besi'), baiki: 'besi' }, { k: 'aman', t: 'Balai Temenggung berjalan', ok: kerja('pengadilan'), baiki: 'pengadilan' }); } return o; }
  return { C, kerja, alir, sungai, basah, disiram, kadar, pas, ilmu, jenayah, hati, perigi, perlu };
};
})(typeof globalThis !== 'undefined' ? globalThis : self);
