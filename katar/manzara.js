import { rng, vn, fbm, cl, ss, mix, hex, kar, css, oyna, tuval, yumusak, darbe, cali, yaprak, arazi } from './firca.js';
export const H = 1080, B = 700, YOL = 6200;
// resim kendi ucuna bağlansın diye sırt çizgisi başta ve sonda birleşir
export const DON = { W: 0 };
const don = (f, W = DON.W) => x => { x = ((x % W) + W) % W; return x < B ? mix(f(x + W), f(x), ss(0, B, x)) : f(x); };
const P = (...a) => a.map(hex);
// taş: yuvarlanmış kütle, ışığa göre vurulan darbeler, dibinde ot
export function kaya(g, x, y, R, r, ot, o = {}) {
  const pal = P(...(o.pal || ['#4f5878', '#767a96', '#a79fa8', '#d8c8b8', '#f0dfc8'])), n = 9, K = [], yk = o.yuk || .85; for (let i = 0; i <= n; i++) { const a = Math.PI * (1 + i / n); K.push([x + Math.cos(a) * R * (1.05 + (r() - .5) * .3), y + Math.sin(a) * R * yk * (.85 + (r() - .5) * .36)]); } K.push([x + R * .8, y + R * .12], [x - R * .8, y + R * .12]);
  g.save(); yumusak(g, K); g.clip(); g.fillStyle = css(pal[1]); g.fillRect(x - R * 2, y - R * 2.5, R * 4, R * 3); const b = Math.max(5, R * .5), m = o.sik || 70; const t0 = r() * 9; for (let i = 0; i < m; i++) { const px = x + (r() * 2 - 1) * R * 1.1, py = y - r() * R * yk * 1.05, u = (px - x) / R * .5 + (y - py) / R * .62 + (vn(px / R * 2.2 + t0, py / R * 2.2) - .5) * .9; const q = u < .12 ? pal[0] : u < .36 ? pal[1] : u < .6 ? pal[2] : u < .84 ? pal[3] : pal[4]; darbe(g, px, py, b * (.6 + r() * .8), b * (.22 + r() * .2), -.7 + (vn(px / R * 2 + 4, 1) - .5) * 2, oyna(q, r, 6), r, { a: .85, kuru: .6 }); }
  for (let i = 0; i < 3; i++) { const px = x + (r() - .5) * R; C1(g, [[px, y - R * yk * (.6 + r() * .2)], [px + (r() - .5) * R * .3, y - R * .4], [px + (r() - .5) * R * .5, y - R * .1]], 'rgba(52,50,82,.4)', Math.max(1, R * .03)); } g.restore();
  if (ot) { darbe(g, x, y + 2, R * 2.2, R * .16, 0, ot, r, { a: .7 }); for (let i = 0; i < 6; i++) darbe(g, x + (r() * 2 - 1) * R, y - 2, 7 + R * .2, 2.6, -1.57 + (r() - .5) * .8, ot, r, { kuru: .3 }); } }
const C1 = (g, P0, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; yumusak(g, P0, false); g.stroke(); };
const egim = f => (x, y, d) => Math.atan2(f(x + 30) - f(x - 30), 60) * cl(1 - d / 500);

