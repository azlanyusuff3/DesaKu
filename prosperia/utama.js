/* Prosperia: gelung utama, sentuhan, UI dan simpanan. */
(() => {
'use strict';
const C = SEMBANG, M = SIM, D = DATA, L = LUKIS, B = D.BANGUNAN, G = D.BARANG, $ = id => document.getElementById(id), cv = $('cv'), cam = L.cam;
// Simpanan DAULAT berasingan. prosperia_v1, prosperia_v1_sandaran dan prosperia_tetapan hanya dibaca, tak pernah ditulis.
const SLOT = { daulat: 'daulat_v1', warisan: 'daulat_warisan_v1' }, ASAL = ['prosperia_v1', 'prosperia_v1_sandaran'], AKTIF = 'daulat_aktif', TET = 'daulat_tetapan'; let slot = 'daulat';
let S, tet = { bunyi: true, jimat: false, gelem: true }, panel = null, pilih = null, ts = 0, sentuh = 0, gerakan = false;
const rm = n => Math.round(n).toLocaleString('en-US'), ui = { kotor: true, pilih: 0, sorok: 0, letak: null, cubit: false, status: b => stc.get(b.id) || '' }, stc = new Map();
const esc = s => String(s).replace(/[<&"]/g, q => ({ '<': '&lt;', '&': '&amp;', '"': '&quot;' }[q]));

/* ---------- simpanan ---------- */
const baca = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, tulis = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };
let sandarT = 0;
function simpan() { if (!S) return; if (pertama && utama.open) return true; const K = SLOT[slot]; if (Date.now() - sandarT > 180000) { const l = baca(K); if (l && bacaSah(l)) { tulis(K + '_sandaran', l); sandarT = Date.now(); } }
  const ok = tulis(K, JSON.stringify({ v: 1, skema: 1, permainan: slot, sim: M.simpan(), kam: [cam.x, cam.y, cam.z], w: Date.now() })); if (!ok && !simpan.amaran) { simpan.amaran = 1; toast('Tak dapat simpan. Storan telefon mungkin penuh.'); } return ok; }
const bacaSah = raw => { try { const o = JSON.parse(raw); return o && o.v === 1 && typeof o.sim == 'string' && !M.masalah(JSON.parse(o.sim)); } catch (e) { return false; } };
function buka(raw, longgar) { try { const o = JSON.parse(raw); if (!o || o.v !== 1) return false; const q = JSON.parse(o.sim); if (!!(q && q.mod == 'daulat') != (slot == 'daulat') || !M.muat(o.sim, longgar)) return false; if (Array.isArray(o.kam) && o.kam.length == 3 && o.kam.every(Number.isFinite)) [cam.x, cam.y, cam.z] = o.kam; else kamMula(); return true; } catch (e) { return false; } }
const adaLama = () => !!(baca(SLOT.warisan) || ASAL.some(baca));
function muatSimpanan() { const K = SLOT[slot], a = baca(K); if (a && buka(a, slot == 'warisan')) { tulis(K + '_sandaran', a); sandarT = Date.now(); return 'ok'; } if (a) tulis(K + '_rosak', a); const b = baca(K + '_sandaran'); if (b && buka(b, slot == 'warisan')) return 'sandaran';
  if (slot == 'warisan') { for (const k of ASAL) { const c = baca(k); if (c && buka(c, true)) return 'salin'; } return 'tiada'; }
  M.baru('daulat'); kamMula(); return a ? 'rosak' : 'baru'; }
function kamMula() { if (M.daulat) { cam.z = Math.min(1.1, Math.max(.6, innerWidth / 1100)); cam.x = L.kx(16, 35.5); cam.y = L.ky(16, 35.5); return L.kunciKam(); } cam.z = Math.min(1.15, Math.max(.62, innerWidth / 1000)); cam.x = L.kx(17, 35); cam.y = L.ky(17, 35); L.kunciKam(); }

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
const semuaIkon = e => e.querySelectorAll('canvas[data-ik]').forEach(ikon), ik = n => `<canvas data-ik="${n}"></canvas>`, gambarB = k => k == 'rumah' ? 'pondok_0' : k == 'sawah' ? 'sawah_2' : L.sprD(k);

/* ---------- panel ---------- */
const TAB0 = [['rumah', 'Rumah'], ['hasil', 'Hasil'], ['awam', 'Awam'], ['kubu', 'Kubu'], ['hias', 'Hiasan']]; let tab = 'hasil', kini = '';
function bukaP(p, b) { if (p != 'dasar') draf = null; tutupG(); if (alat) tamat(); document.body.classList.add('adaP'); panel = p; pilih = p == 'bangunan' ? b : null; ui.pilih = pilih ? pilih.id : 0; kini = ''; segarP(true); $('panel').classList.add('buka'); $('panel').setAttribute('aria-hidden', 'false'); document.body.classList.toggle('sibuk', matchMedia('(orientation:portrait) and (max-width:700px)').matches); document.querySelectorAll('.bar button').forEach(q => q.classList.toggle('on', q.dataset.p == p)); }
function tutupP() { panel = pilih = null; ui.pilih = 0; document.body.classList.remove('adaP'); $('panel').classList.remove('buka'); $('panel').setAttribute('aria-hidden', 'true'); if (!alat) document.body.classList.remove('sibuk'); document.querySelectorAll('.bar button').forEach(q => q.classList.remove('on')); }
function segarP(atas) { if (!panel) return; if (pilih && !M.dgn(pilih.id)) { tutupP(); return; } const [t, h] = PANEL[panel](); if (h === kini) return; kini = h; $('pT').textContent = t; const i = $('pI'), y = i.scrollTop, bawah = panel == 'sembang' && (atas === true || i.scrollHeight - y - i.clientHeight < 60); i.innerHTML = h; i.scrollTop = bawah ? 1e6 : atas ? 0 : y; semuaIkon(i); if (panel == 'peta' || panel == 'dunia') mini(); }
const kosT = d => D.duit(d.kos) + (d.papan ? ', ' + d.papan + ' papan' : '') + (d.batu ? ', ' + d.batu + ' batu' : '');
const sampai = s => s < 60 ? Math.ceil(s) + ' saat' : Math.ceil(s / 60) + ' minit';
let sebab = false; const URUTM = Object.keys(C.WATAK), muka = (w, m = 0) => `<i class="mk" style="background-image:url(gambar/muka.webp?v=1);background-position:${m * 50}% ${URUTM.indexOf(w) * 100 / 6}%"></i>`;
let tabD = 'pesanan', rinci = false, draf = null; const panelHasil = () => PANEL.hasil_()[1];
const puncaB = b => { const p = M.daulat && M.punca(b); return p ? `<button class="btn k cari" data-punca="${b.id}">${p.t}</button>` : ''; };
const PANEL = {
  bina() { const kad = k => { const d = B[k], o = M.terbuka(k) && !(d.had && S.b.filter(b => b.k == k).length >= M.hadB(k)), cukup = S.wang >= d.kos && M.jumlah('papan') >= (d.papan || 0) && M.jumlah('batu') >= (d.batu || 0); return `<button class="kad ${o ? '' : 'kunci'}" data-bina="${k}">${ik(gambarB(k))}<b>${d.nama}</b><small class="${o && !cukup ? 'x' : ''}">${o ? kosT(d) : d.had && M.terbuka(k) ? (M.hadB(k) > 1 ? 'Dah cukup' : 'Dah ada satu') : M.kunciT(k)}</small></button>`; };
    return ['Bina', `<div class="btns" style="margin:0 0 12px"><button class="btn u" data-alat="jalan">Seret jalan</button><button class="btn" data-alat="buang">Buang jalan</button></div><div class="tab">${TAB0.filter(([k]) => k != 'kubu' || M.daulat).map(([k, t]) => `<button data-tab="${k}" class="${tab == k ? 'on' : ''}">${t}</button>`).join('')}</div><div class="grid">${Object.keys(B).filter(k => B[k].kat == tab).map(kad).join('')}</div>${tab == 'rumah' ? '<p class="malap" style="margin-top:10px">Rumah naik taraf bila keperluannya cukup. Kau yang tekan, takde rumah lama yang dirobohkan sendiri.</p>' : ''}`]; },
  hasil() { return [M.daulat ? 'Makanan dan hasil' : 'Hasil', panelHasil()]; },
  khazanah: () => ['Khazanah', P_D.khazanah()], rakyat: () => ['Rakyat', P_D.rakyat()], istana: () => ['Istana', P_D.istana()], tentera: () => ['Tentera', P_D.tentera()], dunia: () => ['Dunia', P_D.dunia()],
  hasil_() { const pk = S.b.filter(b => B[b.k].kitar), kerja = M.kerja; const kadar = g => { let n = 0; for (const b of pk) if (B[b.k].keluar[g] && b.jln) n += B[b.k].keluar[g] / B[b.k].kitar * 60 * b.w / B[b.k].kerja; return n; };
    return ['Hasil', `${M.daulat ? P_D.makanan() : ''}<p>Pekerja <b>${kerja.guna}</b> daripada <b>${kerja.ada}</b>. ${kerja.minta > kerja.ada ? 'Kurang ' + (kerja.minta - kerja.ada) + ' pekerja, tambah rumah.' : kerja.ada - kerja.guna > 3 ? (kerja.ada - kerja.guna) + ' orang tunggu kerja.' : ''}</p><h3>Stok bandar</h3>${Object.keys(G).filter(g => !G[g].port || S.plb).map(g => `<div class="baris">${ik('ikon_' + g)}<span><b>${G[g].nama}</b><small>${kadar(g) ? 'Hasil ' + kadar(g).toFixed(0) + ' seminit' : 'Tiada pengeluaran'}</small></span><b>${Math.floor(M.jumlah(g))}</b></div>`).join('')}<h3>Tempat kerja</h3>${pk.length ? pk.map(b => { const [k, t] = M.status(b); return `<button class="baris" data-lihat="${b.id}"><i class="bul ${k}"></i><span><b>${B[b.k].nama}</b><small>${t}</small></span></button>${puncaB(b)}`; }).join('') : '<p class="malap">Belum ada. Mula dengan bangsal nelayan dan sawah di seberang sungai.</p>'}`]; },
  pelabuhan: () => ['Pelabuhan', P_D.pelabuhan()], pasaran: () => ['Pasaran', P_D.pasaran()], dasar: () => ['Dasar pelabuhan', P_D.dasar()],
  dagang() { if (!M.daulat) return PANEL.pesanan(); if (S.plb ? tabD == 'kapal' : tabD != 'kapal') tabD = S.plb ? 'pelabuhan' : 'pesanan'; return ['Dagang', `<div class="tab">${(S.plb ? [['pesanan', 'Pesanan'], ['pelabuhan', 'Pelabuhan'], ['pasaran', 'Pasaran']] : [['pesanan', 'Pesanan'], ['kapal', 'Kapal dan rekod']]).map(([k, t]) => `<button data-tabd="${k}" class="${tabD == k ? 'on' : ''}">${t}</button>`).join('')}</div>` + PANEL[tabD]()[1]]; },
  pesanan() { if (M.daulat && S.plb) return ['Pesanan', P_D.pesanan()]; const j = M.cari('jeti'), r = S.dagang.log[0]; return ['Dagang', `<p><b>${D.RAKAN.nama}</b>. ${D.RAKAN.d}</p><p class="malap">${j ? kapalT() : 'Bina ' + B.jeti.nama + ' dulu.'}</p>${r ? `<p style="margin-top:6px">Kunjungan lepas: <b style="color:${r.untung >= 0 ? 'var(--hijau)' : 'var(--merah)'}">${r.untung >= 0 ? '+' : '-'}${D.duit(Math.abs(r.untung))}</b></p>` : ''}<h3>Pesanan tetap</h3>${Object.keys(G).filter(g => !G[g].port).map(g => { const p = S.dagang.pesan[g], st = Math.floor(M.jumlah(g)), nj = j ? Math.floor(j.s[g] || 0) : 0; return `<div class="brg"><div>${ik('ikon_' + g)}<span><b>${G[g].nama}</b><small>Stok ${st}, di ${M.daulat ? 'pengkalan' : 'jeti'} ${nj}</small><small>Jual ${D.duit(M.hargaJual(g))}, beli ${D.duit(M.hargaBeli(g))}</small></span><div class="pilih3"><button data-pes="${g}:jual" class="${p.m == 'jual' ? 'on' : ''}">Jual</button><button data-pes="${g}:beli" class="${p.m == 'beli' ? 'on' : ''}">Beli</button></div></div>${p.m ? `<div class="langkah"><span>${p.m == 'jual' ? 'Simpan untuk bandar' : 'Beli sampai cukup'}</span><div><button data-had="${g}:-5" aria-label="Kurang">−</button><b>${p.simpan}</b><button data-had="${g}:5" aria-label="Tambah">+</button></div></div>` : ''}</div>`; }).join('')}<p class="malap" style="margin-top:10px">Pesanan berulang setiap kali kapal datang. Harga turun sikit bila jual banyak, lepas tu pulih.</p>`]; },
  kapal() { const j = M.cari('jeti'), isi = j ? Object.keys(G).filter(g => (j.s[g] || 0) >= 1) : []; return ['Kapal', `<div class="kapalK">${ik('kapal_0')}</div><p><b>${D.RAKAN.kapal}</b>, kapal dagang ${M.daulat ? '' : 'dari '}${D.RAKAN.nama}.</p><p class="malap">${j ? kapalT() : 'Tiada tempat berlabuh. Bina ' + B.jeti.nama + '.'}</p><h3>Menunggu di ${M.daulat ? 'pengkalan' : 'jeti'}</h3>${isi.length ? isi.map(g => `<div class="baris">${ik('ikon_' + g)}<span><b>${G[g].nama}</b></span><b>${Math.floor(j.s[g])}</b></div>`).join('') : '<p class="malap">Kosong. Buka Dagang untuk tetapkan apa nak dijual.</p>'}<div class="btns"><button class="btn u" data-act="fokuskapal">Lihat kapal</button><button class="btn" data-act="atur">Atur dagangan</button><button class="btn p" data-act="bantu" ${S.bantu > 0 || S.sejuk > 0 ? 'disabled' : ''}>${S.bantu > 0 ? 'Sampan bantuan sampai dalam ' + sampai(S.bantu) : S.sejuk > 0 ? 'Bantuan sedia dalam ' + sampai(S.sejuk) : 'Minta bekalan kecemasan (' + D.duit(Math.min(150, Math.floor(S.wang))) + ')'}</button></div><p class="malap" style="margin-top:8px">Sampan bantuan bawa 20 beras, dan papan kalau stok hampir habis.</p><h3>Rekod kunjungan</h3>${S.dagang.log.length ? S.dagang.log.slice(0, 6).map(r => `<div class="baris"><span><b>${M.daulat ? 'Tahun ' + (D.ini.tahunMula + Math.floor(r.t / D.ini.setahun)) : 'Hari ' + (1 + Math.floor(r.t / 120))}</b><small>${[...Object.entries(r.jual).map(([g, v]) => 'Jual ' + v[0] + ' ' + G[g].nama.toLowerCase()), ...Object.entries(r.beli).map(([g, v]) => 'Beli ' + v[0] + ' ' + G[g].nama.toLowerCase())].join(', ')}</small></span><b style="color:${r.untung >= 0 ? 'var(--hijau)' : 'var(--merah)'}">${r.untung >= 0 ? '+' : '-'}${D.duit(Math.abs(r.untung))}</b></div>`).join('') : '<p class="malap">Belum ada jualan.</p>'}`]; },
  sembang() { const s = C.kini(), h = S.hati ?? 60, su = M.suasana(), P = C.pilihan(), tp = C.menaip(); s.belum = 0; let lw = '';
    const mesej = s.log.map((g, i) => { if(g.w==='jalan'){lw='';return '<p class="catat"><b>'+esc(g.nama)+'</b> · '+esc(g.x)+(g.kali>1?' <small>('+g.kali+' kali)</small>':'')+'</p>';} const w = C.WATAK[g.w], baru = g.w != lw; lw = g.w; if (g.w == 'kau') return `<div class="ms kau"><p>${esc(g.x)}</p></div>`; return `<div class="ms ${baru ? 'b' : ''}">${baru ? muka(g.w, g.m) : '<i class="mk"></i>'}<p>${baru ? `<b style="color:${w.w}">${w.nama}</b>` : ''}${esc(g.x)}</p></div>`; }).join('');
    return [D.ini.arkib, `<button class="hati" data-act="sebab"><span><b>${h >= 80 ? 'Sangat suka hati' : h >= 60 ? 'Suka hati' : h >= 40 ? 'Biasa-biasa' : h >= 25 ? 'Tak puas hati' : 'Marah'}</b> ${h}%</span><span class="prog"><i style="width:${h}%;background:${h >= 60 ? 'var(--hijau)' : h >= 40 ? 'var(--emas)' : 'var(--merah)'}"></i></span></button>${sebab ? `<div class="sebab">${su.map(q => `<div class="baris"><i class="bul ${q.ok ? 'ok' : 'merah'}"></i><span><b>${q.nama}</b></span><small>${q.mata}/${q.had}</small></div>`).join('')}<p class="malap">${h >= 80 ? 'Orang gembira, cukai lebih 10%.' : h < 35 ? 'Orang luar teragak-agak nak pindah masuk.' : 'Cecah 80% untuk cukai lebih 10%.'}</p></div>` : ''}${s.janji.length ? `<p class="janji">Janji kau: ${s.janji.map(j => C.NAMAJ[j.k] || B[j.k].nama).join(', ')}</p>` : ''}<div class="log">${mesej}${tp ? `<div class="ms b">${muka(tp, 0)}<p class="taip" aria-label="${C.WATAK[tp].nama} sedang menaip"><u></u><u></u><u></u></p></div>` : ''}</div>${P ? `<div class="jawab">${P.map((x, i) => `<button class="btn" data-jawab="${i}">${esc(x)}</button>`).join('')}</div>` : ''}`]; },
  peta() { const n = D.TAHAP[S.tahap + 1], p = M.pop(); return ['Peta', `<canvas class="mini" id="mini" width="640" height="363"></canvas><p class="malap" style="margin-top:7px">Tekan peta untuk pergi ke situ.</p><h3>${D.TAHAP[S.tahap].nama}</h3><p>${D.TAHAP[S.tahap].d}</p>${n && !n.nanti ? `<p style="margin-top:8px">Menuju <b>${n.nama}</b></p><p class="malap">Penduduk ${p} / ${n.pop}</p><div class="prog"><i style="width:${Math.min(100, p / n.pop * 100)}%"></i></div><p class="malap">Jualan RM${rm(S.jualan)} / RM${rm(n.jualan)}</p><div class="prog"><i style="width:${Math.min(100, S.jualan / n.jualan * 100)}%"></i></div>` : ''}<h3>Masa depan ${D.ini.tempat}</h3>${D.TAHAP.map((t, i) => `<div class="baris"><i class="bul ${i <= S.tahap ? 'ok' : t.nanti ? '' : 'kuning'}"></i><span><b>${t.nama}</b><small>${t.d}${t.nanti ? ' Belum dibuka dalam versi ini.' : ''}</small></span></div>`).join('')}`]; },
  menu() { return ['Tetapan', `<label class="suis"><span>Bunyi</span><input type="checkbox" data-tet="bunyi" ${tet.bunyi ? 'checked' : ''}></label><label class="suis"><span>Mod jimat bateri<small>Kurang gerakan dan ketajaman</small></span><input type="checkbox" data-tet="jimat" ${tet.jimat ? 'checked' : ''}></label><label class="suis"><span>Interaksi penduduk<small>Arkib sentiasa tersedia</small></span><select id="kekerapan">${['senyap','rendah','normal','aktif'].map(v=>'<option value="'+v+'" '+(v===(!tet.gelem?'senyap':tet.kekerapan||'normal')?'selected':'')+'>'+v[0].toUpperCase()+v.slice(1)+'</option>').join('')}</select></label><p class="malap" style="margin-top:12px">Permainan disimpan sendiri dalam telefon ini dan berhenti bila kau tutup. Takde apa berlaku masa kau tiada.</p><div class="btns"><button class="btn p" data-act="simpan">Simpan sekarang</button>${slot == 'daulat' ? '<button class="btn m p" data-act="semula">Mula permainan baru</button>' : ''}</div>`]; },
  bangunan() { const b = pilih, d = B[b.k], [sk, st] = M.status(b); let h = `<div class="stt"><i class="bul ${sk}"></i>${st}</div>${puncaB(b)}`;
    if (b.k == 'rumah') { const R = D.RUMAH[b.lv], n = D.RUMAH[b.lv + 1], K = M.keperluan(b); h += `<p>${b.p} daripada ${R.muat} penduduk. Cukai ${D.duit(b.p * R.cukai * (b.skl ? 1.25 : 1))} seminit.</p><div class="prog"><i style="width:${b.kny * 100}%"></i></div><p class="malap">Kepuasan makanan</p><div class="btns"><button class="btn p" data-act="reka">Tukar reka bentuk · ${L.reka(b).indeks+1}/${L.reka(b).jumlah}</button></div>`; { const q = C.kata(b); h += `<div class="ms b kata">${muka(q.w, q.m)}<p>${esc(q.x)}</p></div>`; } if (n) { const sedia = b.sd >= 20, btn = `<div class="btns"><button class="btn u p" data-act="naik" ${sedia ? '' : 'disabled'}>${sedia ? 'Naik taraf: ' + kosT(n) : K.every(q => q.ok) ? 'Sedang bersedia ' + Math.min(99, b.sd * 5) + '%' : 'Cukupkan keperluan dulu'}</button></div>`; if (sedia) h += btn; h += `<h3>Naik taraf ke ${n.nama}</h3>${K.map(q => `<div class="baris"><i class="bul ${q.ok ? 'ok' : 'merah'}"></i><span><b>${q.t}</b></span>${!q.ok && q.baiki ? `<button class="btn k" data-baiki="${q.baiki}">Baiki</button>` : ''}</div>`).join('')}`; if (!sedia) h += btn; h += `<label class="suis"><span>Kekalkan sebagai warisan<small>Sembunyikan tanda naik taraf</small></span><input type="checkbox" data-waris ${b.waris ? 'checked' : ''}></label>`; } }
    else { if (d.kerja) h += `<p>Pekerja ${b.w} daripada ${d.kerja}.</p>`; if (d.kitar) h += `<div class="prog"><i style="width:${(b.u * 100).toFixed(0)}%"></i></div><p class="malap">${d.masuk ? Object.entries(d.masuk).map(([g, n]) => n + ' ' + G[g].nama.toLowerCase()).join(', ') + ' jadi ' : ''}${Object.entries(d.keluar).map(([g, n]) => n + ' ' + G[g].nama.toLowerCase()).join(', ')} setiap ${d.kitar} saat.</p>`; const isi = []; for (const g in G) { const m = Math.floor(b.s[g] || 0), o = Math.floor(b.o[g] || 0), a = M.datang(b.id, g); if (m || o || a || (d.masuk && d.masuk[g]) || (d.keluar && d.keluar[g])) isi.push(`<div class="baris">${ik('ikon_' + g)}<span><b>${G[g].nama}</b><small>${[d.stor ? 'Dalam stor' : d.masuk && d.masuk[g] ? 'Bahan masuk' : 'Siap dihantar', a ? a + ' dalam perjalanan' : ''].filter(Boolean).join(', ')}</small></span><b>${m + o}${d.stor ? '/' + (b.k == 'jeti' ? 60 : d.stor) : '/12'}</b></div>`); } if (isi.length) h += '<h3>Muatan</h3>' + isi.join(''); if (d.jejari) h += `<p class="malap" style="margin-top:6px">Meliputi rumah dalam ${d.jejari} petak.</p>`; if (!M.pintu(b).length) h += `<div class="btns"><button class="btn u p" data-alat="jalan">Sambung jalan</button></div>`; }
    if (b.k == 'balai') return [d.nama, h + `<p>${d.d}</p><div class="btns"><button class="btn u p" data-p2="istana">Urusan istana</button><button class="btn m p" data-act="roboh">Robohkan</button></div>`];
    h += `<div class="btns">${b.k == 'jeti' ? '<button class="btn u p" data-p2="dagang">Atur dagangan</button>' : ''}<button class="btn" data-act="pindah">Pindah</button>${d.kitar ? `<button class="btn" data-act="rehat">${b.rehat ? 'Sambung kerja' : 'Rehatkan'}</button>` : ''}<button class="btn m ${d.kitar ? 'p' : ''}" data-act="roboh" ${M.bolehRoboh(b) ? '' : 'disabled title="Stor terakhir"'}>Robohkan</button></div>`; return [b.k == 'rumah' ? D.RUMAH[b.lv].nama : d.nama, h]; },
};
const syaratH = () => { const Q = M.syaratTahap(), n = D.TAHAP[S.tahap + 1]; return Q.length ? `<h3>Menuju ${n.nama}</h3>${Q.map(q => `<div class="syarat"><div class="baris"><i class="bul ${q.ok ? 'ok' : 'kuning'}"></i><span><b>${q.t}</b><small>${q.ok ? 'Cukup' : q.cara || ''}</small></span><b>${Math.min(999, Math.floor(q.ada))}/${q.perlu}</b></div>${!q.ok && (q.bina || q.buka) ? `<button class="btn k cari" ${q.bina ? `data-tunjuk="${q.bina}"` : `data-p2="${q.buka}"`}>${q.bina ? 'Bina ' + B[q.bina].nama : q.buka == 'rakyat' ? 'Lihat rakyat' : 'Buka Dagang'}</button>` : ''}</div>`).join('')}` : `<h3>Seterusnya: ${n ? n.nama : ''}</h3><p class="malap">${n ? n.d : ''} Belum dibuka dalam versi ini. Muara kau terus hidup dan boleh dibesarkan.</p>`; };
const akan = (f, t, d) => `<div class="baris akan"><i class="bul"></i><span><b>${t}</b><small>${d}</small></span><small class="fasa">Fasa ${f}</small></div>`;
const kestabilan = h => h >= 80 ? 'Teguh' : h >= 60 ? 'Stabil' : h >= 40 ? 'Goyah' : 'Tegang';
const P_D = {
  makanan() { const m = M.makanan(), guna = M.pop() * D.MAKAN * 60; return `<div class="kotak"><b>${Math.floor(m)} makanan</b><p>${Math.floor(M.jumlah('ikan'))} ikan dan ${Math.floor(M.jumlah('beras'))} beras dalam stor. ${guna > 0 ? 'Cukup kira-kira ' + Math.max(0, Math.floor(m / guna)) + ' minit.' : ''}</p>${M.cari('pasar') ? '' : '<p class="malap">Rakyat makan dari pasar. Pasar belum ada.</p>'}</div>`; },
  khazanah() { let c = 0; for (const b of S.b) if (b.k == 'rumah' && b.kny > .2) c += b.p * D.RUMAH[b.lv].cukai; const r = S.dagang.log.slice(0, 5); return `<div class="kotak"><b class="besar">${D.duit(S.wang)}</b><p>Cukai rumah kira-kira ${D.duit(c * (S.hati >= 80 ? 1.1 : 1))} seminit, ditambah jualan makanan di pasar.</p></div><h3>Hasil kapal</h3>${S.plb ? `<p>Duti dan yuran terkumpul ${D.duit(S.plb.hasil)}.</p>` : ''}${r.length ? r.map(q => `<div class="baris"><span><b>Tahun ${D.ini.tahunMula + Math.floor(q.t / D.ini.setahun)}</b><small>${Object.entries(q.jual).map(([g, v]) => v[0] + ' ' + G[g].nama.toLowerCase() + ' dijual').concat(Object.entries(q.beli).map(([g, v]) => v[0] + ' ' + G[g].nama.toLowerCase() + ' dibeli')).join(', ')}</small></span><b style="color:${q.untung >= 0 ? 'var(--hijau)' : 'var(--merah)'}">${q.untung >= 0 ? '+' : '-'}${rm(Math.abs(q.untung))}</b></div>`).join('') : '<p class="malap">Belum ada jualan. Buka Dagang dan pilih Jual.</p>'}<div class="btns"><button class="btn u p" data-p2="dagang">Atur dagangan</button></div>`; },
  rakyat() { const h = S.hati ?? 60, R = S.b.filter(b => b.k == 'rumah'), k = M.kerja, muat = R.reduce((a, b) => a + D.RUMAH[b.lv].muat, 0); return `<div class="kotak"><b>Kestabilan ${h}%, ${kestabilan(h)}</b><span class="prog"><i style="width:${h}%;background:${h >= 60 ? 'var(--hijau)' : h >= 40 ? 'var(--emas)' : 'var(--merah)'}"></i></span><p>${M.pop()} orang dalam ${R.length} rumah, muat ${muat}. ${k.guna} bekerja, ${Math.max(0, k.ada - k.guna)} menunggu kerja.</p></div><h3>Apa kata rakyat</h3>${M.suasana().map(q => `<div class="baris"><i class="bul ${q.ok ? 'ok' : 'merah'}"></i><span><b>${q.nama}</b>${q.ok ? '' : `<small>${q.saran}</small>`}</span><small>${q.mata}/${q.had}</small></div>`).join('')}<div class="btns"><button class="btn u" data-p2="sembang">Warkah Rakyat</button><button class="btn" data-tunjuk="rumah">Bina rumah</button></div>`; },
  istana() { const U = D.ini.UTUSAN, q = S.utusan, balai = M.cari('balai'); let h = `<div class="kapalK istanaK">${ik('d_balai')}</div>`;
    if (S.tahap < 1) return h + `<p><b>Bukit Diraja</b> di tebing timur masih hutan. Ia boleh ditempah bila Muara jadi Pekan.</p>${syaratH()}`;
    if (!S.bukit) return h + `<p>Puncak Bukit Diraja nampak seluruh muara. Tempah sekarang supaya ia kekal untuk istana.</p><div class="btns"><button class="btn u p" data-act="tempahBukit">Tempah Bukit Diraja</button><button class="btn p" data-act="lihatBukit">Lihat bukit</button></div>`;
    if (!balai) return h + `<p>Bukit dah ditempah. Dirikan balai kayu untuk menerima tetamu.</p><p class="malap">${kosT(B.balai)}</p><div class="btns"><button class="btn u p" data-tunjuk="balai">Bina Balai Penghadapan</button></div>`;
    if (!M.pintu(balai).length) return h + `<p>Balai dah siap, tapi utusan takde jalan naik. Sambung jalan dari jambatan sampai tangga di kaki bukit.</p><div class="btns"><button class="btn u p" data-act="jalanBukit">Sambung jalan</button></div>`;
    if (q && q.f == 'tunggu') { const b = Math.floor(M.jumlah('beras')), cukup = b >= U.beras; return h + `<h3>${U.nama} menghadap</h3><p>Kapal mereka kekurangan bekalan. Mereka minta ${U.beras} beras dan sanggup bayar ${D.duit(U.harga)} seguni, lebih tinggi dari harga biasa. Kau ada ${b} beras.</p><button class="pilihan1" data-utus="jual" ${cukup ? '' : 'disabled'}><b>Jual ${U.beras} beras</b><small>Khazanah +${D.duit(U.beras * U.harga)}, beras -${U.beras}, kestabilan +${U.restuJual}</small>${cukup ? '' : '<small class="x">Beras belum cukup. Utusan sudi menunggu.</small>'}</button><button class="pilihan1" data-utus="simpan"><b>Simpan untuk rakyat</b><small>Beras kekal, kestabilan +${U.restuSimpan}</small></button><p class="malap">Keputusan ni sekali sahaja dan direkod dalam Warkah Rakyat.</p>`; }
    if (q && q.f == 'selesai') { const k = q.kesan || {}; h += `<h3>${U.nama}</h3><p>${q.pilih == 'jual' ? `Kau jual ${U.beras} beras.` : 'Kau simpan beras untuk rakyat.'} Kesan: khazanah ${k.wang ? '+' + D.duit(k.wang) : 'tak berubah'}, beras ${k.beras ? rm(k.beras) : 'tak berubah'}, kestabilan +${q.pilih == 'jual' ? U.restuJual : U.restuSimpan}.</p>`; } else h += `<p>Utusan pertama dalam perjalanan${q ? ', sampai ' + sampai(q.t) + ' lagi' : ''}.</p>`;
    return h + `<h3>Akan datang</h3>${akan(4, 'Pembesar istana', 'Bendahara, Laksamana, Temenggung dan lain-lain')}${akan(4, 'Keluarga diraja', 'Perkahwinan, pewaris dan perebutan takhta')}`; },
  tentera() { const pg = (S.pg || []).length, kw = S.b.filter(b => b.k == 'kawal').length, p = S.plb, by = p ? M.pel.bahaya() : null, buka = M.terbuka('pagar'); return `<div class="kotak"><b>${p ? 'Bahaya selat ' + by + '%, ' + (by >= 45 ? 'tinggi' : by >= 25 ? 'sederhana' : 'rendah') : 'Muara tenang'}</b>${p ? `<span class="prog"><i style="width:${by}%;background:${by >= 45 ? 'var(--merah)' : by >= 25 ? 'var(--emas)' : 'var(--hijau)'}"></i></span><p>Bahaya tinggi buat kapal pilih pelabuhan lain. Menara kawal, menara api dan lancang kurangkannya.</p>` : '<p>Belum ada ancaman. Pertahanan boleh disusun awal.</p>'}</div>
    <div class="baris"><i class="bul ${kw ? 'ok' : ''}"></i><span><b>Menara kawal</b><small>${kw ? kw + ' dibina, dua dikira' : 'Belum ada'}</small></span><button class="btn k" data-tunjuk="kawal" ${buka ? '' : 'disabled'}>Bina</button></div><div class="baris"><i class="bul ${pg ? 'ok' : ''}"></i><span><b>Pagar kayu</b><small>${pg ? pg + ' petak' : buka ? 'Seret untuk bina. Jalan jadi pintu gerbang' : 'Buka bila jadi Pekan'}</small></span><button class="btn k" data-tunjuk="pagar" ${buka ? '' : 'disabled'}>Bina</button></div>${p ? P_D.lancang() : ''}<p class="malap" style="margin-top:8px">Pagar belum menahan serangan. Pertempuran datang dalam Fasa 5 dan 6.</p><h3>Akan datang</h3>${akan(5, 'Rondaan selat', 'Lanun, iringan kapal dan laluan selamat')}${akan(6, 'Hulubalang', 'Keris, lembing, pemanah dan gajah')}`; },
  lancang() { const p = S.plb, C0 = M.pel.C.lancang; return `<div class="baris"><i class="bul ${p.lancang ? 'ok' : ''}"></i><span><b>Lancang pengiring</b><small>${p.bina > 0 ? 'Siap dalam ' + sampai(p.bina) : p.lancang + ' daripada ' + C0.had + (p.lancang ? ', upah ' + D.duit(p.lancang * C0.upah) + ' seminit' : '')}</small></span>${M.cari('limbungan') ? `<button class="btn k" data-act="lancang" ${p.bina > 0 || p.lancang >= C0.had ? 'disabled' : ''}>Bina</button>` : '<button class="btn k" data-tunjuk="limbungan">Limbungan</button>'}</div>${M.cari('limbungan') && !(p.bina > 0) && p.lancang < C0.had ? `<p class="malap">${D.duit(C0.kos)} dan ${C0.papan} papan.</p>` : ''}`; },
  // ---------- Fasa 2
  hargaG(g) { const X = M.pel, jual = [], beli = []; for (const p in X.PORT) { const o = X.info(p, g); if (o) (o.arah == 'jual' ? beli : jual).push([X.PORT[p].nama + (X.bolehBelayar(p) ? '' : '*'), X.harga(p, g)]); } jual.sort((a, b) => b[1] - a[1]); beli.sort((a, b) => a[1] - b[1]); return { jual, beli }; },
  pesanan() { const J = S.b.filter(b => b.k == 'jeti'); return `<p class="malap">Angin ${M.pel.angin()}, bertukar dalam ${sampai(M.pel.tukarAngin())}. Tanda * menunggu angin lain.</p>${Object.keys(G).map(g => { const h = P_D.hargaG(g); if (!h.jual.length && !h.beli.length) return ''; const p = S.dagang.pesan[g], nj = J.reduce((a, j) => a + Math.floor(j.s[g] || 0), 0), pusing = h.jual.length && h.beli.length && G[g].port, L = [h.jual.length ? ['jual', 'Jual'] : 0, h.beli.length ? ['beli', 'Beli'] : 0, pusing ? ['transit', 'Pusing'] : 0].filter(Boolean); return `<div class="brg"><div>${ik('ikon_' + g)}<span><b>${G[g].nama}</b><small>Stok ${Math.floor(M.jumlah(g))}, di pengkalan ${nj}</small></span><div class="pilih3">${L.map(([k, t]) => `<button data-pes="${g}:${k}" class="${p.m == k ? 'on' : ''}">${t}</button>`).join('')}</div></div><p class="hrg">${h.jual.length ? 'Pembeli: ' + h.jual.slice(0, 3).map(q => q[0] + ' ' + q[1]).join(', ') : 'Tiada pembeli'}${h.beli.length ? '<br>Penjual: ' + h.beli.slice(0, 3).map(q => q[0] + ' ' + q[1]).join(', ') : ''}</p>${p.m ? `<div class="langkah"><span>${p.m == 'jual' ? 'Simpan untuk bandar' : p.m == 'beli' ? 'Beli sampai cukup' : 'Beli dan jual semula, had stok'}</span><div><button data-had="${g}:-5" aria-label="Kurang">−</button><b>${p.simpan}</b><button data-had="${g}:5" aria-label="Tambah">+</button></div></div>` : ''}</div>`; }).join('')}`; },
  pelabuhan() { const p = S.plb, X = M.pel, t = X.tarikan(), F = { datang: 'Sedang masuk', tunggu: 'Menunggu giliran', rapat: 'Merapat ke pengkalan', labuh: 'Memunggah dan memuat', pergi: 'Belayar pulang' }; if (!X.buka()) return `<div class="kotak"><b>Pelabuhan tutup</b><p>Rumah Syahbandar perlukan jalan dan pekerja.</p></div>`;
    return `<div class="kotak"><b>Daya tarikan ${t.n}</b><span class="prog"><i style="width:${t.n}%;background:${t.n >= 50 ? 'var(--hijau)' : t.n >= 30 ? 'var(--emas)' : 'var(--merah)'}"></i></span><p>Kira-kira ${X.syer(t.n)}% kapal selat singgah di sini. Selebihnya pilih pelabuhan pesaing.</p><button class="btn k cari rapat" data-act="rinci">${rinci ? 'Tutup sebab' : 'Kenapa?'}</button>${rinci ? t.L.map(e => `<div class="sbb"><span>${e[0]}</span><b style="color:${e[1] > 0 ? 'var(--hijau)' : 'var(--merah)'}">${e[1] > 0 ? '+' : ''}${e[1]}</b></div>`).join('') : ''}</div>
    <div class="btns"><button class="btn u p" data-p2="dasar">Duti, yuran dan larangan</button></div><h3>Kapal</h3>${p.kp.length ? p.kp.map(k => `<button class="baris" data-layar="${k.id}"><i class="bul ${k.f == 'labuh' ? 'ok' : k.f == 'tunggu' ? k.tg > 60 ? 'merah' : 'kuning' : ''}"></i><span><b>${k.nama}</b><small>${X.PORT[k.p].nama}. ${F[k.f]}${k.f == 'tunggu' && k.tg > 5 ? ' ' + sampai(k.tg) : ''}</small></span><small>${Object.entries(k.f == 'pergi' ? k.b : k.m).filter(e => e[1] >= 1).map(([g, n]) => n + ' ' + G[g].nama.toLowerCase()).join('<br>')}</small></button>`).join('') : '<p class="malap">Tiada kapal sekarang.</p>'}<p class="malap">${X.jeti().length} pengkalan berfungsi daripada had 3.</p>${P_D.lancang()}<div class="btns"><button class="btn p" data-act="bantu" ${S.bantu > 0 || S.sejuk > 0 ? 'disabled' : ''}>${S.bantu > 0 ? 'Bekalan sampai dalam ' + sampai(S.bantu) : S.sejuk > 0 ? 'Bekalan kecemasan sedia dalam ' + sampai(S.sejuk) : 'Minta bekalan kecemasan (' + D.duit(Math.min(150, Math.floor(S.wang))) + ')'}</button></div>
    <h3>Rekod</h3>${S.dagang.log.slice(0, 6).map(r => `<div class="baris"><span><b>${r.nama || D.RAKAN.kapal}${r.p ? ', ' + r.p : ''}</b><small>${[...Object.entries(r.jual).map(([g, v]) => 'Jual ' + v[0] + ' ' + G[g].nama.toLowerCase()), ...Object.entries(r.beli).map(([g, v]) => 'Beli ' + v[0] + ' ' + G[g].nama.toLowerCase()), r.duti ? 'Duti ' + r.duti : '', r.yuran ? 'Yuran ' + r.yuran : '', r.bekal ? 'Bekalan ' + r.bekal : ''].filter(Boolean).join(', ') || 'Tiada urusan'}</small></span><b style="color:${r.untung >= 0 ? 'var(--hijau)' : 'var(--merah)'}">${r.untung >= 0 ? '+' : '-'}${rm(Math.abs(r.untung))}</b></div>`).join('') || '<p class="malap">Belum ada.</p>'}`; },
  pasaran() { const X = M.pel, p = S.plb, e = p.kej && X.KEJUTAN.find(q => q.k == p.kej.k); return `${e ? `<div class="kotak"><b>${e.t}</b><p>${e.x}</p></div>` : ''}<p class="malap">Harga ikut stok di sana, permintaan, gangguan dan jarak. Bila kau jual banyak, harga turun sementara.</p>${Object.entries(X.PORT).map(([k, d]) => { const kn = p.kontrak && p.kontrak.p == k; return `<h3>${d.nama}</h3><p class="hrg">Menjual: ${Object.keys(d.jual).map(g => G[g].nama.toLowerCase() + ' ' + X.harga(k, g)).join(', ')}<br>Membeli: ${Object.keys(d.beli).map(g => G[g].nama.toLowerCase() + ' ' + X.harga(k, g)).join(', ')}<br>${d.angin ? 'Belayar musim angin ' + d.angin + (X.bolehBelayar(k) ? ', sekarang' : ', tunggu ' + sampai(X.tukarAngin())) : 'Datang sepanjang tahun'}</p>${kn ? `<p class="janji">Janji khas, tamat dalam ${sampai(p.kontrak.t)}</p>` : p.kontrak ? '' : `<button class="btn k cari rapat" data-kontrak="${k}">Tawar janji khas</button>`}`; }).join('')}`; },
  dasar() { const X = M.pel; if (!S.plb || !X.buka()) return `<p>Perlu Rumah Syahbandar yang ada jalan dan pekerja.</p>`; draf ??= { ...S.plb.dasar }; const kini0 = X.anggaran({}), baru = X.anggaran(draf), ubah = Object.keys(draf).some(k => draf[k] != S.plb.dasar[k]), beza = (a, b) => b == a ? `${a}` : `${a} → <b style="color:${b > a ? 'var(--hijau)' : 'var(--merah)'}">${b}</b>`, L = (k, t, u, st) => `<div class="langkah tinggi"><span>${t}</span><div><button data-dasar="${k}:${-st}" aria-label="Kurang ${t}">−</button><b>${draf[k]}${u}</b><button data-dasar="${k}:${st}" aria-label="Tambah ${t}">+</button></div></div>`;
    return `${L('dutiM', 'Duti barang masuk', '%', 3)}${L('dutiK', 'Duti barang keluar', '%', 3)}${L('yuran', 'Yuran labuh', '', 20)}<label class="suis"><span>Larang kapal beli makanan<small>Lindungi simpanan, tapi kapal kurang senang</small></span><input type="checkbox" data-larang ${draf.larang ? 'checked' : ''}></label><div class="kotak" style="margin-top:12px"><b>Anggaran setahun</b><div class="sbb"><span>Daya tarikan</span><span>${beza(kini0.tarikan, baru.tarikan)}</span></div><div class="sbb"><span>Kunjungan kapal</span><span>${beza(kini0.lawat, baru.lawat)}</span></div><div class="sbb"><span>Duti dan yuran</span><span>${beza(kini0.jumlah, baru.jumlah)} keping</span></div><div class="sbb"><span>Makanan dibeli kapal</span><span>${baru.bekal}</span></div>${baru.kurang.map(x => `<p class="amar">${x}.</p>`).join('')}</div><div class="btns"><button class="btn" data-act="batalDasar" ${ubah ? '' : 'disabled'}>Asal</button><button class="btn u" data-act="sahDasar" ${ubah || !S.plb.sah ? '' : 'disabled'}>Tandatangan</button></div>`; },
  dunia() { const U = S.utusan; return `<canvas class="mini" id="mini" width="640" height="363"></canvas><p class="malap" style="margin-top:7px">Tekan peta untuk pergi ke situ.</p><h3>${D.TAHAP[S.tahap].nama}, tahun ${M.tahun()}</h3><p>${D.TAHAP[S.tahap].d}</p>${syaratH()}<h3>Hubungan</h3>${S.plb ? '' : `<button class="baris" data-act="bukaKapal"><i class="bul ok"></i><span><b>${D.RAKAN.nama}</b><small>${M.cari('jeti') ? kapalT() : 'Tiada pengkalan'}</small></span></button>`}<button class="baris" data-p2="istana"><i class="bul ${U ? U.f == 'tunggu' ? 'emas' : 'ok' : ''}"></i><span><b>Pasai</b><small>${!U ? 'Belum berutus. Perlukan Balai Penghadapan.' : U.f == 'jalan' ? 'Utusan dalam perjalanan' : U.f == 'tunggu' ? 'Utusan menunggu jawapan kau' : U.pilih == 'jual' ? 'Pernah membeli beras dari kau' : 'Pulang tanpa beras'}</small></span></button>${S.plb ? `<button class="baris" data-act="bukaPort"><i class="bul ok"></i><span><b>Pelabuhan Muara</b><small>${S.plb.lawat} kunjungan, tarikan ${M.pel.tarikan().n}</small></span></button>` : akan(2, 'Pelabuhan antarabangsa', 'Bina Rumah Syahbandar selepas utusan pertama')}${akan(3, 'Peta Nusantara', 'Kedah, Pahang, Jawa, Siam, China dan lain-lain')}<p class="malap" style="margin-top:12px">Nama, tarikh dan hubungan di sini ialah senario permainan, bukan catatan sejarah.</p>`; },
};
const kapalT = () => { const k = S.kapal; return k.f == 'sauh' ? 'Sedang berlabuh, punggah dan muat barang.' : k.f == 'masuk' ? 'Dalam perjalanan masuk, sampai ' + sampai(M.kapalLagi()) + ' lagi.' : 'Kapal seterusnya sampai ' + sampai(M.kapalLagi()) + ' lagi.'; };
function mini() { const k = $('mini'); if (!k || !mini.g) return; const g = k.getContext('2d'), R = PETA.RANTAU, sx = k.width / (R.x1 - R.x0), sy = k.height / (R.y1 - R.y0), X = (x, y) => (L.kx(x, y) - R.x0) * sx, Y = (x, y) => (L.ky(x, y) - R.y0) * sy; g.drawImage(mini.g, 0, 0, k.width, k.height); g.fillStyle = '#e8c48c'; for (const i of S.jl) g.fillRect(X(i % 64 + .5, (i / 64 | 0) + .5) - 2.5, Y(i % 64 + .5, (i / 64 | 0) + .5) - 1.5, 5, 3.5); for (const b of S.b) { const s = B[b.k].s; g.fillStyle = b.k == 'rumah' ? '#fff3d8' : b.k == 'sawah' ? '#cfe06a' : '#f0a83c'; g.strokeStyle = 'rgba(40,24,8,.8)'; g.lineWidth = 1.500; g.beginPath(); g.moveTo(X(b.x, b.y), Y(b.x, b.y)); g.lineTo(X(b.x + s, b.y), Y(b.x + s, b.y)); g.lineTo(X(b.x + s, b.y + s), Y(b.x + s, b.y + s)); g.lineTo(X(b.x, b.y + s), Y(b.x, b.y + s)); g.closePath(); g.fill(); g.stroke(); } for (const q of [L.posKapal(), ...L.layarSemua()].filter(Boolean)) { g.fillStyle = '#fff'; g.beginPath(); g.arc(X(q.x, q.y), Y(q.x, q.y), 6, 0, 7); g.fill(); g.stroke(); } g.strokeStyle = '#ffe08a'; g.lineWidth = 3; const w = innerWidth / cam.z * sx, h = innerHeight / cam.z * sy; g.strokeRect((cam.x - R.x0) * sx - w / 2, (cam.y - R.y0) * sy - h / 2, w, h); }

/* ---------- alat: letak bangunan, jalan, pindah ---------- */
let alat = null; // { j: 'letak'|'jalan'|'buang'|'pindah', k, x, y, c, L }
function mulaLetak(k) { if (k == 'pagar') return M.terbuka(k) ? mulaAlat('jalan', null, 'pagar') : (toast(M.kunciT(k)), bunyi.tolak()); if (!M.terbuka(k) || (B[k].had && S.b.filter(b => b.k == k).length >= M.hadB(k))) { const d = B[k]; toast(M.terbuka(k) ? 'Cuma boleh ada satu ' + d.nama : M.kunciT(k)); bunyi.tolak(); return; } tutupP(); alat = { j: 'letak', k }; const p = cadang(k); setAlat(p[0], p[1]); fokusJika(p[0] + B[k].s / 2, p[1] + B[k].s / 2); siapAlat(); }
const AP = () => alat.k == 'pagar' ? { semak: M.semakPagar, bina: M.binaPagar, buang: M.buangPagar, peta: M.pagar, n: 'pagar' } : { semak: M.semakJalan, bina: M.binaJalan, buang: M.buangJalan, peta: M.jalan, n: 'jalan' };
function mulaAlat(j, b, k) { tutupP(); alat = { j, k: b ? b.k : k || 'jalan', b }; if (b) { setAlat(b.x, b.y); ui.sorok = b.id; } siapAlat(); }
function siapAlat() { ui.letak = alat; document.body.classList.add('sibuk'); $('letak').classList.add('buka'); segarA(); sentuh = 1; }
function tamat() { alat = null; ui.letak = null; ui.sorok = 0; $('letak').classList.remove('buka'); document.body.classList.remove('sibuk'); }
const gridA = (px, py) => L.keGrid(px, py + (alat && B[alat.k].tempat == 'bukit' ? PETA.BUKIT.h * cam.z : 0));   // puncak bukit lebih tinggi dari tanah
function setAlat(x, y) { if (!alat || (alat.x == x && alat.y == y)) return; alat.x = x; alat.y = y; alat.c = alat.j == 'pindah' ? M.pindah(alat.b, x, y, true) : M.semak(alat.k, x, y); }
// cari tempat sah paling dekat dengan tengah skrin, utamakan yang rapat dengan jalan
function cadang(k) { const s = B[k].s, [cx, cy] = L.keGrid(innerWidth / 2, innerHeight / 2); let best = null, bd = 1e9; const w = S.wang; S.wang = 1e9; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const d = Math.hypot(x + s / 2 - cx, y + s / 2 - cy); if (d > bd || (d > 26 && best)) continue; const b = { k, x, y }, rd = B[k].pokok ? 0 : M.pintu(b).length ? 0 : 14; if (d + rd >= bd) continue; const c = M.semak(k, x, y); if (c.ok || /^(Papan|Batu)/.test(c.sebab)) { bd = d + rd; best = [x, y]; } } S.wang = w; return best || [Math.round(cx - s / 2), Math.round(cy - s / 2)]; }
function segarA() { if (!alat) return; const e = $('letak'), d = B[alat.k]; let t, m, kls = '', b = ''; const X = `<button class="btn k" data-act="batal">Siap</button>`;
  if (alat.j == 'jalan' || alat.j == 'buang') { const c = alat.c; const nm = AP().n; t = (alat.j == 'jalan' ? 'Seret ' : 'Buang ') + nm; if (alat.j == 'buang') m = 'Tekan atau seret ' + nm + ' yang nak dibuang.'; else if (c) { m = c.ok ? c.baru.length + ' petak, ' + D.duit(c.kos) + (c.papan ? ', ' + c.papan + ' papan' : '') : c.sebab; kls = c.ok ? 'y' : 'x'; } else m = nm == 'pagar' ? D.duit(B.pagar.kos) + ' dan 1 papan sepetak. Lintas jalan jadi pintu gerbang.' : D.duit(20) + ' sepetak. Dua jari untuk gerak peta.'; b = `<button class="btn k" data-act="tukar">${alat.j == 'jalan' ? 'Buang' : 'Bina'}</button>` + X; }
  else { const c = alat.c; t = (alat.j == 'pindah' ? 'Pindah ' : '') + d.nama; const kos = D.duit(c.kos) + (c.papan ? ', ' + c.papan + ' papan' : '') + (c.batu ? ', ' + c.batu + ' batu' : ''); m = c.ok ? kos + (!B[alat.k].pokok && !M.pintu({ k: alat.k, x: alat.x, y: alat.y }).length ? (alat.k == 'balai' ? '. Sambung jalan ke kaki bukit lepas ni' : '. Belum rapat dengan jalan') : '') : c.sebab; kls = c.ok ? 'y' : 'x'; b = `<button class="btn k" data-act="batal">Batal</button><button class="btn k u" data-act="sah" ${c.ok ? '' : 'disabled'}>${alat.j == 'pindah' ? 'Pindah' : 'Bina'}</button>`; const g = M.daulat && !c.ok && /^(Papan|Batu) tak cukup/.exec(c.sebab); if (g) b = `<button class="btn k" data-act="batal">Batal</button><button class="btn k u" data-tempah="${g[1].toLowerCase()}:${c[g[1].toLowerCase()]}">Tempah ${g[1].toLowerCase()}</button>`; }
  const h = `<span><b>${t}</b><small class="${kls}">${m}</small></span>${b}`; if (e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; } }
function sahkan() { if (!alat || !alat.c) return; const a = alat; if (a.j == 'pindah') { const c = M.pindah(a.b, a.x, a.y); if (c.ok) { bunyi.bina(); tamat(); bukaP('bangunan', a.b); } else { bunyi.tolak(); toast(c.sebab); } return; } const c = M.binaan(a.k, a.x, a.y); if (!c.ok) { bunyi.tolak(); toast(c.sebab); segarA(); return; } bunyi.bina(); L.terapung(a.x + B[a.k].s / 2, a.y + B[a.k].s / 2, '-' + D.duit(c.kos), '#ffd1a8'); if (a.k == 'rumah' || B[a.k].pokok) { a.x = a.y = null; const p = cadangDekat(a.k, c.b ? [c.b.x, c.b.y] : null); setAlat(p[0], p[1]); segarA(); } else { tamat(); if (c.b && !M.pintu(c.b).length) { if (c.b.k == 'balai') keKaki(); else toast('Sambungkan jalan ke ' + B[a.k].nama); mulaAlat('jalan'); } } simpan(); }
const keKaki = () => { const k = PETA.BUKIT.kaki[0]; fokus(k[0], k[1] + 5, Math.max(.7, Math.min(cam.z, .9))); toast('Seret jalan dari jambatan ke tangga di kaki bukit'); };
const cadangDekat = k => cadang(k);
function garis(a, b) { const o = [], dx = b[0] - a[0], dy = b[1] - a[1]; let [x, y] = a; o.push([x, y]); const la = Math.abs(dx) >= Math.abs(dy); const jx = () => { while (x != b[0]) o.push([x += Math.sign(dx), y]); }, jy = () => { while (y != b[1]) o.push([x, y += Math.sign(dy)]); }; la ? (jx(), jy()) : (jy(), jx()); return o; }

// lapisan letak atas tanah
ui.sebelum = c => { if (!alat) return; const k = alat.k, s = B[k].s, kx = L.kx, ky = L.kyT; const kotak = (x, y, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(kx(x, y), ky(x, y)); c.lineTo(kx(x + 1, y), ky(x + 1, y)); c.lineTo(kx(x + 1, y + 1), ky(x + 1, y + 1)); c.lineTo(kx(x, y + 1), ky(x, y + 1)); c.fill(); }; const [cx, cy] = alat.x != null ? [alat.x + s / 2, alat.y + s / 2] : alat.h || L.keGrid(innerWidth / 2, innerHeight / 2);
  const tp = B[k].tempat, r = 9; c.lineWidth = .7; for (let y = Math.floor(cy) - r; y <= cy + r; y++) for (let x = Math.floor(cx) - r; x <= cx + r; x++) { if (!M.dalam(x, y)) continue; const d = Math.hypot(x + .5 - cx, y + .5 - cy); if (d > r) continue; const a = (1 - d / r); const t = M.T[M.idx(x, y)]; if ((tp == 'subur' && t == PETA.SUBUR && !M.isi[M.idx(x, y)] && !M.jalan[M.idx(x, y)]) || (tp == 'batu' && t == PETA.BATU) || (tp == 'bukit' && t == PETA.TBUKIT && PETA.jarakBukit(x + .5, y + .5) <= PETA.BUKIT.r - .4)) kotak(x, y, `rgba(255,232,130,${(a * .34).toFixed(2)})`); c.strokeStyle = `rgba(255,250,225,${(a * .5).toFixed(2)})`; c.beginPath(); c.moveTo(kx(x, y + 1), ky(x, y + 1)); c.lineTo(kx(x, y), ky(x, y)); c.lineTo(kx(x + 1, y), ky(x + 1, y)); c.stroke(); }
  if (alat.L) { const b = new Set(alat.c ? alat.c.buruk : []); for (const [x, y] of alat.L) kotak(x, y, alat.j == 'buang' ? 'rgba(214,74,48,.6)' : b.has(M.idx(x, y)) || !alat.c.ok ? 'rgba(214,74,48,.6)' : 'rgba(255,214,110,.72)'); }
  if (alat.x != null) { const b = new Set(alat.c.buruk); for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) kotak(alat.x + i, alat.y + j, alat.c.ok ? 'rgba(150,226,110,.55)' : b.size && !b.has(M.idx(alat.x + i, alat.y + j)) ? 'rgba(255,196,120,.45)' : 'rgba(224,72,46,.62)'); if (B[k].jejari) { c.strokeStyle = 'rgba(255,224,138,.8)'; c.lineWidth = 2; c.setLineDash([8, 6]); c.beginPath(); c.ellipse(kx(cx, cy), ky(cx, cy), B[k].jejari * 45.25, B[k].jejari * 22.6, 0, 0, 7); c.stroke(); c.setLineDash([]); } } };
ui.selepas = (c, f) => { if (alat && alat.x != null) { const s = B[alat.k].s; c.globalAlpha = .82; f.cap(c, alat.b ? L.spr(alat.b) : gambarB(alat.k), f.kx(alat.x + s / 2, alat.y + s / 2), L.kyT(alat.x + s / 2, alat.y + s / 2)); c.globalAlpha = 1; } };

/* ---------- kamera ---------- */
let terbang = null; function fokus(x, y, z) { terbang = { x: L.kx(x, y), y: L.ky(x, y), z: z || cam.z, t: 0, a: { x: cam.x, y: cam.y, z: cam.z } }; }
function fokusJika(x, y) { const [px, py] = L.keSkrin(x, y); if (px < 90 || py < 90 || px > innerWidth - 90 || py > innerHeight - 130) fokus(x, y); }

// ikut satu pedati dari sawah sampai pasar. Sentuh peta untuk berhenti
let ikut = null; const pilihPedati = () => { const L0 = S.k.filter(k => k.n && k.f != 'balik' && k.f != 'punggah'), sb = k => k.jl.some(i => M.T[i] == PETA.SUNGAI); return L0.find(k => (k.g == 'padi' || k.g == 'beras') && sb(k) && k.i < k.jl.length * .6) || null; };
function mulaIkut(id) { tutupP(); luncur = terbang = null; if (!S.laju) laju(1); ikut = { id: id || 0, t: 0 }; if (!id) { const k = pilihPedati(); if (k) ikut.id = k.id; else { toast('Menunggu pedati seterusnya dari sawah'); fokus(28, 33.5); } } }
function gerakIkut(dt) { if (!ikut) return; if (!ikut.id) { const k = pilihPedati(); if (k) { ikut.id = k.id; ikut.t = 0; } else if ((ikut.t += dt) > 90) ikut = null; return; } const p = L.posPedati(ikut.id); if (!p) { ikut = null; return; } terbang = null; const u = 1 - Math.exp(-dt * 4); cam.x += (L.kx(p.x, p.y) - cam.x) * u; cam.y += (L.ky(p.x, p.y) - cam.y) * u; cam.z += (Math.max(1, Math.min(1.5, cam.z)) - cam.z) * u * .5; L.kunciKam(); sentuh = performance.now(); }

/* ---------- sentuhan ---------- */
const jari = new Map(); let seret = null, cubit = null, henti = false, luncur = null;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); jari.set(e.pointerId, [e.clientX, e.clientY]); terbang = luncur = ikut = null; sentuh = performance.now();
  if (jari.size == 1) { henti = false; seret = { x: e.clientX, y: e.clientY, kx: cam.x, ky: cam.y, g: 0, t: performance.now(), v: [0, 0], lx: e.clientX, ly: e.clientY, lt: performance.now() }; if (alat && (alat.j == 'jalan' || alat.j == 'buang')) { const g = L.keGrid(e.clientX, e.clientY).map(Math.floor); alat.a = g; alat.h = g; garisan(g); } else if (alat && alat.x != null) { const [gx, gy] = gridA(e.clientX, e.clientY), s = B[alat.k].s; if (gx > alat.x - .6 && gy > alat.y - .6 && gx < alat.x + s + .6 && gy < alat.y + s + .6) seret.hantu = [gx - alat.x, gy - alat.y]; } }
  else if (jari.size == 2) { henti = true; if (alat) { alat.L = null; alat.a = null; if (alat.j == 'jalan') alat.c = null; segarA(); } seret = null; const [a, b] = [...jari.values()], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; cubit = { d: Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])), z: cam.z, w: L.keDunia(mx, my) }; ui.cubit = true; } });
