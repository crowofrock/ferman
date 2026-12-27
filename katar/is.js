// İşler: elle yapılan küçük hareketler. Her iş, saniyeye göre bir duruş verir.
// Duruş: egil çömelme 0..1, on öne eğilme (radyan), ac ayak açıklığı, el1 yakın el, el2 uzak el { g: yere göre nokta, w: ağırlık }
import { BOY, PM } from './yuru.js';
const YUM = u => u * u * (3 - 2 * u), kes = u => Math.max(0, Math.min(1, u)), ara = (a, b, u) => Array.isArray(a) ? a.map((q, i) => q + (b[i] - q) * u) : a + (b - a) * u;
export const YERCEK = 9.81 * PM / BOY; // figür ölçüsünde yerçekimi
// ara kareler: [saniye, { alan: değer }]
export function kareler(t, K) { const o = {}; for (const ad of new Set(K.flatMap(k => Object.keys(k[1])))) { const L = K.filter(k => ad in k[1]); let i = 0; while (i < L.length - 1 && L[i + 1][0] <= t) i++; const a = L[i], b = L[i + 1]; o[ad] = !b || t <= a[0] ? a[1][ad] : ara(a[1][ad], b[1][ad], YUM(kes((t - a[0]) / (b[0] - a[0])))); } return o; }
export const durus = (q, o = {}) => ({ egil: q.egil || 0, on: q.on || 0, ac: q.ac || 0, el1: q.h1 ? { g: q.h1, w: q.w1 ?? 1 } : null, el2: q.h2 ? { g: q.h2, w: q.w2 ?? 1 } : null, ...o });
// serbest düşen ve bir kez seken kütük
export function dusus(t, a, b) { const h = Math.max(1, b[1] - a[1]), T = Math.sqrt(2 * h / YERCEK); if (t <= 0) return [...a, 0]; if (t < T) { const u = t / T; return [a[0] + (b[0] - a[0]) * u * .8, a[1] + .5 * YERCEK * t * t, u * 1.1]; } const s = t - T, V = Math.sqrt(2 * YERCEK * h) * .2, Ts = 2 * V / YERCEK, u = kes(s / .22); return [a[0] + (b[0] - a[0]) * (.8 + .2 * YUM(u)), b[1] - (s < Ts ? V * s - .5 * YERCEK * s * s : 0), 1.1 + .5 * YUM(u)]; }

/* odun almak: hedefler, yığındaki kütüklerin yeri. Dördünü tek tek kola dizer. */
const TUR = .74; export const ODUN_SURE = n => n * TUR + .3;
export const odunAl = hedefler => t => { const i = Math.min(hedefler.length - 1, Math.floor(t / TUR)), u = t - i * TUR, h = hedefler[i], al = kes((-h[1] - 12) / 30), eg = .95 - al * .55, on = .82 - al * .3;
  if (t > hedefler.length * TUR) return durus({ egil: .06, on: -.06, ac: .4 }, { n: hedefler.length, alinan: hedefler.length });
  const q = kareler(u, [[0, { egil: .12, on: .05, w1: 0 }], [.3, { egil: eg, on, w1: 1 }], [.4, { egil: eg, on, w1: 1 }], [TUR, { egil: .1, on: 0, w1: 0 }]]); return durus({ ...q, h1: h, ac: 1 }, { n: i + (u > .62 ? 1 : 0), alinan: i + (u > .36 ? 1 : 0), elde: u > .36 && u <= .62 ? 1 : 0 }); };

/* odunu yere bırakıp birini ateşe atmak. yer: yığın yerleri, od: ateşin yeri */
export const BIRAK = { cok: .62, at: 2.02, dus: 2.46, son: 3.5 };
export const odunBirak = (yer, od) => t => { const B = BIRAK, ust = yer[3];
  const q = kareler(t, [[0, { egil: .05, on: -.06, ac: .5, w1: 0, w2: 0, h1: [36, -22], h2: [30, -20] }], [B.cok, { egil: 1, on: .74, ac: 1, w1: 1, w2: 1 }], [1.12, { egil: 1, on: .78, w1: 1, w2: 1, h1: [40, -22], h2: [30, -14] }], [1.36, { egil: 1, on: .84, h1: [ust[0], ust[1] - 2], w2: .4 }], [1.8, { egil: .3, on: -.12, h1: [2, -52], h2: [18, -46], w2: .8 }], [B.at, { egil: .22, on: .34, h1: [40, -58], h2: [6, -50] }], [2.3, { egil: .1, on: .22, h1: [34, -46], h2: [6, -52], w1: .9, w2: .6 }],
    [2.62, { egil: 0, on: .06, ac: .4, h1: [22, -66], h2: [22, -60], w1: 1, w2: 1 }], [2.8, { h1: [22, -61], h2: [22, -65] }], [2.98, { h1: [22, -67], h2: [22, -60] }], [3.14, { h1: [22, -61], h2: [22, -65], w1: 1, w2: 1 }], [B.son, { on: 0, ac: 0, w1: 0, w2: 0 }]]);
  const L = []; if (t > B.cok) for (let i = 0; i < 4; i++) { const s = t - B.cok - i * .11; if (s < 0) L.push([KUCAK[i][0] + 12, KUCAK[i][1] + 52, 0]); else if (i === 3 && t > 1.36) { if (t >= B.at) { const w = (t - B.at) / (B.dus - B.at); if (w < 1) L.push([41 + (od[0] - 41) * w, -58 + (od[1] + 58) * w - 26 * 4 * w * (1 - w) * .6, 1.6 + w * 4]); } } else L.push(dusus(s, [KUCAK[i][0] + 12, KUCAK[i][1] + 52], yer[i])); }
  return durus(q, { n: t < B.cok ? 4 : 0, kutuk: L, elde: t > 1.36 && t < B.at ? 1 : 0, bitti: t > B.cok }); };
