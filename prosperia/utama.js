/* Prosperia: gelung utama, sentuhan, UI dan simpanan. */
(() => {
'use strict';
const C = SEMBANG, M = SIM, D = DATA, L = LUKIS, B = D.BANGUNAN, G = D.BARANG, $ = id => document.getElementById(id), cv = $('cv'), cam = L.cam;
const KUNCI = 'prosperia_v1', SANDAR = 'prosperia_v1_sandaran', TET = 'prosperia_tetapan';
let S, tet = { bunyi: true, jimat: false, gelem: true }, panel = null, pilih = null, ts = 0, sentuh = 0, gerakan = false;
const rm = n => Math.round(n).toLocaleString('en-US'), ui = { kotor: true, pilih: 0, sorok: 0, letak: null, cubit: false, status: b => stc.get(b.id) || '' }, stc = new Map();
const esc = s => String(s).replace(/[<&"]/g, q => ({ '<': '&lt;', '&': '&amp;', '"': '&quot;' }[q]));

/* ---------- simpanan ---------- */
const baca = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, tulis = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };
function simpan() { if (!S) return; if (pertama && utama.open) return true; const ok=tulis(KUNCI, JSON.stringify({ v: 1, sim: M.simpan(), kam: [cam.x, cam.y, cam.z], w: Date.now() })); if (!ok && !simpan.amaran) { simpan.amaran = 1; toast('Tak dapat simpan. Storan telefon mungkin penuh.'); } return ok; }
function buka(raw) { try { const o = JSON.parse(raw); if (!o || o.v !== 1 || !M.muat(o.sim)) return false; if (Array.isArray(o.kam) && o.kam.every(Number.isFinite)) [cam.x, cam.y, cam.z] = o.kam; return true; } catch (e) { return false; } }
function muatSimpanan() { const a = baca(KUNCI); if (a && buka(a)) { tulis(SANDAR, a); return 'ok'; } if (a) tulis(KUNCI + '_rosak', a); const b = baca(SANDAR); if (b && buka(b)) return 'sandaran'; M.baru(); kamMula(); return a ? 'rosak' : 'baru'; }
function kamMula() { cam.z = Math.min(1.15, Math.max(.62, innerWidth / 1000)); cam.x = L.kx(17, 35); cam.y = L.ky(17, 35); L.kunciKam(); }

/* ---------- bunyi ---------- */
let AC = null; function nada(f, d = .12, j = 'triangle', v = .07, tunda = 0) { if (!tet.bunyi) return; try { AC ??= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state == 'suspended') AC.resume(); const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + tunda; o.type = j; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + .02); } catch (e) { } }
const bunyi = { ketik: () => nada(520, .06, 'triangle', .035), bina: () => { nada(150, .14, 'square', .045); nada(210, .12, 'square', .035, .1); }, duit: () => { nada(988, .1); nada(1319, .22, 'triangle', .07, .08); }, tolak: () => nada(170, .16, 'sawtooth', .03), loceng: () => { nada(660, .8, 'sine', .08); nada(1320, .5, 'sine', .03); nada(660, .9, 'sine', .06, .45); }, jaya: () => [523, 659, 784, 1047].forEach((f, i) => nada(f, .3, 'triangle', .07, i * .11)) };
// Dalam potret, kawalan kelajuan berada di luar kotak .stat.
function bawahHUD(){
  return Math.ceil(Math.max(...[document.querySelector('.stat'),document.querySelector('.nama'),$('laju')]
    .map(el=>el.getBoundingClientRect().bottom)))+12;
}
let tT; function toast(m) { const t = $('toast'); t.textContent = m; t.style.top=bawahHUD()+'px'; t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('on'), 2800); }

/* ---------- gambar dalam UI ---------- */
function ikon(k) { const n = k.dataset.ik, a = ATLAS[n]; if (!a) return; const r = k.getBoundingClientRect(), w = (r.width || 44) * 2, h = (r.height || 40) * 2; k.width = w; k.height = h; const s = Math.min(w / a[3], h / a[4]), g = k.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(L.hal[a[0]], a[1], a[2], a[3], a[4], (w - a[3] * s) / 2, (h - a[4] * s) / 2, a[3] * s, a[4] * s); }
const semuaIkon = e => e.querySelectorAll('canvas[data-ik]').forEach(ikon), ik = n => `<canvas data-ik="${n}"></canvas>`, gambarB = k => k == 'rumah' ? 'pondok_0' : k == 'sawah' ? 'sawah_2' : k;

