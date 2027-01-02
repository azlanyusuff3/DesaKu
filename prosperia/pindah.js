/* Pindah simpanan antara telefon: satu kod teks yang dimampatkan, dengan semakan. Tiada pelayan; kod bergerak dari tangan pemain sendiri.
   Bentuk: DAULAT1.<z|j>.<semakan>.<base64url> */
(function (G) {
'use strict';
const TANDA = 'DAULAT1', HAD = 6e6, HADKOD = 4e6;
const semak = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
const keB = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const dariB = s => { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
async function alir(u, T, jenis) { const r = new Blob([u]).stream().pipeThrough(new T(jenis)).getReader(), L = []; let n = 0; for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > HAD) { r.cancel(); throw new Error('besar'); } L.push(value); } const o = new Uint8Array(n); let p = 0; for (const v of L) { o.set(v, p); p += v.length; } return o; }
async function pek(teks) { const u = new TextEncoder().encode(teks); let j = 'j', d = u; if (G.CompressionStream) try { d = await alir(u, G.CompressionStream, 'gzip'); j = 'z'; } catch (e) { d = u; } const b = keB(d); return [TANDA, j, semak(b), b].join('.'); }
// teks dalam simpanan dilukis dalam panel, jadi simpanan dari luar tak boleh membawa tanda HTML
function bersih(o, dalam = 0) { if (dalam > 40) return false; if (typeof o == 'string') return !/[<>"`&]/.test(o); if (Array.isArray(o)) return o.every(v => bersih(v, dalam + 1)); if (o && typeof o == 'object') return Object.keys(o).every(k => k != '__proto__' && bersih(k) && bersih(o[k], dalam + 1)); return true; }
// -> { ok, sim, w } atau { ok: false, sebab }
async function buka(kod, masalah) { const k = String(kod || '').replace(/\s+/g, ''), i = k.indexOf(TANDA + '.'); if (i < 0) return { ok: false, sebab: 'Ini bukan kod simpanan DAULAT' }; if (k.length > HADKOD) return { ok: false, sebab: 'Kod terlalu panjang' }; const [, j, c, b] = k.slice(i).split('.'); if (!b || !'zj'.includes(j) || semak(b) != c) return { ok: false, sebab: 'Kod tak lengkap. Salin semula dari awal sampai akhir' };
  if (j == 'z' && !G.DecompressionStream) return { ok: false, sebab: 'Telefon ini perlukan iOS 16.4 atau Chrome yang lebih baru' }; let o, s; try { const u = dariB(b); o = JSON.parse(new TextDecoder().decode(j == 'z' ? await alir(u, G.DecompressionStream, 'gzip') : u)); s = JSON.parse(o.sim); } catch (e) { return { ok: false, sebab: 'Kod rosak dan tak dapat dibaca' }; }
  if (o.v !== 1 || !s || s.mod != 'daulat') return { ok: false, sebab: 'Simpanan ini bukan dari DAULAT' }; if (!bersih(s)) return { ok: false, sebab: 'Simpanan ini mengandungi teks yang tak dibenarkan' }; let m; try { m = masalah(s); } catch (e) { m = 'bentuk'; } if (m) return { ok: false, sebab: 'Simpanan ini tak serasi. Kemas kini DAULAT di kedua-dua telefon dulu' }; return { ok: true, raw: JSON.stringify({ v: 1, skema: 1, permainan: 'daulat', sim: o.sim, kam: Array.isArray(o.kam) && o.kam.length == 3 && o.kam.every(Number.isFinite) ? o.kam : null, w: Number.isFinite(o.w) ? o.w : 0 }), s, w: Number.isFinite(o.w) ? o.w : 0 }; }
G.PINDAH = { pek, buka, bersih, TANDA };
})(typeof globalThis !== 'undefined' ? globalThis : self);