export const KUCAK = [[17, -73], [27.5, -72.5], [21.5, -82.5], [32, -81]]; // kollardaki yerler

/* yük bağlamak: u 0..1. Üç asılma, sonra düğüm. */
export const cekis = u => { const k = Math.min(3, u / .25), i = Math.floor(k), w = k - i; return Math.min(1, (i + (i < 3 ? YUM(kes((w - .38) / .5)) : 0)) / 3); };
export const bagla = u => { if (u < .75) { const k = u / .25, i = Math.floor(k), w = k - i, r = i % 2, q = kareler(w, [[0, { egil: .16, on: -.1, a: [16, -66], b: [24, -76] }], [.36, { egil: .06, on: .2, a: [33, -88], b: [22, -72] }], [.86, { egil: .42, on: -.36, a: [12, -62], b: [20, -64] }], [1, { egil: .34, on: -.28, a: [14, -64], b: [22, -70] }]]); return durus({ ...q, ac: 1.15, h1: r ? q.b : q.a, h2: r ? q.a : q.b }, { ip: 1 }); }
  const w = (u - .75) / .25, a = w * 15; return durus({ egil: .14, on: .12, ac: .8, h1: [30 + Math.cos(a) * 5, -68 + Math.sin(a) * 5], h2: [31 - Math.cos(a) * 5, -69 - Math.sin(a) * 4] }, { ip: 2 }); };
export const yukVur = t => durus(kareler(t, [[0, { on: .12, w1: 0, h1: [34, -84] }], [.22, { w1: 1, h1: [27, -88] }], [.34, { h1: [36, -80] }], [.5, { h1: [28, -87] }], [.62, { h1: [36, -80], on: .14 }], [.95, { on: 0, w1: 0 }]]));

/* uyuyan çocuğu kucağa almak ve eşeğe bindirmek */
export const cocukAl = t => { const q = kareler(t, [[0, { egil: 0, on: 0, ac: .3, w1: 0, w2: 0, h1: [34, -14], h2: [30, -16], kal: 1 }], [.75, { egil: 1, on: .62, ac: 1, w1: 1, w2: 1, kal: 0 }], [1.15, { egil: 1, on: .66, kal: 0 }], [2.15, { egil: .05, on: -.09, ac: .4, w1: 0, w2: 0, kal: 1 }]]); return durus(q, { kaldir: q.kal, dev: kes((t - .55) / .55) }); };
export const COCUK = { al: 1.12, alSon: 2.25, bin: 1.25, binSon: 3.1 };
export const cocukBindir = t => { const q = kareler(t, [[0, { egil: .05, on: -.08, ac: .4, ile: 0, dik: 0, w1: 0, w2: 0, h1: [44, -84], h2: [40, -82] }], [.5, { egil: .2, on: -.12, ac: .8 }], [COCUK.bin, { egil: 0, on: .24, ile: 1, dik: 1 }], [1.3, { w1: 1, w2: 1 }], [1.7, { on: .2, h1: [40, -92], h2: [34, -74] }], [2.1, { h1: [34, -76], h2: [30, -72] }], [2.45, { h1: [38, -94], w2: .4 }], [2.65, { h1: [36, -88] }], [COCUK.binSon, { on: 0, ac: 0, w1: 0, w2: 0 }]]); return durus(q, { ile: q.ile, dik: q.dik }); };

/* kepenek: çıkarmak, uzatmak, giymek, omuza örtmek. kep 0 elde asılı, 1 omuzda */
export const soyun = t => { const q = kareler(t, [[0, { kep: 1, on: 0, w1: 0, w2: 0, h1: [10, -94], h2: [8, -95] }], [.35, { w1: 1, w2: 1, on: .1, kep: 1 }], [1.05, { kep: 0, on: .05, h1: [30, -78], h2: [24, -80], ac: .4 }]]); return durus(q, { kep: q.kep }); };
export const uzat = (t, s = 1.2) => { const q = kareler(t, [[0, { on: 0, w1: 0, h1: [36, -74] }], [.4, { on: .1, w1: 1 }], [s - .4, { on: .1, w1: 1 }], [s, { on: 0, w1: 0 }]]); return durus(q); };
export const giyin = t => { const q = kareler(t, [[0, { kep: 0, w1: 1, w2: 1, on: .08, h1: [35, -78], h2: [30, -80], ac: .4 }], [.3, { kep: 0, on: 0, h1: [28, -76], h2: [22, -78] }], [1.05, { kep: 1, on: -.08, h1: [12, -96], h2: [2, -98] }], [1.45, { on: .04, h1: [14, -82], h2: [10, -84] }], [1.8, { on: 0, w1: 0, w2: 0 }]]); return durus(q, { kep: q.kep }); };
export const ort = t => { const q = kareler(t, [[0, { egil: 0, on: .04, w1: 1, w2: 1, h1: [28, -74], h2: [24, -76], ac: .4 }], [.7, { egil: .75, on: .5, h1: [36, -44], h2: [30, -42], ac: 1 }], [1.15, { egil: .8, on: .52, h1: [34, -36], h2: [30, -34] }], [1.5, { egil: .7, on: .45, h1: [36, -42], h2: [28, -34] }], [2.2, { egil: 0, on: 0, ac: 0, w1: 0, w2: 0 }]]); return durus(q, { kep: t < 1 ? 0 : undefined }); };

