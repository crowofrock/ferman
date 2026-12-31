// Yürüyüş ölçüleri. Birim: 66 piksel = 1 metre. Kaynaklar docs/arastirma.md bölüm 6'da.
// Yerdeki ayak dünyaya göre durur; gövde üstünden geçer. Bu yüzden ayak kaymaz.
export const PM = 66, BOY = 1.16;
const TAU = Math.PI * 2, kes = f => f - Math.floor(f);
// f: evre, adim: tam adım boyu, basma: ayağın yerde kalma oranı, kalk: ayağın kalkışı, k: 0 durur, 1 yürür
export function ayak(f, adim, basma, kalk, k) {
  f = kes(f); const A = adim * basma * k;
  if (f < basma) { const u = f / basma; return { x: (.5 - u) * A, y: 0, sal: 0, u }; }
  const u = (f - basma) / (1 - basma), e = u * u * (3 - 2 * u), s = Math.sin(Math.PI * u);
  return { x: (e - .5) * A, y: -kalk * s * k, sal: s * k, u };
}
// yanal sıralı yürüyüş: sol arka, sol ön, sağ arka, sağ ön; aralar dörtte bir
export const DORT = { solArka: 0, solOn: .25, sagArka: .5, sagOn: .75 };
// sönümlü yay ve sarkaç: kuyruk, etek, püskül, yular
export class Sarkac {
  constructor(boy, sonum = .22) { this.a = 0; this.v = 0; this.w = Math.sqrt(9.81 * PM / boy) * .55; this.z = sonum; this.boy = boy; }
  ilerle(dt, ivme, ruzgar = 0) { const n = Math.max(1, Math.ceil(dt / .012)), h = dt / n; for (let i = 0; i < n; i++) { this.v += (-this.w * this.w * Math.sin(this.a - ruzgar) - 2 * this.z * this.w * this.v - ivme / this.boy) * h; this.a += this.v * h; } this.a = Math.max(-1.1, Math.min(1.1, this.a)); return this.a; }
}
export class Yay { constructor(x = 0, w = 6, z = 1) { this.x = x; this.v = 0; this.w = w; this.z = z; } git(dt, h) { const n = Math.max(1, Math.ceil(dt / .012)), q = dt / n; for (let i = 0; i < n; i++) { this.v += ((h - this.x) * this.w * this.w - 2 * this.z * this.w * this.v) * q; this.x += this.v * q; } return this.x; } }
export const RZ = { g: 0 }; // esinti: 0 yok, 1 sert
export const ruzgar = (t, x) => RZ.g * (.75 + .3 * Math.sin(t * 6.3 + x * .02) + .16 * Math.sin(t * 11 + x * .05)) + .10 + .09 * Math.sin(t * .7 + x * .003) + .05 * Math.sin(t * 1.9 + x * .008);
// türlere göre tam adım boyu (yerel piksel): at cidago boyu kadar, insan boyunun beşte dördü kadar
export const ADIM = { at: 98, esek: 70, koyun: 52, keci: 54, kopek: 62, insan: 90, cocuk: 60 };
export const evreHizi = (tur, v) => { const a = ADIM[tur] * BOY * (.82 + .2 * Math.min(v > 180 ? 2.5 : 1.7, v / 84)); return { adim: a / BOY, df: v / a }; };
export const bob = (f, h = 1.3) => -h * Math.cos(2 * TAU * (f - .3));