/* ---------- panel ---------- */
const TAB = [['rumah', 'Rumah'], ['hasil', 'Hasil'], ['awam', 'Awam'], ['hias', 'Hiasan']]; let tab = 'hasil', kini = '';
function bukaP(p, b) { tutupG(); if (alat) tamat(); document.body.classList.add('adaP'); panel = p; pilih = p == 'bangunan' ? b : null; ui.pilih = pilih ? pilih.id : 0; kini = ''; segarP(true); $('panel').classList.add('buka'); $('panel').setAttribute('aria-hidden', 'false'); document.body.classList.toggle('sibuk', matchMedia('(orientation:portrait) and (max-width:700px)').matches); document.querySelectorAll('.bar button').forEach(q => q.classList.toggle('on', q.dataset.p == p)); }
function tutupP() { panel = pilih = null; ui.pilih = 0; document.body.classList.remove('adaP'); $('panel').classList.remove('buka'); $('panel').setAttribute('aria-hidden', 'true'); if (!alat) document.body.classList.remove('sibuk'); document.querySelectorAll('.bar button').forEach(q => q.classList.remove('on')); }
function segarP(atas) { if (!panel) return; if (pilih && !M.dgn(pilih.id)) { tutupP(); return; } const [t, h] = PANEL[panel](); if (h === kini) return; kini = h; $('pT').textContent = t; const i = $('pI'), y = i.scrollTop, bawah = panel == 'sembang' && (atas === true || i.scrollHeight - y - i.clientHeight < 60); i.innerHTML = h; i.scrollTop = bawah ? 1e6 : atas ? 0 : y; semuaIkon(i); if (panel == 'peta') mini(); }
const kosT = d => 'RM' + rm(d.kos) + (d.papan ? ', ' + d.papan + ' papan' : '') + (d.batu ? ', ' + d.batu + ' batu' : '');
const sampai = s => s < 60 ? Math.ceil(s) + ' saat' : Math.ceil(s / 60) + ' minit';
let sebab = false; const URUTM = Object.keys(C.WATAK), muka = (w, m = 0) => `<i class="mk" style="background-image:url(gambar/muka.webp?v=1);background-position:${m * 50}% ${URUTM.indexOf(w) * 100 / 6}%"></i>`;
const PANEL = {
  bina() { const kad = k => { const d = B[k], o = M.terbuka(k) && !(d.had && S.b.filter(b => b.k == k).length >= d.had), cukup = S.wang >= d.kos && M.jumlah('papan') >= (d.papan || 0) && M.jumlah('batu') >= (d.batu || 0); return `<button class="kad ${o ? '' : 'kunci'}" data-bina="${k}">${ik(gambarB(k))}<b>${d.nama}</b><small class="${o && !cukup ? 'x' : ''}">${o ? kosT(d) : d.had && M.terbuka(k) ? 'Dah ada satu' : d.perlu.tahap ? 'Buka di ' + D.TAHAP[d.perlu.tahap].nama : 'Perlu ' + d.perlu.pop + ' penduduk'}</small></button>`; };
    return ['Bina', `<div class="btns" style="margin:0 0 12px"><button class="btn u" data-alat="jalan">Seret jalan</button><button class="btn" data-alat="buang">Buang jalan</button></div><div class="tab">${TAB.map(([k, t]) => `<button data-tab="${k}" class="${tab == k ? 'on' : ''}">${t}</button>`).join('')}</div><div class="grid">${Object.keys(B).filter(k => B[k].kat == tab).map(kad).join('')}</div>${tab == 'rumah' ? '<p class="malap" style="margin-top:10px">Rumah naik taraf bila keperluannya cukup. Kau yang tekan, takde rumah lama yang dirobohkan sendiri.</p>' : ''}`]; },
  hasil() { const pk = S.b.filter(b => B[b.k].kitar), kerja = M.kerja; const kadar = g => { let n = 0; for (const b of pk) if (B[b.k].keluar[g] && b.jln) n += B[b.k].keluar[g] / B[b.k].kitar * 60 * b.w / B[b.k].kerja; return n; };
    return ['Hasil', `<p>Pekerja <b>${kerja.guna}</b> daripada <b>${kerja.ada}</b>. ${kerja.minta > kerja.ada ? 'Kurang ' + (kerja.minta - kerja.ada) + ' pekerja, tambah rumah.' : kerja.ada - kerja.guna > 3 ? (kerja.ada - kerja.guna) + ' orang tunggu kerja.' : ''}</p><h3>Stok bandar</h3>${Object.keys(G).map(g => `<div class="baris">${ik('ikon_' + g)}<span><b>${G[g].nama}</b><small>${kadar(g) ? 'Hasil ' + kadar(g).toFixed(0) + ' seminit' : 'Tiada pengeluaran'}</small></span><b>${Math.floor(M.jumlah(g))}</b></div>`).join('')}<h3>Tempat kerja</h3>${pk.length ? pk.map(b => { const [k, t] = M.status(b); return `<button class="baris" data-lihat="${b.id}"><i class="bul ${k}"></i><span><b>${B[b.k].nama}</b><small>${t}</small></span></button>`; }).join('') : '<p class="malap">Belum ada. Mula dengan sawah di seberang sungai.</p>'}`]; },
  dagang() { const j = M.cari('jeti'), r = S.dagang.log[0]; return ['Dagang', `<p><b>${D.RAKAN.nama}</b>. ${D.RAKAN.d}</p><p class="malap">${j ? kapalT() : 'Bina Jeti Dagang dulu.'}</p>${r ? `<p style="margin-top:6px">Kunjungan lepas: <b style="color:${r.untung >= 0 ? 'var(--hijau)' : 'var(--merah)'}">${r.untung >= 0 ? '+' : '-'}RM${rm(Math.abs(r.untung))}</b></p>` : ''}<h3>Pesanan tetap</h3>${Object.keys(G).map(g => { const p = S.dagang.pesan[g], st = Math.floor(M.jumlah(g)), nj = j ? Math.floor(j.s[g] || 0) : 0; return `<div class="brg"><div>${ik('ikon_' + g)}<span><b>${G[g].nama}</b><small>Stok ${st}, di jeti ${nj}</small><small>Jual RM${M.hargaJual(g)}, beli RM${M.hargaBeli(g)}</small></span><div class="pilih3"><button data-pes="${g}:jual" class="${p.m == 'jual' ? 'on' : ''}">Jual</button><button data-pes="${g}:beli" class="${p.m == 'beli' ? 'on' : ''}">Beli</button></div></div>${p.m ? `<div class="langkah"><span>${p.m == 'jual' ? 'Simpan untuk bandar' : 'Beli sampai cukup'}</span><div><button data-had="${g}:-5" aria-label="Kurang">−</button><b>${p.simpan}</b><button data-had="${g}:5" aria-label="Tambah">+</button></div></div>` : ''}</div>`; }).join('')}<p class="malap" style="margin-top:10px">Pesanan berulang setiap kali kapal datang. Harga turun sikit bila jual banyak, lepas tu pulih.</p>`]; },
  kapal() { const j = M.cari('jeti'), isi = j ? Object.keys(G).filter(g => (j.s[g] || 0) >= 1) : []; return ['Kapal', `<div class="kapalK">${ik('kapal_0')}</div><p><b>Bayu Selatan</b>, kapal dagang dari ${D.RAKAN.nama}.</p><p class="malap">${j ? kapalT() : 'Tiada tempat berlabuh. Bina Jeti Dagang.'}</p><h3>Menunggu di jeti</h3>${isi.length ? isi.map(g => `<div class="baris">${ik('ikon_' + g)}<span><b>${G[g].nama}</b></span><b>${Math.floor(j.s[g])}</b></div>`).join('') : '<p class="malap">Kosong. Buka Dagang untuk tetapkan apa nak dijual.</p>'}<div class="btns"><button class="btn u" data-act="fokuskapal">Lihat kapal</button><button class="btn" data-p2="dagang">Atur dagangan</button><button class="btn p" data-act="bantu" ${S.bantu > 0 || S.sejuk > 0 ? 'disabled' : ''}>${S.bantu > 0 ? 'Bot bantuan sampai dalam ' + sampai(S.bantu) : S.sejuk > 0 ? 'Bantuan sedia dalam ' + sampai(S.sejuk) : 'Minta bekalan kecemasan (RM' + Math.min(150, Math.floor(S.wang)) + ')'}</button></div><p class="malap" style="margin-top:8px">Bot bantuan bawa 20 beras, dan papan kalau stok hampir habis.</p><h3>Rekod kunjungan</h3>${S.dagang.log.length ? S.dagang.log.slice(0, 6).map(r => `<div class="baris"><span><b>Hari ${1 + Math.floor(r.t / 120)}</b><small>${[...Object.entries(r.jual).map(([g, v]) => 'Jual ' + v[0] + ' ' + G[g].nama.toLowerCase()), ...Object.entries(r.beli).map(([g, v]) => 'Beli ' + v[0] + ' ' + G[g].nama.toLowerCase())].join(', ')}</small></span><b style="color:${r.untung >= 0 ? 'var(--hijau)' : 'var(--merah)'}">${r.untung >= 0 ? '+' : '-'}RM${rm(Math.abs(r.untung))}</b></div>`).join('') : '<p class="malap">Belum ada jualan.</p>'}`]; },
  sembang() { const s = C.kini(), h = S.hati ?? 60, su = M.suasana(), P = C.pilihan(), tp = C.menaip(); s.belum = 0; let lw = '';
    const mesej = s.log.map((g, i) => { if(g.w==='jalan'){lw='';return '<p class="catat"><b>'+esc(g.nama)+'</b> · '+esc(g.x)+'</p>';} const w = C.WATAK[g.w], baru = g.w != lw; lw = g.w; if (g.w == 'kau') return `<div class="ms kau"><p>${esc(g.x)}</p></div>`; return `<div class="ms ${baru ? 'b' : ''}">${baru ? muka(g.w, g.m) : '<i class="mk"></i>'}<p>${baru ? `<b style="color:${w.w}">${w.nama}</b>` : ''}${esc(g.x)}</p></div>`; }).join('');
    return ['Arkib Teluk Bayu', `<button class="hati" data-act="sebab"><span><b>${h >= 80 ? 'Sangat suka hati' : h >= 60 ? 'Suka hati' : h >= 40 ? 'Biasa-biasa' : h >= 25 ? 'Tak puas hati' : 'Marah'}</b> ${h}%</span><span class="prog"><i style="width:${h}%;background:${h >= 60 ? 'var(--hijau)' : h >= 40 ? 'var(--emas)' : 'var(--merah)'}"></i></span></button>${sebab ? `<div class="sebab">${su.map(q => `<div class="baris"><i class="bul ${q.ok ? 'ok' : 'merah'}"></i><span><b>${q.nama}</b></span><small>${q.mata}/${q.had}</small></div>`).join('')}<p class="malap">${h >= 80 ? 'Orang gembira, cukai lebih 10%.' : h < 35 ? 'Orang luar teragak-agak nak pindah masuk.' : 'Cecah 80% untuk cukai lebih 10%.'}</p></div>` : ''}${s.janji.length ? `<p class="janji">Janji kau: ${s.janji.map(j => C.NAMAJ[j.k] || B[j.k].nama).join(', ')}</p>` : ''}<div class="log">${mesej}${tp ? `<div class="ms b">${muka(tp, 0)}<p class="taip" aria-label="${C.WATAK[tp].nama} sedang menaip"><u></u><u></u><u></u></p></div>` : ''}</div>${P ? `<div class="jawab">${P.map((x, i) => `<button class="btn" data-jawab="${i}">${esc(x)}</button>`).join('')}</div>` : ''}`]; },
  peta() { const n = D.TAHAP[S.tahap + 1], p = M.pop(); return ['Peta', `<canvas class="mini" id="mini" width="640" height="363"></canvas><p class="malap" style="margin-top:7px">Tekan peta untuk pergi ke situ.</p><h3>${D.TAHAP[S.tahap].nama}</h3><p>${D.TAHAP[S.tahap].d}</p>${n && !n.nanti ? `<p style="margin-top:8px">Menuju <b>${n.nama}</b></p><p class="malap">Penduduk ${p} / ${n.pop}</p><div class="prog"><i style="width:${Math.min(100, p / n.pop * 100)}%"></i></div><p class="malap">Jualan RM${rm(S.jualan)} / RM${rm(n.jualan)}</p><div class="prog"><i style="width:${Math.min(100, S.jualan / n.jualan * 100)}%"></i></div>` : ''}<h3>Masa depan Teluk Bayu</h3>${D.TAHAP.map((t, i) => `<div class="baris"><i class="bul ${i <= S.tahap ? 'ok' : t.nanti ? '' : 'kuning'}"></i><span><b>${t.nama}</b><small>${t.d}${t.nanti ? ' Belum dibuka dalam versi ini.' : ''}</small></span></div>`).join('')}`]; },
  menu() { return ['Tetapan', `<label class="suis"><span>Bunyi</span><input type="checkbox" data-tet="bunyi" ${tet.bunyi ? 'checked' : ''}></label><label class="suis"><span>Mod jimat bateri<small>Kurang gerakan dan ketajaman</small></span><input type="checkbox" data-tet="jimat" ${tet.jimat ? 'checked' : ''}></label><label class="suis"><span>Interaksi penduduk<small>Arkib sentiasa tersedia</small></span><select id="kekerapan">${['senyap','rendah','normal','aktif'].map(v=>'<option value="'+v+'" '+(v===(!tet.gelem?'senyap':tet.kekerapan||'normal')?'selected':'')+'>'+v[0].toUpperCase()+v.slice(1)+'</option>').join('')}</select></label><p class="malap" style="margin-top:12px">Permainan disimpan sendiri dalam telefon ini dan berhenti bila kau tutup. Takde apa berlaku masa kau tiada.</p><div class="btns"><button class="btn p" data-act="simpan">Simpan sekarang</button><button class="btn m p" data-act="semula">Mula permainan baru</button></div>`]; },
  bangunan() { const b = pilih, d = B[b.k], [sk, st] = M.status(b); let h = `<div class="stt"><i class="bul ${sk}"></i>${st}</div>`;
    if (b.k == 'rumah') { const R = D.RUMAH[b.lv], n = D.RUMAH[b.lv + 1], K = M.keperluan(b); h += `<p>${b.p} daripada ${R.muat} penduduk. Cukai RM${(b.p * R.cukai * (b.skl ? 1.25 : 1)).toFixed(0)} seminit.</p><div class="prog"><i style="width:${b.kny * 100}%"></i></div><p class="malap">Kepuasan makanan</p><div class="btns"><button class="btn p" data-act="reka">Tukar reka bentuk · ${L.reka(b).indeks+1}/${L.reka(b).jumlah}</button></div>`; { const q = C.kata(b); h += `<div class="ms b kata">${muka(q.w, q.m)}<p>${esc(q.x)}</p></div>`; } if (n) { const sedia = b.sd >= 20, btn = `<div class="btns"><button class="btn u p" data-act="naik" ${sedia ? '' : 'disabled'}>${sedia ? 'Naik taraf: ' + kosT(n) : K.every(q => q.ok) ? 'Sedang bersedia ' + Math.min(99, b.sd * 5) + '%' : 'Cukupkan keperluan dulu'}</button></div>`; if (sedia) h += btn; h += `<h3>Naik taraf ke ${n.nama}</h3>${K.map(q => `<div class="baris"><i class="bul ${q.ok ? 'ok' : 'merah'}"></i><span><b>${q.t}</b></span>${!q.ok && q.baiki ? `<button class="btn k" data-baiki="${q.baiki}">Baiki</button>` : ''}</div>`).join('')}`; if (!sedia) h += btn; h += `<label class="suis"><span>Kekalkan sebagai warisan<small>Sembunyikan tanda naik taraf</small></span><input type="checkbox" data-waris ${b.waris ? 'checked' : ''}></label>`; } }
    else { if (d.kerja) h += `<p>Pekerja ${b.w} daripada ${d.kerja}.</p>`; if (d.kitar) h += `<div class="prog"><i style="width:${(b.u * 100).toFixed(0)}%"></i></div><p class="malap">${d.masuk ? Object.entries(d.masuk).map(([g, n]) => n + ' ' + G[g].nama.toLowerCase()).join(', ') + ' jadi ' : ''}${Object.entries(d.keluar).map(([g, n]) => n + ' ' + G[g].nama.toLowerCase()).join(', ')} setiap ${d.kitar} saat.</p>`; const isi = []; for (const g in G) { const m = Math.floor(b.s[g] || 0), o = Math.floor(b.o[g] || 0), a = M.datang(b.id, g); if (m || o || a || (d.masuk && d.masuk[g]) || (d.keluar && d.keluar[g])) isi.push(`<div class="baris">${ik('ikon_' + g)}<span><b>${G[g].nama}</b><small>${[d.stor ? 'Dalam stor' : d.masuk && d.masuk[g] ? 'Bahan masuk' : 'Siap dihantar', a ? a + ' dalam perjalanan' : ''].filter(Boolean).join(', ')}</small></span><b>${m + o}${d.stor ? '/' + (b.k == 'jeti' ? 60 : d.stor) : '/12'}</b></div>`); } if (isi.length) h += '<h3>Muatan</h3>' + isi.join(''); if (d.jejari) h += `<p class="malap" style="margin-top:6px">Meliputi rumah dalam ${d.jejari} petak.</p>`; if (!M.pintu(b).length) h += `<div class="btns"><button class="btn u p" data-alat="jalan">Sambung jalan</button></div>`; }
    h += `<div class="btns">${b.k == 'jeti' ? '<button class="btn u p" data-p2="dagang">Atur dagangan</button>' : ''}<button class="btn" data-act="pindah">Pindah</button>${d.kitar ? `<button class="btn" data-act="rehat">${b.rehat ? 'Sambung kerja' : 'Rehatkan'}</button>` : ''}<button class="btn m ${d.kitar ? 'p' : ''}" data-act="roboh">Robohkan</button></div>`; return [b.k == 'rumah' ? D.RUMAH[b.lv].nama : d.nama, h]; },
};
const kapalT = () => { const k = S.kapal; return k.f == 'sauh' ? 'Sedang berlabuh, punggah dan muat barang.' : k.f == 'masuk' ? 'Dalam perjalanan masuk, sampai ' + sampai(M.kapalLagi()) + ' lagi.' : 'Kapal seterusnya sampai ' + sampai(M.kapalLagi()) + ' lagi.'; };
function mini() { const k = $('mini'); if (!k || !mini.g) return; const g = k.getContext('2d'), R = PETA.RANTAU, sx = k.width / (R.x1 - R.x0), sy = k.height / (R.y1 - R.y0), X = (x, y) => (L.kx(x, y) - R.x0) * sx, Y = (x, y) => (L.ky(x, y) - R.y0) * sy; g.drawImage(mini.g, 0, 0, k.width, k.height); g.fillStyle = '#e8c48c'; for (const i of S.jl) g.fillRect(X(i % 64 + .5, (i / 64 | 0) + .5) - 2.5, Y(i % 64 + .5, (i / 64 | 0) + .5) - 1.5, 5, 3.5); for (const b of S.b) { const s = B[b.k].s; g.fillStyle = b.k == 'rumah' ? '#fff3d8' : b.k == 'sawah' ? '#cfe06a' : '#f0a83c'; g.strokeStyle = 'rgba(40,24,8,.8)'; g.lineWidth = 1.500; g.beginPath(); g.moveTo(X(b.x, b.y), Y(b.x, b.y)); g.lineTo(X(b.x + s, b.y), Y(b.x + s, b.y)); g.lineTo(X(b.x + s, b.y + s), Y(b.x + s, b.y + s)); g.lineTo(X(b.x, b.y + s), Y(b.x, b.y + s)); g.closePath(); g.fill(); g.stroke(); } const q = L.posKapal(); if (q) { g.fillStyle = '#fff'; g.beginPath(); g.arc(X(q.x, q.y), Y(q.x, q.y), 6, 0, 7); g.fill(); g.stroke(); } g.strokeStyle = '#ffe08a'; g.lineWidth = 3; const w = innerWidth / cam.z * sx, h = innerHeight / cam.z * sy; g.strokeRect((cam.x - R.x0) * sx - w / 2, (cam.y - R.y0) * sy - h / 2, w, h); }