/* sürekli işler */
export const oksa = t => durus({ egil: .92, on: .42, ac: .8, h1: [30 + Math.sin(t * 2.3) * 5, -21 + Math.cos(t * 2.3) * 1.6], h2: [22, -20], w2: .8 });
export const sakli = () => durus({ egil: .9, on: .55, ac: .7, h1: [22, -24], h2: [20, -22], w1: .8, w2: .8 });

/* ================= ikinci gün ================= */
export const kucakta = ad => durus({ on: -.05, h1: [25, -60], h2: [22, -52] }, { esya: 't_' + ad });
export const kapTut = () => durus({ on: -.04, h1: [27, -66], h2: [25, -63] }, { esya: 'kap' });
export const KAP = { ver: 1.05, son: 2 };
export const kapVer = t => durus(kareler(t, [[0, { egil: 0, on: -.04, ac: .2, h1: [27, -66], h2: [25, -63], w1: 1, w2: 1 }], [.85, { egil: .78, on: .5, ac: 1, h1: [43, -22], h2: [40, -20] }], [KAP.ver, { egil: .8, on: .52, h1: [43, -19], h2: [40, -18] }], [1.35, { egil: .7, on: .42, h1: [34, -30], h2: [30, -30] }], [KAP.son, { egil: 0, on: 0, ac: 0, w1: 0, w2: 0 }]]), { esya: t < KAP.ver ? 'kap' : null });
// etek katlamak: diz çök, kumaşı kıvır, üç iğne tak
export const igne = u => { const k = Math.min(1, u / .3), q = u < .3 ? { h1: [33 - k * 4, -7 - k * 9], h2: [27, -6 - k * 8] } : (() => { const w = (u - .3) / .7 * 3, i = Math.min(2, Math.floor(w)), a = w - i, it = a < .45 ? YUM(a / .45) : 1 - YUM((a - .45) / .55); return { h1: [34 + i * 4 - it * 0, -14 - 7 * (1 - it)], h2: [27 + i * 4, -15] }; })(); return durus({ egil: .97, on: .5, ac: .9, ...q }); };
// değnekle yürümek, yoklamak
export const sopali = f => { const q = Math.sin(6.283 * f); return durus({ on: .06, h1: [27 + 3 * q, -72 + Math.max(0, q) * 5] }, { sopa: { b: 70, e: 5 } }); };
export const YOKLA = 1.7; export const yokla = t => { const q = kareler(t, [[0, { egil: .05, on: .05, ac: .4, h1: [27, -72], h2: [24, -58], w2: 0, b: 70 }], [.4, { egil: 0, on: -.05, ac: 1, h1: [31, -94], h2: [28, -76], w2: 1 }], [.62, { egil: .32, on: .3, h1: [35, -58], h2: [31, -44] }], [.8, { h1: [35, -62], h2: [31, -47] }], [1.0, { egil: .34, on: .32, h1: [36, -56], h2: [31, -42] }], [1.3, { egil: .3, on: .28, h1: [35, -58], h2: [31, -44], w2: 1 }], [YOKLA, { egil: .05, on: .05, ac: .3, h1: [27, -72], w2: 0 }]]); return durus(q, { sopa: { b: 74, e: 3 } }); };
// kazık çakmak: bir el kazıkta, öbürü taşla üç kez vurur
export const CAK = 2.3; export const kazikCak = t => { const w = Math.max(0, t - .5) / .5, i = Math.floor(w), a = w - i, vur = t > .5 && i < 3 ? (a < .55 ? -30 * YUM(a / .55) : -30 * (1 - Math.pow((a - .55) / .45, 2))) : 0; const q = kareler(t, [[0, { egil: .05, on: .05, ac: .4, w1: 0, w2: 0, h1: [32, -62], h2: [35, -48] }], [.4, { egil: .3, on: .22, ac: 1.1, w1: 1, w2: 1 }], [2, { egil: .3, on: .24, w1: 1, w2: 1 }], [CAK, { egil: 0, on: 0, ac: 0, w1: 0, w2: 0 }]]); q.h1 = [34, -60 + vur]; return durus(q, { esya: t < 2.05 ? 'tas' : null }); };
export const kazikSok = t => durus(kareler(t, [[0, { egil: 0, on: 0, ac: .3, w1: 0, w2: 0, h1: [34, -36], h2: [32, -28] }], [.4, { egil: .6, on: .42, ac: 1.1, w1: 1, w2: 1 }], [.75, { egil: .62, on: .36, h1: [33, -39], h2: [31, -31] }], [.9, { egil: .6, on: .42, h1: [34, -36], h2: [32, -28] }], [1.25, { egil: .12, on: -.2, h1: [27, -68], h2: [25, -60] }], [1.6, { egil: 0, on: 0, ac: 0, w1: 0, w2: 0 }]]), { kazik: t > .95 && t < 1.45 ? 1 : 0 });
// ipi sıkı tutup akıntıya karşı durmak, ipi çekerek yürümek
export const diren = t => durus({ egil: .3 + .03 * Math.sin(t * 5), on: -.22 + .03 * Math.sin(t * 3.7), ac: 1.35, h1: [20 + 1.5 * Math.sin(t * 9), -66], h2: [14, -62 + 1.4 * Math.sin(t * 8)] });
export const yede = f => durus({ on: .13 + .02 * Math.sin(12.566 * f), h1: [16, -70], h2: [10, -78] });
// suya uzanıp kapmak
export const KAPIS = { al: .62, son: 1.7 }; export const kapis = t => durus(kareler(t, [[0, { egil: 0, on: .1, ac: .4, w1: 0, w2: 0, h1: [40, -30], h2: [36, -26] }], [.45, { egil: .75, on: .75, ac: 1.4, w1: 1, w2: 1, h1: [50, -8], h2: [44, -6] }], [KAPIS.al, { egil: .85, on: .8, h1: [50, -4], h2: [44, -3] }], [1.15, { egil: .2, on: -.1, h1: [30, -58], h2: [26, -54] }], [KAPIS.son, { egil: 0, on: 0, ac: 0, w1: 0, w2: 0 }]]));
// ıslak kumaşı ipe atmak
export const SER = 1.7; export const ser = t => durus(kareler(t, [[0, { egil: .5, on: .4, ac: .7, w1: 0, w2: 0, h1: [32, -26], h2: [28, -24] }], [.35, { egil: .55, on: .45, w1: 1, w2: 1 }], [.95, { egil: 0, on: -.08, h1: [22, -118], h2: [14, -116] }], [1.3, { h1: [26, -112], h2: [16, -112], on: .04 }], [SER, { egil: 0, on: 0, ac: 0, w1: 0, w2: 0 }]]));
// kulağını yere koymak
export const dinleYer = t => { const u = YUM(kes(t / 1.1)); return durus({ egil: u, on: 1.22 * u, ac: 1.1 * u, h1: [40, -6], h2: [30, -5], w1: u, w2: u }); };