cv.addEventListener('pointermove', e => { if (!jari.has(e.pointerId)) { return; } jari.set(e.pointerId, [e.clientX, e.clientY]); sentuh = performance.now();
  if (cubit && jari.size >= 2) { const [a, b] = [...jari.values()], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; cam.z = cubit.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / cubit.d; L.kunciKam(); cam.x = cubit.w[0] - (mx - innerWidth / 2) / cam.z; cam.y = cubit.w[1] - (my - innerHeight / 2) / cam.z; L.kunciKam(); return; }
  if (!seret || henti) return; const dx = e.clientX - seret.x, dy = e.clientY - seret.y; seret.g = Math.max(seret.g, Math.hypot(dx, dy));
  if (alat && alat.a) { const g = L.keGrid(e.clientX, e.clientY).map(Math.floor); if (g[0] != alat.h[0] || g[1] != alat.h[1]) { alat.h = g; garisan(g); } return; }
  if (seret.hantu) { if (seret.g > 6) { const [gx, gy] = gridA(e.clientX, e.clientY); setAlat(Math.round(gx - seret.hantu[0]), Math.round(gy - seret.hantu[1])); segarA(); } return; }
  if (seret.g > 8) { cam.x = seret.kx - dx / cam.z; cam.y = seret.ky - dy / cam.z; L.kunciKam(); const n = performance.now(), dt = n - seret.lt; if (dt > 0) { seret.v = [(e.clientX - seret.lx) / dt * .6 + seret.v[0] * .4, (e.clientY - seret.ly) / dt * .6 + seret.v[1] * .4]; seret.lx = e.clientX; seret.ly = e.clientY; seret.lt = n; } } });
