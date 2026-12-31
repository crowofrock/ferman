// Gerçek kayıtlar. liste.json: { ad: { f: ['x.mp3'], d: 1 (döngü) } }. Kayıt yoksa ses.js kendi ürettiği sesi çalar.
let C, cikis, yanki, L = {}, kulak = { x: 0, w: 1400 }, kis = 1; const TAMPON = {}, son = {}, zemin = {}, araN = {};
const yol = f => new URL('./ses/' + f, import.meta.url);
const listeS = fetch(yol('liste.json')).then(r => r.ok ? r.json() : {}).then(l => { L = l; }).catch(() => {});
const yukle = f => TAMPON[f] ||= { p: fetch(yol(f)).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(a => C.decodeAudioData(a)).then(b => { TAMPON[f].b = b; }).catch(() => { TAMPON[f].yok = 1; }) };
const yan = x => x === undefined ? 0 : Math.max(-.7, Math.min(.7, (x - kulak.x) / kulak.w * 1.3)), uzak = x => x === undefined ? 1 : 1 / (1 + Math.pow(Math.max(0, Math.abs(x - kulak.x) - kulak.w * .3) / 500, 2));
export const kur = (c, a, y) => { C = c; cikis = a; yanki = y; }, var_ = ad => !!L[ad], dinleyici = (x, w) => { kulak.x = x; kulak.w = w; };
// bölüm başlarken gereken kayıtlar önceden açılır
export const hazirla = l => { if (C) listeS.then(() => l.forEach(ad => L[ad]?.f.forEach(yukle))); };
// tek ses: aynı kayıt art arda çalmaz, hızı hafifçe değişir
export function cal(ad, g = .3, o = {}) { const k = L[ad]; if (!k || !C || C.state !== 'running') return false; const h = k.f.filter(f => { const t = yukle(f); return t.b && (k.f.length < 2 || f !== son[ad]); }); if (!h.length) return false;
  const f = h[Math.floor(Math.random() * h.length)], t = C.currentTime + (o.bekle || 0); son[ad] = f; const s = C.createBufferSource(), e = C.createGain(), p = C.createStereoPanner(); s.buffer = TAMPON[f].b; s.playbackRate.value = (o.hiz || 1) * (.96 + Math.random() * .08); e.gain.value = g * uzak(o.x) * (.88 + Math.random() * .12); p.pan.value = yan(o.x);
  let u = s; if (o.bogu) { const q = C.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = o.bogu; s.connect(q); u = q; } u.connect(e).connect(p).connect(cikis); if (o.yanki) { const y = C.createGain(); y.gain.value = o.yanki; p.connect(y).connect(yanki); } s.start(t); return true; }
// zemin: iki kopya uç uca, birbirinin içinde eriyerek döner; ek yeri duyulmaz
const GEC = 1.6;
function dongu(z, b) { const n = C.currentTime; if (z.sonraki && n < z.sonraki - .3) return; const t = Math.max(n + .02, z.sonraki || 0), s = C.createBufferSource(), e = C.createGain(), d = b.duration, bas = z.sonraki ? 0 : Math.random() * Math.max(0, d - GEC * 3), sur = d - bas; s.buffer = b; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(1, t + GEC); e.gain.setValueAtTime(1, t + sur - GEC); e.gain.linearRampToValueAtTime(0, t + sur); s.connect(e).connect(z.g); s.start(t, bas); z.kay = [...(z.kay || []).slice(-1), s]; z.sonraki = t + sur - GEC; }
// hedef: { ad: düzey }. En yüksek üç ses kalır; konuşma sürerken kısılır
export function zeminler(hedef, konusma) { if (!C || C.state !== 'running') return; const t = C.currentTime; kis += ((konusma ? .55 : 1) - kis) * .05; const secili = Object.entries(hedef).filter(([a, v]) => v > .004 && L[a]).sort((a, b) => b[1] - a[1]).slice(0, 3); const H = Object.fromEntries(secili);
  for (const ad of new Set([...Object.keys(zemin), ...Object.keys(H)])) { const z = zemin[ad] ||= (() => { const g = C.createGain(); g.gain.value = 0; g.connect(cikis); return { g, d: 0 }; })(), v = (H[ad] || 0) * kis; if (H[ad]) { const q = yukle(L[ad].f[0]); if (q.b) dongu(z, q.b); z.bos = 0; } else if ((z.bos = z.bos || t) && t - z.bos > 6) { z.kay?.forEach(s => { try { s.stop(); } catch {} }); z.g.disconnect(); delete zemin[ad]; continue; } if (Math.abs(v - z.d) > .002) { z.d = v; z.g.gain.setTargetAtTime(v, t, .9); } } }