/* ================= üçüncü gün ================= */
// yatmış ekini kaldırmak: iki elle toplar, doğrultur, bırakır
export const EKIN_T = 2.3; export const ekinKaldir = t => durus(kareler(t, [[0, { egil: 0, on: 0, ac: .3, w1: 0, w2: 0, h1: [36, -8], h2: [30, -6] }], [.55, { egil: .95, on: .6, ac: 1, w1: 1, w2: 1, h1: [40, -5], h2: [32, -4] }], [1.15, { egil: .72, on: .34, h1: [38, -30], h2: [33, -26] }], [1.55, { egil: .72, on: .34, h1: [38, -31], h2: [33, -27], w1: 1, w2: 1 }], [EKIN_T, { egil: 0, on: 0, ac: 0, w1: 0, w2: 0 }]]));
export const canAl = t => durus(kareler(t, [[0, { egil: 0, on: 0, w1: 0, h1: [36, -4], ac: .3 }], [.5, { egil: .95, on: .62, w1: 1, ac: 1 }], [.75, { egil: .95, on: .62, h1: [36, -4] }], [1.5, { egil: 0, on: 0, ac: 0, h1: [25, -68], w1: 1 }]]), { esya: t > .68 ? 'can' : null });
export const canTut = t => durus({ on: .03, h1: [25, -68 + Math.sin(t * .9)] }, { esya: 'can' });
// hayvanı çevirmek: kollar açılır, bir iki sallanır
export const KOV = .85; export const kov = t => durus(kareler(t, [[0, { on: 0, w1: 0, w2: 0, h1: [30, -70], h2: [26, -66] }], [.2, { on: .12, w1: 1, w2: 1, h1: [40, -92], h2: [34, -84] }], [.4, { h1: [42, -76], h2: [37, -70] }], [.6, { h1: [40, -92], h2: [35, -86], w1: 1, w2: 1 }], [KOV, { on: 0, w1: 0, w2: 0 }]]));
// taş: çömelip almak, gövdeye yaslayıp taşımak, yerine koymak. Ağır taşta bel geriye gider.
export const TAS_AL = 1.25; export const tasAl = (ad, ag = 1) => t => durus(kareler(t, [[0, { egil: 0, on: 0, ac: .4, w1: 0, w2: 0, h1: [36, -10], h2: [30, -8] }], [.5, { egil: .95, on: .55, ac: 1.1, w1: 1, w2: 1 }], [.68, { egil: .95, on: .5, h1: [36, -10], h2: [30, -8] }], [TAS_AL, { egil: .12 * ag, on: -.13 * ag, ac: .5, h1: [25, -54], h2: [21, -48] }]]), { esya: t > .6 ? ad : null });
export const tasTut = (ad, ag = 1) => t => durus({ egil: .06 * ag, on: -.11 * ag, h1: [25, -54 + Math.sin(t * 2.1) * .7], h2: [21, -48] }, { esya: ad });
export const TAS_KOY = { ver: .62, son: 1.15 }; export const tasKoy = (ad, y) => t => { const al = kes(1 - y / 52); return durus(kareler(t, [[0, { egil: .1, on: -.08, ac: .5, h1: [25, -54], h2: [21, -48], w1: 1, w2: 1 }], [.5, { egil: .72 * al, on: .22 + .3 * al, ac: 1, h1: [43, -14 - y * .82], h2: [38, -11 - y * .82] }], [TAS_KOY.ver, { egil: .74 * al, on: .24 + .3 * al, h1: [44, -12 - y * .82], h2: [39, -9 - y * .82], w1: 1, w2: 1 }], [TAS_KOY.son, { egil: 0, on: 0, ac: 0, w1: 0, w2: 0 }]]), { esya: t < TAS_KOY.ver ? ad : null }); };
// kapı çalmak: üç vuruş
export const CAL = 1.5; export const kapiCal = t => { const w = (t - .35) / .24, vur = w > 0 && w < 3 ? Math.pow(Math.abs(Math.sin(w * Math.PI)), .7) : 0; return durus({ ...kareler(t, [[0, { on: 0, w1: 0 }], [.3, { on: .06, w1: 1 }], [1.1, { on: .06, w1: 1 }], [CAL, { on: 0, w1: 0 }]]), h1: [30 + 9 * vur, -90] }); };
export const cuvalTut = () => durus({ on: -.1, egil: .05, h1: [26, -56], h2: [22, -48] }, { esya: 'unc' });
// ateşe toprak atmak. u 0..1, üç avuç
export const toprakAt = u => { const w = u * 3, a = w - Math.floor(w); const q = kareler(a, [[0, { egil: .85, on: .5, h1: [26, -6], h2: [22, -5] }], [.35, { egil: .9, on: .55, h1: [28, -4], h2: [24, -3] }], [.62, { egil: .55, on: .3, h1: [38, -38], h2: [33, -34] }], [.78, { egil: .6, on: .45, h1: [48, -26], h2: [42, -22] }], [1, { egil: .85, on: .5, h1: [26, -6], h2: [22, -5] }]]); return durus({ ...q, ac: 1, w1: 1, w2: 1 }); };

