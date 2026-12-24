// Fırça motoru: önce büyük leke, sonra yönlü darbe, en son ışık vurgusu
export function rng(s) { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hs = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const vn = (x, y = 0) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const a = hs(i, j), b = hs(i + 1, j), c = hs(i, j + 1), d = hs(i + 1, j + 1); return a + (b - a) * f + (c - a) * g + (a - b - c + d) * f * g; };
export const fbm = (x, y = 0, o = 4) => { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * vn(x, y); n += a; a *= .5; x = x * 2.03 + 17.1; y = y * 2.03 + 9.2; } return s / n; };
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
export const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const kar = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
export const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
export const oyna = (c, r, k = 8) => { const d = (r() - .5) * k * 2, s = (r() - .5) * k; return [cl(c[0] + d + s, 0, 255), cl(c[1] + d, 0, 255), cl(c[2] + d - s, 0, 255)]; };
export function tuval(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
// kapalı yumuşak yol
export function yumusak(g, P, kapali = true) { const n = P.length, q = i => kapali ? P[(i + n) % n] : P[cl(i, 0, n - 1)]; g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 0; i < (kapali ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2); g.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); } if (kapali) g.closePath(); }
// guaş darbesi: düz gövde, kıllı kuru uçlar
export function darbe(g, x, y, boy, en, aci, c, r, o = {}) {
  const { a = 1, kuru = .5, egri = (r() - .5) * .5 } = o; g.save(); g.translate(x, y); g.rotate(aci); g.lineCap = 'round';
  const n = Math.max(3, Math.round(en / 3.2)), kal = en / n * 1.5;
  for (let i = 0; i < n; i++) { const t = (i + .5) / n * 2 - 1, k = Math.sqrt(1 - t * t * .75), b0 = -boy / 2 * k + (r() - .3) * boy * .16 * kuru, b1 = boy / 2 * k - r() * boy * .4 * kuru; if (kuru > .6 && r() < .12) continue; g.strokeStyle = css(oyna(c, r, 4), a); g.lineWidth = kal * (.7 + r() * .5); const yy = t * en / 2; g.beginPath(); g.moveTo(b0, yy); g.quadraticCurveTo(0, yy + egri * boy * .3, b1, yy); g.stroke(); }
  g.restore();
}
// yaprak kütlesi: içi sık, kenarı seyrek kısa vuruşlar. Hiçbir yerde düzgün yuvarlak kenar kalmaz.
export function yaprak(g, x, y, p, q, c, r, o = {}) { const b = o.boy || Math.max(3, Math.min(p, q) * .34), n = Math.round((o.sik || 1) * 5.2 * p * q / (b * b)); g.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = r() * 6.283, k = Math.pow(r(), .55) * 1.08, px = x + Math.cos(a) * p * k, py = y + Math.sin(a) * q * k, yon = a * .35 - .7 + (r() - .5) * 1.5, l = b * (.55 + r() * .8); g.strokeStyle = css(oyna(c, r, 6), o.a || 1); g.lineWidth = b * (.34 + r() * .34); g.beginPath(); g.moveTo(px - Math.cos(yon) * l * .5, py - Math.sin(yon) * l * .5); g.quadraticCurveTo(px + (r() - .5) * b * .5, py + (r() - .5) * b * .5, px + Math.cos(yon) * l * .5, py + Math.sin(yon) * l * .5); g.stroke(); } }
// çalı: koyu dip, orta ton, sağ üstten ışık
export function cali(g, x, y, R, pal, r, o = {}) {
  const bas = o.bas || .62, n = 4 + Math.floor(R / 16), b = Math.max(2.6, Math.min(13, R * .15)), ara = kar(pal[1], pal[2], .45); g.save(); g.beginPath(); g.rect(x - R * 3, y - R * 4, R * 6, R * 4 + R * .06); g.clip();
  const L = []; for (let i = 0; i < n; i++) { const a = Math.PI + (i + .5) / n * Math.PI; L.push([x + Math.cos(a) * R * (.6 + r() * .16), y + Math.sin(a) * R * .52 * bas - r() * R * .1, R * (.42 + r() * .24)]); } L.push([x, y - R * .22 * bas, R * .7]);
  for (const [a, c, q] of L) yaprak(g, a, c, q, q * .74, pal[0], r, { boy: b * 1.25, sik: 1.25 });
  for (const [a, c, q] of L) yaprak(g, a + q * .1, c - q * .12, q * .8, q * .56, pal[1], r, { boy: b, sik: .75 });
  for (const [a, c, q] of L) { yaprak(g, a + q * .24, c - q * .26, q * .58, q * .36, ara, r, { boy: b * .95, sik: .7 }); if (r() < .85) yaprak(g, a + q * .34, c - q * .38, q * .42, q * .22, pal[2], r, { boy: b * .9, sik: .75 }); if (r() < .7) yaprak(g, a + q * .42, c - q * .46, q * .26, q * .13, pal[3], r, { boy: b * .8, sik: .7 }); }
  g.restore();
}
// arazi katmanı: silüet içinde renk(x,y,d) ile boyar
export function arazi(g, W, H, ust, renk, r, o = {}) {
  const { boy = 90, en = 26, yon = () => 0, kat = 2.2, a0 = 0, alt = H, sert = .75 } = o;
  g.save(); g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 4) g.lineTo(x, ust(x)); g.lineTo(W, H); g.closePath(); g.save(); g.clip();
  const ad = 9; for (let x = 0; x < W; x += ad) { const u = ust(x); for (let y = Math.max(0, Math.floor(u / ad) * ad); y < alt; y += ad) { g.fillStyle = css(renk(x, y, Math.max(0, y - u))); g.fillRect(x, y, ad + 1, ad + 1); } }
  for (const [k, bo] of [[1, 1], [2.2, .5], [2.4, .26]]) { const n = W * (alt - a0) / (boy * en) * kat * k; for (let i = 0; i < n; i++) { const x = r() * W, u = ust(x), y = u + Math.pow(r(), 1.15) * (alt - u); if (y > alt) continue; const c = renk(x, y, y - u), b = bo * (.6 + r() * .8); darbe(g, x, y, boy * b, en * b * (.7 + r() * .5), yon(x, y, y - u) + (r() - .5) * .22, oyna(c, r, 5), r, { a: .92, kuru: sert }); } }
  g.restore(); g.restore();
}