/* ---- bulutlar: yalnız ışık değeri boyanır, rengi saat verir ---- */
export function bulut(W) { // küme bulut: düz ve soğuk taban, kabaran tepeler, ışık sağ üstten
  const [c, g] = tuval(W, H), r = rng(5), gri = l => { const k = cl(l) * 255; return [k, k, k]; };
  const kume = (cx, cy, Lk, y) => { const lob = [], n = Math.round(Lk / 27); for (let i = 0; i < n; i++) { const t = (i + r()) / n * 2 - 1, k = Math.pow(1 - t * t, .8) * (.55 + .45 * vn(cx + t * 3.1, 7)), R = (26 + 72 * k * (.5 + r() * .75)) * (Lk > 700 ? 1.25 : .8); lob.push([cx + t * Lk / 2, cy - k * y * (.15 + r() * .8), R]); } lob.sort((p, q) => p[1] - q[1]);
    for (let i = 0; i < Lk / 9; i++) { const t = r() * 2 - 1, k = 1 - t * t; darbe(g, cx + t * Lk * .53, cy - 4 + (r() - .5) * 20, 60 + r() * 120 * k, 12 + r() * 14, (r() - .5) * .08, gri(.16 + r() * .16), r, { a: .8, kuru: .8, egri: .1 }); }
    for (const [x, yy, R] of lob) { const m = Math.round(26 + R * .75); for (let i = 0; i < m; i++) { const a = r() * 6.283, q = Math.pow(r(), .5), px = x + Math.cos(a) * R * q * 1.18, py = Math.min(cy + 6, yy + Math.sin(a) * R * q * .86), isi = .5 + .5 * (Math.cos(a + .85) * q), al = ss(cy + 14, cy - y * .75, py); darbe(g, px, py, R * (.45 + r() * .5), R * (.16 + r() * .17), a + 1.57 + (r() - .5) * .5, gri(.2 + isi * .5 + al * .26 + (r() - .5) * .1), r, { a: .82, kuru: .6, egri: .45 }); }
      for (let i = 0; i < 7; i++) { const a = -.85 + (r() - .5) * 1.5; darbe(g, x + Math.cos(a) * R * .72, Math.min(cy, yy + Math.sin(a) * R * .62), R * (.3 + r() * .4), R * .13, a + 1.57, gri(.92 + r() * .08), r, { a: .9, kuru: .7, egri: .5 }); } }
    for (let i = 0; i < Lk / 40; i++) { const u = r() < .5 ? -1 : 1; darbe(g, cx + u * Lk * (.48 + r() * .16), cy - r() * y * .35, 40 + r() * 80, 7 + r() * 8, (r() - .5) * .3, gri(.45 + r() * .3), r, { a: .45, kuru: 1 }); } };
  for (const [x, y, l, h] of [[.09, 372, 760, 190], [.29, 292, 1080, 262], [.455, 452, 560, 84], [.60, 345, 860, 230], [.77, 175, 560, 96], [.88, 432, 900, 190], [.99, 250, 460, 70], [.36, 498, 420, 46], [.69, 490, 380, 44]]) for (const o of [-W, 0, W]) { const cx = x * W + o; if (cx > -700 && cx < W + 700) kume(cx, y, l, h); }
  return c;
}
export function tul(W) { // yüksekte, rüzgârın taradığı ince bulut
  const [c, g] = tuval(W, H), r = rng(15); for (let k = 0; k < 16; k++) { const x0 = r() * W, y0 = 40 + r() * 330, l = 380 + r() * 620, n = 26 + r() * 34, e = -.1 - r() * .16; for (let i = 0; i < n; i++) { const t = r(), x = x0 + t * l, y = y0 + e * t * l + (r() - .5) * 46 * Math.sin(t * 3.14) + Math.sin(t * 5 + k) * 9; for (const o of [0, -W]) darbe(g, x + o, y, 90 + r() * 170, 3 + r() * 10, e + (r() - .5) * .16 + (t - .5) * .22, [200 + r() * 55, 200, 200], r, { a: .12 + r() * .26, kuru: 1, egri: .35 }); } } return c;
}
// dağ yüzü: sırtlar aşağı doğru açılır; ışığı eğim belirler
const sirt = (x, d, k, t = 0) => { const u = x * k + (fbm(d * .006 + t, x * .0021, 3) - .5) * 1.5; return 1 - Math.abs(2 * fbm(u, d * .0032 + t, 4) - 1) * 1.9 + .55 * (1 - Math.abs(2 * vn(u * 2.7 + 9, d * .009 + t) - 1)); };
export function buyukDag(W) { // ana dağ: karlı doruk, ışıklı ve gölgeli sırtlar
  const [c, g] = tuval(W, H), r = rng(11);
  const tp = [[0, 560], [.07, 512], [.13, 470], [.2, 405], [.25, 428], [.29, 335], [.33, 290], [.372, 214], [.392, 222], [.43, 282], [.47, 300], [.5, 352], [.55, 306], [.585, 342], [.62, 395], [.7, 432], [.74, 470], [.8, 452], [.86, 405], [.89, 436], [.93, 470], [1, 520]];
  const ust = don(x => { const u = x / W; let i = 0; while (i < tp.length - 2 && u > tp[i + 1][0]) i++; const [a, b] = [tp[i], tp[i + 1]], t = cl((u - a[0]) / (b[0] - a[0])); return mix(a[1], b[1], t) + (fbm(x * .013, 3, 5) - .5) * 58 + (vn(x * .06) - .5) * 9; });
  const [ka, kb, ia, ib, ic2, ga, gb, gk, ss1] = P('#fff5ea', '#fbe0d0', '#e9bd9f', '#d3a08b', '#b98f86', '#7f8fb8', '#647ba4', '#aebada', '#c3d0d6');
  // her doruğun bir ana sırtı var; sağ yüzü ışıkta, sol yüzü gölgede. Yan sırtlar aşağı doğru açılır.
  const TP = [[-.02, 0], [.2, 1], [.29, 2], [.378, 3], [.47, 4], [.55, 5], [.7, 6], [.86, 7], [.93, 8], [.98, 9]].map(([u, i]) => [u * W, i, ust(u * W)]);
  const yuz = (x, y, d) => { let en = null, m = 1e9; for (const t of TP) { const q = Math.abs(x - t[0]) - (y - t[2]) * .35; if (q < m) { m = q; en = t; } } const dy = Math.max(0, y - en[2]), xr = en[0] + (fbm(dy * .011, en[1] * 7.3, 3) - .5) * 190 * ss(0, 120, dy) + dy * .10, u = x - xr, yan = ss(-16, 16, u), w = 46 + dy * .46, ad = u / w + (fbm(x * .006, dy * .009 + en[1], 3) - .5) * 1.5, f = ad - Math.floor(ad), kh = vn(Math.floor(ad) * 3.7 + en[1], 2); // yan sırt: keskin tepe, geniş yüz
    const dalga = f < .3 + kh * .22 ? ss(0, .1, f) : 1 - ss(.3 + kh * .22, .42 + kh * .22, f); const guc = ss(30, 120, Math.abs(u)); return cl(mix(.2, .84, yan) + (yan > .5 ? -.62 * dalga * guc : .60 * dalga * guc * (.45 + .55 * kh)) + (fbm(x * .02, y * .02, 2) - .5) * .34); };
  const renk = (x, y, d) => { const xx = x < B * .1 ? x + W : x, is = yuz(xx % W, y, d), el = ss(.38, .6, is), kl = 1 - ss(-60, 95, y - 402 + (fbm(xx * .011, y * .009, 3) - .5) * 230 + (is > .5 ? 34 : -14)); const kaya = kar(kar(gb, ga, vn(x * .011, y * .012)), kar(ic2, vn(x * .01, y * .015) > .45 ? ia : ib, ss(.45, .72, is)), el), karl = kar(kar(ga, gk, .72), vn(x * .008, y * .01) > .42 ? ka : kb, el); return kar(kar(kaya, karl, cl(kl * 1.15)), ss1, ss(120, 440, d) * .9); };
  arazi(g, W, H, ust, renk, r, { boy: 66, en: 17, alt: 860, yon: (x, y, d) => yuz(x, y, d) > .5 ? 1.0 : 2.0, kat: 1.5, sert: .5 });
  return c;
}
function sirtDag(W, tohum, y0, gen, pal, o = {}) { // tepeler: eğimden gelen yumuşak ışık, dere yataklarında koyuluk
  const [c, g] = tuval(W, H), r = rng(tohum), ust = don(x => y0 + (fbm(x * (o.f || .0019) + tohum, 1, 3) - .5) * gen + (vn(x * .02, tohum) - .5) * 6), [i1, i2, g1, g2, sis] = P(...pal), ys = (x, d) => fbm(x * .0036 + tohum, d * .0085 + (fbm(x * .0021, d * .004 + tohum, 2) - .5) * 1.4, 3);
  arazi(g, W, H, ust, (x, y, d) => { const e = (ys(x + 22, d + 6) - ys(x - 22, d - 6)) * 3.1, k = cl(.55 - e + (vn(x * .011 + 5, d * .04) - .5) * .3), v = vn(x * .0042 + 5, d * .019); const q = k < .5 ? kar(g2, g1, k * 2 * (.6 + v * .5)) : kar(g1, v > .5 ? i1 : i2, ss(.46, .8, k)); return kar(q, sis, ss(60, o.sis || 330, d) * .8); }, r, { boy: 84, en: 15, alt: Math.min(H, y0 + 520), yon: egim(ust), kat: 1.8, sert: .6 });
  if (o.cali) for (let i = 0; i < o.cali; i++) { const x = r() * W, d = Math.pow(r(), 1.5) * 200, y = ust(x) + d + 3, m = r() < .35 ? 4 : 1; for (let q = 0; q < m; q++) cali(g, x + q * 13 * (r() + .5), y + r() * 6, (6 + r() * 11) * (1 + d / 130), P(...o.calip), r); }
  return { c, g, ust, r };
}
export const uzakTepe = W => sirtDag(W, 21, 600, 150, ['#ccca9f', '#dfc9a4', '#93acA6', '#7599ab', '#d3dad0'], { f: .0016 }).c;
export function ortaTepe(W) {
  const k = sirtDag(W, 34, 690, 170, ['#bccb82', '#e0d795', '#7fa485', '#578a86', '#c3d3b4'], { f: .0014, cali: 110, calip: ['#3f6f6a', '#55856a', '#8fb06a', '#c3cf84'], sis: 420 });
  // yurt yeri: kara çadırlar; ileride düz damlı köy
  for (const [x, d, b] of [[2110, 26, .8], [2250, 44, 1], [2420, 30, .86], [2350, 72, 1.12]]) karaCadir(k.g, x, k.ust(x) + d, b, k.r);
  const ev = []; for (let i = 0; i < 13; i++) ev.push([3020 + (i % 5) * 84 + (i / 5 | 0) * 34 + k.r() * 22, 40 + (i / 5 | 0) * 40 + k.r() * 12]); ev.sort((a, b) => a[1] - b[1]); for (const [x, d] of ev) koyEvi(k.g, x, k.ust(x) + d, .8 + d / 260, k.r);
  return k.c;
}
// Çukurova: dümdüz ova, göğü taşıyan ırmak, sazlık, uzakta obanın öteki çadırları
export function ovaOrta(W) {
  const [c, g] = tuval(W, H), r = rng(71), ust = don(x => 676 + (vn(x * .004, 3) - .5) * 10), [o1, o2, o3, y1, y2, sz, su1, su2] = P('#c9c58b', '#dfcf98', '#b3b77c', '#86a57d', '#6f9484', '#d9d5b8', '#dbe3e0', '#a9c2cc'), dere = x => 40 + 13 * Math.sin(x * .0030) + 8 * Math.sin(x * .0071 + 1);
  arazi(g, W, H, ust, (x, y, d) => { const e = Math.abs(d - dere(x)), gen = 6 + 3 * Math.sin(x * .004); if (e < gen) return vn(x * .01, d * .2) > .45 ? su1 : su2; const b = fbm(x * .0016 + 9, d * .034, 3), v = vn(x * .008, d * .06); const q = e < gen + 9 ? y2 : b > .58 ? (v > .5 ? o2 : o1) : b > .44 ? (v > .4 ? o3 : o1) : v > .5 ? y1 : o3; return kar(q, sz, ss(46, 0, d) * .75); }, r, { boy: 110, en: 9, alt: 1000, yon: () => 0, kat: 1.8, sert: .7 });
  for (let i = 0; i < 70; i++) { const x = r() * W, d = 3 + r() * 14; cali(g, x, ust(x) + d, 6 + r() * 9, P('#5f8478', '#7b9c81', '#a3b583', '#cfcf98'), r); }
  const cad = []; for (let i = 0; i < 15; i++) cad.push([W * (.06 + .88 * r()), 62 + r() * 74]); cad.sort((a, b) => a[1] - b[1]); for (const [x, d] of cad) karaCadir(g, x, ust(x) + d, .42 + d / 180, r);
  for (let i = 0; i < 26; i++) { const x = r() * W, d = 70 + r() * 90, y = ust(x) + d; for (let q = 0; q < 6; q++) { const kx = x + (r() - .5) * 90; g.fillStyle = r() < .7 ? '#efe6d4' : '#6b5a5c'; g.beginPath(); g.ellipse(kx, y + r() * 12, 4.6, 3.2, 0, 0, 7); g.fill(); } }
  for (let i = 0; i < 300; i++) { const x = r() * W, d = dere(x) + (r() < .5 ? -10 : 11) + (r() - .5) * 5; darbe(g, x, ust(x) + d - 5, 10 + r() * 10, 2.4, -1.5 + (r() - .5) * .4, hex(r() < .4 ? '#d8c98a' : '#6d9a72'), r, { kuru: .3 }); }
  return c;
}
const alan = (g, P0, c) => { g.fillStyle = c; g.beginPath(); P0.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); g.fill(); };
export function karaCadir(g, x, y, b, r) { // keçi kılı örtü, direk uçları, yanda al dokuma
  g.save(); g.translate(x, y); g.scale(b, b); g.fillStyle = 'rgba(50,84,92,.5)'; g.beginPath(); g.ellipse(-14, 3, 88, 7, 0, 0, 7); g.fill(); g.strokeStyle = '#8f8272'; g.lineWidth = 1.5; for (const [a, c, d, e] of [[-60, -26, -98, 4], [60, -26, 96, 4], [-30, -42, -76, 8], [34, -42, 78, 8]]) { g.beginPath(); g.moveTo(a, c); g.lineTo(d, e); g.stroke(); }
  alan(g, [[-62, 2], [-62, -25], [62, -25], [62, 2]], '#2f2733'); alan(g, [[8, 2], [8, -24], [60, -24], [60, 2]], '#8e2c2a'); for (let i = 0; i < 3; i++) { alan(g, [[8, -20 + i * 7], [60, -20 + i * 7], [60, -18 + i * 7], [8, -18 + i * 7]], ['#dca544', '#eeddb9', '#2f4c6b'][i]); } alan(g, [[-34, 2], [-32, -22], [-10, -22], [-8, 2]], '#17131d');
  alan(g, [[-70, -20], [-56, -30], [-32, -50], [-14, -41], [2, -53], [20, -42], [36, -50], [58, -30], [72, -20], [36, -23], [0, -21], [-36, -23]], '#3a3040'); alan(g, [[2, -53], [20, -42], [36, -50], [58, -30], [72, -20], [38, -24], [14, -30]], '#6c5752'); g.strokeStyle = '#87706a'; g.lineWidth = 1.3; for (const q of [-44, -18, 8, 30, 48]) { g.beginPath(); g.moveTo(q * .72, -45); g.lineTo(q * 1.15, -22); g.stroke(); } g.strokeStyle = '#c99a68'; g.lineWidth = 2.4; for (const [a, c] of [[-32, -50], [2, -53], [36, -50]]) { g.beginPath(); g.moveTo(a, c + 2); g.lineTo(a, c - 6); g.stroke(); }
  g.strokeStyle = 'rgba(240,232,220,.42)'; g.lineCap = 'round'; for (let i = 0; i < 7; i++) { g.lineWidth = 3 + i * 1.7; g.beginPath(); g.moveTo(-20 - i * 5, -54 - i * 9); g.quadraticCurveTo(-18 - i * 5, -59 - i * 9, -26 - i * 5, -63 - i * 9); g.stroke(); } g.restore();
}
function koyEvi(g, x, y, b, r) { // taş ve kerpiç duvar, hatıl, düz toprak dam, damda ot ve loğ taşı
  const w = 46 + r() * 26, h = 25 + r() * 7, q = 15; g.save(); g.translate(x, y); g.scale(b, b); alan(g, [[-w / 2 - 14, 3], [w / 2, 3], [w / 2, -3], [-w / 2, -5]], 'rgba(50,84,92,.45)'); alan(g, [[-w / 2 - q, -4], [-w / 2 - q, -h - 3], [-w / 2, -h], [-w / 2, 0]], '#7b7894'); alan(g, [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]], r() < .5 ? '#d8b58e' : '#cbb6a0');
  for (let i = 0; i < 12; i++) { g.fillStyle = r() < .5 ? 'rgba(255,235,205,.55)' : 'rgba(140,110,110,.35)'; g.fillRect(-w / 2 + r() * (w - 8), -h + 3 + r() * (h - 7), 4 + r() * 5, 2.4); } alan(g, [[-w / 2, -h * .55], [w / 2, -h * .55], [w / 2, -h * .55 + 2], [-w / 2, -h * .55 + 2]], '#8a6350');
  alan(g, [[-w * .12, 0], [-w * .12, -16], [w * .1, -16], [w * .1, 0]], '#4b3140'); alan(g, [[w * .25, -h * .5], [w * .25, -h * .5 - 6], [w * .37, -h * .5 - 6], [w * .37, -h * .5]], '#4b3140'); alan(g, [[-w / 2 - q - 3, -h - 2], [-w / 2 - q + 3, -h - 9], [w / 2 - 6, -h - 7], [w / 2 + 4, -h + 1], [-w / 2 - 2, -h + 2]], '#a99a6c'); alan(g, [[-w / 2 - 2, -h + 2], [w / 2 + 4, -h + 1], [w / 2 + 4, -h + 4], [-w / 2 - 2, -h + 5]], '#7b5648'); for (let i = 0; i < w / 7; i++) { g.fillStyle = '#4b3a42'; g.beginPath(); g.arc(-w / 2 + 3 + i * 7, -h + 5, 1.4, 0, 7); g.fill(); }
  for (let i = 0; i < 9; i++) darbe(g, -w / 2 + r() * w * .9, -h - 5, 6, 2, -1.3, hex(r() < .5 ? '#a5b965' : '#d9d79b'), r, { kuru: .3 }); if (r() < .6) { g.fillStyle = '#b7a7b5'; g.beginPath(); g.ellipse(w * .16, -h - 6, 6.5, 2.6, 0, 0, 7); g.fill(); } alan(g, [[-w * .34, -h - 5], [-w * .34, -h - 15], [-w * .24, -h - 15], [-w * .24, -h - 5]], '#b08a78'); g.restore();
}
// yürüyüş yüzeyi: her sahnenin kendi zemini
export const KIS = 4200, GEC = 4600; let yer = 'yol';
const YER = { yol: don(x => 806 + (fbm(x * .00105 + 2.2, 4, 2) - .5) * 150 + Math.sin(x * .0021) * 13, YOL), kislak: don(x => 812 + (vn(x * .0016, 8) - .5) * 22, KIS), gecit: don(x => 806 + (fbm(x * .0011 + 6, 2, 2) - .5) * 110, GEC) };
export const yerSec = ad => { yer = ad; }, yolY = x => YER[yer](x);
export function yakinSirt(W) {
  const [c, g] = tuval(W, H), r = rng(47), ust = x => YER.yol(x) - 15 - 6 * vn(x * .012) + (vn(x * .09) - .5) * 4;
  const [i1, i2, i3, g1, g2, yl, yk, tas] = P('#c6cd7b', '#e3d58e', '#a5b965', '#3f7067', '#56826a', '#efd3ad', '#d9b48f', '#b7a7b5');
  const renk = (x, y, d) => { const yy = Math.abs(d - 20 - 5 * Math.sin(x * .01)); if (yy < 11 + 5 * vn(x * .02)) return vn(x * .02, d * .1) > .45 ? yl : yk; const e = (fbm(x * .0031 + d * .004 + .06, d * .0085 + 3, 3) - fbm(x * .0031 + d * .004 - .06, d * .0085 + 2.94, 3)) * 4, v = vn(x * .007, d * .025), k = cl(.66 - e - ss(70, 300, d) * .34 + (v - .5) * .22); const a = v > .62 ? i2 : v > .3 ? i1 : i3; return k > .5 ? kar(i3, a, ss(.5, .78, k)) : kar(v > .5 ? g2 : g1, i3, ss(.1, .52, k)); };
  arazi(g, W, H, ust, renk, r, { boy: 82, en: 14, yon: egim(ust), kat: 1.8, sert: .6 });
  for (let i = 0; i < W / 48; i++) { const x = r() * W, d = 62 + Math.pow(r(), .8) * 230, y = ust(x) + d, R = (9 + r() * 20) * (1 + d / 260); if (r() < .22) kaya(g, x, y, R, r, g1); else { darbe(g, x - R * .9, y + 2, R * 2.6, R * .3, 0, g1, r, { a: .75 }); { const m = r() < .3 ? 3 : 1; for (let q = 0; q < m; q++) cali(g, x + (q - (m - 1) / 2) * R * 1.5, y + q * 2, R * (.6 + r() * .75), r() < .3 ? P('#3b5a4a', '#5f7d4e', '#a8ad5a', '#dccb7c') : P('#254d4b', '#3b6b55', '#6f9552', '#aebb66'), r, { bas: .4 + r() * .4 }); } } }
  // ardıçlar
  for (const u of [.13, .235, .262, .47, .655, .83, .848]) { const x = u * W, y = ust(x) + 4 + (u * 971 % 1) * 5, h = 150 + (u * 7919 % 1) * 120; ardic(g, x, y, h, r); }
  // sırtta ot
  for (let i = 0; i < W * .5; i++) { const x = r() * W, d = r() < .25 ? -2 + r() * 5 : 45 + r() * 230; if (d > 9 && fbm(x * .008 + 40, d * .02, 2) < .6) continue; if (r() < .5) continue; tutam(g, x, ust(x) + d, 7 + r() * 6 + d * .045, [i3, g2, i1], r); }
  for (let i = 0; i < W / 26; i++) { const x = r() * W, k = vn(x * .006, 2); if (k < .5) continue; const y = ust(x) + 60 + r() * 190; g.fillStyle = r() < .5 ? '#fbf1e4' : '#c65a48'; g.beginPath(); g.ellipse(x, y, 3 + r() * 2.4, 2.4 + r() * 1.6, 0, 0, 7); g.fill(); }
  return c;
}
function ardic(g, x, y, h, r) { // ardıç: dipten çatallanan gövde, yukarı doğru seyrelen iğne yaprak kütleleri
  const pal = P('#24494a', '#38634f', '#5f8550', '#a3b560', '#c9c878'), b = h * .036; g.lineCap = 'round'; for (const [u, w, q] of [[0, .05, .62], [-.09, .026, .44], [.1, .024, .5]]) { g.strokeStyle = u ? '#5b4247' : '#6b4a44'; g.lineWidth = h * w; g.beginPath(); g.moveTo(x, y + 4); g.quadraticCurveTo(x + h * u * .4, y - h * .2, x + h * u, y - h * q); g.stroke(); }
  const L = []; for (let i = 0; i < 17; i++) { const t = i / 16, w = h * .27 * Math.pow(1 - t, .62) * (.72 + .5 * r()) + h * .03; for (const u of t > .82 ? [0] : [-1, 1]) L.push([x + u * w * (.35 + r() * .35) + h * .05 * t, y - h * (.22 + t * .74 + (r() - .5) * .05), w * .58, w * .4 + h * .012]); }
  for (const [a, c, p, q] of L) yaprak(g, a, c, p * 1.08, q * 1.1, pal[0], r, { boy: b, sik: 1.2 });
  for (const [a, c, p, q] of L) yaprak(g, a + p * .16, c - q * .16, p * .82, q * .74, pal[1], r, { boy: b * .9, sik: .8 });
  for (const [a, c, p, q] of L) { const k = a > x - h * .04 ? 1 : .35; yaprak(g, a + p * .34, c - q * .3, p * .58, q * .46, pal[2], r, { boy: b * .82, sik: .8 * k }); yaprak(g, a + p * .5, c - q * .42, p * .4, q * .28, pal[3], r, { boy: b * .76, sik: .75 * k }); if (r() < .5) yaprak(g, a + p * .6, c - q * .5, p * .22, q * .14, pal[4], r, { boy: b * .66, sik: .8 * k }); }
}
function tutam(g, x, y, b, c, r) { const n = 4 + Math.floor(r() * 5); g.lineCap = 'round'; for (let i = 0; i < n; i++) { const u = (i / (n - 1) - .5) * 1.5 + (r() - .5) * .3, h = b * (1 - Math.abs(u) * .45) * (.75 + r() * .4); g.strokeStyle = css(c[Math.floor(r() * c.length)]); g.lineWidth = Math.max(1.3, b * .13); g.beginPath(); g.moveTo(x + u * 3, y); g.quadraticCurveTo(x + u * h * .35 + 1, y - h * .6, x + u * h * .8 + h * .22, y - h); g.stroke(); } }
export function onPlan(W) { // çok yakın, koyu, sade
  const [c, g] = tuval(W, H), r = rng(63); const pal = P('#173637', '#24504a', '#3f6f4d', '#93a94f');
  for (let x = 260; x < W - 620; x += 520 + r() * 760) { const n = 1 + Math.floor(r() * 3); for (let i = 0; i < n; i++) cali(g, x + i * 120, H + 26 + r() * 30, 90 + r() * 105, pal, r, { bas: .8 }); for (let i = 0; i < 9; i++) { const px = x + 90 + r() * 150, b = 70 + r() * 110; darbe(g, px, H - 10 - b * .3, b, 6 + r() * 6, -1.57 + .4 + (r() - .5) * .5, r() < .4 ? hex('#c9bd74') : pal[2], r, { kuru: .25, egri: .5 }); } }
  return c;
}