/* ================= dördüncü gün ================= */
// ağacın kabuğunu elle yoklamak, siste eli önde yürümek
export const kabukTut = t => durus({ on: .1, h1: [35 + 1.6 * Math.sin(t * 1.3), -82 + 9 * Math.sin(t * .9)], h2: [30, -62 + 3 * Math.sin(t * 1.1)], w2: .8 });
// köpeği yatırmak: çömelir, eli sırtında aşağı bastırır
export const YATIR = 1.5; export const yatir = t => durus(kareler(t, [[0, { egil: 0, on: 0, ac: .3, w1: 0, h1: [34, -46] }], [.4, { egil: .7, on: .42, ac: .9, w1: 1, h1: [34, -44] }], [.95, { egil: .95, on: .5, h1: [35, -25] }], [1.25, { egil: .95, on: .5, h1: [35, -24], w1: 1 }], [YATIR, { egil: .5, on: .2, w1: 0 }]]));
// at ya da eşeğin burnunu avuçlamak
export const BURUN = 1.6; export const burun = y => t => durus(kareler(t, [[0, { on: 0, w1: 0, w2: 0, h1: [30, y + 6], h2: [22, y + 14] }], [.35, { on: .1, w1: 1, w2: 1, h1: [36, y], h2: [31, y + 13] }], [.75, { h1: [35, y + 3], h2: [31, y + 11] }], [1.2, { on: .1, h1: [36, y], h2: [31, y + 12], w1: 1, w2: 1 }], [BURUN, { on: 0, w1: 0, w2: 0 }]]));
// torba takmak, çana yün doldurmak, şal örtmek: elindekini yerine koyar
export const TAK = 1.8; export const tak = (ad, y, cok = 0) => t => durus(kareler(t, [[0, { egil: 0, on: 0, ac: .3, w1: 0, w2: 0, h1: [24, -64], h2: [20, -60] }], [.4, { egil: cok * .5, on: .05, w1: 1, w2: 1, h1: [26, -62], h2: [22, -58] }], [.85, { egil: cok, on: .12 + cok * .36, ac: .8, h1: [37, y], h2: [32, y + 5] }], [1.1, { h1: [34, y - 4], h2: [36, y + 3] }], [1.35, { egil: cok, on: .12 + cok * .36, h1: [37, y + 2], h2: [31, y], w1: 1, w2: 1 }], [TAK, { egil: 0, on: 0, ac: 0, w1: 0, w2: 0 }]]), { esya: t > .3 && t < 1.05 ? ad : null });
// eski eşyayı yerden almak, taşımak, ağacın dibine bırakmak
export const YUK_AL = 1.4; export const yukAl = ad => t => durus(kareler(t, [[0, { egil: 0, on: 0, ac: .4, w1: 0, w2: 0, h1: [38, -22], h2: [30, -20] }], [.5, { egil: .92, on: .5, ac: 1.1, w1: 1, w2: 1 }], [.72, { egil: .92, on: .48, h1: [38, -22], h2: [30, -20] }], [YUK_AL, { egil: .1, on: -.12, ac: .5, h1: [27, -58], h2: [21, -52] }]]), { esya: t > .62 ? 'y_' + ad : null });
export const yukTut = ad => t => durus({ egil: .07, on: -.12, h1: [27, -58 + Math.sin(t * 2) * .7], h2: [21, -52] }, { esya: 'y_' + ad });
export const YUK_BIRAK = { ver: .85, son: 1.6 }; export const yukBirak = ad => t => durus(kareler(t, [[0, { egil: .1, on: -.1, ac: .5, h1: [27, -58], h2: [21, -52], w1: 1, w2: 1 }], [.7, { egil: .92, on: .5, ac: 1.1, h1: [40, -22], h2: [32, -20] }], [YUK_BIRAK.ver, { egil: .92, on: .5, h1: [40, -20], h2: [32, -18], w1: 1, w2: 1 }], [1.1, { egil: .8, on: .4, h1: [36, -26], w1: .9, w2: .4 }], [YUK_BIRAK.son, { egil: 0, on: 0, ac: 0, w1: 0, w2: 0 }]]), { esya: t < YUK_BIRAK.ver ? 'y_' + ad : null });
// çöken eşeği yularından kaldırmak. u 0..1
export const kaldirEsek = u => { const w = u * 3, a = w - Math.floor(w), q = kareler(a, [[0, { egil: .28, on: .16, h1: [31, -48], h2: [26, -46] }], [.45, { egil: .22, on: -.3, h1: [20, -62], h2: [15, -58] }], [.75, { egil: .2, on: -.32, h1: [19, -64], h2: [14, -60] }], [1, { egil: .28, on: .16, h1: [31, -48], h2: [26, -46] }]]); return durus({ ...q, ac: 1.2 }); };
export const fenerTut = t => durus({ on: .03, h1: [27, -78 + Math.sin(t * 1.4)] }, { esya: 'fener' });
export const fenerKaldir = t => { const u = YUM(kes(t / .7)); return durus({ on: .05 + .06 * u, h1: [27 + 5 * u, -78 - 30 * u] }, { esya: 'fener' }); };