/* ---------- alat: letak bangunan, jalan, pindah ---------- */
let alat = null; // { j: 'letak'|'jalan'|'buang'|'pindah', k, x, y, c, L }
function mulaLetak(k) { if (!M.terbuka(k) || (B[k].had && S.b.filter(b => b.k == k).length >= B[k].had)) { const d = B[k]; toast(M.terbuka(k) ? 'Cuma boleh ada satu ' + d.nama : d.perlu.tahap ? 'Buka bila jadi ' + D.TAHAP[d.perlu.tahap].nama : 'Perlu ' + d.perlu.pop + ' penduduk'); bunyi.tolak(); return; } tutupP(); alat = { j: 'letak', k }; const p = cadang(k); setAlat(p[0], p[1]); fokusJika(p[0] + B[k].s / 2, p[1] + B[k].s / 2); siapAlat(); }
function mulaAlat(j, b) { tutupP(); alat = { j, k: b ? b.k : 'jalan', b }; if (b) { setAlat(b.x, b.y); ui.sorok = b.id; } siapAlat(); }
function siapAlat() { ui.letak = alat; document.body.classList.add('sibuk'); $('letak').classList.add('buka'); segarA(); sentuh = 1; }
function tamat() { alat = null; ui.letak = null; ui.sorok = 0; $('letak').classList.remove('buka'); document.body.classList.remove('sibuk'); }
function setAlat(x, y) { if (!alat || (alat.x == x && alat.y == y)) return; alat.x = x; alat.y = y; alat.c = alat.j == 'pindah' ? M.pindah(alat.b, x, y, true) : M.semak(alat.k, x, y); }
// cari tempat sah paling dekat dengan tengah skrin, utamakan yang rapat dengan jalan
function cadang(k) { const s = B[k].s, [cx, cy] = L.keGrid(innerWidth / 2, innerHeight / 2); let best = null, bd = 1e9; const w = S.wang; S.wang = 1e9; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const d = Math.hypot(x + s / 2 - cx, y + s / 2 - cy); if (d > bd || (d > 26 && best)) continue; const b = { k, x, y }, rd = B[k].pokok ? 0 : M.pintu(b).length ? 0 : 14; if (d + rd >= bd) continue; const c = M.semak(k, x, y); if (c.ok || /^(Papan|Batu)/.test(c.sebab)) { bd = d + rd; best = [x, y]; } } S.wang = w; return best || [Math.round(cx - s / 2), Math.round(cy - s / 2)]; }
function segarA() { if (!alat) return; const e = $('letak'), d = B[alat.k]; let t, m, kls = '', b = ''; const X = `<button class="btn k" data-act="batal">Siap</button>`;
  if (alat.j == 'jalan' || alat.j == 'buang') { const c = alat.c; t = alat.j == 'jalan' ? 'Seret jalan' : 'Buang jalan'; if (alat.j == 'buang') m = 'Tekan atau seret jalan yang nak dibuang.'; else if (c) { m = c.ok ? c.baru.length + ' petak, RM' + c.kos + (c.papan ? ', ' + c.papan + ' papan' : '') : c.sebab; kls = c.ok ? 'y' : 'x'; } else m = 'RM20 sepetak. Dua jari untuk gerak peta.'; b = `<button class="btn k" data-act="tukar">${alat.j == 'jalan' ? 'Buang' : 'Bina'}</button>` + X; }
  else { const c = alat.c; t = (alat.j == 'pindah' ? 'Pindah ' : '') + d.nama; const kos = 'RM' + rm(c.kos) + (c.papan ? ', ' + c.papan + ' papan' : '') + (c.batu ? ', ' + c.batu + ' batu' : ''); m = c.ok ? kos + (!B[alat.k].pokok && !M.pintu({ k: alat.k, x: alat.x, y: alat.y }).length ? '. Belum rapat dengan jalan' : '') : c.sebab; kls = c.ok ? 'y' : 'x'; b = `<button class="btn k" data-act="batal">Batal</button><button class="btn k u" data-act="sah" ${c.ok ? '' : 'disabled'}>${alat.j == 'pindah' ? 'Pindah' : 'Bina'}</button>`; }
  const h = `<span><b>${t}</b><small class="${kls}">${m}</small></span>${b}`; if (e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; } }