function garisan(g) { if (alat.j == 'buang') { alat.L = (alat.L || []).filter(([x, y]) => x != g[0] || y != g[1]); const p = garis(alat.p || g, g); alat.p = g; for (const [x, y] of p) if (M.dalam(x, y) && AP().peta[M.idx(x, y)] && !alat.L.some(q => q[0] == x && q[1] == y)) alat.L.push([x, y]); } else { alat.L = garis(alat.a, g); alat.c = AP().semak(alat.L); } segarA(); }
function lepas(e, batal) { if (!jari.has(e.pointerId)) return; jari.delete(e.pointerId); sentuh = performance.now(); if (jari.size < 2 && cubit) { cubit = null; ui.cubit = false; } if (jari.size) return; const s = seret; seret = null; if (henti || batal) { if (alat) { alat.a = alat.p = alat.L = null; if (alat.j == 'jalan') alat.c = null; segarA(); } return; } if (!s) return;
  if (alat && alat.a) { const P = alat.L || []; if (alat.j == 'jalan') { const c = AP().bina(P); if (c.ok) { bunyi.bina(); const q = P[P.length - 1]; L.terapung(q[0] + .5, q[1] + .5, '-' + D.duit(c.kos), '#ffd1a8'); simpan(); } else { toast(c.sebab); bunyi.tolak(); } } else { let n = 0; for (const [x, y] of P) n += AP().buang(x, y); if (n) { bunyi.bina(); simpan(); } } alat.a = alat.p = alat.L = alat.c = null; segarA(); return; }
  if (s.hantu && s.g > 6) return; if (s.g > 8) { if (performance.now() - s.lt < 60 && Math.hypot(...s.v) > .25) luncur = s.v; return; }
  if (alat) { const [gx, gy] = gridA(e.clientX, e.clientY), z = B[alat.k].s; setAlat(Math.round(gx - z / 2), Math.round(gy - z / 2)); segarA(); bunyi.ketik(); return; }
  const p = L.pilihDi(e.clientX, e.clientY); bunyi.ketik(); if (!p) return tutupP(); p.kapal && M.daulat && S.plb ? (tabD = 'pelabuhan', bukaP('dagang')) : p.kapal ? bukaP('kapal') : bukaP('bangunan', p.b); }