// kışlak: çadır önünde çiğnenmiş toprak, kenarda taze ot
export function kislakYer(W) {
  const [c, g] = tuval(W, H), r = rng(83), ust = x => YER.kislak(x) - 34 - 5 * vn(x * .011) + (vn(x * .09) - .5) * 3, [t1, t2, t3, t4, o1, o2, o3, o4] = P('#dbbd94', '#cda983', '#b98f73', '#e8d0a8', '#a9b56d', '#7f9b63', '#5a7f62', '#d2cc86');
  const ck = x => ss(420, 760, x) * ss(3560, 3200, x), renk = (x, y, d) => { const u = fbm(x * .0030, d * .011 + 6, 3), v = vn(x * .009, d * .05), cig = ck(x) * ss(-8, 14, d) * ss(150, 92, d + (u - .5) * 90) + (Math.abs(d - 42) < 16 ? .5 : 0); if (cig > .45 + (v - .5) * .5) return v > .68 ? t4 : v > .4 ? t1 : v > .2 ? t2 : t3; const k = cl(.62 - ss(60, 270, d) * .5 + (u - .5) * 1.1); return k > .55 ? (v > .7 ? o4 : o1) : k > .3 ? kar(o2, o1, v * .5) : kar(o3, o2, v * .6); };
  arazi(g, W, H, ust, renk, r, { boy: 84, en: 12, yon: () => 0, kat: 1.8, sert: .65 });
  for (let i = 0; i < W / 9; i++) { const x = r() * W, d = 2 + r() * 120; if (r() > ck(x) * .9) continue; g.fillStyle = r() < .5 ? 'rgba(120,92,84,.4)' : 'rgba(245,226,190,.55)'; g.beginPath(); g.ellipse(x, ust(x) + d, 2 + r() * 4, 1 + r() * 1.6, 0, 0, 7); g.fill(); }
  for (let i = 0; i < W * .3; i++) { const x = r() * W, d = r() < .3 ? -1 + r() * 5 : 84 + r() * 200; if (d < 40 ? r() < ck(x) * .85 : vn(x * .008, d * .02) < .44) continue; tutam(g, x, ust(x) + d, 7 + r() * 6 + d * .045, d < 40 ? [o1, o2, o4] : [o2, o3, o1], r); }
  for (let i = 0; i < 34; i++) { const x = r() * W, d = 130 + r() * 130; if (r() < .4) kaya(g, x, ust(x) + d, 11 + r() * 22, r, o3); else cali(g, x, ust(x) + d, 16 + r() * 26, P('#3b5a4a', '#5f7d4e', '#94a35a', '#d6c97c'), r, { bas: .5 }); }
  for (let i = 0; i < W / 22; i++) { const x = r() * W, k = vn(x * .006, 2); if (k < .5) continue; const y = ust(x) + 120 + r() * 140; g.fillStyle = r() < .4 ? '#fbf1e4' : r() < .7 ? '#c65a48' : '#e2b85c'; g.beginPath(); g.ellipse(x, y, 3 + r() * 2.4, 2.4 + r() * 1.6, 0, 0, 7); g.fill(); }
  // dut ağacı ve sazlık: obanın iki ucu
  for (const [x, h] of [[330, 300], [3700, 260], [3890, 330]]) agac(g, x, ust(x) + 6, h, r); return c;
}
function agac(g, x, y, h, r) { const pal = P('#33564a', '#50784f', '#80984f', '#b9bb66', '#dfd384'); g.lineCap = 'butt'; g.fillStyle = '#6f554b'; g.beginPath(); g.moveTo(x - h * .036, y - h * .12); g.quadraticCurveTo(x - h * .042, y - h * .02, x - h * .10, y + 5); g.quadraticCurveTo(x, y - 3, x + h * .10, y + 5); g.quadraticCurveTo(x + h * .044, y - h * .02, x + h * .036, y - h * .12); g.fill(); for (const [u, q, w] of [[0, .62, .075], [-.2, .6, .038], [.22, .66, .04], [.06, .8, .03]]) { g.strokeStyle = u ? '#66504a' : '#7a5d50'; g.lineWidth = h * w; g.beginPath(); g.moveTo(x, y + 4); g.quadraticCurveTo(x + h * u * .15, y - h * .34, x + h * u, y - h * q); g.stroke(); } const L = []; for (let i = 0; i < 15; i++) { const a = r() * 6.283, q = Math.sqrt(r()); L.push([x + Math.cos(a) * h * .36 * q, y - h * .7 + Math.sin(a) * h * .23 * q, h * (.1 + r() * .08)]); } L.sort((a, b) => a[1] - b[1]); for (const [k, dx, m] of [[0, 0, 1.1], [1, .1, .85], [2, .3, .56], [3, .44, .36], [4, .55, .17]]) for (const [a, c, q] of L) if (k < 4 || r() < .6) yaprak(g, a + q * dx, c - q * dx * .9, q * m, q * m * .8, pal[k], r, { boy: h * .03 * (1 - k * .06), sik: k < 2 ? 1.1 : .75 }); }
// geçit: iki yanda yükselen kaya duvar, ortada göğe açılan yarık
export function gecitArka(W) {
  const [c, g] = tuval(W, H), r = rng(91), tp = [[0, 330], [.08, 260], [.17, 300], [.24, 430], [.29, 590], [.35, 640], [.41, 600], [.46, 450], [.53, 300], [.6, 230], [.68, 280], [.75, 380], [.82, 500], [.88, 470], [.94, 390], [1, 340]], ust = don(x => { const u = (x / W) % 1; let i = 0; while (i < tp.length - 2 && u > tp[i + 1][0]) i++; const [a, b] = [tp[i], tp[i + 1]], t = ss(0, 1, (u - a[0]) / (b[0] - a[0])); return mix(a[1], b[1], t) + (fbm(x * .012, 5, 4) - .5) * 90 + (vn(x * .045) - .5) * 16; });
  const [k1, k2, k3, g1, g2, ot, ss1] = P('#d8bfa2', '#c2a18d', '#a48b89', '#878aa6', '#6b7296', '#7f9668', '#a9b4b8'); arazi(g, W, H, ust, (x, y, d) => { const s = (sirt(x + 12, d, .0046, 2) - sirt(x - 12, d, .0046, 2)) * 2.1, kat = Math.sin((y + fbm(x * .004, y * .003) * 130) * .075), is = cl(.5 - s * 1.4 + kat * .13); const q = is > .5 ? kar(k3, vn(x * .01, y * .02) > .5 ? k1 : k2, ss(.5, .78, is)) : kar(g2, g1, is * 2); const y2 = ss(.62, .8, fbm(x * .009, y * .018, 3)) * .75; return kar(kar(q, ot, y2), ss1, ss(360, 640, y - 300) * .5); }, r, { boy: 62, en: 15, alt: H, yon: (x, y) => 1.4 + (vn(x * .01, y * .01) - .5) * .9, kat: 1.5, sert: .5 });
  for (let i = 0; i < 74; i++) { const x = r() * W, y = ust(x) + 60 + r() * 360; if (y > 900 || vn(x * .004, 6) < .45) continue; ardic(g, x, y, 34 + r() * 46, r); } return c;
}
export function gecitYer(W) {
  const [c, g] = tuval(W, H), r = rng(97), ust = x => YER.gecit(x) - 22 - 9 * vn(x * .013) + (vn(x * .09) - .5) * 5, [t1, t2, t3, o1, o2, o3] = P('#d9bf9e', '#c0a08a', '#9d8784', '#94a066', '#6a8560', '#48695f'); arazi(g, W, H, ust, (x, y, d) => { const v = vn(x * .012, d * .06), u = fbm(x * .004, d * .012 + 4, 3); if (Math.abs(d - 30) < 17 + 8 * vn(x * .015)) return v > .55 ? t1 : v > .25 ? t2 : t3; const k = cl(.6 - ss(60, 260, d) * .5 + (u - .5) * 1.2); return u > .56 && d < 150 ? kar(t3, t2, v) : k > .5 ? o1 : k > .26 ? o2 : o3; }, r, { boy: 70, en: 13, yon: egim(ust), kat: 1.8, sert: .6 });
  for (const [u, h] of [[.05, 240], [.115, 190], [.30, 260], [.335, 180], [.52, 230], [.66, 280], [.69, 200], [.87, 250], [.93, 190]]) ardic(g, u * W, ust(u * W) + 5, h, r);
  for (const [x, R] of [[1480, 74], [1570, 50], [1390, 40], [2300, 60], [2380, 38], [3300, 66], [600, 58], [690, 36], [4100, 60]]) kaya(g, x, ust(x) + 10, R, r, o3, { yuk: 1.05, sik: 150 });
  for (let i = 0; i < W / 30; i++) { const x = r() * W, d = 66 + Math.pow(r(), .8) * 210; if (r() < .62) kaya(g, x, ust(x) + d, (8 + r() * 24) * (1 + d / 260), r, o3); else cali(g, x, ust(x) + d, 14 + r() * 26, P('#2b4a49', '#446653', '#74905a', '#b0ae68'), r, { bas: .5 }); }
  for (let i = 0; i < W * .24; i++) { const x = r() * W, d = r() < .3 ? -1 + r() * 5 : 64 + r() * 200; if (vn(x * .009, d * .02) < .45) continue; tutam(g, x, ust(x) + d, 7 + r() * 6 + d * .04, [o1, o2, o3], r); } return c;
}