/* ================= beşinci gün ================= */
// rüzgârda kayaya yaslanmak: bir el kayada, öbürü eşeğin ipinde
export const siper = t => durus({ egil: .34 + .02 * Math.sin(t * 7), on: -.1 + .015 * Math.sin(t * 5), ac: 1.15, h1: [19, -97 + Math.sin(t * 6)], h2: [-15, -62 + Math.sin(t * 8)] });
export const siperOba = t => durus({ egil: .4 + .02 * Math.sin(t * 7), on: .16, ac: 1, h1: [19, -88], h2: [13, -84] });
export const ipTut = f => durus({ on: .05 + .015 * Math.sin(12.566 * f), h2: [-14, -66], h1: [8, -70], w1: .0 });
// taşı itmek: üç yüklenme. u 0..1
export const itis = u => { const w = Math.min(2.999, u * 3), i = Math.floor(w), a = w - i; return (i + YUM(kes((a - .3) / .55))) / 3; };
export const tasIt = u => { const a = u * 3 - Math.floor(u * 3), q = kareler(a, [[0, { egil: .62, on: .42, h1: [37, -26], h2: [33, -17] }], [.3, { egil: .56, on: .34, h1: [36, -27], h2: [32, -18] }], [.8, { egil: .52, on: .72, h1: [44, -24], h2: [39, -15] }], [1, { egil: .62, on: .42, h1: [37, -26], h2: [33, -17] }]]); return durus({ ...q, ac: 1.5 }); };
// balta: dört vuruş. Balta geriden gelir, gövdede durur
export const VUR4 = 4; export const baltaVur = u => { const a = u * VUR4 - Math.floor(u * VUR4), q = kareler(a, [[0, { egil: .22, on: .34, h1: [36, -44], h2: [30, -40], b: 1.75 }], [.14, { egil: .22, on: .34, h1: [36, -44], h2: [30, -40], b: 1.75 }], [.62, { egil: .04, on: -.2, h1: [2, -112], h2: [4, -104], b: -.7 }], [.72, { egil: .04, on: -.2, h1: [2, -112], h2: [4, -104], b: -.75 }], [.9, { egil: .24, on: .38, h1: [37, -42], h2: [31, -38], b: 1.8 }], [1, { egil: .22, on: .34, h1: [36, -44], h2: [30, -40], b: 1.75 }]]); return durus({ ...q, ac: 1.1 }, { balta: q.b }); };
export const buda = t => { const a = (t * 1.5) % 1, k = a < .6 ? YUM(a / .6) : 1 - Math.pow((a - .6) / .4, 2); return durus({ egil: .55, on: .5, ac: 1.1, h1: [36 - 14 * k, -22 - 46 * k], h2: [30 - 12 * k, -20 - 42 * k] }, { balta: 1.9 - 1.9 * k }); };
// ağacı itmek ve karşıdan çekmek
export const agacIt = f => durus({ egil: .55 + .04 * Math.sin(12.566 * f), on: .56, ac: 1.2, h1: [42, -19], h2: [35, -17] });
export const ucTut = t => durus({ egil: .8, on: .48 + .04 * Math.sin(t * 4), ac: 1.2, h1: [40, -13], h2: [33, -11] });
export const ortKoy = u => { const a = u * 4 - Math.floor(u * 4); return durus({ ...kareler(a, [[0, { egil: .85, on: .5, h1: [28, -12], h2: [23, -10] }], [.35, { egil: .72, on: .3, h1: [30, -34], h2: [26, -30] }], [.7, { egil: .95, on: .62, h1: [46, -6], h2: [39, -5] }], [1, { egil: .85, on: .5, h1: [28, -12], h2: [23, -10] }]]), ac: 1.1 }); };
// köprüyü çekmek: ağırlığını geriye verir
export const kopruCek = u => { const a = u * 3 - Math.floor(u * 3); return durus({ ...kareler(a, [[0, { egil: .7, on: .34, h1: [38, -15], h2: [32, -13] }], [.35, { egil: .74, on: .2, h1: [36, -17], h2: [30, -15] }], [.8, { egil: .62, on: -.3, h1: [29, -27], h2: [24, -24] }], [1, { egil: .7, on: .34, h1: [38, -15], h2: [32, -13] }]]), ac: 1.4 }); };
export const dengele = t => durus({ egil: .3, on: .2 + .03 * Math.sin(t * 6), ac: 1.3, h1: [7, -61], h2: [12, -64], w1: 1, w2: 1 });
export const tufekDur = t => durus({ egil: .1, on: .04, ac: .8, h1: [17, -78 + .6 * Math.sin(t * 2)], h2: [36, -84] }, { esya: 'tufekE' });
export const sicraGeri = t => durus(kareler(t, [[0, { egil: .1, on: .2, ac: .4, w1: 1, w2: 1, h1: [30, -84], h2: [26, -80] }], [.25, { egil: .7, on: .1 }], [.5, { egil: .05, on: -.35, h1: [36, -108], h2: [30, -100] }], [.95, { egil: 1, on: -.2, ac: 1.4, h1: [-16, -10], h2: [-10, -12] }], [2.2, { egil: 1, on: -.1 }], [2.9, { egil: .1, on: 0, w1: 0, w2: 0, ac: .3 }]]));
export const diz = t => durus(kareler(t, [[0, { egil: 0, on: 0, ac: .3, w1: 0, w2: 0, h1: [36, -6], h2: [30, -5] }], [.35, { egil: 1, on: .7, ac: 1.2, w1: 1, w2: 1 }], [99, { egil: 1, on: .6 }]]));