function sahkan() { if (!alat || !alat.c) return; const a = alat; if (a.j == 'pindah') { const c = M.pindah(a.b, a.x, a.y); if (c.ok) { bunyi.bina(); tamat(); bukaP('bangunan', a.b); } else { bunyi.tolak(); toast(c.sebab); } return; } const c = M.binaan(a.k, a.x, a.y); if (!c.ok) { bunyi.tolak(); toast(c.sebab); segarA(); return; } bunyi.bina(); L.terapung(a.x + B[a.k].s / 2, a.y + B[a.k].s / 2, '-RM' + rm(c.kos), '#ffd1a8'); if (a.k == 'rumah' || B[a.k].pokok) { a.x = a.y = null; const p = cadangDekat(a.k, c.b ? [c.b.x, c.b.y] : null); setAlat(p[0], p[1]); segarA(); } else { tamat(); if (c.b && !M.pintu(c.b).length) { toast('Sambungkan jalan ke ' + B[a.k].nama); mulaAlat('jalan'); } } simpan(); }
const cadangDekat = k => cadang(k);
function garis(a, b) { const o = [], dx = b[0] - a[0], dy = b[1] - a[1]; let [x, y] = a; o.push([x, y]); const la = Math.abs(dx) >= Math.abs(dy); const jx = () => { while (x != b[0]) o.push([x += Math.sign(dx), y]); }, jy = () => { while (y != b[1]) o.push([x, y += Math.sign(dy)]); }; la ? (jx(), jy()) : (jy(), jx()); return o; }

// lapisan letak atas tanah
ui.sebelum = c => { if (!alat) return; const k = alat.k, s = B[k].s, kx = L.kx, ky = L.ky; const kotak = (x, y, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(kx(x, y), ky(x, y)); c.lineTo(kx(x + 1, y), ky(x + 1, y)); c.lineTo(kx(x + 1, y + 1), ky(x + 1, y + 1)); c.lineTo(kx(x, y + 1), ky(x, y + 1)); c.fill(); }; const [cx, cy] = alat.x != null ? [alat.x + s / 2, alat.y + s / 2] : alat.h || L.keGrid(innerWidth / 2, innerHeight / 2);
  const tp = B[k].tempat, r = 9; c.lineWidth = .7; for (let y = Math.floor(cy) - r; y <= cy + r; y++) for (let x = Math.floor(cx) - r; x <= cx + r; x++) { if (!M.dalam(x, y)) continue; const d = Math.hypot(x + .5 - cx, y + .5 - cy); if (d > r) continue; const a = (1 - d / r); const t = M.T[M.idx(x, y)]; if ((tp == 'subur' && t == PETA.SUBUR && !M.isi[M.idx(x, y)] && !M.jalan[M.idx(x, y)]) || (tp == 'batu' && t == PETA.BATU)) kotak(x, y, `rgba(255,232,130,${(a * .34).toFixed(2)})`); c.strokeStyle = `rgba(255,250,225,${(a * .5).toFixed(2)})`; c.beginPath(); c.moveTo(kx(x, y + 1), ky(x, y + 1)); c.lineTo(kx(x, y), ky(x, y)); c.lineTo(kx(x + 1, y), ky(x + 1, y)); c.stroke(); }
  if (alat.L) { const b = new Set(alat.c ? alat.c.buruk : []); for (const [x, y] of alat.L) kotak(x, y, alat.j == 'buang' ? 'rgba(214,74,48,.6)' : b.has(M.idx(x, y)) || !alat.c.ok ? 'rgba(214,74,48,.6)' : 'rgba(255,214,110,.72)'); }
  if (alat.x != null) { const b = new Set(alat.c.buruk); for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) kotak(alat.x + i, alat.y + j, alat.c.ok ? 'rgba(150,226,110,.55)' : b.size && !b.has(M.idx(alat.x + i, alat.y + j)) ? 'rgba(255,196,120,.45)' : 'rgba(224,72,46,.62)'); if (B[k].jejari) { c.strokeStyle = 'rgba(255,224,138,.8)'; c.lineWidth = 2; c.setLineDash([8, 6]); c.beginPath(); c.ellipse(kx(cx, cy), ky(cx, cy), B[k].jejari * 45.25, B[k].jejari * 22.6, 0, 0, 7); c.stroke(); c.setLineDash([]); } } };