/* ================= ikinci gün: çay =================
   Su bize doğru akar; oba soldan sağa geçer. Resim, oyun ve gölgeleyici aynı ölçüleri kullanır. */
export const DER = 4400, SUY = 826, SUU = 692; // SUY: geçit hizasında su yüzü, SUU: suyun arkada kaybolduğu yer
// orta çizgi arkada sağdan gelir, geçidin üstünde sola kıvrılır, bize doğru açılır
export const kiyi = y => { const t = Math.max(0, (y - SUU) / (H - SUU)), o = 2075 + 330 * Math.pow(1 - t, 3.2) - 150 * Math.sin(Math.min(1, t * 1.35) * 3.1416) * (1 - t * .3), g = 58 + 970 * Math.pow(t, .86), k = 16 * Math.sin(y * .027) + 8 * Math.sin(y * .071 + 1), l = 13 * Math.sin(y * .023 + 2) + 8 * Math.sin(y * .083); return [o - g * (1.0 - .12 * Math.sin(t * 5)) + k * Math.min(1, t * 5), o + g * (.98 + .16 * Math.sin(t * 6.2 + .6)) + l * Math.min(1, t * 5)]; };
// sığ şerit: suyun içinde kıvrılan taşlık sırt. s: soldan sağa 0..1, sonuç: geçit hizasına göre aşağı yukarı kayma
const SIG = [[0, 6], [.25, -24], [.51, 46], [.77, -4], [1, 6]]; export const sigSerit = s => { let i = 0; while (i < SIG.length - 2 && s > SIG[i + 1][0]) i++; const [a, b] = [SIG[i], SIG[i + 1]]; return mix(a[1], b[1], ss(0, 1, (s - a[0]) / (b[0] - a[0]))); };
export const suYeri = (x, y0) => { const [a, b] = kiyi(SUY + y0); return (x - a) / (b - a); };
// sığ şerit yalnız x'e bağlıdır: köpük, derinlik ve kafilenin yolu aynı çizgiyi kullanır
export const serit = x => sigSerit(Math.max(0, Math.min(1, suYeri(x, 0))));
// derinlik, resim pikseli: 28 diz altı, 72 bel
export const suAyar = { ek: 0 };
export const derin = (x, y0, ek = suAyar.ek) => { if (yer !== 'dere') return 0; const s = suYeri(x, y0); if (s <= 0 || s >= 1) return 0; const e = ss(0, .085, s) * ss(1, .915, s), q = Math.abs(y0 - serit(x)); return e * (27 + ek + 46 * ss(14, 35, q)); };
YER.dere = don(x => { const [a, b] = kiyi(SUY), u = x < a ? a - x : x > b ? x - b : 0; return SUY - ss(0, 420, u) * 22 - (fbm(x * .0016 + 3, 7, 2) - .5) * 60 * ss(60, 700, u); }, DER);
const sTas = (() => { const r = rng(211), L = []; for (let i = 0; i < 26; i++) { const s = .06 + r() * .88, y0 = sigSerit(s) + (r() < .5 ? -1 : 1) * (24 + r() * 16), y = SUY + y0 + 17, [a, b] = kiyi(y); L.push([a + (b - a) * s, y, 9 + r() * 15]); } for (let i = 0; i < 34; i++) { const y = SUU + 14 + Math.pow(r(), 1.3) * 360, [a, b] = kiyi(y), p = .35 + (y - SUU) / 300; if (Math.abs(y - SUY) < 74) continue; L.push([mix(a, b, .04 + r() * .92), y, (9 + r() * 20) * p]); } return L.sort((a, b) => a[1] - b[1]); })();
// gölgeleyicinin haritası: k köpüklenme, m derinlik, b kıyıya uzaklık, a su var mı
export const SUH = { x: 1100, y: SUU - 6, w: 1920, h: H - SUU + 6 };
export function suHarita() { const W = 640, N = 196, d = new Uint8Array(W * N * 4); for (let j = 0; j < N; j++) for (let i = 0; i < W; i++) { const x = SUH.x + (i + .5) / W * SUH.w, y = SUH.y + (j + .5) / N * SUH.h, [a, b] = kiyi(y), s = (x - a) / (b - a), k = (j * W + i) * 4; if (y < SUU || s < -.05 || s > 1.05) continue; const y0 = y - SUY - 17, sc = cl(s), q = Math.abs(y0 - serit(x)), yan = ss(150, 80, Math.abs(y0)), kopuk = yan * (1 - ss(12, 34, q)); let t = 0; const p = .35 + (y - SUU) / 300; for (const [tx, ty, R] of sTas) { const dx = (x - tx) / R, dy = (y - ty) / R; if (dy > -1.1 && dy < 6 && Math.abs(dx) < 3) { const g = 1.15 + Math.max(0, dy) * .22; t = Math.max(t, Math.exp(-Math.pow((Math.abs(dx) - g * .85) / .34, 2)) * Math.exp(-Math.max(0, dy) * .55) * ss(-1.1, -.3, dy)); } }
  const dis = fbm(x * .004, y * .016, 2) * ss(90, 150, Math.abs(y0)); d[k] = 255 * cl(Math.max(kopuk * (.62 + .5 * vn(x * .012, y * .05)), t, dis * .5)); d[k + 1] = 255 * cl(yan > .3 ? ss(11, 34, q) * yan : .6); d[k + 2] = 255 * cl(Math.min(sc, 1 - sc) * (b - a) / 130); d[k + 3] = 255 * ss(-.03, .012, s) * ss(1.03, .988, s); } return { d, W, N }; }