/* ================= altıncı gün ================= */
// kazmak: kazma yukarıdan iner, saplanır, toprağı kendine çeker
export const VUR6 = 5; export const kaz = u => { const a = u * VUR6 - Math.floor(u * VUR6), q = kareler(a, [[0, { egil: .5, on: .5, h1: [38, -26], h2: [30, -24], b: 2.2 }], [.18, { egil: .44, on: .34, h1: [30, -30], h2: [22, -28], b: 2.05 }], [.6, { egil: .06, on: -.16, h1: [6, -108], h2: [6, -98], b: -.5 }], [.68, { egil: .06, on: -.16, h1: [6, -108], h2: [6, -98], b: -.55 }], [.88, { egil: .52, on: .54, h1: [39, -25], h2: [31, -23], b: 2.25 }], [1, { egil: .5, on: .5, h1: [38, -26], h2: [30, -24], b: 2.2 }]]); return durus({ ...q, ac: 1.2 }, { kazma: q.b }); };
// çadır ipine asılmak: iki el ipte, gövde geriye yatar, sonra el değiştirir
export const ipCek = u => { const k = u * 6, w = k - Math.floor(k), r = Math.floor(k) % 2, q = kareler(w, [[0, { egil: .2, on: .02, a: [34, -78], b: [26, -72] }], [.55, { egil: .46, on: -.42, a: [16, -62], b: [22, -68] }], [.78, { egil: .4, on: -.34, a: [18, -64], b: [32, -78] }], [1, { egil: .2, on: .02, a: [26, -72], b: [34, -78] }]]); return durus({ ...q, ac: 1.5, h1: r ? q.b : q.a, h2: r ? q.a : q.b }); };
export const gerTut = t => durus({ egil: .2 + .02 * Math.sin(t * 2), on: -.2 + .02 * Math.sin(t * 1.7), ac: 1.3, h1: [24, -72], h2: [18, -66] });
// kırkmak: bir el koyunun sırtında, öbüründe kırklık; el boydan boya ilerler
export const kirk = u => { const w = u * 9, a = w - Math.floor(w); return durus({ egil: .74, on: .46, ac: 1.1, h1: [24 + 26 * u + 3 * Math.sin(a * 6.283), -31 + 3 * Math.cos(a * 6.283)], h2: [36 + 14 * u, -40] }, { esya: 'kirklik' }); };
// ot koparmak
export const KOPAR = { al: .72, son: 1.5 }; export const kopar = t => durus(kareler(t, [[0, { egil: 0, on: 0, ac: .3, w1: 0, h1: [36, -8] }], [.5, { egil: .95, on: .62, ac: 1, w1: 1, h1: [37, -5] }], [KOPAR.al, { egil: .95, on: .6, h1: [36, -4] }], [.86, { egil: .9, on: .5, h1: [33, -16] }], [KOPAR.son, { egil: 0, on: 0, ac: 0, w1: 0, h1: [25, -62] }]]), { esya: t > KOPAR.al ? 'ot' : null });
// çömelip helkeyi suya daldırmak, kaldırmak, taşımak
export const DOLDUR = 2; export const doldur = t => durus(kareler(t, [[0, { egil: 0, on: 0, ac: .3, w1: 0, h1: [30, -40] }], [.55, { egil: .9, on: .6, ac: 1, w1: 1, h1: [42, -22] }], [1.15, { egil: .95, on: .62, h1: [44, -17] }], [DOLDUR, { egil: .06, on: -.08, ac: .4, h1: [16, -44], w1: 1 }]]), { esya: 'helke' });
export const helkeTut = t => durus({ egil: .04, on: -.07 + .01 * Math.sin(t * 2), h1: [15 + Math.sin(t * 5) * .8, -44] }, { esya: 'helke' });
// höllük: çömelip toprağı elemek, sinide ısıtmak
export const ele = u => { const a = u * 40; return durus({ egil: .92, on: .4, ac: 1, h1: [36 + 4 * Math.sin(a), -30], h2: [29 + 4 * Math.sin(a), -29] }, { esya: 'kap' }); };