ui.selepas = (c, f) => { if (alat && alat.x != null) { const s = B[alat.k].s; c.globalAlpha = .82; f.cap(c, alat.b ? L.spr(alat.b) : gambarB(alat.k), f.kx(alat.x + s / 2, alat.y + s / 2), f.ky(alat.x + s / 2, alat.y + s / 2)); c.globalAlpha = 1; } };

/* ---------- kamera ---------- */
let terbang = null; function fokus(x, y, z) { terbang = { x: L.kx(x, y), y: L.ky(x, y), z: z || cam.z, t: 0, a: { x: cam.x, y: cam.y, z: cam.z } }; }
function fokusJika(x, y) { const [px, py] = L.keSkrin(x, y); if (px < 90 || py < 90 || px > innerWidth - 90 || py > innerHeight - 130) fokus(x, y); }

/* ---------- sentuhan ---------- */
const jari = new Map(); let seret = null, cubit = null, henti = false, luncur = null;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); jari.set(e.pointerId, [e.clientX, e.clientY]); terbang = luncur = null; sentuh = performance.now();
  if (jari.size == 1) { henti = false; seret = { x: e.clientX, y: e.clientY, kx: cam.x, ky: cam.y, g: 0, t: performance.now(), v: [0, 0], lx: e.clientX, ly: e.clientY, lt: performance.now() }; if (alat && (alat.j == 'jalan' || alat.j == 'buang')) { const g = L.keGrid(e.clientX, e.clientY).map(Math.floor); alat.a = g; alat.h = g; garisan(g); } else if (alat && alat.x != null) { const [gx, gy] = L.keGrid(e.clientX, e.clientY), s = B[alat.k].s; if (gx > alat.x - .6 && gy > alat.y - .6 && gx < alat.x + s + .6 && gy < alat.y + s + .6) seret.hantu = [gx - alat.x, gy - alat.y]; } }
  else if (jari.size == 2) { henti = true; if (alat) { alat.L = null; alat.a = null; if (alat.j == 'jalan') alat.c = null; segarA(); } seret = null; const [a, b] = [...jari.values()], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; cubit = { d: Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])), z: cam.z, w: L.keDunia(mx, my) }; ui.cubit = true; } });
cv.addEventListener('pointermove', e => { if (!jari.has(e.pointerId)) { return; } jari.set(e.pointerId, [e.clientX, e.clientY]); sentuh = performance.now();
  if (cubit && jari.size >= 2) { const [a, b] = [...jari.values()], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; cam.z = cubit.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / cubit.d; L.kunciKam(); cam.x = cubit.w[0] - (mx - innerWidth / 2) / cam.z; cam.y = cubit.w[1] - (my - innerHeight / 2) / cam.z; L.kunciKam(); return; }
  if (!seret || henti) return; const dx = e.clientX - seret.x, dy = e.clientY - seret.y; seret.g = Math.max(seret.g, Math.hypot(dx, dy));
  if (alat && alat.a) { const g = L.keGrid(e.clientX, e.clientY).map(Math.floor); if (g[0] != alat.h[0] || g[1] != alat.h[1]) { alat.h = g; garisan(g); } return; }
  if (seret.hantu) { if (seret.g > 6) { const [gx, gy] = L.keGrid(e.clientX, e.clientY); setAlat(Math.round(gx - seret.hantu[0]), Math.round(gy - seret.hantu[1])); segarA(); } return; }
  if (seret.g > 8) { cam.x = seret.kx - dx / cam.z; cam.y = seret.ky - dy / cam.z; L.kunciKam(); const n = performance.now(), dt = n - seret.lt; if (dt > 0) { seret.v = [(e.clientX - seret.lx) / dt * .6 + seret.v[0] * .4, (e.clientY - seret.ly) / dt * .6 + seret.v[1] * .4]; seret.lx = e.clientX; seret.ly = e.clientY; seret.lt = n; } } });
function garisan(g) { if (alat.j == 'buang') { alat.L = (alat.L || []).filter(([x, y]) => x != g[0] || y != g[1]); const p = garis(alat.p || g, g); alat.p = g; for (const [x, y] of p) if (M.dalam(x, y) && M.jalan[M.idx(x, y)] && !alat.L.some(q => q[0] == x && q[1] == y)) alat.L.push([x, y]); } else { alat.L = garis(alat.a, g); alat.c = M.semakJalan(alat.L); } segarA(); }
function lepas(e, batal) { if (!jari.has(e.pointerId)) return; jari.delete(e.pointerId); sentuh = performance.now(); if (jari.size < 2 && cubit) { cubit = null; ui.cubit = false; } if (jari.size) return; const s = seret; seret = null; if (henti || batal) { if (alat) { alat.a = alat.p = alat.L = null; if (alat.j == 'jalan') alat.c = null; segarA(); } return; } if (!s) return;
  if (alat && alat.a) { const P = alat.L || []; if (alat.j == 'jalan') { const c = M.binaJalan(P); if (c.ok) { bunyi.bina(); const q = P[P.length - 1]; L.terapung(q[0] + .5, q[1] + .5, '-RM' + rm(c.kos), '#ffd1a8'); simpan(); } else { toast(c.sebab); bunyi.tolak(); } } else { let n = 0; for (const [x, y] of P) n += M.buangJalan(x, y); if (n) { bunyi.bina(); simpan(); } } alat.a = alat.p = alat.L = alat.c = null; segarA(); return; }
  if (s.hantu && s.g > 6) return; if (s.g > 8) { if (performance.now() - s.lt < 60 && Math.hypot(...s.v) > .25) luncur = s.v; return; }
  if (alat) { const [gx, gy] = L.keGrid(e.clientX, e.clientY), z = B[alat.k].s; setAlat(Math.round(gx - z / 2), Math.round(gy - z / 2)); segarA(); bunyi.ketik(); return; }
  const p = L.pilihDi(e.clientX, e.clientY); bunyi.ketik(); if (!p) return tutupP(); p.kapal ? bukaP('kapal') : bukaP('bangunan', p.b); }
cv.addEventListener('pointerup', e => lepas(e)); cv.addEventListener('pointercancel', e => lepas(e, true));
cv.addEventListener('wheel', e => { e.preventDefault(); const w = L.keDunia(e.clientX, e.clientY); cam.z *= Math.exp(-e.deltaY * .0015); L.kunciKam(); cam.x = w[0] - (e.clientX - innerWidth / 2) / cam.z; cam.y = w[1] - (e.clientY - innerHeight / 2) / cam.z; L.kunciKam(); sentuh = performance.now(); }, { passive: false });
for (const n of ['gesturestart', 'gesturechange', 'dblclick', 'contextmenu']) document.addEventListener(n, e => e.preventDefault(), { passive: false });
document.addEventListener('scroll', e => { const t = e.target == document ? document.scrollingElement : e.target; if (t == document.body || t == document.documentElement) t.scrollTop = t.scrollLeft = 0; }, true);
document.addEventListener('keydown', e => { if (e.key == 'Escape') alat ? tamat() : tutupP(); if (e.key == ' ' && e.target == document.body) { e.preventDefault(); laju(S.laju ? 0 : 1); } });