function sogut(g, x, y, h, r, yon = 1) { // söğüt: suya eğilen gövde, öbek öbek taç, uçları aşağı sarkan dallar
  const pal = P('#33564a', '#4d7a55', '#74985a', '#a3b567', '#cdd083'); g.lineCap = 'round'; for (const [u, q, w] of [[.10, .52, .075], [-.16, .54, .042], [.28, .56, .045]]) { g.strokeStyle = w > .05 ? '#6b554e' : '#5a4848'; g.lineWidth = h * w; g.beginPath(); g.moveTo(x, y - h * .02); g.quadraticCurveTo(x + yon * h * u * .1, y - h * .3, x + yon * h * u, y - h * q); g.stroke(); }
  const TP = []; for (let i = 0; i < 17; i++) { const a = r() * 6.283, q = Math.sqrt(r()); TP.push([x + yon * h * .08 + Math.cos(a) * h * .36 * q, y - h * .7 + Math.sin(a) * h * .19 * q, h * (.085 + r() * .06)]); } TP.sort((a, b) => a[1] - b[1]);
  const sark = (a, c, q, k, n) => { for (let i = 0; i < n; i++) { const u = (r() - .5) * 2, px = a + u * q * 1.25, py = c + q * (.1 + r() * .5), l = q * (.7 + r() * 1.5), w = h * .012 * (.7 + r() * .7); g.strokeStyle = css(oyna(pal[k], r, 7)); g.lineWidth = w; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + u * q * .3, py + l * .45, px + u * q * .22 + (r() - .5) * 4, py + l); g.stroke(); } };
  for (const [k, dx, m, n] of [[0, 0, 1.15, 13], [1, .1, .9, 9], [2, .28, .62, 5], [3, .42, .4, 3], [4, .52, .2, 0]]) for (const [a, c, q] of TP) { yaprak(g, a + q * dx, c - q * dx * .9, q * m, q * m * .72, pal[k], r, { boy: h * .03 * (1 - k * .07), sik: k < 2 ? 1.1 : .75 }); if (n) sark(a + q * dx * .8, c, q * (k < 2 ? 1 : .8), k, n); }
  g.fillStyle = '#6b554e'; g.beginPath(); g.moveTo(x - h * .038, y - h * .05); g.quadraticCurveTo(x - h * .045, y, x - h * .085, y + 5); g.lineTo(x + h * .09, y + 5); g.quadraticCurveTo(x + h * .045, y, x + h * .038, y - h * .05); g.fill(); for (let i = 0; i < 46; i++) { const px = x + (r() < .5 ? -1 : 1) * h * (.05 + r() * .1), l = 5 + r() * 9; g.strokeStyle = css(oyna(pal[1 + (r() * 3 | 0)], r, 6)); g.lineWidth = 2.2; g.beginPath(); g.moveTo(px, y + 8); g.quadraticCurveTo(px + 1, y + 6 - l * .5, px + (r() - .5) * 7, y + 6 - l); g.stroke(); } }