cv.addEventListener('pointerup', e => lepas(e)); cv.addEventListener('pointercancel', e => lepas(e, true));
cv.addEventListener('wheel', e => { e.preventDefault(); const w = L.keDunia(e.clientX, e.clientY); cam.z *= Math.exp(-e.deltaY * .0015); L.kunciKam(); cam.x = w[0] - (e.clientX - innerWidth / 2) / cam.z; cam.y = w[1] - (e.clientY - innerHeight / 2) / cam.z; L.kunciKam(); sentuh = performance.now(); }, { passive: false });
for (const n of ['gesturestart', 'gesturechange', 'dblclick', 'contextmenu']) document.addEventListener(n, e => e.preventDefault(), { passive: false });
document.addEventListener('scroll', e => { const t = e.target == document ? document.scrollingElement : e.target; if (t == document.body || t == document.documentElement) t.scrollTop = t.scrollLeft = 0; }, true);
document.addEventListener('keydown', e => { if (e.key == 'Escape') alat ? tamat() : tutupP(); if (e.key == ' ' && e.target == document.body) { e.preventDefault(); laju(S.laju ? 0 : 1); } });

/* ---------- butang ---------- */
document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; bunyi.ketik();
  if (d.p) { const p = d.p == 'tahun' ? M.daulat ? 'dunia' : 'peta' : d.p; return panel == p ? tutupP() : bukaP(p); } if (d.p2) return bukaP(d.p2); if (b.id == 'bMenu') return menuUtama(); if (b.id == 'pX') return tutupP();
  if (d.l != null) return laju(+d.l); if (d.tab) { tab = d.tab; return segarP(true); } if (d.bina) return mulaLetak(d.bina); if (d.alat) return mulaAlat(d.alat);
  if (d.layar) { const k = S.plb && S.plb.kp.find(k => k.id == d.layar); if (k) { const p = L.posLayar(k); if (innerWidth < 700) tutupP(); fokus(p.x, p.y, Math.max(.9, cam.z)); } return; }
  if (d.dasar) { const [k, n] = d.dasar.split(':'), h = k == 'yuran' ? 120 : 30; draf[k] = Math.max(0, Math.min(h, draf[k] + +n)); return segarP(); }
  if (d.kontrak) { const o = M.pel.PORT[d.kontrak]; return tanya('Janji khas dengan ' + o.nama + '?', 'Selama setahun, kapal ' + o.nama + ' lebih kerap datang dan harga 10% lebih baik untuk kau. Kapal negeri lain kurang singgah, dan kau tak boleh buat janji lain.', 'Setuju', () => { const c = M.pel.kontrak(d.kontrak); if (!c.ok) return toast(c.sebab); bunyi.jaya(); acara(); segarP(); simpan(); }); }
  if (d.tabd) { tabD = d.tabd; return segarP(true); }
  if (d.punca) { const q = M.dgn(+d.punca), p = q && M.punca(q); if (!p) return segarP(true); if (p.kereta) return mulaIkut(p.kereta); if (p.buka) return bukaP(p.buka); if (p.jalan) { fokus(q.x + 1, q.y + 1, Math.max(cam.z, .8)); return mulaAlat('jalan'); } if (p.bina) return mulaLetak(p.bina); const z = M.dgn(p.lihat); if (z) { fokus(z.x + 1, z.y + 1, Math.max(cam.z, 1)); bukaP('bangunan', z); } return; }
  if (d.tempah) { const [g, n] = d.tempah.split(':'), p = S.dagang.pesan[g]; p.m = 'beli'; p.simpan = Math.max(p.simpan, Math.min(60, +n + 10)); tamat(); toast('Kapal seterusnya akan bawa ' + g + ' sampai stok ' + p.simpan); return simpan(); }
  if (d.utus) { const c = M.jawabUtusan(d.utus); if (!c.ok) { bunyi.tolak(); return toast(c.sebab); } bunyi.jaya(); acara(); kini = ''; segarP(true); hud(); return simpan(); }
  if (d.aksi) return d.aksi == 'ikut' ? mulaIkut() : bukaP(d.aksi);
  if (d.lihat) { const q = M.dgn(+d.lihat); if (q) { fokus(q.x + 1, q.y + 1, Math.max(cam.z, 1)); bukaP('bangunan', q); } return; }
  if (d.jawab != null) { if ($('dlg').open) $('dlg').close(); const k = C.jawab(+d.jawab); if (k && k.buat == 'bantu') { const c = M.kecemasan(); if (!c.ok) toast(c.sebab); } kini = ''; segarP(true); return simpan(); }
  if (d.pes) { const [g, m] = d.pes.split(':'), p = S.dagang.pesan[g]; p.m = p.m == m ? '' : m; segarP(); return simpan(); }
  if (d.had) { const [g, n] = d.had.split(':'), p = S.dagang.pesan[g]; p.simpan = Math.max(0, Math.min(100, p.simpan + +n)); return segarP(); }
  if (d.baiki) return d.baiki == 'jalan' ? mulaAlat('jalan') : mulaLetak(d.baiki); if (d.misi != null) return $('misi').classList.toggle('kecil'); if (d.tunjuk) return d.tunjuk == 'dagang' ? bukaP('dagang') : mulaLetak(d.tunjuk);
  const A = { rinci: () => { rinci = !rinci; segarP(); }, bukaPort: () => { tabD = 'pelabuhan'; bukaP('dagang'); }, batalDasar: () => { draf = null; segarP(); }, sahDasar: () => { const c = M.pel.setDasar(draf); if (!c.ok) return toast(c.sebab); draf = null; bunyi.jaya(); acara(); segarP(); hud(); simpan(); toast('Dasar baharu berkuat kuasa'); }, lancang: () => { const c = M.pel.binaLancang(); if (!c.ok) { bunyi.tolak(); return toast(c.sebab); } bunyi.bina(); segarP(); simpan(); }, atur: () => { tabD = 'pesanan'; bukaP('dagang'); }, bukaKapal: () => { tabD = 'kapal'; bukaP('dagang'); }, tempahBukit: () => { const c = M.tempahBukit(); if (!c.ok) return toast(c.sebab); bunyi.jaya(); acara(); segarP(true); simpan(); }, lihatBukit: () => { tutupP(); fokus(PETA.BUKIT.x, PETA.BUKIT.y, .8); }, jalanBukit: () => { keKaki(); mulaAlat('jalan'); }, sebab: () => { sebab = !sebab; segarP(); $('pI').scrollTop = sebab ? 0 : 1e6; }, batal: tamat, sah: sahkan, tukar: () => { alat.j = alat.j == 'jalan' ? 'buang' : 'jalan'; alat.c = null; segarA(); }, simpan: () => { simpan(); toast('Dah disimpan'); }, fokuskapal: () => { const p = L.posKapal(); p ? fokus(p.x, p.y, Math.max(.9, cam.z)) : toast('Kapal masih di luar teluk'); }, bantu: () => { const c = M.kecemasan(); toast(c.ok ? 'Sampan bantuan sedang datang' : c.sebab); segarP(); },
    reka: () => {
      if (!pilih || pilih.k !== 'rumah') return;
      const {indeks,jumlah} = L.reka(pilih);
      pilih.reka = (indeks + 1) % jumlah;
      ui.kotor = true;
      segarP(); simpan();
    },
    rehat: () => { pilih.rehat = !pilih.rehat; segarP(); }, pindah: () => mulaAlat('pindah', pilih), naik: () => { const q = pilih, c = M.naik(q); if (!c.ok) { bunyi.tolak(); return toast(c.sebab); } bunyi.jaya(); segarP(); simpan(); },
    roboh: () => tanya('Robohkan ' + (pilih.k == 'rumah' ? D.RUMAH[pilih.lv].nama : B[pilih.k].nama) + '?', 'Kau dapat balik ' + D.duit(B[pilih.k].kos / 2) + ' dan separuh bahan asas.' + (pilih.k == 'rumah' ? ' ' + pilih.p + ' penduduk akan pindah keluar.' : ''), 'Robohkan', () => { const q = pilih; tutupP(); M.roboh(q); bunyi.bina(); simpan(); }),
    semula: () => mulaBaru(), tutup: () => $('dlg').close() }; if (A[d.act]) A[d.act](); });