/* ---------- butang ---------- */
document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; bunyi.ketik();
  if (d.p) return panel == d.p ? tutupP() : bukaP(d.p); if (d.p2) return bukaP(d.p2); if (b.id == 'bMenu') return menuUtama(); if (b.id == 'pX') return tutupP();
  if (d.l != null) return laju(+d.l); if (d.tab) { tab = d.tab; return segarP(true); } if (d.bina) return mulaLetak(d.bina); if (d.alat) return mulaAlat(d.alat);
  if (d.lihat) { const q = M.dgn(+d.lihat); if (q) { fokus(q.x + 1, q.y + 1, Math.max(cam.z, 1)); bukaP('bangunan', q); } return; }
  if (d.jawab != null) { if ($('dlg').open) $('dlg').close(); const k = C.jawab(+d.jawab); if (k && k.buat == 'bantu') { const c = M.kecemasan(); if (!c.ok) toast(c.sebab); } kini = ''; segarP(true); return simpan(); }
  if (d.pes) { const [g, m] = d.pes.split(':'), p = S.dagang.pesan[g]; p.m = p.m == m ? '' : m; segarP(); return simpan(); }
  if (d.had) { const [g, n] = d.had.split(':'), p = S.dagang.pesan[g]; p.simpan = Math.max(0, Math.min(100, p.simpan + +n)); return segarP(); }
  if (d.baiki) return d.baiki == 'jalan' ? mulaAlat('jalan') : mulaLetak(d.baiki); if (d.misi != null) return $('misi').classList.toggle('kecil'); if (d.tunjuk) return d.tunjuk == 'dagang' ? bukaP('dagang') : mulaLetak(d.tunjuk);
  const A = { sebab: () => { sebab = !sebab; segarP(); $('pI').scrollTop = sebab ? 0 : 1e6; }, batal: tamat, sah: sahkan, tukar: () => { alat.j = alat.j == 'jalan' ? 'buang' : 'jalan'; alat.c = null; segarA(); }, simpan: () => { simpan(); toast('Dah disimpan'); }, fokuskapal: () => { const p = L.posKapal(); p ? fokus(p.x, p.y, Math.max(.9, cam.z)) : toast('Kapal masih di luar teluk'); }, bantu: () => { const c = M.kecemasan(); toast(c.ok ? 'Bot bantuan sedang datang' : c.sebab); segarP(); },
    reka: () => {
      if (!pilih || pilih.k !== 'rumah') return;
      const {indeks,jumlah} = L.reka(pilih);
      pilih.reka = (indeks + 1) % jumlah;
      ui.kotor = true;
      segarP(); simpan();
    },
    rehat: () => { pilih.rehat = !pilih.rehat; segarP(); }, pindah: () => mulaAlat('pindah', pilih), naik: () => { const q = pilih, c = M.naik(q); if (!c.ok) { bunyi.tolak(); return toast(c.sebab); } bunyi.jaya(); segarP(); simpan(); },
    roboh: () => tanya('Robohkan ' + (pilih.k == 'rumah' ? D.RUMAH[pilih.lv].nama : B[pilih.k].nama) + '?', 'Kau dapat balik RM' + rm(B[pilih.k].kos / 2) + ' dan separuh bahan asas.' + (pilih.k == 'rumah' ? ' ' + pilih.p + ' penduduk akan pindah keluar.' : ''), 'Robohkan', () => { const q = pilih; tutupP(); M.roboh(q); bunyi.bina(); simpan(); }),
    semula: () => tanya('Mula permainan baru?', 'Teluk Bayu yang sekarang akan diganti. Kau tak boleh undur lepas ni.', 'Mula baru', () => { tutupP(); M.baru(); S = M.S; ui.kotor = true; mkey = ''; kamMula(); simpan(); laju(1); aluan(); }), tutup: () => $('dlg').close() }; if (A[d.act]) A[d.act](); });