function kavak(g, x, y, h, r) { // kavak: ince, dik, yukarı uzanan dallar
  const pal = P('#38604f', '#54835a', '#7fa45d', '#b0bf6c', '#dcd88f'); g.strokeStyle = '#75635a'; g.lineCap = 'round'; g.lineWidth = h * .026; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + 1, y - h * .7); g.stroke(); const L = []; for (let i = 0; i < 26; i++) { const t = i / 25, w = h * .082 * Math.sin(Math.pow(t, .72) * 3.0 + .12) + h * .012; L.push([x + (r() - .5) * w * 1.5, y - h * (.14 + t * .84), w * .8 + 2]); }
  for (const [k, dx, m, sk] of [[0, 0, 1.1, 1.2], [1, .2, .85, .9], [2, .42, .6, .75], [3, .58, .42, .7], [4, .7, .2, .6]]) for (const [a, c, q] of L) for (let i = 0; i < 9 * sk; i++) { const px = a + q * dx + (r() - .5) * q * 2 * m, py = c + (r() - .5) * h * .05, l = h * .034 * (.6 + r() * .8); g.strokeStyle = css(oyna(pal[k], r, 6)); g.lineWidth = h * .011 * (.7 + r() * .6); g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + (px - x) * .12, py - l * .5, px + (px - x) * .06, py - l); g.stroke(); } }
