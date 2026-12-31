// Karda iz seçmek: üç iz yan yana, yukarıdan bakış. Yusuf'unki küçük çarıktır, sağında değnek deliği vardır.
import { rng, hex, darbe, tuval, vn, oyna } from './firca.js';
import { c, Y } from './metin.js';
const GW = 320, GH = 400;
// iz türleri: yer yer basılan şekiller. d: ne kadar dolmuş
const oyuk = (g, f, d) => { g.save(); g.globalAlpha = 1 - d; g.fillStyle = '#fdfdff'; g.save(); g.translate(2.2, 2.6); f(); g.restore(); g.fillStyle = '#5f73a8'; f(); g.save(); g.translate(1.8, 2.2); g.scale(.9, .9); g.fillStyle = '#8b9cc9'; f(); g.restore(); g.restore(); };
const el1 = (g, x, y, a, b) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
const carik = (g, s) => () => { g.beginPath(); g.moveTo(-8 * s, 20 * s); g.bezierCurveTo(-11 * s, 4 * s, -10 * s, -10 * s, -2 * s, -26 * s); g.bezierCurveTo(9 * s, -18 * s, 11 * s, 0, 8 * s, 20 * s); g.bezierCurveTo(4 * s, 27 * s, -4 * s, 27 * s, -8 * s, 20 * s); g.fill(); };
const cizme = g => () => { g.beginPath(); g.ellipse(0, -13, 14, 23, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, 24, 11, 11, 0, 0, 7); g.fill(); };
const pati = g => () => { el1(g, 0, 5, 8, 7); for (const [x, y] of [[-9, -5], [-3.6, -11], [3.6, -11], [9, -5]]) el1(g, x, y, 3.4, 5); };
const tirnak = g => () => { el1(g, -4, 0, 3.6, 9); el1(g, 4, 0, 3.6, 9); };
const TUR = {
  yusuf: (g, d, r, o = {}) => { for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, y = GH - 40 - i * (o.kisa ? 58 : 68), x = GW / 2 + s * 21 - (o.kay || 0); g.save(); g.translate(x, y); g.rotate(s * .1); oyuk(g, carik(g, .92), d); g.restore(); if (s > 0) oyuk(g, () => el1(g, x + 40, y - 8, 6, 6), d * .4); } },
  carik: (g, d) => { for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, y = GH - 40 - i * 72, x = GW / 2 + s * 24; g.save(); g.translate(x, y); g.rotate(s * .13); oyuk(g, carik(g, 1.32), d); g.restore(); } },
  solak: (g, d) => { for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, y = GH - 40 - i * 68, x = GW / 2 + s * 22 + 10; g.save(); g.translate(x, y); g.rotate(s * .1); oyuk(g, carik(g, 1.28), d); g.restore(); if (s < 0) oyuk(g, () => el1(g, x - 42, y - 8, 6, 6), d * .4); } },
  kurt: (g, d) => { for (let i = 0; i < 8; i++) { g.save(); g.translate(GW / 2 + (i % 2 ? 8 : -8), GH - 30 - i * 50); oyuk(g, pati(g), d); g.restore(); } },
  koyun: (g, d, r) => { for (let i = 0; i < 24; i++) { g.save(); g.translate(GW / 2 + (r() - .5) * 150, GH - 20 - i * 16); g.rotate((r() - .5) * .5); oyuk(g, tirnak(g), d); g.restore(); } },
  tavsan: (g, d) => { for (let i = 0; i < 4; i++) { const y = GH - 50 - i * 98, x = GW / 2 + (i % 2 ? 10 : -10); oyuk(g, () => el1(g, x - 12, y - 16, 6, 15), d); oyuk(g, () => el1(g, x + 12, y - 16, 6, 15), d); oyuk(g, () => el1(g, x - 2, y + 16, 5, 7), d); oyuk(g, () => el1(g, x + 5, y + 34, 5, 7), d); } },
  cizme: (g, d) => { for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1; g.save(); g.translate(GW / 2 + s * 27, GH - 40 - i * 72); g.rotate(s * .1); oyuk(g, cizme(g), d); g.restore(); } },
  ikisi: (g, d, r) => { for (let i = 0; i < 5; i++) { const s = i % 2 ? 1 : -1; g.save(); g.translate(GW / 2 - 84 + s * 22, GH - 52 - i * 76); g.rotate(s * .1); oyuk(g, cizme(g), d); g.restore(); } TUR.yusuf(g, d, r, { kisa: 1, kay: -42 }); },
};
// sorular: ilk seçenek doğrudur, ekrandaki sırası S ile karışır
export const SORU10 = [[['yusuf', 'koyun', 'tavsan'], .22, [1, 0, 2]], [['yusuf', 'carik', 'kurt'], .42, [2, 1, 0]], [['ikisi', 'solak', 'cizme'], .5, [1, 0, 2]]];
function ciz(tur, d, z) { const [t, g] = tuval(GW, GH), r = rng(z); g.fillStyle = '#dde5f3'; g.fillRect(0, 0, GW, GH); for (let i = 0; i < 620; i++) { const x = r() * GW, y = r() * GH, v = vn(x * .014 + z, y * .02); darbe(g, x, y, 40 + r() * 36, 9 + r() * 9, .12 + (r() - .5) * .3, oyna(hex(v > .6 ? '#f7f9fe' : v > .35 ? '#e3eaf6' : '#c9d5ec'), r, 5), r, { a: .85, kuru: .5 }); }
  TUR[tur](g, d * .7, r); for (let i = 0; i < 60 + d * 190; i++) { const x = r() * GW, y = r() * GH; darbe(g, x, y, 22 + r() * 26, 5 + r() * 6, .1 + (r() - .5) * .3, hex(r() < .6 ? '#f4f7fd' : '#dbe4f3'), r, { a: .5, kuru: .6 }); } const l = g.createRadialGradient(GW / 2, GH / 2, 90, GW / 2, GH / 2, 270); l.addColorStop(0, 'rgba(255,214,140,.16)'); l.addColorStop(1, 'rgba(24,30,64,.62)'); g.fillStyle = l; g.fillRect(0, 0, GW, GH); return t; }
export function izSec(n, o = {}) { const [L, d, SR] = SORU10[n]; document.getElementById('iz10')?.remove(); const e = document.createElement('div'); e.id = 'iz10'; e.setAttribute('role', 'group'); e.setAttribute('aria-label', c(Y.iz10));
  e.innerHTML = `<p class="yazi">${c(Y.iz10)}</p><p class="not">${c(Y.iz10N)}</p><div class="uc">${SR.map((_, i) => `<button type="button" data-i="${i}" aria-label="${c(Y.iz10No[i])}"></button>`).join('')}</div>`;
  (document.querySelector('#arayuz') || document.body).append(e);
  return new Promise(r => { const B = [...e.querySelectorAll('button')]; B.forEach((b, i) => { const q = ciz(L[SR[i]], d, 31 + n * 7 + i); b.append(q); if (o.ip && SR[i] === 0) { b.classList.add('ip'); const s = document.createElement('span'); s.textContent = c(Y.iz10Ip); b.append(s); } b.onclick = () => { e.remove(); r(SR[i] === 0); }; });
    e.dogru = SR.indexOf(0); e.onkeydown = k => { if (!/^Arrow(Left|Right)$/.test(k.key)) return; const i = B.indexOf(document.activeElement); B[Math.max(0, Math.min(2, (i < 0 ? 1 : i) + (k.key === 'ArrowRight' ? 1 : -1)))].focus(); k.preventDefault(); k.stopPropagation(); }; B[1].focus({ preventScroll: true }); }); }
