// Katar: kim nerede yürür. Herkes önündekini izler; duruş ve kalkış önden arkaya yayılır.
import * as F from './figur.js';
import { BOY, evreHizi, Sarkac, Yay, ruzgar } from './yuru.js';
import { yolY, derin, serit, suYeri } from './manzara.js';
const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

let sayac = 0;
export class Can { // tek bir varlık: konum, hız, adım evresi, sarkaç; kendi temposu ve kendi dalgınlığı
  constructor(o) { Object.assign(this, { v: 0, f: Math.random(), yon: 1, y0: 0, gen: 24, k: 0, otur: 0, jest: 0, konus: 0, bas: 0, huy: 1, th: 0 }, o); this.yg = this.yon; this.sark = new Sarkac(this.tur === 'at' ? 52 : 30); this.adimBoyu = 60; this.tohum = (++sayac * 2.399) % 6.283; if (this.poz) this.otur = 1; }
  // bir işi baştan sona yapar; söz, iş bitince tutulur
  yap(f, sure) { return new Promise(son => { this.is = { f, sure, t: 0, son }; }); }
  isle(dt, t) { let d = null; const s = this.is; if (s) { s.t += dt; d = s.f(Math.min(s.t, s.sure)); if (s.t >= s.sure) { this.is = null; s.son(); } } else if (this.surekli) d = this.surekli(t + this.tohum); if (d) this.d = d; this.dw = d ? Math.min(1, (this.dw || 0) + dt * 7) : Math.max(0, (this.dw || 0) - dt * 4.5); if (!this.dw) this.d = null; if (this.cokH !== undefined) this.cok = (this.cok || 0) + Math.max(-1.5 * dt, Math.min(1.5 * dt, this.cokH - (this.cok || 0))); this.tep = (this.tep || 0) * Math.exp(-6.5 * dt); if (this.tep < .01) this.tep = 0; if (['cadir', 'kazan'].includes(this.id) && this.salla) this.salla *= Math.exp(-3.4 * dt); if (this.y0h !== undefined) this.y0 += Math.max(-26 * dt, Math.min(26 * dt, this.y0h - this.y0)); }
  yuru(dt, v, t) { this.su = derin(this.x, this.y0 - 11); this.isle(dt, t); // v: istenen hız. Kütleye göre hızlanır.
    if (this.poz || (this.cok || 0) > .15) v = 0; const m = { at: 90, esek: 80, insan: 260, cocuk: 300, koyun: 150, keci: 150, kopek: 300 }[this.tur] * (this.su > 13 ? .7 : 1), once = this.v; this.v += Math.max(-m * dt, Math.min(m * dt, v - this.v)); this.x += this.v * dt;
    if (Math.abs(this.v) > 6) this.yon = Math.sign(this.v); this.yg += (this.yon - this.yg) * (1 - Math.exp(-13 * dt)); const h = Math.abs(this.v), e = evreHizi(this.tur, h); this.adimBoyu = e.adim * this.huy * (this.su > 13 ? .72 : 1); const f0 = this.f; this.f += e.df / this.huy / (this.su > 13 ? .72 : 1) * dt; this.basti = Math.floor(f0 * (this.tur === 'at' ? 4 : 2)) !== Math.floor(this.f * (this.tur === 'at' ? 4 : 2)); this.k = ss(0, 16, h); this.kosu = ss(185, 235, h);
    this.th = this.sark.ilerle(dt, (this.v - once) / dt * this.yon * .4 + Math.sin(this.f * 12.566) * 34 * this.k, ruzgar(t, this.x) * this.yon);
    this.otur += ((this.poz ? 1 : 0) - this.otur) * (1 - Math.exp(-7 * dt)); const T = this.tohum, kn = this.soyluyor ? 1 : 0; this.jest += (kn * (.45 + .55 * Math.max(0, Math.sin(t * 1.35 + T))) - this.jest) * (1 - Math.exp(-4 * dt)); this.konus = kn * Math.max(0, .5 + .5 * Math.sin(t * 13 + T) + .4 * Math.sin(t * 7.7));
    const dal = .07 * Math.sin(t * .31 + T) + .05 * Math.sin(t * .83 + T * 3) + (this.kosu ? .06 : 0), hd = this.egB ?? (kn ? .02 + .05 * Math.sin(t * 2.6 + T) : this.dinliyor ? -.02 + .035 * Math.sin(t * 1.1 + T) : dal); this.bas += (hd - this.bas) * (1 - Math.exp(-5 * dt)); this.goz = this.gozKapali || ((t * .29 + T) % 1) < .035 || ((t * .17 + T * 2) % 1) < .02 ? 1 : 0; }
  ciz(g, t) { if (this.gizli) return; const su = derin(this.x, this.y0 - 11), suda = su > 13; this.su = su; const y = yolY(this.x) + this.y0 + 9 + (this.sag || 0) + (suda ? su * .92 : su * .5), e = Math.atan2(yolY(this.x + 40) - yolY(this.x - 40), 80), ins = ['insan', 'cocuk'].includes(this.tur), q = this.otur; g.save(); if (suda) { const yz = yolY(this.x) + this.y0 + 9, w = 190; g.beginPath(); g.moveTo(this.x - w, yz - 420); g.lineTo(this.x + w, yz - 420); g.lineTo(this.x + w, yz); for (let i = w; i >= -w; i -= 9) g.lineTo(this.x + i, yz + Math.sin(i * .13 + t * 4.3) * 1.7 + Math.sin(i * .05 - t * 2.1) * 1.3); g.closePath(); g.clip(); } g.translate(this.x, y); g.rotate(e * (ins ? .3 : .9)); g.scale(BOY, BOY); if (!suda) F.golge(g, this.gen * (1 + q * .25)); g.scale(Math.sign(this.yg || 1) * Math.max(.4, Math.min(1, Math.abs(this.yg))), 1);
    const sek = this.sek ? Math.abs(Math.sin(this.f * 6.283)) * 7 * this.k : 0; if (ins) g.transform(1, 0, (.013 * Math.sin(t * .62 + this.tohum) * (1 - this.k) + .010 * Math.sin(this.f * 6.283) * this.k) * (1 - q), 1, 0, -sek); // ağırlığı bir ayaktan ötekine geçer
    const p = { f: this.f, k: this.k, adim: this.adimBoyu, th: this.th, t, otlak: this.otlak || 0, yorgun: this.yorgun || 0, nisan: this.nisan, kosu: this.kosu || 0, jest: this.jest, konus: this.konus, bas: this.bas, goz: this.goz, tohum: this.tohum, tasi: this.tasi, elif: this.elif, tep: this.tep, uyur: this.uyur, salla: this.salla, elde: this.elde, suda, kep: this.kep, cok: this.cok || 0 }; const w = this.dw || 0, d = this.d, cok = this.otRes && ins ? Math.min(1, q * 2) : 0; if (d || cok) { const e = x => x && { ...x, w: (x.w ?? 1) * w }; p.d = d ? { ...d, egil: Math.max(d.egil * w, cok * .95), on: d.on * w + cok * .3, ac: d.ac * w, el1: e(d.el1), el2: e(d.el2) } : { egil: cok * .95, on: cok * .3, ac: 0 }; p.bas = (p.bas || 0) - p.d.on * .4; } F.pozla(p);
    if (q > .5 && this.otRes) { g.scale(1, 1 + (1 - q) * .28); if (this.dev) { g.translate(-14, 0); g.rotate(-this.dev); g.translate(14, 0); } this.otRes(g, p, this); } else this.res(g, p, this); g.restore(); if (p.d?.uc) this.uc = [this.x + Math.sign(this.yg || 1) * p.d.uc[0] * BOY, y + p.d.uc[1] * BOY];
    if (suda) { const yz = yolY(this.x) + this.y0 + 9; F.suHalka(g, this.x, yz, { at: 66, esek: 50, insan: 21, cocuk: 17, koyun: 25, keci: 23, kopek: 28 }[this.tur], t + this.tohum, this.k); } }
}
const hy = F.HALYUZ, by = F.BORYUZ, mavi = F.posu('#42566f', '#6e8ba4'), al = F.posu('#7e2f2f', '#b4604a');
// kişi görünüşleri; defterdeki resimler de buradan gelir
export const GORUN = {
  boran: (g, p) => F.boran(g, p), // Halil'in kepeneğiyle
  boranSade: (g, p) => F.erkek(g, p, { aba: '#6d7f74', salvar: '#454a5c', kusak: '#8a3f38', bas: mavi, ...by }),
  boranYol: (g, p) => F.erkek(g, p, { aba: '#6d7f74', salvar: '#454a5c', kusak: '#8a3f38', bas: mavi, tufek: 1, ...by }),
  halil: (g, p) => F.boran(g, p, { yuz: hy, bas: al }),
  halilSade: (g, p) => F.erkek(g, p, { aba: '#7c5847', salvar: '#3f4456', kusak: '#c09a4e', bas: al, tufek: 1, ...hy }),
  halilEv: (g, p) => F.erkek(g, p, { aba: '#7c5847', salvar: '#3f4456', kusak: '#c09a4e', bas: al, ...hy }),
  mestan: (g, p) => F.erkek(g, p, { degnek: 1, bas: F.sarik, sakal: '#efe7da', uzunSakal: 3, egik: .07, kas: '#d8cfc4' }),
  done: (g, p) => F.kadin(g, p, { besik: 1 }),
  hatun: (g, p) => F.at(g, p, { don: 'doru', binek: F.nineOtur }),
  hatunYaya: (g, p) => F.kadin(g, p, { etek: '#665272', ust: '#574a66', z: 2, salvar: '#4b3a40', sade: 1, yaglik: '#e9ddc8', oya: '#e9ddc8', ten: '#b98867' }), doru: (g, p, c) => F.at(g, p, { don: 'doru', kulak: c?.urktu }),
  gulsum: (g, p) => F.kadin(g, p, { etek: '#5b3f5a', ust: '#7c3440', z: 0, salvar: '#42526a', kusak: '#eadabb', kirman: !p.jest || p.jest < .3, yaglik: '#e6d9c2' }),
  elif: (g, p) => F.kadin(g, p, { h: .64, etek: '#c0834c', ust: '#5a7355', z: 0, salvar: '#84303a', kusak: '#93403a' }),
  yusuf: (g, p) => F.erkek(g, p, { h: .93, degnek: 1, kuzu: 1, tuz: 1, aba: '#c9b793', salvar: '#3f3f4a', kusak: '#3a5470' }),
  ismail: (g, p) => F.erkek(g, p, { asker: 1, aba: '#5b6884', salvar: '#6a7488', bas: F.ciplakBas, corap: '#b98460', pabuc: '#a97452', sakal: null, biyik: '#4a3636' }),
  kircil: (g, p, c) => F.at(g, p, { kulak: c?.urktu || c?.belirti }),
  kopek: (g, p, c) => F.kopek(g, p, { uyar: c?.uyar || c?.belirti }),
  cadir: (g, p, c) => { g.save(); F.esek(g, p, { yuk: c?.bos ? 'yok' : 'cadir', torba: c?.torba, kulak: c?.urktu || c?.belirti, egim: (c?.egim || 0) + (c?.salla || 0) * Math.sin(p.t * 21) }); g.restore(); },
  cocukEsek: (g, p, c) => F.esek(g, p, { yuk: 'cocuk', koyu: 1, cocuk: !c?.bosCocuk, torba: c?.torba, kulak: c?.urktu || c?.belirti, egim: (c?.egim || 0) + (c?.salla || 0) * Math.sin(p.t * 21) }), kazan: (g, p, c) => F.esek(g, p, { yuk: 'kazan', egim: (c?.egim || 0) + (c?.salla || 0) * Math.sin(p.t * 21) }),
  elifK: (g, p, c) => F.elifKepenek(g, p, { kat: c?.kat ?? 1 }), koylu: (g, p) => F.koylu(g, p),
  ismail2: (g, p) => F.erkek(g, p, { asker: 1, aba: '#5b6884', salvar: '#6a7488', bas: F.ciplakBas, corap: '#b98460', pabuc: '#5c3a34', sakal: null, biyik: '#4a3636' }),
  musa: F.musa, huseyin: F.huseyin, zeynepAt: (g, p) => F.at(g, p, { don: 'doru', binek: F.zeynepBin }), hatunEsek: F.hatunEsek, janset: F.janset, setenay: F.setenay, kansav: F.kansav, kansavT: F.kansavTufek, katip9: F.katip9, obali11: F.obali11, nesibe: F.nesibe, okkes: F.okkes, huru9: F.huru9, genc7: F.genc7, artin: F.artin, artinY: F.artinY, cavusY: F.cavusY, fadime: F.fadime, emine: F.emine, hasan: F.hasan, elifSal: F.elifSal, sati: F.sati, salih: F.er(), omer: F.omer, zeynep: F.zeynep, zeynepA: F.zeynepAna, boranAt: (g, p) => F.at(g, p, { binek: F.boranBin }), boranDoru: (g, p) => F.at(g, p, { don: 'doru', binek: F.boranBin }), dorucu: (g, p) => F.at(g, p, { don: 'doru', binek: F.nineOtur }),
};
export const OTUR = {
  boran: (g, p) => F.oturan(g, p, { ust: '#6d7f74', alt: '#454a5c', kase: 1, bas: mavi, yuz: by }), boranK: (g, p) => F.oturan(g, p, { ust: '#6d7f74', alt: '#454a5c', kepenek: 1, bas: mavi, yuz: by }),
  boranY: (g, p) => F.oturan(g, p, { ust: '#6d7f74', alt: '#454a5c', bas: mavi, yuz: by }), ismail2: (g, p) => F.oturan(g, p, { ust: '#5b6884', alt: '#6a7488', bas: F.ciplakBas, yuz: { biyik: '#4a3636' }, pabuc: '#5c3a34' }),
  halil: (g, p) => F.oturan(g, p, { ust: '#7c5847', alt: '#3f4456', kusak: '#c09a4e', kase: 1, bas: al, yuz: hy, h: 1.04 }),
  yarali: (g, p) => F.oturan(g, p, { ust: '#7c5847', alt: '#3f4456', kusak: '#c09a4e', uzan: 1, is: 'yara', egik: -.3, bas: al, yuz: { ...hy, ten: '#a88069' }, h: 1.04 }),
  mestan: (g, p) => F.oturan(g, p, { ust: '#9b8d7a', alt: '#4a5042', kase: 1, bas: F.sarik, yuz: { sakal: '#efe7da', uzunSakal: 3, kas: '#d8cfc4' }, egik: .1, degnek: 1 }),
  gulsum: (g, p) => F.oturan(g, p, { kadin: 1, etek: '#5b3f5a', ust: '#7c3440', z: 0, kusak: '#eadabb', is: 'hamur', yaglik: '#e6d9c2', egik: .1 }), gulsumO: (g, p) => F.oturan(g, p, { kadin: 1, etek: '#5b3f5a', ust: '#7c3440', z: 0, kusak: '#eadabb', yaglik: '#e6d9c2' }),
  done: (g, p) => F.oturan(g, p, { kadin: 1, ust: '#3a5470', bebek: 1 }), elif: (g, p) => F.oturan(g, p, { kadin: 1, h: .68, etek: '#c0834c', ust: '#5a7355', z: 0, kusak: '#93403a', kase: 1 }),
  sati: (g, p) => F.oturan(g, p, { kadin: 1, h: 1.02, etek: '#7d5a38', ust: '#7a3f34', z: 3, kusak: '#3a5470', yaglik: '#d8c096', oya: '#8e2c2a', yuz: { ten: '#bd8460' } }), elifSal: (g, p) => F.oturan(g, p, { kadin: 1, h: .68, etek: '#c0834c', ust: '#5a7355', z: 0, kusak: '#93403a' }),
  elifK: (g, p) => F.oturan(g, p, { kadin: 1, h: .68, etek: '#c0834c', ust: '#5a7355', z: 0, kusak: '#93403a', buyukKepenek: 1 }),
  elifUyur: (g, p) => F.oturan(g, { ...p, goz: 1 }, { kadin: 1, h: .68, etek: '#c0834c', ust: '#5a7355', z: 0, kusak: '#93403a', egik: .26 }),
  omer: F.omerOtur, zeynep: F.zeynepOtur(), zeynepB: F.zeynepOtur({ bebek: 1 }), hatunBebek: (g, p) => F.oturan(g, p, { kadin: 1, etek: '#665272', ust: '#574a66', bebek: 1, sade: 1, yaglik: '#e9ddc8', oya: '#e9ddc8', yuz: { ten: '#b98867', kas: '#8d8078' }, egik: .13 }),
  artin: F.artinOtur, artinA: F.artinAtes, doneDoku: (g, p) => F.oturan(g, p, { kadin: 1, ust: '#3a5470', dokuma: 1, egik: .13 }), hatunSarili: (g, p) => { F.oturan(g, p, { kadin: 1, etek: '#665272', ust: '#574a66', sade: 1, yaglik: '#e9ddc8', oya: '#e9ddc8', yuz: { ten: '#b98867', kas: '#8d8078' }, egik: .08 }); },
  hatun: (g, p) => F.oturan(g, p, { kadin: 1, etek: '#665272', ust: '#574a66', dokuma: 1, sade: 1, yaglik: '#e9ddc8', oya: '#e9ddc8', yuz: { ten: '#b98867', kas: '#8d8078' }, egik: .13 }),
  yusuf: (g, p) => F.oturan(g, p, { ust: '#c9b793', alt: '#3f3f4a', kusak: '#3a5470', h: .94, kase: 1 }), ismail: (g, p) => F.oturan(g, p, { ust: '#5b6884', alt: '#6a7488', bas: F.ciplakBas, yuz: { biyik: '#4a3636' }, pabuc: '#a97452' }),
};
const uye = (id, tur, x, gen, o = {}) => ({ id, tur, x, gen, res: GORUN[id], ...o });
export const SIRA = [
  uye('mestan', 'insan', 0, 24, { huy: .9 }), uye('kopek', 'kopek', -92, 28), uye('kircil', 'at', -340, 62), uye('cadir', 'esek', -540, 50), uye('done', 'insan', -668, 24, { huy: .94 }),
  uye('hatun', 'at', -826, 62), uye('cocukEsek', 'esek', -1010, 48), uye('gulsum', 'insan', -1120, 24), uye('elif', 'cocuk', -1176, 17, { huy: .92, sek: 1 }), uye('kazan', 'esek', -1300, 48),
  ...Array.from({ length: 13 }, (_, i) => ({ id: 'suru' + i, huy: .9 + (i * 7 % 5) * .05, tur: i % 3 === 2 ? 'keci' : 'koyun', suru: 1, x: -1430 - i * 31 - (i % 3) * 13, y0: [-7, 9, 1, 15][i % 4], gen: 21, res: i % 3 === 2 ? (g, p) => F.keci(g, p, { c: i % 2 ? '#4a404e' : '#7a584c' }) : (g, p) => F.koyun(g, p, { b: i % 5 === 3 ? .68 : 1, kara: i === 7 }) })),
  uye('yusuf', 'insan', -1916, 24),
];
// sahnede kendi başına duran ya da bir yere yürüyen
export function serbestYuru(c, dt, t) { let v = 0; if (c.git) { const f = c.git.x - c.x, u = Math.abs(f), hz = c.git.v || 118; v = Math.sign(f) * Math.min(hz, u * 2.4 + 14); if (u < 5) { c.x = c.git.x; c.v = Math.max(-5, Math.min(5, c.v)); v = 0; const s = c.git.son; if (c.git.yon) c.yon = c.git.yon; c.git = null; s?.(); } } c.yuru(dt, v, t); if (c.bakis && Math.abs(c.v) < 6) c.yon = c.bakis; const o = c.otlasin ? { at: .5, esek: .42, koyun: .75, keci: .7 }[c.tur] || 0 : 0; c.otlak = (c.otlak || 0) + (o * Math.max(0, Math.min(1, .7 + .9 * Math.sin(t * .23 + c.tohum * 3))) - (c.otlak || 0)) * Math.min(1, dt * .9); }
export class Katar {
  constructor(bas) { this.bas = bas; this.v = 0; this.tempo = new Yay(1, 1.6, 1); this.canlar = SIRA.map(s => new Can({ ...s, yer: s.x, x: bas + s.x })); this.bul = id => this.canlar.find(c => c.id === id); }
  ekle(id, tur, yer, x, o = {}) { const c = new Can({ ...uye(id, tur, x, 24, o), yer }); this.canlar.push(c); return c; }
  cikar(id) { this.canlar = this.canlar.filter(c => c.id !== id); }
  ilerle(dt, hiz, t, dur) { // öndeki hızı arkaya gecikmeyle ulaşır
    this.v += Math.max(-70 * dt, Math.min(48 * dt, (dur ? 0 : hiz) - this.v)); this.bas += this.v * dt; this.gecmis ??= []; this.gecmis.push([t, this.v]); while (this.gecmis.length > 2 && this.gecmis[1][0] < t - 3.2) this.gecmis.shift();
    const eski = s => { const h = this.gecmis; for (let i = h.length - 1; i >= 0; i--) if (h[i][0] <= t - s) return h[i][1]; return h[0][1]; };
    for (const c of this.canlar) { if (c.serbest) { serbestYuru(c, dt, t); continue; } const gez = c.id === 'kopek' ? Math.sin(t * .19) * 70 + Math.sin(t * .47) * 24 : c.suru ? Math.sin(t * .31 + c.yer) * 12 + Math.sin(t * .83 + c.yer * 2) * 5 : c.tur === 'insan' || c.tur === 'cocuk' ? 26 * Math.sin(t * .13 + c.tohum) + 13 * Math.sin(t * .31 + c.tohum * 2) : 10 * Math.sin(t * .17 + c.tohum), hedef = this.bas + c.yer + gez + (c.kay || 0), v0 = eski(Math.min(3, -c.yer / 620)), fark = hedef - c.x; let v = v0 < 4 ? (fark > 34 || (c.v > 8 && fark > 6) ? fark * .55 + 10 : 0) : v0 + fark * .55; v = Math.max(v0 < 4 ? 0 : v0 * .55, Math.min(v0 + 62 + (c.kos || 0), v)); c.yuru(dt, v, t); const o = v0 < 3 && c.tur !== 'insan' && c.tur !== 'cocuk' && !c.urktu ? { at: .5, esek: .42, koyun: .75, keci: .7, kopek: 0 }[c.tur] || 0 : 0; c.otlak = (c.otlak || 0) + (o * (.75 + .25 * Math.sin(t * .6 + c.yer)) - (c.otlak || 0)) * Math.min(1, dt * .9); }
  }
}
// yular: ağırlığı olan ip. Sarkma, boy ile uçlar arasındaki farktan çıkar.
export function ip(g, a, b, boy, c = '#7f3a34') { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), s = Math.sqrt(Math.max(4, boy * boy - d * d) * .375); g.strokeStyle = c; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + s, ...b); g.stroke(); }