document.addEventListener('change', e => { const d = e.target.dataset; if(e.target.id==='kekerapan'){tet.kekerapan=e.target.value;tet.gelem=tet.kekerapan!=='senyap';rehatBual=0;tutupG();tulis(TET,JSON.stringify(tet));} if (d.tet) { tet[d.tet] = e.target.checked; tulis(TET, JSON.stringify(tet)); if (d.tet == 'jimat') L.jimat = tet.jimat; if (d.tet == 'gelem' && !tet.gelem) tutupG(); } if (d.larang != null && draf) { draf.larang = e.target.checked ? 1 : 0; segarP(); } if (d.waris != null && pilih) pilih.waris = e.target.checked; });
document.addEventListener('pointerdown', e => { if (e.target.id == 'mini') { const r = e.target.getBoundingClientRect(), R = PETA.RANTAU; terbang = { x: R.x0 + (e.clientX - r.left) / r.width * (R.x1 - R.x0), y: R.y0 + (e.clientY - r.top) / r.height * (R.y1 - R.y0), z: cam.z, t: 0, a: { x: cam.x, y: cam.y, z: cam.z } }; } });
let yaF = null; function tanya(t, m, y, f) { const d = $('dlg'); yaF = f; d.innerHTML = `<h2>${esc(t)}</h2><p>${esc(m)}</p><div class="btns"><button class="btn" data-act="tutup">Batal</button><button class="btn m" id="ya">${y}</button></div>`; d.showModal(); $('ya').onclick = () => { d.close(); yaF && yaF(); yaF = null; }; }
// Versi yang dimuat kekal sama walaupun worker baharu sudah mengambil alih.
const versiMain = '1.1.0', utama = $('utama');
let pertama = false, sibukVer = false;
$('versi').textContent = 'Versi ' + versiMain;
function menuUtama() {
  giliran=[]; tutupG();
  if (alat) tamat();
  tutupP();
  if (utama.open) utama.close();
  $('tajukGame').innerHTML = M.daulat ? 'DAULAT<small>Empayar Melaka</small>' : 'Prosperia';
  $('ringkas').textContent = D.ini.tempat + (M.daulat ? ', tahun ' + M.tahun() : '') + ' · ' + M.pop() + ' penduduk';
  $('lama').hidden = slot == 'daulat' && !adaLama(); $('lama').textContent = slot == 'daulat' ? 'Teluk Bayu lama (Prosperia)' : 'Kembali ke DAULAT';
  $('sambung').textContent = pertama ? 'Mula bermain' : 'Sambung permainan';
  $('baru').hidden = pertama || slot != 'daulat';
  utama.showModal();
}
$('sambung').onclick = () => {
  utama.close();
  if (pertama) { pertama = false; simpan(); aluan(); }
};
function mulaBaru() { tanya('Mulakan kempen baharu?', 'Muara Melaka yang sekarang akan diganti. Simpanan Prosperia lama tak disentuh.', 'Mula baharu', () => { tutupP(); if (utama.open) utama.close(); slot = 'daulat'; tulis(AKTIF, slot); M.baru('daulat'); S = M.S; pasangMod(); kamMula(); laju(1); simpan(); aluan(); }); }
$('baru').onclick = mulaBaru;
// tukar antara kempen DAULAT dan salinan Prosperia lama. Simpanan asal tak pernah ditulis
$('lama').onclick = () => { const dari = slot; simpan(); slot = slot == 'daulat' ? 'warisan' : 'daulat'; const h = muatSimpanan(); if (h == 'tiada') { slot = dari; muatSimpanan(); S = M.S; pasangMod(); return toast('Simpanan Prosperia lama tak dapat dibuka. Ia tetap disimpan.'); } tulis(AKTIF, slot); S = M.S; pertama = h == 'baru'; pasangMod(); laju(S.laju ?? 1); if (!pertama) simpan(); menuUtama(); if (h == 'salin') toast('Salinan Teluk Bayu dibuka. Simpanan asal kekal.'); };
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