document.addEventListener('change', e => { const d = e.target.dataset; if(e.target.id==='kekerapan'){tet.kekerapan=e.target.value;tet.gelem=tet.kekerapan!=='senyap';rehatBual=0;tutupG();tulis(TET,JSON.stringify(tet));} if (d.tet) { tet[d.tet] = e.target.checked; tulis(TET, JSON.stringify(tet)); if (d.tet == 'jimat') L.jimat = tet.jimat; if (d.tet == 'gelem' && !tet.gelem) tutupG(); } if (d.waris != null && pilih) pilih.waris = e.target.checked; });
document.addEventListener('pointerdown', e => { if (e.target.id == 'mini') { const r = e.target.getBoundingClientRect(), R = PETA.RANTAU; terbang = { x: R.x0 + (e.clientX - r.left) / r.width * (R.x1 - R.x0), y: R.y0 + (e.clientY - r.top) / r.height * (R.y1 - R.y0), z: cam.z, t: 0, a: { x: cam.x, y: cam.y, z: cam.z } }; } });
let yaF = null; function tanya(t, m, y, f) { const d = $('dlg'); yaF = f; d.innerHTML = `<h2>${esc(t)}</h2><p>${esc(m)}</p><div class="btns"><button class="btn" data-act="tutup">Batal</button><button class="btn m" id="ya">${y}</button></div>`; d.showModal(); $('ya').onclick = () => { d.close(); yaF && yaF(); yaF = null; }; }
// Versi yang dimuat kekal sama walaupun worker baharu sudah mengambil alih.
const versiMain = '0.5.1', utama = $('utama');
let pertama = false, sibukVer = false;
$('versi').textContent = 'Versi ' + versiMain;
function menuUtama() {
  giliran=[]; tutupG();
  if (alat) tamat();
  tutupP();
  $('ringkas').textContent = 'Teluk Bayu · ' + M.pop() + ' penduduk';
  $('sambung').textContent = pertama ? 'Mula bermain' : 'Sambung permainan';
  $('baru').hidden = pertama;
  utama.showModal();
}
$('sambung').onclick = () => {
  utama.close();
  if (pertama) { pertama = false; simpan(); aluan(); }
};
$('baru').onclick = () => tanya('Mulakan semula?', 'Simpanan Teluk Bayu sekarang akan diganti.', 'Mula baharu', () => {
  utama.close(); M.baru(); S = M.S; ui.kotor = true; mkey = ''; kamMula(); laju(1); simpan(); aluan();
});
$('ajar').onclick = aluan;
$('tetap').onclick = () => {
  const d = $('dlg');
  d.innerHTML = '<h2>Tetapan</h2>' + PANEL.menu()[1].split('<div class="btns">')[0] + '<div class="btns"><button class="btn" id="manual">Simpan</button><button class="btn u p" data-act="tutup">Kembali</button></div>';
  $('manual').hidden=pertama;
  $('manual').onclick=()=>{$('manual').textContent=simpan()?'Disimpan ✓':'Gagal simpan';};
  d.showModal();
};
utama.oncancel = e => {e.preventDefault(); if (!sibukVer) $('sambung').click();};
function daftar() {
  return navigator.serviceWorker.register('../sw.js', {scope:'../',updateViaCache:'none'});
}
function hadMasa(p, ms) {
  let id;
  return Promise.race([p,new Promise((_,gagal)=>{id=setTimeout(()=>gagal(new Error('timeout')),ms);})]).finally(()=>clearTimeout(id));
}
$('kemas').onclick = async () => {
  if(sibukVer) return;
  sibukVer=true;
  const status=$('hasilVer'), ac=new AbortController();
  for(const b of utama.querySelectorAll('button')) b.disabled=true;
  try {
    status.textContent='Menyemak…';
    const r=await hadMasa(fetch('../sw.js?baru='+Date.now(),{cache:'no-store',signal:ac.signal}),12000);
    if(!r.ok) throw Error('HTTP');
    const match=(await hadMasa(r.text(),8000)).match(/\bVERSI\s*=\s*['"]prosperia-([\w.-]+)['"]/);
    if(!match) throw Error('format');
    const v=match[1];
    if(v===versiMain){status.textContent='Sudah terkini ✓';return;}
    if(!simpan()){status.textContent='Gagal simpan. Semak storan.';return;}
    status.textContent='Memuat turun '+v+'…';
    if('serviceWorker' in navigator) {
      const reg=await hadMasa(daftar(),15000);
      await hadMasa(reg.update(),30000);
      const akhir=Date.now()+60000;
      while(reg.installing || reg.waiting || reg.active?.state!=='activated'){
        if(Date.now()>akhir) throw Error('timeout');
        await new Promise(ok=>setTimeout(ok,250));
      }
      if(!await caches.has('prosperia-'+v)){status.textContent='Belum sedia. Cuba lagi ↻';return;}
    }
    status.textContent='Membuka '+v+'…';
    const url=new URL(location.href); url.searchParams.set('baru',Date.now()); location.replace(url.href);
  }catch(e){status.textContent=navigator.onLine?'Gagal semak. Cuba lagi ↻':'Luar talian. Cuba lagi ↻';}
  finally{ac.abort();sibukVer=false;for(const b of utama.querySelectorAll('button')) b.disabled=false;}
};

function aluan() { const d = $('dlg'); d.innerHTML = `<h2>Selamat datang ke Teluk Bayu</h2><p>Empat pondok, sebuah pasar dan jeti kecil. Tanah subur ada di seberang sungai, kapal dagang pula dah sedia di laut.</p><p style="margin-top:8px">Mula dengan sawah, lepas tu kilang padi. Beras lebihan boleh dijual.</p><div class="btns"><button class="btn u p" data-act="tutup">Mula membina</button></div>`; d.showModal(); }
function laju(n) { S.laju = n; document.querySelectorAll('#laju button').forEach(b => b.classList.toggle('on', +b.dataset.l == n)); }

/* ---------- HUD ---------- */
let mkey = ''; const set = (id, v) => { const e = $(id); if (e.textContent !== v) e.textContent = v; };
function hud() { set('hWang', rm(S.wang)); set('hPop', rm(M.pop())); set('hPapan', rm(M.jumlah('papan'))); const br = M.jumlah('beras'), mk = br + M.jumlah('ikan'); set('hBeras', rm(br)); $('hBeras').className = mk < 5 ? 'kurang' : ''; set('hTahap', 'Teluk Bayu, ' + D.TAHAP[S.tahap].nama);
  stc.clear(); for (const b of S.b) if (B[b.k].kitar || B[b.k].kerja || b.k == 'rumah') { const q = M.status(b)[0]; if (!(b.waris && q == 'emas')) stc.set(b.id, q); }
  const m = M.MISI[S.misi], k = m ? 'm' + S.misi : 'tamat'; if (k != mkey) { mkey = k; $('misi').classList.remove('kecil'); $('misi').innerHTML = m ? `<button data-misi><b>${m.t}</b><p>${m.d}</p></button>${m.k ? `<button class="aksi" data-tunjuk="${m.k}">${m.k == 'dagang' ? 'Buka Dagang' : 'Bina ' + B[m.k].nama}</button>` : ''}` : ''; } segarP(); }
/* Satu ruang untuk semua interaksi. Masa paparan ikut saat sebenar. */
let gel=null, duniaBual=null, rehatBual=0, cubaBual=0, soalanLalu=null, topikLalu='', giliran=[];
const gelembung=$('gelem');
function tutupG(){
  if(gel?.pasangan) for(const p of gel.pasangan) delete p.o.bual;
  gel=null; gelembung.hidden=true; gelembung.classList.remove('on');
}
function bebas(){
  return tet.gelem && !panel && !alat && !utama.open && !$('dlg').open && !document.hidden &&
    !jari.size && !$('toast').classList.contains('on');
}
function maklum(tajuk,x,b){
  const log=C.kini().log; log.push({w:'jalan',nama:tajuk,x,t:S.t}); if(log.length>70)log.shift();
  if(!tet.gelem) return toast(x);
  giliran.push({tajuk,x,b,jenis:'berita',luput:performance.now()+30000});
  if(giliran.length>3) giliran.shift();
}
function isiG(){
  const a=gel, w=a.w && C.WATAK[a.w];
  const tajuk=a.tajuk || w?.nama || 'Teluk Bayu';
  gelembung.className='gelem on '+a.jenis;
  gelembung.innerHTML=(w?muka(a.w,a.m):a.jenis==='berita'?'<i class="bintang">★</i>':'')+
    '<span><b>'+esc(tajuk)+(a.jenis==='minta'?' · Balas':'')+'</b><span>'+esc(a.x)+'</span></span>';
  gelembung.hidden=false;
}
function paparG(a){
  const kini=performance.now();
  gel={...a,t:kini,tamat:kini+(a.jenis==='minta'?8500:a.pasangan?7200:4600)};
  isiG();
  rehatBual=gel.tamat+({rendah:44000,aktif:6500}[tet.kekerapan]||18000);
}
const panggilan={murid:'Murid',abu:'Pak Abu',senah:'Mak Cik Senah',aina:'Cikgu Aina',nelayan:'Nelayan',petani:'Petani',operator:'Pekerja kilang',datuk:'Atuk',eksekutif:'Pekerja pejabat'};
function dialogJalan(){
  const ada=k=>S.b.some(b=>b.k===k);
  const topik=[
    ['Pasar dah buka ke?', 'Dah. Jom singgah sebelum balik.'],
    ['Kau nak ke mana lepas ni?', 'Nak tengok sampan dekat jeti.'],
    ['Petang ni nak lepak tepi sungai?', 'Boleh. Jumpa lepas kerja!']
  ];
  if(M.jumlah('ikan')+M.jumlah('beras')<5) topik.push(['Bekalan makanan tinggal sikit.', 'Harap bot bantuan cepat sampai.']);
  if(ada('sekolah')) topik.push(['Dah nampak sekolah kita?', 'Ya, budak-budak mesti seronok.']);
  if(ada('warung')) topik.push(['Dah sarapan?', 'Belum. Jom ke warung!']);
  if(ada('sawah')) topik.push(['Ada sawah kat sini rupanya.', 'Cantik bila padi dah kuning nanti.']);
  if(S.kapal.f==='sauh') topik.push(['Kapal dah berlabuh!', 'Jom tengok apa yang dibawa.']);
  if(ada('klinik')) topik.push(['Syukurlah dah ada klinik.', 'Senang sikit nak dapatkan ubat.']);
  const pilihan=topik.filter(t=>t[0]!==topikLalu);
  const kumpulan=pilihan.length>2 && Math.random()<.7?pilihan.slice(2):pilihan;
  const t=kumpulan[Math.floor(Math.random()*kumpulan.length)]; topikLalu=t[0]; return t;
}
function cakapJalan(){
  const p=gel.pasangan[gel.sisi];
  gel.tajuk=panggilan[p.o.nama]||'Penduduk'; gel.x=gel.ayat[gel.sisi];
  const s=C.kini(); s.log.push({w:'jalan',nama:gel.tajuk,x:gel.x,t:S.t});
  if(s.log.length>70)s.log.shift();
}
function bualan(dt) {
  const g=C.detik(dt), s=C.kini(), k=$('bSembang'), t=performance.now();
  if(duniaBual!==S){duniaBual=S;tutupG();soalanLalu=null;rehatBual=t+3000;cubaBual=t+12000;}
  if(g && g.w!=='kau' && tet.gelem) k.querySelector('span').innerHTML=muka(g.w,g.m);
  const bolehJawab=C.pilihan();
  set('kiraS','!'); k.classList.toggle('ada',!!bolehJawab && tet.gelem && panel!=='sembang');
  if(panel==='sembang') segarP();
  if(!bebas())return;
  if(bolehJawab && soalanLalu!==s.tanya && gel?.jenis!=='berita'){
    const asal=s.tanya.asal || s.log.slice().reverse().find(m=>C.WATAK[m.w]);
    if(asal){tutupG();soalanLalu=s.tanya;paparG({...asal,jenis:'minta',b:C.tempat(asal.w),soalan:s.tanya});return;}
  }
  if(giliran.length && gel?.jenis!=='minta' && gel?.jenis!=='berita'){
    const a=giliran.shift();if(a.luput>t){tutupG();paparG(a);return;}
  }
  if(gel || t<rehatBual || t<sentuh+600)return;
  if(t>=cubaBual && (!s.tanya || soalanLalu===s.tanya)){
    cubaBual=t+1800;
    const pasangan=L.jumpa((x,y)=>{const [a,b]=L.keSkrin(x,y);return a>80 && a<innerWidth-80 && b>130 && b<innerHeight-85;});
    if(pasangan){
      const ayat=dialogJalan();
      paparG({jenis:'jalan',pasangan,ayat,sisi:0,x:ayat[0]}); cakapJalan(); isiG(); return;
    }
  }
  if(g && g.w!=='kau' && (!s.tanya || s.tanya===soalanLalu)) paparG({...g,jenis:'biasa',b:C.tempat(g.w)});
}
function letakG(){
  if(!gel)return;
  const t=performance.now();
  if(!bebas() || t>=gel.tamat || gel.soalan && gel.soalan!==C.kini().tanya)return tutupG();
  if(gel.pasangan && !gel.sisi && t-gel.t>=3500){gel.sisi=1;cakapJalan();isiG();}
  const W=innerWidth,H=innerHeight,w=gelembung.offsetWidth,h=gelembung.offsetHeight;
  const tepi=$('bar').getBoundingClientRect();
  const m=$('misi').getBoundingClientRect(), ark=$('bSembang').getBoundingClientRect();
  const mesej=$('toast');
  const atas=Math.max(bawahHUD(),mesej.classList.contains('on')?mesej.offsetTop+mesej.offsetHeight+10:0), bawah=tepi.top-12-h;
  const muat=(x,y)=>x>=8 && x+w<=W-8 && y>=atas && y<=bawah &&
    [m,ark].every(r=>!r.width || x>r.right+6 || x+w<r.left-6 || y>r.bottom+8 || y+h<r.top-8);
  let x=(W-w)/2,y=atas,p=null;
  if(gel.pasangan){
    const a=gel.pasangan[gel.sisi];p=L.keSkrin(a.x,a.y);p[1]-=22*cam.z;
  }else if(gel.jenis==='biasa' && gel.b && M.dgn(gel.b.id)){
    const b=gel.b,r=B[b.k].s/2;p=L.keSkrin(b.x+r,b.y+r);p[1]-=58*cam.z;
  }
  if(p){
    const a=p[0]-w/2,b=p[1]-h-10;
    if(muat(a,b)){x=a;y=b;}else if(gel.pasangan)return tutupG();else p=null;
  }
  if(!p && !muat(x,y)){x=Math.min(W-w-12,Math.max(x,m.right+10));if(!muat(x,y)){x=(W-w)/2;y=Math.max(atas,m.bottom+10);}}
  if(!muat(x,y))return tutupG();
  gelembung.classList.toggle('jauh',!p);
  gelembung.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)';
}
gelembung.onclick=()=>{
  if(!gel)return;
  const a=gel,d=$('dlg'),b=a.b && M.dgn(a.b.id);
  const pilih=a.soalan && a.soalan===C.kini().tanya && C.pilihan();
  tutupG();
  d.innerHTML='<h2>'+(a.w?muka(a.w,a.m):'')+esc(a.tajuk||C.WATAK[a.w]?.nama||'Teluk Bayu')+'</h2><p>'+esc(a.x)+'</p>'+
    (pilih?pilih.map((x,i)=>'<button class="btn balas" data-jawab="'+i+'">'+esc(x)+'</button>').join(''):'')+
    '<div class="btns">'+(b?'<button class="btn p" id="pergiBual">Lihat lokasi</button>':'')+'<button class="btn p" data-act="tutup">Tutup</button></div>';
  if(b)$('pergiBual').onclick=()=>{d.close();const r=B[b.k].s/2;fokus(b.x+r,b.y+r);};
  d.showModal();
};
function acara() { for (const a of M.ambilAcara()) { C.acara(a); if (a.n == 'niaga') { const j = M.cari('jeti'); if (j) L.terapung(j.x + 1.5, j.y + 1.5, (a.untung >= 0 ? '+' : '-') + 'RM' + rm(Math.abs(a.untung)), a.untung >= 0 ? '#ffe08a' : '#ffb59e'); if (a.untung > 0) bunyi.duit(); } else if (a.n == 'kapal') bunyi.loceng(); else if (a.n == 'misi') { bunyi.jaya(); maklum('Misi selesai', a.m.t + ' · +RM' + a.m.h); simpan(); } else if (a.n == 'naik') { L.terapung(a.x + 1, a.y + 1, D.RUMAH[a.lv].nama); ui.kotor = true; } else if (a.n == 'bantuan') maklum('Jeti dagang','Bot bantuan sampai dengan 20 beras', M.cari('jeti')); else if (a.n == 'tahap') { ui.kotor = true; bunyi.jaya(); const t = D.TAHAP[S.tahap]; maklum('Teluk Bayu kini '+t.nama,t.d); simpan(); } } }

/* ---------- gelung ---------- */
let akhir = 0, lukisT = 0, hudT = 0, simpanT = 0, rafId = 0; const ukur = { n: 0, ms: 0 };
function gelung(t) { rafId = requestAnimationFrame(gelung); const dt = Math.min(.1, (t - akhir) / 1000); akhir = t; const laj = $('dlg').open || utama.open ? 0 : S.laju; if (laj) M.maju(dt * laj);
  if (terbang) { terbang.t = Math.min(1, terbang.t + dt * 2.4); const u = 1 - Math.pow(1 - terbang.t, 3), a = terbang.a; cam.x = a.x + (terbang.x - a.x) * u; cam.y = a.y + (terbang.y - a.y) * u; cam.z = a.z + (terbang.z - a.z) * u; L.kunciKam(); sentuh = t; if (terbang.t >= 1) terbang = null; }
  if (luncur) { cam.x -= luncur[0] * dt * 1000 / cam.z; cam.y -= luncur[1] * dt * 1000 / cam.z; L.kunciKam(); const f = Math.exp(-dt * 5); luncur = [luncur[0] * f, luncur[1] * f]; sentuh = t; if (Math.hypot(...luncur) < .02) luncur = null; }
  if (t - hudT > 250) { const u = Math.min(.5, (t - hudT) / 1000); hudT = t; acara(); hud(); if (laj) bualan(u); } if (t - simpanT > 10000) { simpanT = t; simpan(); }
  const aktif = t - sentuh < 160 || jari.size, jeda = aktif ? 0 : tet.jimat ? 95 : 31; if (t - lukisT < jeda) return; const d = Math.min(.12, (t - lukisT) / 1000); lukisT = t; const q = performance.now(); L.hidup(laj ? d * Math.min(2, laj) : d * .5, laj > 0); L.lukis(ui); letakG(); ukur.n++; ukur.ms += performance.now() - q; }
const mulaG = () => { if (!rafId) { akhir = lukisT = performance.now(); rafId = requestAnimationFrame(gelung); } }, hentiG = () => { cancelAnimationFrame(rafId); rafId = 0; };
document.addEventListener('visibilitychange', () => { if (!S) return; if (document.hidden) { simpan(); hentiG(); if (AC) AC.suspend(); } else mulaG(); });
addEventListener('pagehide', simpan); addEventListener('resize', () => { if (S) { L.saiz(); sentuh = performance.now(); } });

(async () => {
  try { Object.assign(tet, JSON.parse(baca(TET)) || {}); } catch (e) { }
  try { mini.g = new Image(); mini.g.src = 'gambar/mini.webp?v=3'; await L.mula(cv, p => $('muatBar').style.width = p * 100 + '%'); }
  catch (e) { $('muat').innerHTML = '<h1>Prosperia</h1><p>Gambar tak dapat dimuat. Semak internet, lepas tu buka semula.</p>'; return; }
  const r = muatSimpanan(); S = M.S; if (tet.jimat) L.jimat = true; L.saiz(); laju(S.laju ?? 1); semuaIkon(document); hud(); $('muat').classList.add('siap'); setTimeout(() => $('muat').remove(), 600); mulaG();
  pertama = r == 'baru'; menuUtama(); if (r == 'sandaran') toast('Simpanan terakhir rosak, sandaran dibuka'); else if (r == 'rosak') toast('Simpanan lama tak dapat dibuka. Salinannya masih disimpan.');
  if ('serviceWorker' in navigator && window.isSecureContext) daftar().catch(() => {});
})();
window.__p = { C, M, L, ui, ukur, get S() { return S; }, set S(v) { S = v; }, simpan, muatSimpanan, buka: s => { const o = M.muat(s); S = M.S; ui.kotor = true; mkey = ''; return o; }, get alat() { return alat; }, bukaP, mulaLetak };
})();