/* ================= yedinci gün ================= */
// elini gözüne siper eder, hafif öne eğilir
export const siperBak = t => durus({ egil: .12, on: .1 + .02 * Math.sin(t * .8), h1: [17, -103 + .6 * Math.sin(t * 1.3)], h2: [14, -58], w2: .5 });
// iki elini açar, omuz hizasında tutar: tüfek yok
export const elGoster = t => durus({ on: -.02, h1: [31, -96 + .8 * Math.sin(t * 1.6)], h2: [22, -98 + .8 * Math.sin(t * 1.4 + 1)] });
// elini göğsüne koyar, başını eğer
export const SELAM7 = 2; export const selamVer = t => durus(kareler(t, [[0, { on: 0, w1: 0, h1: [16, -80] }], [.4, { on: .16, w1: 1 }], [1.4, { on: .16, w1: 1 }], [SELAM7, { on: 0, w1: 0 }]]));
// avucunu ağzına götürür: su
export const suIste = t => { const k = Math.sin(kes((t - .3) / 1.4) * 3.1416); return durus({ egil: 0, on: .02 - .05 * k, h1: [30 - 14 * k, -70 - 28 * k], w1: kes(t / .3) * kes((2 - t) / .3) }); }; export const SU7 = 2;
// eliyle yeri gösterir
export const yerGoster = t => durus(kareler(t, [[0, { on: 0, w1: 0, h1: [30, -70], egil: 0 }], [.4, { on: .16, w1: 1, h1: [42, -58], egil: .12 }], [1.5, { on: .18, w1: 1, h1: [43, -56] }], [2, { on: 0, w1: 0, egil: 0 }]]));
// iki elini yanağına koyar: uyku
export const uykuGoster = t => durus(kareler(t, [[0, { on: 0, w1: 0, w2: 0, h1: [22, -92], h2: [17, -92] }], [.4, { on: .1, w1: 1, w2: 1, h1: [16, -99], h2: [12, -98] }], [1.5, { on: .12 }], [2, { on: 0, w1: 0, w2: 0 }]]));
export const capaTut = t => durus({ on: .01, h1: [23, -70 + .5 * Math.sin(t * 1.2)] }, { esya: 'capa' });
export const capaKaldir = t => { const u = YUM(kes(t / .35)); return durus({ on: -.06 * u, h1: [23 - 2 * u, -70 - 12 * u], h2: [28, -56 - 12 * u] }, { esya: 'capa' }); };
export const elindeTut = ad => t => durus({ on: 0, h1: [27, -66 + .5 * Math.sin(t * 1.5)], h2: [24, -63] }, { esya: ad });
export const VER7 = 1.7; export const ver7 = ad => t => durus(kareler(t, [[0, { on: 0, w1: 1, w2: 1, h1: [27, -66], h2: [24, -63] }], [.6, { on: .16, h1: [42, -72], h2: [38, -69] }], [1.15, { on: .16, h1: [42, -72], h2: [38, -69] }], [VER7, { on: 0, w1: 0, w2: 0, h1: [30, -68], h2: [26, -66] }]]), { esya: t < .85 ? ad : null });
export const IC7 = 2.4; export const kaseIc = t => durus(kareler(t, [[0, { on: 0, w1: 1, w2: 1, h1: [27, -66], h2: [24, -63] }], [.6, { on: -.06, h1: [15, -94], h2: [12, -92] }], [1.6, { on: -.12, h1: [15, -97], h2: [12, -95] }], [IC7, { on: 0, h1: [27, -66], h2: [24, -63] }]]), { esya: 'kase7' });