function aluan() { const d = $('dlg'); d.innerHTML = M.daulat ? `<h2>Muara Melaka, sekitar 1400</h2><p>Tiga keluarga, satu pengkalan dan jambatan kayu ke tebing timur. Dari sini kau bina sebuah pelabuhan.</p><p style="margin-top:8px">Beri rakyat makan dulu, kemudian jual lebihan kepada kapal. Ikut kotak tugas di bawah, dan tekan tanda merah kalau ada yang tersekat.</p><p class="malap" style="margin-top:8px">Ini senario permainan yang diilhamkan sejarah.</p><div class="btns"><button class="btn u p" data-act="tutup">Mula membina</button></div>` : `<h2>Teluk Bayu</h2><p>Ini salinan permainan Prosperia kau. Semua cara lama masih sama: sawah, kilang, jeti dan rumah kedai.</p><div class="btns"><button class="btn u p" data-act="tutup">Sambung</button></div>`; d.showModal(); }
// tajuk, bar bawah dan warna ikut kempen
const NAV = { daulat: [['bina', 'ikon_bina', 'Bina'], ['dagang', 'ikon_dagang', 'Dagang'], ['istana', 'd_balai', 'Istana'], ['tentera', '', 'Tentera'], ['dunia', 'ikon_peta', 'Dunia']], prosperia: [['bina', 'ikon_bina', 'Bina'], ['hasil', 'ikon_padi', 'Hasil'], ['dagang', 'ikon_dagang', 'Dagang'], ['kapal', 'kapal_0', 'Kapal'], ['peta', 'ikon_peta', 'Peta']] };
const PERISAI = '<svg viewBox="0 0 44 36" aria-hidden="true"><path d="M22 3 35 7v10c0 8-5.500 13-13 16C14.500 30 9 25 9 17V7z" fill="#8a3324" stroke="#e3ac45" stroke-width="2"/><path d="m29 9-10 11m-3-1 5 5m-6-1-3 4" stroke="#f8e3ad" stroke-width="2.600" stroke-linecap="round" fill="none"/></svg>';
function pasangMod() { tutupG(); tutupP(); ui.kotor = true; mkey = ''; stc.clear(); document.body.classList.toggle('daulat', M.daulat); document.title = M.daulat ? 'DAULAT - Empayar Melaka' : 'Prosperia'; $('tajuk').textContent = D.ini.gelaran; $('bar').innerHTML = NAV[D.mod].map(([p, i, t]) => `<button data-p="${p}">${i ? ik(i) : PERISAI}${t}</button>`).join(''); semuaIkon($('bar')); $('bSembang').setAttribute('aria-label', D.ini.arkib); hud(); }
function laju(n) { S.laju = n; document.querySelectorAll('#laju button').forEach(b => b.classList.toggle('on', +b.dataset.l == n)); }