// arada bir duyulan ses
export function arada(ad, az, cok, g, o) { if (!L[ad] || !C) return; const t = C.currentTime; araN[ad] ??= t + az * Math.random(); if (t < araN[ad]) return; araN[ad] = t + az + Math.random() * (cok - az); cal(ad, g, o); }
export const durum = () => ({ zemin: Object.fromEntries(Object.entries(zemin).map(([a, z]) => [a, +z.d.toFixed(3)])), acik: Object.values(TAMPON).filter(q => q.b).length, yok: Object.entries(TAMPON).filter(([, q]) => q.yok).map(q => q[0]) });
/* ---- hangi bölümde ne duyulur ---- */
const tabii = (o, D) => ({ ocak: .34 * (o.ates || 0), dere: Math.min(.4, .32 * (o.su || 0) * (1 + .6 * (o.kabar || 0))), circir: .13 * (o.gece || 0), kuslar: .12 * (1 - (o.gece || 0)), suru: o.suru ? .13 : 0, ruzgar: Math.min(.4, .5 * (o.esinti || 0)) });
const BOLUM = {
  ocak0: o => ({ ocak: .3 * (o.ates || .4), firtina: .06 }), dam0: (o, D) => ({ ruzgar: .16, ocak: .3 * (o.ates || 0) }),
  ates0: o => ({ ocak: .42 * (o.ates || 0), ruzgar: .08, dere: .3 * (o.su || 0) }), meydan0: () => ({ yagmur: .22, kalabalik: .16 }), ahir0: () => ({ ruzgar: .17, kagni: .05 }),
  at0: (o, D) => ({ kalabalik: D.adim === 'ip' ? 0 : .15, ruzgar: .08 }),
  kis0: (o, D) => D.adim === 'sabah' ? {} : ({ firtina: D.adim === 'kar' || D.adim === 'koy' ? .2 : .32, ocak: .26 * (o.ates || 0), cul: D.adim === 'cul' ? .3 : 0 }),
  gece0: () => ({ ruzgar: .14 }), kacis0: (o, D) => ({ ruzgar: .24, nefes: D.adim === 'tasi' ? .13 : 0 }),
  // kış bölümleri: böcek ve kuş yok; dışarıda rüzgâr, içeride ocak ve duvarın ardındaki fırtına
  ...Object.fromEntries(['dulda9', 'vergi9', 'kac9', 'kar9', 'gecit9'].map(b => [b, o => ({ ruzgar: .15 + Math.min(.2, .3 * (o.esinti || 0)), ocak: .36 * (o.ates || 0), suru: o.suru ? .09 : 0 })])),
  ...Object.fromEntries(['dam9', 'aksam10', 'gece10', 'sabah10'].map(b => [b, o => ({ ocak: .36 * (o.ates || 0), firtina: .15 })])),
  tipi10: o => ({ firtina: .3, ruzgar: .22, ocak: .2 * (o.ates || 0) }), kapi10: o => ({ ruzgar: .14, ocak: .3 * (o.ates || 0) }),
  ...Object.fromEntries(['tezgah12', 'doku12'].map(b => [b, o => ({ ocak: .3 * (o.ates || .3), ruzgar: .04 })])),
  gecit: (o, D) => { const k = D.b.halilOldu ? .3 : 1; return { circir: .1 * k, ruzgar: (.07 + .4 * (o.esinti || 0)) * k, dere: .4 * (o.su || 0) * k }; },
};
export const zeminSec = (o, D) => D ? (BOLUM[D.bolum] || tabii)(o, D) : { kuslar: .07 };
// ayak neye basıyor
export const yer = D => ({ kis0: 'toprak', dam0: 'toprak', ocak0: 'toprak', gece0: 'kar', kacis0: 'kar', gecit: 'cakil', meydan0: 'camur', at0: 'toprak', ahir0: 'toprak', kar9: 'kar', kac9: 'kar', tipi10: 'kar', kapi10: 'kar' })[D.bolum] || 'ot';