// iki yanda ağaçlı yamaç, ortada karlı dağa açılan boğaz
export function dereArka(W) {
  const [c, g] = tuval(W, H), r = rng(131), tp = [[0, 380], [.07, 330], [.14, 372], [.22, 392], [.28, 470], [.33, 575], [.375, 668], [.405, 690], [.435, 660], [.48, 560], [.53, 455], [.6, 380], [.67, 330], [.75, 300], [.83, 352], [.9, 400], [1, 385]], ust = don(x => { const u = (x / W) % 1; let i = 0; while (i < tp.length - 2 && u > tp[i + 1][0]) i++; const [a, b] = [tp[i], tp[i + 1]], t = ss(0, 1, (u - a[0]) / (b[0] - a[0])); return mix(a[1], b[1], t) + (fbm(x * .009, 5, 4) - .5) * 74 + (vn(x * .04) - .5) * 12; });
  const [k1, k2, k3, g1, g2, o1, o2, o3, ss1] = P('#dcc6a6', '#c6a98f', '#a99088', '#8790a6', '#6c7a94', '#a8b673', '#7f9c68', '#5a8069', '#c2cfbf');
  arazi(g, W, H, ust, (x, y, d) => { const s = (sirt(x + 12, d, .0040, 5) - sirt(x - 12, d, .0040, 5)) * 1.9, is = cl(.56 - s * 1.3 + (vn(x * .012, y * .02) - .5) * .24), kay = ss(.56, .7, fbm(x * .006 + 3, y * .008, 3) + .16 * ss(.3, .9, Math.abs(s))), ot = is > .5 ? kar(o2, o1, ss(.5, .8, is)) : kar(o3, o2, is * 2), ky = is > .5 ? kar(k3, vn(x * .01, y * .02) > .5 ? k1 : k2, ss(.5, .78, is)) : kar(g2, g1, is * 2); return kar(kar(ot, ky, kay), ss1, ss(280, 620, y - 300) * .62); }, r, { boy: 66, en: 15, alt: H, yon: (x, y) => 1.2 + (vn(x * .008, y * .008) - .5) * 1.2, kat: 1.6, sert: .5 });
  const L = []; for (let i = 0; i < 250; i++) { const x = r() * W, y = ust(x) + 12 + Math.pow(r(), .8) * 340; if (y > 905 || fbm(x * .0042, y * .006 + 6, 2) < .47) continue; L.push([x, y]); } L.sort((a, b) => a[1] - b[1]); for (const [x, y] of L) { const h = 30 + (y - 330) * .11 + r() * 26; if (r() < .8) ardic(g, x, y, h, r); else cali(g, x, y, h * .4, P('#3f6a58', '#5d8558', '#8aa862', '#c9cd84'), r); }
  return c;
}
export function dereYer(W) {
  const [c, g] = tuval(W, H), r = rng(149), P0 = P('#c3cb7c', '#e2d692', '#9db565', '#5b8a68', '#44715f', '#e3cda6', '#cdb08c', '#a8958a'), [i1, i2, i3, g1, g2, t1, t2, t3] = P0;
  // arkada alçak çayır: su bu çizginin ardından gelir
  const ust = don(x => { const u = Math.abs(x - 2395); return SUU + 6 - ss(40, 620, u) * 6 - ss(300, 1500, u) * 14 + (fbm(x * .003 + 1, 9, 3) - .5) * 40 * ss(120, 500, u) + (vn(x * .05) - .5) * 5; });
  const uz = (x, y) => { const [a, b] = kiyi(Math.max(SUU, y)); return x < a ? a - x : x > b ? x - b : 0; }, patika = (x, y) => { const f = YER.dere(x) + 9 + 6 * Math.sin(x * .011) - y; return Math.abs(f) - 13 - 9 * vn(x * .017); };
  arazi(g, W, H, ust, (x, y, d) => { const u = uz(x, y), cak = ss(150, 40, u + (vn(x * .014, y * .03) - .5) * 110) * ss(SUU + 6, SUU + 40, y), v = vn(x * .007, y * .03), b = fbm(x * .0036, y * .016 + 2, 3); if (cak > .5) { const q = vn(x * .03, y * .09); return q > .66 ? t1 : q > .34 ? t2 : t3; } if (patika(x, y) < 0) return v > .5 ? t1 : t2; const k = cl(.64 - ss(120, 330, d) * .42 + (b - .5) * 1.15); return k > .56 ? (v > .62 ? i2 : i1) : k > .32 ? kar(i3, i1, v * .5) : kar(g2, g1, v); }, r, { boy: 74, en: 12, yon: () => 0, kat: 1.8, sert: .62 });
  // suyun yatağı oyulur
  g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); for (let y = SUU - 8; y <= H + 4; y += 5) { const [a] = kiyi(Math.max(SUU, y)); g.lineTo(a + (vn(y * .09, 3) - .5) * 12, y); } for (let y = H + 4; y >= SUU - 8; y -= 5) { const [, b] = kiyi(Math.max(SUU, y)); g.lineTo(b + (vn(y * .09, 8) - .5) * 12, y); } g.closePath(); g.fill(); g.restore();
  // kıyı: ıslak kum çizgisi, çakıl
  for (const yan of [0, 1]) for (let y = SUU; y < H; y += 2.2) { const p = .3 + (y - SUU) / 260, x = kiyi(y)[yan], q = yan ? 1 : -1; darbe(g, x + q * (2 + r() * 5) * p, y, 26 * p, 4 * p, 0, oyna(hex('#7d6f70'), r, 6), r, { a: .7, kuru: .5 }); }
  for (let i = 0; i < 2300; i++) { const y = SUU + 8 + Math.pow(r(), .85) * (H - SUU), yan = r() < .5 ? 0 : 1, p = .3 + (y - SUU) / 260, u = Math.pow(r(), 1.6) * 150 * p - 8, x = kiyi(y)[yan] + (yan ? u : -u), R = (1.6 + r() * 3.6) * p; g.fillStyle = css(oyna(hex(['#8b8791', '#b4a79d', '#d8c8b0', '#6f6e80', '#efe2cb', '#a58877'][r() * 6 | 0]), r, 6)); g.beginPath(); g.ellipse(x, y, R * 1.35, R * .78, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,246,226,.4)'; g.beginPath(); g.ellipse(x + R * .3, y - R * .28, R * .6, R * .25, 0, 0, 7); g.fill(); }
  // arka kıyının çalıları: suyun çıktığı yeri örter
  for (const [x, R] of [[2310, 26], [2270, 32], [2225, 22], [2478, 34], [2515, 26], [2560, 30], [2180, 26], [2100, 20]]) cali(g, x, ust(x) + 10, R, P('#35584f', '#56805a', '#8bab62', '#cfd184'), r, { bas: .8 });
  for (let i = 0; i < 90; i++) { const x = r() * W, y = ust(x) + 6 + Math.pow(r(), 1.2) * 60; if (uz(x, y) < 60) continue; cali(g, x, y, 8 + r() * 15, r() < .3 ? P('#3b5a4a', '#5f7d4e', '#a8ad5a', '#dccb7c') : P('#35594f', '#4f7a58', '#83a35c', '#bcc474'), r, { bas: .5 }); }
  for (const [x, dy, h] of [[260, 26, 210], [700, 20, 170], [1120, 24, 230], [3180, 28, 200], [3760, 22, 250], [4120, 24, 180]]) ardic(g, x, ust(x) + dy, h, r);
  for (const [x, dy, h] of [[2790, 20, 300], [2842, 26, 340], [2888, 22, 280], [2936, 28, 318], [1330, 20, 280], [1374, 26, 310]]) kavak(g, x, ust(x) + dy, h, r); sogut(g, 1700, ust(1700) + 46, 250, r, 1); sogut(g, 2600, ust(2600) + 40, 210, r, -1);
  // sudaki taşlar
  for (const [x, y, R] of sTas) { g.fillStyle = 'rgba(28,58,70,.34)'; g.beginPath(); g.ellipse(x - R * .15, y + R * .2, R * 1.35, R * .34, 0, 0, 7); g.fill(); kaya(g, x, y, R, r, null, { yuk: .72, sik: 40, pal: ['#3f4b66', '#66708a', '#96959f', '#cfc3b4', '#f0e2cc'] }); }
  for (let i = 0; i < W / 40; i++) { const x = r() * W, y = SUY + 74 + Math.pow(r(), .8) * 170; const u = uz(x, y); if (u < 50) continue; const R = (9 + r() * 18) * (1 + (y - SUY) / 300); if (u < 220 || r() < .25) kaya(g, x, y, R, r, u < 160 ? null : g1); else cali(g, x, y, R, P('#254d4b', '#3b6b55', '#6f9552', '#aebb66'), r, { bas: .5 }); }
  for (let i = 0; i < W * .5; i++) { const x = r() * W, y = ust(x) + 4 + Math.pow(r(), .9) * 330, u = uz(x, y); if (u < 70 || patika(x, y) < 8 || vn(x * .008, y * .02) < .45) continue; tutam(g, x, y, 6 + r() * 6 + (y - 700) * .035, [i3, g1, i1], r); }
  // sazlar: suyun iki yanında
  for (let i = 0; i < 230; i++) { const y = SUU + 20 + r() * 380, yan = r() < .5 ? 0 : 1, p = .35 + (y - SUU) / 280; if (Math.abs(y - SUY) < 58 || vn(y * .03, yan * 9) < .48) continue; const x = kiyi(y)[yan] + (yan ? 1 : -1) * (4 + r() * 46) * p, b = (26 + r() * 34) * p; darbe(g, x, y - b * .5, b, 2.6 * p, -1.57 + (r() - .5) * .34, hex(['#5f8f66', '#86a862', '#c9c078', '#3f6f5c'][r() * 4 | 0]), r, { kuru: .2 }); }
  for (let i = 0; i < W / 24; i++) { const x = r() * W, y = SUY + 40 + r() * 190; if (uz(x, y) < 120 || vn(x * .006, 2) < .5) continue; g.fillStyle = r() < .4 ? '#fbf1e4' : r() < .7 ? '#c65a48' : '#e2b85c'; g.beginPath(); g.ellipse(x, y, 3 + r() * 2.4, 2.4 + r() * 1.6, 0, 0, 7); g.fill(); }
  return c;
}