/* ---------- HUD ---------- */
let mkey = ''; const set = (id, v) => { const e = $(id); if (e.textContent !== v) e.textContent = v; };
const ringkasN = n => n >= 99950 ? (n / 1000).toFixed(0) + 'k' : rm(n);
function hud() { set('hWang', ringkasN(S.wang)); set('hPop', rm(M.pop())); const mk = M.makanan(), h = S.hati ?? 60; set('hMakan', rm(mk)); $('hMakan').className = mk < Math.max(4, M.pop() * .12) ? 'kurang' : ''; set('hStabil', h + '%'); $('hStabil').className = h < 40 ? 'kurang' : ''; set('lTahun', M.daulat ? 'Tahun' : 'Hari'); set('hTahun', '' + M.tahun()); set('hTahap', D.ini.tempat + ', ' + D.TAHAP[S.tahap].nama); document.querySelector('.bar [data-p=istana]')?.classList.toggle('ada', !!S.utusan && S.utusan.f == 'tunggu');
  stc.clear(); for (const b of S.b) if (B[b.k].kitar || B[b.k].kerja || b.k == 'rumah') { const q = M.status(b)[0]; if (!(b.waris && q == 'emas')) stc.set(b.id, q); }
  const m = M.MISI[S.misi], k = m ? 'm' + S.misi : 'tamat'; if (k != mkey) { mkey = k; $('misi').classList.remove('kecil'); $('misi').innerHTML = m ? `<button data-misi><b>${m.t}</b><p>${m.d}</p></button>${m.a ? `<button class="aksi" data-aksi="${m.a}">${{ ikut: 'Ikut pedati', dunia: 'Lihat syarat', istana: 'Buka Istana', dasar: 'Lihat dasar', dagang: 'Buka Dagang' }[m.a]}</button>` : m.k ? `<button class="aksi" data-tunjuk="${m.k}">${m.k == 'dagang' ? 'Buka Dagang' : 'Bina ' + B[m.k].nama}</button>` : ''}` : ''; } segarP(); }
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
const maklumLalu=new Map();
// kunci: notis yang sama digabung dalam arkib dan tak dipaparkan semula dalam 4 minit
function maklum(tajuk,x,b,{kunci,aksi}={}){
  const log=C.kini().log, sama=kunci && log.slice(-40).find(g=>g.k===kunci && S.t-g.t<900);
  if(sama){sama.kali=(sama.kali||1)+1;sama.x=x;sama.t=S.t;}
  else {const g={w:'jalan',nama:tajuk,x,t:S.t};if(kunci)g.k=kunci;log.push(g);if(log.length>C.HADLOG)log.shift();}
  if(kunci){const t=performance.now();if(t-(maklumLalu.get(kunci)??-1e9)<240000)return;maklumLalu.set(kunci,t);}
  if(!tet.gelem) return toast(x);
  giliran.push({tajuk,x,b,aksi,jenis:'berita',luput:performance.now()+30000});
  if(giliran.length>3) giliran.shift();
}
function isiG(){
  const a=gel, w=a.w && C.WATAK[a.w];
  const tajuk=a.tajuk || w?.nama || D.ini.tempat;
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
  if(M.daulat){const P=SEMBANG_DAULAT.JALAN.filter(t=>t[0]!==topikLalu&&(!t[2]||t[2]())),t=P[Math.floor(Math.random()*P.length)];topikLalu=t[0];return t;}
  const topik=[
    ['Pasar dah buka ke?', 'Dah. Jom singgah sebelum balik.'],
    ['Kau nak ke mana lepas ni?', 'Nak tengok sampan dekat jeti.'],
    ['Petang ni nak lepak tepi sungai?', 'Boleh. Jumpa lepas kerja!']
  ];
  if(M.jumlah('ikan')+M.jumlah('beras')<5) topik.push(['Bekalan makanan tinggal sikit.', 'Harap sampan bantuan cepat sampai.']);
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
  gel.tajuk=(M.daulat?SEMBANG_DAULAT.PANGGIL:panggilan)[p.o.nama]||'Penduduk'; gel.x=gel.ayat[gel.sisi];
  const s=C.kini(); s.log.push({w:'jalan',nama:gel.tajuk,x:gel.x,t:S.t});
  if(s.log.length>C.HADLOG)s.log.shift();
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
  d.innerHTML='<h2>'+(a.w?muka(a.w,a.m):'')+esc(a.tajuk||C.WATAK[a.w]?.nama||D.ini.tempat)+'</h2><p>'+esc(a.x)+'</p>'+
    (pilih?pilih.map((x,i)=>'<button class="btn balas" data-jawab="'+i+'">'+esc(x)+'</button>').join(''):'')+
    '<div class="btns">'+(a.aksi?'<button class="btn u p" id="aksiBual">'+a.aksi.t+'</button>':'')+(b?'<button class="btn p" id="pergiBual">Lihat lokasi</button>':'')+'<button class="btn p" data-act="tutup">Tutup</button></div>';
  if(a.aksi)$('aksiBual').onclick=()=>{d.close();a.aksi.f();};
  if(b)$('pergiBual').onclick=()=>{d.close();const r=B[b.k].s/2;fokus(b.x+r,b.y+r);};
  d.showModal();
};
function acara() { for (const a of M.ambilAcara()) { C.acara(a); if (a.n == 'niaga') { const j = M.cari('jeti'); if (j) L.terapung(j.x + 1.5, j.y + 1.5, (a.untung >= 0 ? '+' : '-') + D.duit(Math.abs(a.untung)), a.untung >= 0 ? '#ffe08a' : '#ffb59e'); if (a.untung > 0) bunyi.duit(); } else if (a.n == 'kapal') { if (!M.daulat) bunyi.loceng(); } else if (a.n == 'misi') { bunyi.jaya(); maklum('Misi selesai', a.m.t + ' · +' + D.duit(a.m.h)); simpan(); } else if (a.n == 'naik') { L.terapung(a.x + 1, a.y + 1, D.RUMAH[a.lv].nama); ui.kotor = true; } else if (a.n == 'bantuan') maklum('Pengkalan','Sampan bantuan sampai dengan 20 beras', M.cari('jeti'));
  else if (a.n == 'tiba' && a.nama) { bunyi.loceng(); maklum('Kapal berlabuh', a.nama + ' dari ' + a.p + ' mula memunggah.', M.cari('jeti'), { kunci: 'tiba', aksi: { t: 'Lihat pelabuhan', f: () => { tabD = 'pelabuhan'; bukaP('dagang'); } } }); }
  else if (a.n == 'rajuk') maklum('Kapal merajuk', a.nama + ' dari ' + a.p + ' pergi kerana terlalu lama menunggu.', null, { kunci: 'rajuk', aksi: { t: 'Lihat pelabuhan', f: () => { tabD = 'pelabuhan'; bukaP('dagang'); } } });
  else if (a.n == 'kejutan') { bunyi.loceng(); maklum(a.t, a.x, null, { aksi: { t: 'Lihat pasaran', f: () => { tabD = 'pasaran'; bukaP('dagang'); } } }); }
  else if (a.n == 'pulih') maklum('Pasaran pulih', a.t + ' dah berakhir. Harga beransur biasa.');
  else if (a.n == 'dasar') maklum('Dasar pelabuhan', 'Duti masuk ' + a.dutiM + '%, duti keluar ' + a.dutiK + '%, yuran labuh ' + a.yuran + (a.larang ? ', kapal dilarang beli makanan.' : '.'));
  else if (a.n == 'kontrak') maklum('Janji khas', 'Perjanjian setahun dengan ' + a.nama + '.'); else if (a.n == 'kontrakTamat') maklum('Janji khas tamat', 'Perjanjian dengan ' + a.nama + ' dah habis tempoh.');
  else if (a.n == 'lancang') { bunyi.jaya(); maklum('Limbungan', 'Lancang ke-' + a.n2 + ' mula meronda kuala.'); }
  else if (a.n == 'tiba') { bunyi.loceng(); const jual = Object.values(S.dagang.pesan).some(p => p.m); maklum('Kapal berlabuh', D.RAKAN.kapal + (jual ? ' sedang memunggah di pengkalan.' : ' menunggu di pengkalan. Belum ada barang ditetapkan untuk dijual.'), M.cari('jeti'), { kunci: 'tiba', aksi: { t: 'Atur dagangan', f: () => { tabD = 'pesanan'; bukaP('dagang'); } } }); }
  else if (a.n == 'amaran') { bunyi.tolak(); maklum('Makanan hampir habis', 'Tinggal ' + a.stok + ' makanan, cukup kira-kira ' + Math.max(0, Math.floor(a.minit)) + ' minit.', M.cari('pasar') || null, { kunci: 'makan', aksi: { t: 'Lihat bekalan', f: () => bukaP('hasil') } }); }
  else if (a.n == 'seberang') maklum('Jambatan muara', 'Muatan ' + G[a.g].nama.toLowerCase() + ' pertama dah selamat menyeberang.');
  else if (a.n == 'bukit') { maklum('Bukit Diraja', 'Puncak bukit disimpan untuk istana.'); ui.kotor = true; }
  else if (a.n == 'utusan') { bunyi.loceng(); maklum(D.ini.UTUSAN.nama, 'Utusan menunggu jawapan kau di balai.', M.cari('balai'), { aksi: { t: 'Terima utusan', f: () => bukaP('istana') } }); simpan(); }
  else if (a.n == 'jawabUtusan') maklum('Keputusan istana', a.pilih == 'jual' ? 'Jual ' + -a.beras + ' beras kepada ' + D.ini.UTUSAN.nama + '. Khazanah +' + D.duit(a.wang) + '.' : 'Simpan beras untuk rakyat. ' + D.ini.UTUSAN.nama + ' pulang dengan tangan kosong.'); else if (a.n == 'tahap') { ui.kotor = true; bunyi.jaya(); const t = D.TAHAP[S.tahap]; maklum(D.ini.tempat+' kini '+t.nama,t.d); simpan(); } } }

/* ---------- gelung ---------- */
let akhir = 0, lukisT = 0, hudT = 0, simpanT = 0, rafId = 0; const ukur = { n: 0, ms: 0 };
function gelung(t) { rafId = requestAnimationFrame(gelung); const dt = Math.min(.1, (t - akhir) / 1000); akhir = t; const laj = $('dlg').open || utama.open ? 0 : S.laju; if (laj) M.maju(dt * laj);
  if (terbang) { terbang.t = Math.min(1, terbang.t + dt * 2.4); const u = 1 - Math.pow(1 - terbang.t, 3), a = terbang.a; cam.x = a.x + (terbang.x - a.x) * u; cam.y = a.y + (terbang.y - a.y) * u; cam.z = a.z + (terbang.z - a.z) * u; L.kunciKam(); sentuh = t; if (terbang.t >= 1) terbang = null; }
  gerakIkut(dt);
  if (luncur) { cam.x -= luncur[0] * dt * 1000 / cam.z; cam.y -= luncur[1] * dt * 1000 / cam.z; L.kunciKam(); const f = Math.exp(-dt * 5); luncur = [luncur[0] * f, luncur[1] * f]; sentuh = t; if (Math.hypot(...luncur) < .02) luncur = null; }
  if (t - hudT > 250) { const u = Math.min(.5, (t - hudT) / 1000); hudT = t; acara(); hud(); if (laj) bualan(u); } if (t - simpanT > 10000) { simpanT = t; simpan(); }
  const aktif = t - sentuh < 160 || jari.size, jeda = aktif ? 0 : tet.jimat ? 95 : 31; if (t - lukisT < jeda) return; const d = Math.min(.12, (t - lukisT) / 1000); lukisT = t; const q = performance.now(); L.hidup(laj ? d * Math.min(2, laj) : d * .5, laj > 0); L.lukis(ui); letakG(); ukur.n++; ukur.ms += performance.now() - q; }
const mulaG = () => { if (!rafId) { akhir = lukisT = performance.now(); rafId = requestAnimationFrame(gelung); } }, hentiG = () => { cancelAnimationFrame(rafId); rafId = 0; };
document.addEventListener('visibilitychange', () => { if (!S) return; if (document.hidden) { simpan(); hentiG(); if (AC) AC.suspend(); } else mulaG(); });
addEventListener('pagehide', simpan); addEventListener('resize', () => { if (S) { L.saiz(); sentuh = performance.now(); } });

(async () => {
  try { Object.assign(tet, JSON.parse(baca(TET) || baca('prosperia_tetapan')) || {}); } catch (e) { }
  try { mini.g = new Image(); mini.g.src = 'gambar/mini.webp?v=3'; await L.mula(cv, p => $('muatBar').style.width = p * 100 + '%'); }
  catch (e) { $('muat').innerHTML = '<h1>DAULAT</h1><p>Gambar tak dapat dimuat. Semak internet, lepas tu buka semula.</p>'; return; }
  if (baca(AKTIF) == 'warisan') slot = 'warisan'; let r = muatSimpanan(); if (r == 'tiada') { slot = 'daulat'; r = muatSimpanan(); } S = M.S; pasangMod(); if (tet.jimat) L.jimat = true; L.saiz(); laju(S.laju ?? 1); semuaIkon(document); hud(); $('muat').classList.add('siap'); setTimeout(() => $('muat').remove(), 600); mulaG();
  pertama = r == 'baru'; menuUtama(); if (r == 'sandaran') toast('Simpanan terakhir rosak, sandaran dibuka'); else if (r == 'rosak') toast('Simpanan lama tak dapat dibuka. Salinannya masih disimpan.');
  if ('serviceWorker' in navigator && window.isSecureContext) daftar().catch(() => {});
})();
window.__p = { get slot() { return slot; }, get ikut() { return ikut; }, maklum, get log() { return C.kini().log; }, C, M, L, ui, ukur, get S() { return S; }, set S(v) { S = v; }, simpan, muatSimpanan, buka: s => { const o = M.muat(s); S = M.S; slot = M.daulat ? 'daulat' : 'warisan'; pasangMod(); return o; }, get alat() { return alat; }, bukaP, mulaLetak };
})();
