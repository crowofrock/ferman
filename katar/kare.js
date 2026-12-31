// Resim: canlı gökyüzü, boyalı katmanlar, ışık, ateş, kamera
import * as THREE from '../lib/three.module.min.js';
import * as M from './manzara.js';
import { rng, hex } from './firca.js';
import { turnalar } from './kus.js';
const H = M.H, bek = () => new Promise(r => setTimeout(r)), GEN = 3000;
// od: ateşin yeri ve gücü. gun: 0 şafak, .5 öğle, .9 gün batımı, 1 alaca, 1.2 gece
export const S = { kx: 1000, GW: 1920, t: 0, gun: .35, zoom: 1, zh: 1, zx: 0, zy: 0, az: false, isk: 0, od: null, pus: 0, kus: -1, karalt: 0, su: 0, sis: 0, huz: 0, kg: null, fen: [], acik: null };
const ren = new THREE.WebGLRenderer({ canvas: document.querySelector('#resim'), antialias: false }); ren.outputColorSpace = THREE.LinearSRGBColorSpace;
const sah = new THREE.Scene(), kam = new THREE.OrthographicCamera(0, 1920, 0, -H, -10, 10);
const nz = (() => { const N = 256, d = new Uint8Array(N * N * 4), r = rng(3), per = (x, y, P, s) => { const h = (i, j) => { let q = Math.imul(((i % P) + P) % P + s, 374761393) + Math.imul(((j % P) + P) % P, 668265263) | 0; q = Math.imul(q ^ (q >>> 13), 1274126177); return ((q ^ (q >>> 16)) >>> 0) / 4294967296; }; const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return h(i, j) * (1 - f) * (1 - g) + h(i + 1, j) * f * (1 - g) + h(i, j + 1) * (1 - f) * g + h(i + 1, j + 1) * f * g; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0, a = .5, P = 5; for (let o = 0; o < 4; o++) { s += a * per(x / N * P, y / N * P, P, o * 77); a *= .5; P *= 2; } const k = (y * N + x) * 4; d[k] = s / .94 * 255; d[k + 1] = r() * 255; /* keten dokusu */ d[k + 2] = 255 * (.5 + .2 * Math.sin(x * Math.PI / 2 + per(x / 8, y / 8, 32, 9)) * (y % 4 < 2 ? 1 : -1) + .3 * (per(x / 2, y / 2, 128, 5) - .5) + .3 * (per(x / 16, y / 2, 128, 7) - .5)); d[k + 3] = 255; }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
const v3 = () => ({ value: new THREE.Vector3() }), U = { n: { value: nz }, z: { value: 0 }, kayma: { value: 0 }, isik: v3(), ek: v3(), sisk: { value: 1 }, isk: { value: 0 }, od: { value: new THREE.Vector4(0, 0, 1, 0) }, g1: v3(), g2: v3(), g3: v3(), bs: v3(), bl: v3(), gc: v3(), gun: v3(), gun2: v3(), ay: { value: new THREE.Vector4() }, yil: { value: 0 }, pus: { value: 0 }, GW: { value: 1920 }, kar: { value: 0 }, guz: { value: 0 }, kg: { value: new THREE.Vector4(0, 1, 0, 0) } };
const ortak = `varying vec2 v; uniform sampler2D t,n; uniform float z,kayma,sisk,isk,yil,pus,GW,guz; uniform vec3 isik,ek,g1,g2,g3,bs,bl,gc,gun,gun2; uniform vec4 od,ay,kg;
  float N(vec2 p){ return texture2D(n,p).r; }
  vec3 bez(vec3 r){ vec3 b=texture2D(n,gl_FragCoord.xy/512.).rgb; float l=dot(r,vec3(.3,.59,.11)); r*=1.+(b.b-.5)*.16*(1.15-l); return r+(b.g-.5)*.02; }
  vec3 ates(vec2 w,float ezik){ vec2 d=(w-od.xy)*vec2(1.,ezik); float q=dot(d,d)/(od.z*od.z); return vec3(1.55,.80,.33)*od.w/(1.+q*3.4)*smoothstep(3.2,.6,q)+(kg.w>.001?vec3(1.08,.90,.66)*kg.w*smoothstep(kg.x-260.,kg.x+60.,w.x)*(1.-smoothstep(kg.y-60.,kg.y+260.,w.x))*exp(-pow((w.y-kg.z)/170.,2.)):vec3(0.)); }
  vec3 guzle(vec3 r,vec2 p){ float y=clamp((r.g-max(r.r*.94,r.b))*5.,0.,1.)*guz, m=dot(r,vec3(.3,.59,.11)); vec3 a=mix(vec3(1.34,.98,.44),vec3(1.42,.76,.40),smoothstep(.42,.66,N(p*.0016+.31))); return mix(r,m*a*1.04+vec3(.03,.012,0.),y*(.62+.3*N(p*.004)))*mix(vec3(1.),vec3(1.05,.985,.90),guz*.7); } // yeşil sararır, gri kalır
  vec3 bitir(vec3 r,vec3 at){ float l=dot(r,vec3(.3,.59,.11)); r=mix(vec3(l),r,.96); return bez(r*(isik+at)+ek); }`;
const vs = 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const harman = { transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
const levha = (w, h, sira, frag, u = {}, o = {}) => { const m = new THREE.ShaderMaterial({ ...harman, ...o, uniforms: { ...U, ...u }, vertexShader: vs, fragmentShader: ortak + frag }), e = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(w / 2, -h / 2, 0), m); e.renderOrder = sira; e.frustumCulled = false; sah.add(e); return e; };
/* ---- gökyüzü: saate göre değişen boya, güneş, ay, yıldız ---- */
levha(GEN, H, -3, `void main(){ vec2 p=vec2(v.x*${GEN}.,(1.-v.y)*${H}.); vec2 e=mat2(.985,-.17,.17,.985)*p;
  float a=N(e*vec2(.00042,.0019)+vec2(z*.0009,0.)),b=N(e*vec2(.0013,.0068)+vec2(.3+z*.0014,.1)),c=N(e*vec2(.004,.021)+.6);
  float y=p.y/690.+(a-.5)*.34+(b-.5)*.15+(c-.5)*.05; vec3 r=y<.5?mix(g1,g2,smoothstep(-.05,.52,y)):mix(g2,g3,smoothstep(.48,1.02,y)); r*=1.+(b-.5)*.09+(c-.5)*.04;
  float d=length(p-gun.xy); r+=gc*gun.z*(exp(-d/110.)*.40+exp(-d/480.)*.27); r=mix(r,min(gc*1.25+.18,vec3(1.)),smoothstep(37.,32.,d+(c-.5)*9.)*min(1.,gun.z*1.3)*.96);
  if(yil>.01){ for(int k=0;k<2;k++){ float o=k==0?46.:21.; vec2 g=floor(p/o); vec4 h=texture2D(n,(g+.5)/256.+float(k)*.31); vec2 m=(g+vec2(h.g,texture2D(n,(g.yx+9.5)/256.).g))*o; float s=texture2D(n,(g+77.5)/256.).g; float q=length(p-m); float par=(s>.55?1.:0.)*(k==0?1.:.5); r+=vec3(.95,.93,.85)*yil*par*smoothstep(k==0?2.6*s:1.3,0.,q)*(.7+.3*sin(z*(1.+s*3.)+s*40.))*smoothstep(700.,250.,p.y); } float sy=N(vec2(e.x*.0009+e.y*.0011,e.y*.0008-e.x*.0006)); r+=vec3(.10,.11,.17)*yil*smoothstep(.5,.85,sy)*smoothstep(620.,150.,p.y); }
  if(ay.w>.01){ float q=length(p-ay.xy)+(c-.5)*3.; float dolu=smoothstep(ay.z+1.5,ay.z-1.5,q); float lek=N((p-ay.xy)*.009+.2); r+=vec3(.42,.5,.66)*ay.w*(exp(-q/70.)*.55+exp(-q/330.)*.34); r=mix(r,vec3(.97,.95,.86)*(.86+.2*lek),dolu*ay.w); }
  gl_FragColor=vec4(bez(r),1.); }`);
/* ---- boyalı katman ---- */
const L = []; let GRUP = '';
function katman(cv, q) {
  const [, hiz, sira, o = {}] = q, t = new THREE.CanvasTexture(cv); t.premultiplyAlpha = true; t.wrapS = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; const off = { value: 0 };
  const e = levha(GEN, H, sira, o.bulut ? `uniform float off,w; // bulut: ışığı saatten alır, kendi içinde ağır ağır kıvrılır
      void main(){ vec2 p=vec2(off+v.x*${GEN}.,v.y*${H}.); vec2 d=vec2(N(p*.0011+vec2(z*.0016,0.)),N(p*.0012+vec2(.4,z*.0013)))-.5; vec2 q=p+d*26.+(vec2(N(p*.009),N(p*.0093+.5))-.5)*9.; vec2 uv=vec2(q.x/w,q.y/${H}.); vec4 c=texture2D(t,uv); c=mix(c,(texture2D(t,uv+vec2(2./w,0.))+texture2D(t,uv-vec2(2./w,0.))+texture2D(t,uv+vec2(0.,2./${H}.))+texture2D(t,uv-vec2(0.,2./${H}.)))*.25,.7);
        if(c.a<.004) discard; float l=c.r/c.a; vec2 e=vec2(v.x*${GEN}.,(1.-v.y)*${H}.); float u=length(e-gun.xy),m=length(e-ay.xy); vec3 r=mix(bs,bl,smoothstep(.12,.95,l)); r+=gc*gun.z*exp(-u/300.)*(.12+.36*l)*(1.25-c.a*.6)+vec3(.3,.36,.48)*ay.w*exp(-m/240.)*(1.2-c.a*.6); r*=1.+(N(p*.006)-.5)*.1; r=mix(r,g3,smoothstep(.62,.40,v.y)*.5); gl_FragColor=vec4(bez(r)*c.a,c.a)*${(o.a ?? .97).toFixed(2)}; }`
    : `uniform float g,k,sal,off,w,dal,yer; uniform vec4 sis;
      void main(){ vec2 p=vec2(off+v.x*${GEN}.,v.y*${H}.);
        vec2 d=vec2(N(p*.0021)+.5*N(p*.0083),N(p*.0023+.37)+.5*N(p*.0079+.6))-.75; // el titremesi
        vec2 q=p+d*dal; q.x+=sal*(sin(z*1.3+p.x*.006)+.5*sin(z*2.3+p.x*.017))*max(0.,v.y-.02);
        vec2 uv=vec2(q.x/w,q.y/${H}.); vec4 c=texture2D(t,uv);
        c=mix(c,(texture2D(t,uv+vec2(1.4/w,0.))+texture2D(t,uv-vec2(1.4/w,0.))+texture2D(t,uv+vec2(0.,1.4/${H}.))+texture2D(t,uv-vec2(0.,1.4/${H}.)))*.25,.55); // yaş boya: komşu renkler birbirine karışır
        if(c.a<.004) discard; vec3 r=c.rgb/c.a; r*=1.+(N(p*.0052)-.5)*.12;
        float h=N(vec2(p.x*.00026*k-z*.0046,p.y*.0011*k+.2))*.8+N(vec2(p.x*.0011*k-z*.017,p.y*.004*k))*.2;
        float s=smoothstep(.42,.62,h)*g*min(1.,isik.r*1.2); r=mix(r,r*vec3(.62,.74,.85)+vec3(.0,.01,.025),s); r*=1.+(1.-smoothstep(.34,.5,h))*g*.08;
        vec3 at=vec3(0.); if(yer>.5) at=ates(vec2(p.x,${H}.-p.y),2.3);
        if(guz>.01) r=guzle(r,p); r=bitir(r,at); vec3 hv=mix(sis.rgb*isik,g3*.92,.55); r=mix(r,hv,clamp(sis.a*sisk*smoothstep(.62,.12,v.y+(N(p*.0012+z*.002)-.5)*.16),0.,.94));
        gl_FragColor=vec4(r*c.a,c.a); }`, { t: { value: t }, off, w: { value: cv.width }, g: { value: o.golge || 0 }, k: { value: o.olcek || 1 }, sis: { value: new THREE.Vector4(...(o.sis || [.86, .84, .79, 0])) }, sal: { value: o.salla || 0 }, dal: { value: o.dalga ?? 3 }, yer: { value: hiz === 1 ? 1 : 0 } });
  e.position.y = -(o.dy || 0); L.push({ e, hiz, off, es: o.es || 0, t });
}
// ad: [boyayan, en, sona bağlansın mı]
const RESIM = { bulut: [M.bulut, 3400], tul: [M.tul, 3000], dag: [M.buyukDag, 3400], uzak: [M.uzakTepe, 3900], orta: [M.ortaTepe, 5000], yakin: [M.yakinSirt, M.YOL], on: [M.onPlan, 5600, 1], ova: [M.ovaOrta, 4200], kyer: [M.kislakYer, M.KIS], gark: [M.gecitArka, 3600], gyer: [M.gecitYer, M.GEC], dark: [M.dereArka, 3600], dyer: [M.dereYer, M.DER], karka: [M.koyArka, 4000], koyer: [M.koyYer, M.KOYW], ouzak: [M.ormanUzak, 3400], oark: [M.ormanArka, 4200], oyer: [M.ormanYer, M.ORM], oon: [M.ormanOn, 5600, 1], kvadi: [M.kayaVadi, 3600], kark: [M.kayaArka, 4000], kayer: [M.kayaYer, M.KAY], kaon: [M.kayaOn, 5600, 1], dzova: [M.duzOva, 4400], dzyer: [M.duzYer, M.DUZ], yyova: [M.yylaOva, 4400], yyyer: [M.koy7Yer, M.YYL], asagi: [M.asagiKoy, 2400, 1], g9ova: [M.guzOva, 4400], g9yol: [M.guzYer, M.KIS], g9yer: [M.kisYer, M.K9.W], g9on: [M.guzOn, 5600, 1], k9dag: [M.karDag, 3400], k9ova: [M.karOva, 4400], k9yer: [M.karYer, M.K9.W], k9on: [M.karOn, 5600, 1], b11yer: [M.baharYer, M.K9.W] };
const GOK = [['tul', .012, -2, { bulut: 1, es: 2.6, a: .8 }], ['bulut', .03, -1, { bulut: 1, es: 6.5 }]];
const SAHNE = {
  yol: [...GOK, ['dag', .07, 1, { golge: .4, olcek: .8, sis: [.86, .87, .86, .55], dalga: 4, dy: 96 }], ['uzak', .16, 2, { golge: .55, sis: [.85, .88, .84, .6], dy: 48 }], ['orta', .36, 3, { golge: .75, sis: [.84, .88, .78, .36], dy: 26 }], ['yakin', 1, 4, { golge: .8 }], ['on', 1.55, 6, { golge: .4, salla: 5 }]],
  kislak: [...GOK, ['dag', .05, 1, { golge: .3, sis: [.85, .87, .88, .8], dalga: 4, dy: 236 }], ['ova', .34, 3, { golge: .5, sis: [.86, .87, .8, .34] }], ['kyer', 1, 4, { golge: .3 }], ['on', 1.5, 6, { golge: .3, salla: 5, dy: 60 }]],
  gecit: [...GOK, ['dag', .06, 1, { golge: .3, sis: [.8, .85, .9, .5], dy: 60 }], ['gark', .42, 3, { golge: .4, sis: [.78, .83, .88, .4] }], ['gyer', 1, 4, { golge: .3 }], ['on', 1.55, 6, { golge: .3, salla: 4, dy: 40 }]],
  dere: [...GOK, ['dag', .06, 1, { golge: .35, sis: [.84, .87, .88, .5], dalga: 4, dy: 40 }], ['dark', .4, 3, { golge: .5, sis: [.82, .87, .84, .42] }], ['dyer', 1, 4, { golge: .45 }], ['on', 1.6, 6, { golge: .3, salla: 5, dy: 128 }]],
  orman: [...GOK, ['ouzak', .16, 2, { golge: .2, sis: [.80, .86, .86, .6], dalga: 4 }], ['oark', .44, 3, { golge: .5, olcek: 1.6, sis: [.78, .85, .83, .34] }], ['oyer', 1, 4, { golge: .55, olcek: 2.2 }], ['oon', 1.5, 6, { golge: .2 }]],
  kaya: [...GOK, ['dag', .05, 1, { golge: .35, sis: [.84, .87, .9, .55], dalga: 4, dy: 10 }], ['kvadi', .14, 2, { golge: .6, sis: [.82, .87, .89, .5] }], ['kark', .4, 3, { golge: .4, sis: [.80, .85, .89, .42] }], ['kayer', 1, 4, { golge: .4, olcek: 1.4 }], ['kaon', 1.6, 6, { golge: .2 }]],
  duz: [...GOK, ['dag', .04, 1, { golge: .35, sis: [.85, .88, .89, .62], dalga: 4, dy: 128 }], ['dzova', .26, 3, { golge: .75, sis: [.86, .88, .80, .34] }], ['dzyer', 1, 4, { golge: .7 }], ['on', 1.55, 6, { golge: .3, salla: 7, dy: 116 }]],
  duzyol: [...GOK, ['dag', .04, 1, { golge: .35, sis: [.85, .88, .89, .62], dalga: 4, dy: 128 }], ['dzova', .26, 3, { golge: .75, sis: [.86, .88, .80, .34] }], ['kyer', 1, 4, { golge: .45 }], ['on', 1.55, 6, { golge: .3, salla: 7, dy: 116 }]],
  yolyy: [...GOK, ['dag', .04, 1, { golge: .35, sis: [.85, .88, .89, .6], dalga: 4, dy: 158 }], ['yyova', .26, 3, { golge: .75, sis: [.86, .89, .82, .3] }], ['kyer', 1, 4, { golge: .45 }], ['on', 1.55, 6, { golge: .3, salla: 7, dy: 116 }]],
  koy7: [...GOK, ['dag', .04, 1, { golge: .35, sis: [.85, .88, .89, .6], dalga: 4, dy: 158 }], ['yyova', .26, 3, { golge: .75, sis: [.86, .89, .82, .3] }], ['yyyer', 1, 4, { golge: .6 }], ['on', 1.55, 6, { golge: .3, salla: 7, dy: 116 }]],
  guzyol: [...GOK, ['dag', .04, 1, { golge: .35, sis: [.86, .87, .88, .5], dalga: 4, dy: 128 }], ['g9ova', .26, 3, { golge: .75, sis: [.88, .87, .82, .3] }], ['g9yol', 1, 4, { golge: .45 }], ['g9on', 1.55, 6, { golge: .3, salla: 7, dy: 96 }]],
  kis9: [...GOK, ['dag', .04, 1, { golge: .35, sis: [.86, .87, .88, .5], dalga: 4, dy: 128 }], ['g9ova', .26, 3, { golge: .75, sis: [.88, .87, .82, .3] }], ['g9yer', 1, 4, { golge: .55 }], ['g9on', 1.55, 6, { golge: .3, salla: 7, dy: 116 }]],
  kar9: [...GOK, ['k9dag', .04, 1, { golge: .3, sis: [.86, .88, .93, .55], dalga: 4, dy: 128 }], ['k9ova', .26, 3, { golge: .5, sis: [.88, .9, .94, .4] }], ['k9yer', 1, 4, { golge: .4 }], ['k9on', 1.55, 6, { golge: .3, salla: 4, dy: 116 }]],
  bahar11: [...GOK, ['dag', .04, 1, { golge: .35, sis: [.85, .88, .89, .55], dalga: 4, dy: 128 }], ['dzova', .26, 3, { golge: .75, sis: [.86, .88, .82, .34] }], ['b11yer', 1, 4, { golge: .5 }], ['on', 1.55, 6, { golge: .3, salla: 7, dy: 116 }]],
  koy: [...GOK, ['dag', .05, 1, { golge: .35, sis: [.85, .88, .88, .62], dalga: 4, dy: 118 }], ['karka', .34, 3, { golge: .6, sis: [.85, .88, .8, .36] }], ['koyer', 1, 4, { golge: .45 }], ['on', 1.55, 6, { golge: .3, salla: 5, dy: 92 }]],
};
const YENI = new URLSearchParams(location.search).get('boya');
export async function resim(ad) { // resmin sonu başına bağlanır: fazladan boyanan uç, baştaki parçanın üstünde erir
  const [f, W, duz] = RESIM[ad], boya = YENI !== null && (!YENI || YENI.split(',').includes(ad)), d = `katar/boya/${ad}.webp`; await bek();
  if (!boya) try { const y = await fetch(d); if (!y.ok) throw 0; const i = await createImageBitmap(await y.blob()), c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); i.close(); return c; } catch {}
  M.DON.W = W; let r = f(duz ? W : W + M.B); if (!duz) { const c = document.createElement('canvas'), u = document.createElement('canvas'); c.width = W; u.width = M.B; c.height = u.height = H; const a = u.getContext('2d'), g = c.getContext('2d'), l = a.createLinearGradient(0, 0, M.B, 0); l.addColorStop(0, '#000'); l.addColorStop(.12, '#000'); l.addColorStop(.9, 'transparent'); a.drawImage(r, -W, 0); a.globalCompositeOperation = 'destination-in'; a.fillStyle = l; a.fillRect(0, 0, M.B, H); g.drawImage(r, 0, 0); g.drawImage(u, 0, 0); r = c; }
  if (boya) await new Promise(t => r.toBlob(b => fetch(`http://127.0.0.1:8813/${ad}.webp`, { method: 'POST', body: b }).then(t, t), 'image/webp', .92)); return r;
}
export async function sahneKur(ad, ilerleme = () => {}) { if (GRUP === ad) return; GRUP = ad; for (const q of L.splice(0)) { sah.remove(q.e); q.t.dispose(); q.e.material.dispose(); q.e.geometry.dispose(); } M.yerSec(ad); const l = SAHNE[ad]; for (let i = 0; i < l.length; i++) { const c = await resim(l[i][0]); if (GRUP !== ad) return; katman(c, l[i]); ilerleme((i + 1) / l.length); } }
/* ---- akan su: boyanan yatağın altında durur. Köpük, sığ yeri ve taşların çevresini gösterir ---- */
const suT = (() => { const { d, W, N } = M.suHarita(), t = new THREE.DataTexture(d, W, N); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })(), suU = { hr: { value: suT }, sx: { value: 0 }, kab: { value: 0 }, dlg: { value: -99 }, ak: { value: new THREE.Vector4() }, dl3: { value: new THREE.Vector3() } }; let akis = 0, akT = 0; // akış her karede eklenir: su kabarınca hızlanır, ileri geri sıçramaz
const suAk = () => { akis += Math.max(0, Math.min(2, S.t - akT)) * (1 + (S.su || 0) * .3); akT = S.t; const f = k => akis * k % 1, y = k => akis * k % (Math.PI * 2); suU.ak.value.set(f(.115), f(.34), f(.80), f(1.5)); suU.dl3.value.set(y(.21), y(1.7), y(1.4)); };
const suE = levha(GEN, H, 3.9, `uniform sampler2D hr; uniform float sx,kab,dlg; uniform vec4 ak; uniform vec3 dl3; float D(float x,float y,float ek,float e){ return clamp(.5+((N(vec2(x+y*e,y+ek))+N(vec2(x*1.13+.37-y*e,y+.5+ek)))*.5-.5)*1.38,0.,1.); } // iki eğik leke: köşesiz
  void main(){ vec2 p=vec2(sx+v.x*${GEN}.,(1.-v.y)*${H}.); vec2 dl=(vec2(N(p*.008),N(p*.009+.4))-.5)*7.; vec4 h=texture2D(hr,(p+dl-vec2(${M.SUH.x}.,${M.SUH.y}.))/vec2(${M.SUH.w}.,${M.SUH.h}.)); if(h.a<.03||p.y<${M.SUH.y}.) discard;
    float pr=(p.y-${M.SUU - 40}.)/${M.H - M.SUU + 40}.; float Z=1./(pr*1.05+.17),X=(p.x-2400.+330.*smoothstep(0.,.5,pr))*(.42+Z*.58);
    Z+=(N(vec2(p.x*.0011+.4,Z*.5+ak.x))-.5)*.16+(N(vec2(p.x*.0034+.1,Z*1.3+ak.y))-.5)*.05; X+=(N(vec2(X*.0031+.2,Z*1.9+ak.y))-.5)*170.+(N(vec2(X*.009+.6,Z*5.+ak.z))-.5)*46.; float a=D(X*.00085+.05*sin(dl3.x),Z*.62,ak.x,.16),b=D(X*.0021+.31,Z*2.3,ak.y,.13),c=N(vec2(X*.0058+.7,Z*6.4+ak.z)),d=N(vec2(X*.0125,Z*14.+ak.w)); // büyük leke, dalga, darbe, kırıntı
    float w=a*.30+b*.30+c*.40; float cy=p.y+14.*sin(p.x*.0072+1.)*(.4+pr)+(N(p*vec2(.0021,.0011)+.2)-.5)*150.*(.3+pr)-dlg,ck=.25+1.1*smoothstep(.36,.62,N(vec2(p.x*.0026+.7,sin(dl3.x)*.05+.5))),cr=exp(-pow(cy/(8.+26.*pr),2.))*ck,sir=smoothstep(-70.*pr-26.,0.,cy)*smoothstep(70.*pr+20.,0.,cy); float kop=clamp(h.r*(.85+.5*kab)+kab*.09+cr*.62,0.,1.),der=h.g; float kiy=h.b;
    vec3 koyu=vec3(.165,.375,.430),orta=vec3(.300,.540,.570),acik=vec3(.53,.735,.725),kpk=vec3(.965,.95,.89);
    vec3 r=mix(koyu,orta,smoothstep(.405,.475,w)); r=mix(r,acik,smoothstep(.53,.575,w)*mix(.9,.5,der));
    r=mix(r,cy<0.?acik:koyu*.86,sir*(cy<0.?.42:.5)*(.55+.45*smoothstep(.4,.6,b))); // önü koyu, sırtı aydınlık
    float yan=smoothstep(.47,.58,a*.6+b*.4); vec3 gok=mix(g2,g3,.35)/max(isik,vec3(.25)); r=mix(r,min(gok,vec3(1.1)),yan*mix(.16,.46,der)*(.55+.45*smoothstep(.2,.7,1.-pr))); // düz akan yer göğü yansıtır
    r*=mix(1.,.80,der*smoothstep(.45,.3,b)); // derin yerde koyu yarıklar
    vec3 cak=mix(vec3(.50,.43,.37),vec3(.70,.60,.48),smoothstep(.42,.6,N(p*vec2(.011,.026)))); r=mix(mix(cak*vec3(.72,.86,.86),r,.45),r,smoothstep(.0,.62,kiy+.12)); // kıyıda dip görünür
    float durgun=N(vec2(X*.0044,Z*3.1+.10*sin(dl3.y+X*.01))); float q=mix(c,durgun,.45)*.62+d*.38; // yerinde duran dalga: taşlığın üstünde köpük kırılır
    float f=smoothstep(.70-kop*.30,.755-kop*.27,q)*smoothstep(.05,.35,kop+.04); f=max(f,smoothstep(.665,.70,q)*.5*(1.-der*.6)); float fg=smoothstep(.60-kop*.28,.66-kop*.26,q+.03)*smoothstep(.1,.4,kop);
    r=mix(r,vec3(.60,.75,.74),fg*.62); r=mix(r,kpk,f*(.72+.28*kop));
    float kc=smoothstep(.0,.05,h.a-.03)*smoothstep(.20,.05,kiy+.09*(b-.5)-.02*sin(dl3.z+p.y*.03)); r=mix(r,kpk*.97,kc*.55*smoothstep(.40,.60,c)); // kıyıya vuran ince köpük
    vec3 at=ates(vec2(p.x,p.y),1.6)*(.5+1.2*smoothstep(.48,.62,q)); r=bitir(r,at);
    float gx=abs(v.x*${GEN}.-gun.x); float pk=smoothstep(.655,.70,d*.55+c*.45)*(1.-f); r+=gc*gun.z*pk*exp(-gx/520.)*.62*smoothstep(1.,.25,pr); // güneş pulları
    float ax=abs(v.x*${GEN}.-ay.x); r+=vec3(.62,.70,.80)*ay.w*(smoothstep(.55,.64,c*.6+d*.4)*exp(-ax/(90.+pr*170.))*.75+f*.10);
    gl_FragColor=vec4(r*h.a,h.a); }`, suU); suE.visible = false;
/* ---- pus: tepelerin arasında sürünen ince sis ---- */
for (const [sira, y0, g] of [[2.5, 610, .8], [3.5, 720, .55]]) levha(GEN, H, sira, `void main(){ vec2 p=vec2(v.x*${GEN}.,(1.-v.y)*${H}.); float a=N(vec2(p.x*.0005+z*.0035,p.y*.0021)),b=N(vec2(p.x*.0016-z*.004,p.y*.005+.4)); float s=smoothstep(.34,.78,a*.7+b*.3)*exp(-pow((p.y-${y0}.)/92.,2.))*pus*${g}; if(s<.004) discard; vec3 r=mix(g3,vec3(.9),.18)*(.55+.45*isik.g); gl_FragColor=vec4(bez(r)*s,s); }`);
/* ---- kalın orman sisi: beş düzlem. Fenerin ışığı sisin içinde dağılır, yürüyenin çevresi açık kalır ---- */
const siU = { yog: { value: 0 }, kx: { value: 0 }, huz: { value: 0 }, fn: { value: Array.from({ length: 7 }, () => new THREE.Vector4()) }, ac: { value: new THREE.Vector4(0, 0, 200, 0) } }, siE = [];
for (const [sira, par, g, alt, acr, fg] of [[2.6, .3, 1.25, 0, 0, .3], [3.6, .7, 1.25, .04, .2, .85], [4.6, 1, 1.02, .10, .72, 1.], [5.7, 1.12, .58, .22, 1., .5], [6.5, 1.5, .42, .36, .8, .15]]) siE.push(levha(GEN, H, sira, `uniform float yog,kx; uniform vec4 fn[7]; uniform vec4 ac; void main(){ vec2 p=vec2(v.x*${GEN}.,(1.-v.y)*${H}.); float x=p.x+kx*${par.toFixed(2)};
  float a=N(vec2(x*.00042+z*.0032,p.y*.0009+${sira.toFixed(1)})),b=N(vec2(x*.0012-z*.0042,p.y*.0026+${(sira * .37).toFixed(2)})),c=N(vec2(x*.0034+z*.007,p.y*.0072+a)); float s=a*.52+b*.33+c*.15;
  float y=p.y/${H}.; float yer=mix(1.,smoothstep(.05,.8,y),${alt.toFixed(2)}*2.)*(1.-.35*smoothstep(.82,1.,y)); float k=yog*${g.toFixed(2)}*yer*(.52+1.9*(s-.36)); vec2 q=p-ac.xy; float o=ac.w*${acr.toFixed(2)}*exp(-dot(q*vec2(1.,.92),q*vec2(1.,.92))/(ac.z*ac.z)); k*=1.-o*.94; k=clamp(k,0.,.97);
  vec3 r=mix(vec3(.82,.86,.87),g3,.30)*(isik*.92+.06)*(.93+.16*(s-.4)+.10*(1.-y)); vec3 L=vec3(0.); for(int i=0;i<7;i++){ vec4 f=fn[i]; if(f.w>.001){ vec2 d=(p-f.xy); float e=dot(d,d); L+=vec3(1.,.66,.30)*f.w*(exp(-e/(f.z*f.z))*.17+exp(-e/(f.z*f.z*.06))*.42); } } L*=${fg.toFixed(2)}*(.7+.9*s); float la=clamp(L.r*.75,0.,.9)*min(1.,yog*1.6);
  if(k+la<.004) discard; gl_FragColor=vec4(bez(r)*k+L*min(1.,yog*1.6),clamp(k+la*.35,0.,1.)); }`, siU));
// güneş sisi delince: ağaçların arasından inen ışık
siE.push(levha(GEN, H, 4.7, `uniform float huz,kx; void main(){ vec2 p=vec2(v.x*${GEN}.,(1.-v.y)*${H}.); float x=p.x+kx*.8+p.y*.62; float b=N(vec2(x*.0011,.3+z*.0016)),c=N(vec2(x*.0047+.2,.7-z*.002)); float s=smoothstep(.47,.72,b*.66+c*.34)*smoothstep(-.1,.18,p.y/${H}.)*smoothstep(.86,.42,p.y/${H}.)*huz; s*=.75+.5*N(vec2(p.x*.0016+z*.01,p.y*.003-z*.012)); if(s<.004) discard; gl_FragColor=vec4(mix(gc,vec3(1.,.95,.8),.4)*s*.34,s*.05); }`, siU));
/* ---- figür tuvali: yalnız insanların geçtiği şerit. Gölge, figürün kendi biçiminden düşer ---- */
const FW = 2960, FO = 1.5, FH = 480, fyU = { value: 505 }; let fg, fT, fe, son = -9; let cizer = () => {}; const TB = new Float32Array(FW), tbT = new THREE.DataTexture(TB, FW / 2, 1, THREE.RGFormat, THREE.FloatType); tbT.minFilter = tbT.magFilter = THREE.NearestFilter;
/* çadır yarı saydam çizilir, burada doldurulur: önünde duranların kenar ışığı böyle hesaplanır */
const CDR = { value: 1 };
function figurKat() {
  const c = document.createElement('canvas'); c.width = FW * FO; c.height = FH * FO; fg = c.getContext('2d'); fT = new THREE.CanvasTexture(c); fT.premultiplyAlpha = true; fT.generateMipmaps = false; fT.minFilter = THREE.LinearFilter;
  fe = levha(FW, FH, 5, `uniform sampler2D tb; uniform vec2 px; uniform float sol,fy,cdr; float A(vec2 u){ return u.y<0.||u.y>1.?0.:texture2D(t,u).a; }
      void main(){ vec2 p=vec2(sol+v.x*${FW}.,v.y*${FH}.); vec2 w=vec2(p.x,fy+${FH}.-p.y); vec2 d=vec2(N(p*.011+kayma),N(p*.012+.4-kayma))-.5; vec2 uv=v+d*2.6*px*${FO};
        // yere düşen gölge: güneşin yönüne ve yüksekliğine göre
        vec2 yq=texture2D(tb,vec2(v.x,.5)).rg; float yb=yq.r,dy=w.y-yb+2.,go=0.; if(dy>-3.&&dy<95.&&gun2.z>.01&&yq.g>.01){ float h=max(dy,0.)/gun2.y; vec2 su=vec2(v.x+h*gun2.x/${FW}.,1.-(yb+3.-h-fy)/${FH}.); vec2 y1=vec2((2.+h*.05)/${FW}.,0.); go=(A(su)+A(su+y1)+A(su-y1)+A(su+y1*2.)+A(su-y1*2.))*.2*smoothstep(240.,20.,h)*smoothstep(-2.,9.,dy)*gun2.z*yq.g; }
        float tek=texture2D(t,uv).a; if(tek+A(uv+px*3.)+A(uv-px*3.)+go<.012) discard;
        // Kuwahara süzgeci: her noktada en sakin komşu bölgeyi seçer, çizim boya lekesine döner
        vec4 en=vec4(0.); float ev=9.; if(tek+A(uv+px*3.)+A(uv-px*3.)>.01) for(int q=0;q<4;q++){ vec2 yn=vec2(q==0||q==2?1.:-1.,q<2?1.:-1.); vec4 o=vec4(0.); float k2=0.; for(int i=0;i<3;i++) for(int j=0;j<3;j++){ vec4 c=texture2D(t,uv+yn*vec2(float(i),float(j))*px*.95); o+=c; float l=dot(c.rgb,vec3(.3,.59,.11))+c.a*.6; k2+=l*l; } o/=9.; float l=dot(o.rgb,vec3(.3,.59,.11))+o.a*.6; float s=k2/9.-l*l; if(s<ev){ ev=s; en=o; } }
        en=mix(en,texture2D(t,uv),.45); float kb=N(p*.031); en*=smoothstep(.0,.3,en.a+(kb-.5)*.16);
        vec3 r=en.a>.01?en.rgb/en.a:vec3(0.); r*=1.+(N(p*.02)-.5)*.12; float ga=step(.93,en.a);
        // kenar ışığı ve hacim: ışığa bakan yüz aydınlanır, arkası soğur
        vec2 iy=normalize(vec2(.8,.62)); vec2 ad=od.xy-vec2(w.x,w.y); float u=length(ad); vec2 ay2=vec2(ad.x,-ad.y+26.)/max(u,1.);
        float cg=1.+(1./cdr-1.)*1.1; float ken=clamp((en.a-A(uv+iy*px*8.))*cg,0.,1.),arka=clamp((en.a-A(uv-iy*px*13.))*cg,0.,1.); vec3 at=ates(w,1.25); float ka=clamp((en.a-A(uv+ay2*px*11.))*cg,0.,1.);
        vec3 c=bitir(r*(1.-arka*.34*vec3(1.1,.95,.7)),at*(.62+ka*1.35)); c+=r*(gc*gun2.z*1.05+vec3(.30,.38,.55)*ay.w)*ken+r*vec3(.13,.13,.15)*ay.w;
        float em=smoothstep(.97,1.,r.r)*smoothstep(.62,.5,r.b); c=mix(c,r*1.05,em); float a=min(en.a/cdr,1.); vec3 gr=vec3(.10,.13,.26)*.55; float ga2=go*.52*(1.-a); gl_FragColor=vec4(c*a+gr*ga2,a+ga2); }`, { t: { value: fT }, tb: { value: tbT }, px: { value: new THREE.Vector2(1 / c.width, 1 / c.height) }, sol: { value: 0 }, fy: fyU, cdr: CDR });
  fe.position.y = -505;
}
const gsB = new Map(), golgeSu = x => { x = Math.round(x); let v = gsB.get(x); if (v === undefined) { const a = Math.max(0, Math.min(1, M.derin(x + 30, 30) / 7)); gsB.set(x, v = 1 - a * a * (3 - 2 * a)); } return v; }; // gölge suya girince söner
function figur() { const sol = S.kx + S.GW / 2 - FW / 2; fe.userData.sol = sol; fe.material.uniforms.sol.value = sol; for (let i = 0; i < FW / 2; i++) { const x = sol + i * 2; TB[i * 2] = M.yolY(x) + 11; TB[i * 2 + 1] = GRUP === 'dere' ? golgeSu(x) : GRUP === 'kaya' && x > M.GOCUK[0] && x < M.GOCUK[1] ? (S.kopru || 0) : 1; } tbT.needsUpdate = true; fg.setTransform(FO, 0, 0, FO, 0, 0); fg.clearRect(0, 0, FW, FH); { const fy = GRUP === 'kaya' ? 366 : 505 - (S.fust || 0); if (fyU.value !== fy) { fyU.value = fy; fe.position.y = -fy; } } fg.translate(-sol, -fyU.value); cizer(fg, sol, sol + FW); fT.needsUpdate = true; }
/* ---- ateş: yanan gaz yukarı kayar, uçta kopar. Nefes sıklığı 1,5/√çap ---- */
const AW = 460, AH = 660, atesE = levha(AW, AH, 5.4, `uniform float guc;
  float dil(vec2 p,float x0,float H,float w,float ev,float eg){ float h=p.y/H; if(h<-.2||h>1.) return 0.; float k=clamp(h,0.,1.); // tek bir alev dili: dibi dolgun, ucu kıvrık
    float kiv=(N(vec2(p.y*.0036-z*.60+ev,ev*1.7))-.5)*34.*k+(N(vec2(p.y*.0105-z*1.15+ev*2.,ev))-.5)*17.*k; float x=p.x-x0*(1.-k*.55)-eg*k*k-kiv; float en=w*pow(1.-clamp(h,0.,.999),.72)*(.62+1.05*k*(1.-k))+.01; return max(0.,1.-abs(x)/en)*smoothstep(1.,.86,h)*smoothstep(.6,3.2,en); }
  void main(){ vec2 p=vec2((v.x-.5)*${AW}.,v.y*${AH}.-60.); float kz=smoothstep(0.,.32,guc); float nf=.5+.5*sin(z*9.4+N(vec2(z*.11,.2))*9.); float eg=(N(vec2(z*.045,.7))-.5)*52.+14.; // rüzgâr alevi yatırır
    float s=0.,o=0.; for(int i=0;i<7;i++){ float f=float(i),q=fract(sin(f*12.9)*437.5),m=f-3.; float ny=N(vec2(z*(.19+q*.11),f*.137)); float H=(128.-abs(m)*19.)*(.42+.82*ny+.08*nf)*(.42+.58*guc)*mix(.24,1.,kz); float d=dil(p,m*11.5+(ny-.5)*13.,H,(21.-abs(m)*1.5)*(.55+.45*guc),f*.313+q,eg); s+=d*d; o=max(o,d); }
    // kopan diller: tepeden ayrılır, yükselir, söner
    for(int i=0;i<3;i++){ float f=float(i),c=z*(.95+f*.13)+f*.37,u=fract(c),q=fract(sin(floor(c)*7.1+f)*91.7); vec2 m=vec2((q-.5)*26.+eg*(1.+u*.8),84.+q*22.+u*62.); vec2 e=p-m; e.x-=(N(vec2(p.y*.01-z*.9,f))-.5)*20.; float d=1.-length(e*vec2(1./(8.*(1.-u)+1.),1./(19.*(1.-u*.6))))-(1.-guc); o=max(o,d*(1.-u)*.75); }
    s=mix(o,sqrt(s)*.8,.62); float gr=N(vec2(p.x*.013,p.y*.006-z*.8)); s+=(gr-.5)*.30*smoothstep(.0,.3,s); float yk0=clamp(p.y/125.,0.,1.); s*=smoothstep(-9.,3.,p.y+N(vec2(p.x*.03,z*.1))*8.-p.x*p.x*.003);
    vec3 r=mix(vec3(.93,.34,.09),vec3(1.,.55,.15),smoothstep(.10,.34,s)); r=mix(r,vec3(1.,.77,.33),smoothstep(.32,.56,s-yk0*.12)); r=mix(r,vec3(1.,.93,.66),smoothstep(.60,.92,s-yk0*.34)); r*=1.+(N(p*.017+z*.2)-.5)*.10; r=mix(r*vec3(.74,.36,.30),r,kz); // sönmeye yüz tutan ateşte yalnız köz kalır
    float al=smoothstep(.03,.27,s)*mix(.96,.80,yk0)*smoothstep(0.,.12,guc); r=bez(r);
    // duman: soğudukça genişler, rüzgârla yatar
    float yk=(p.y-70.)/480.; float dx=p.x-eg*1.2-yk*yk*92.-(N(vec2(p.y*.002-z*.075,.3))-.5)*110.*yk; float du=0.; if(yk>0.&&yk<1.){ float k=N(vec2(dx*.004+.2,p.y*.0032-z*.13))*.65+N(vec2(dx*.011,p.y*.008-z*.2))*.35; du=smoothstep(.36,.75,k)*exp(-pow(dx/(20.+yk*82.),2.))*smoothstep(0.,.22,yk)*smoothstep(1.,.45,yk)*.34*guc; }
    vec3 dr=mix(vec3(.80,.78,.80)*(isik*.9+.06),vec3(.95,.55,.3),exp(-yk*7.)*.55);
    float hd=length((p-vec2(0.,40.))*vec2(1.,.85)); vec3 hale=vec3(1.,.52,.18)*exp(-hd/70.)*.30*guc*(.9+.1*nf)*(1.25-isik.g*.75); // hava içinde hale
    gl_FragColor=vec4((dr*du)*(1.-al)+r*al+hale*(1.-al),al+du*(1.-al)); }`, { guc: { value: 0 } }); atesE.visible = false;
/* ---- kuşlar: göçen turnalar. Yönleri kafilenin yönüdür; kendi hızlarında geçip giderler, bir süre sonra yenileri gelir ---- */
const KG = 860, KY2 = 330, kc = document.createElement('canvas'); kc.width = KG * 1.6; kc.height = KY2 * 1.6; const kg = kc.getContext('2d'), kT = new THREE.CanvasTexture(kc); kT.premultiplyAlpha = true; kT.generateMipmaps = false; kT.minFilter = THREE.LinearFilter;
const kE = levha(KG, KY2, .5, `void main(){ vec2 p=v*vec2(${KG}.,${KY2}.); vec4 c=texture2D(t,v+(vec2(N(p*.05),N(p*.05+.4))-.5)*vec2(.0022,.0055)); if(c.a<.01) discard; vec3 r=c.rgb/c.a; r=mix(r*isik*.92,mix(g1,g2,.4),.30); gl_FragColor=vec4(bez(r)*c.a,c.a); }`, { t: { value: kT } }); kE.visible = false; let kson = 0;
function kuslar() { const s = S.t - S.kus, u = s < 0 ? s : s % 118, x = -KG + u * 128 - (S.kx * .02) % 60; kE.visible = S.kus >= 0 && x > -KG && x < S.GW && S.gun < 1.02; if (!kE.visible) return; kE.position.set(x, -(96 - 1.2 * u), 0); if (S.t - kson < 1 / 40 && S.t >= kson) return; kson = S.t; kg.setTransform(1.6, 0, 0, 1.6, 0, 0); kg.clearRect(0, 0, KG, KY2); turnalar(kg, S.t % 5000, KG, KY2); kT.needsUpdate = true; }
/* ---- uçurum: düşen taş ve ağaç yolun önünden geçer, dipteki sise karışır ---- */
const DG = 1000, DH = 700, DY = 560, dc = document.createElement('canvas'); dc.width = DG * 1.4; dc.height = DH * 1.4; const dg = dc.getContext('2d'), dT = new THREE.CanvasTexture(dc); dT.premultiplyAlpha = true; dT.generateMipmaps = false; dT.minFilter = THREE.LinearFilter;
const dE = levha(DG, DH, 4.4, `void main(){ vec2 p=v*vec2(${DG}.,${DH}.); vec4 c=texture2D(t,v+(vec2(N(p*.03),N(p*.03+.4))-.5)*vec2(.002,.003)); if(c.a<.01) discard; vec3 r=bitir(c.rgb/c.a,vec3(0.)); gl_FragColor=vec4(r*c.a,c.a); }`, { t: { value: dT } }); dE.visible = false; dE.position.y = -DY;
function ucurumCiz() { const d = GRUP === 'kaya' && S.dus; dE.visible = !!d; if (!d) return; const x0 = Math.round(d.x - DG / 2); dE.position.x = x0 - S.kx; dg.setTransform(1.4, 0, 0, 1.4, 0, 0); dg.clearRect(0, 0, DG, DH); dg.translate(-x0, -DY); d.ciz(dg); dT.needsUpdate = true; }
const ucU = { uc: { value: 0 }, kx: { value: 0 } }, uE = levha(GEN, H, 4.5, `uniform float uc,kx; void main(){ vec2 p=vec2(v.x*${GEN}.,(1.-v.y)*${H}.); float x=p.x+kx*.9; float a=N(vec2(x*.00055+z*.0042,p.y*.0024)),b=N(vec2(x*.0019-z*.005,p.y*.006+.4)); float s=pow(smoothstep(730.,1190.,p.y+(a-.5)*420.+(b-.5)*150.),1.25)*uc*(.74+.3*smoothstep(.3,.7,b*.6+a*.4)); if(s<.004) discard; vec3 r=mix(g3,vec3(.80,.87,.96),.5)*(.42+.58*isik)*(.93+.14*a); gl_FragColor=vec4(bez(r)*s,s); }`, ucU); uE.visible = false;
/* ---- son hava: güneşin göze dolan ışığı, kenar koyuluğu, sahne kararması ---- */
levha(GEN, H, 9, `uniform float kar; void main(){ vec2 p=vec2(v.x*${GEN}.,(1.-v.y)*${H}.); float d=length(p-gun.xy); vec2 y=normalize(p-gun.xy+.01); float a=atan(y.y,y.x); float hz=N(vec2(a*.9+z*.004,.2))*N(vec2(a*2.3-z*.006,.7)); float s=gun.z*(exp(-d/420.)*.10+smoothstep(.18,.5,hz)*exp(-d/760.)*.17*smoothstep(gun.y-20.,gun.y+190.,p.y)); vec2 q=vec2(p.x/GW-.5,p.y/${H}.-.5); float k=smoothstep(.34,.86,length(q*vec2(1.,.95)))*.36; k=1.-(1.-k)*(1.-kar); gl_FragColor=vec4(gc*s*(1.-kar)+vec3(.05,.035,.09)*k,k); }`, { kar: U.kar });
/* ---- günün ışığı ---- */
const R = h => hex(h).map(x => x / 255), K = (t, isik, ek, sis, g1, g2, g3, bs, bl, gx, gy, gz, gc, yil, ay, gol) => ({ t, isik, ek, sis: [sis], g1: R(g1), g2: R(g2), g3: R(g3), bs: R(bs), bl: R(bl), gun: [gx, gy, gz], gc: R(gc), yil: [yil], ay: [ay], gol });
const GUN = [
  K(0, [.86, .83, .95], [.03, .02, .03], 1.9, '#5f7db4', '#bfb0c8', '#f7cda9', '#8389b4', '#ffd6bb', .74, 560, .85, '#ffb27c', .06, 0, [1.7, .17, .5]),
  K(.16, [1.03, .98, .92], [.01, .006, 0], 1.25, '#4c8fc4', '#9fc8d8', '#f3e0c6', '#93a8cc', '#fff3e2', .76, 300, .55, '#ffe0ae', 0, 0, [1, .2, .85]),
  K(.5, [1.02, 1.01, .98], [0, 0, 0], .95, '#3f88c2', '#8fc3dc', '#dfe9e2', '#9db3d2', '#fffdf6', .7, 90, .42, '#fff2d0', 0, 0, [.42, .16, .95]),
  K(.76, [1.08, .95, .78], [.015, .004, 0], 1.05, '#4b88b8', '#b2c8cc', '#f8d9a8', '#8f97bd', '#ffe7c0', .77, 300, .72, '#ffcd84', 0, 0, [1.25, .2, .95]),
  K(.9, [1.02, .74, .6], [.03, .01, .03], 1.2, '#46609e', '#cd8f97', '#ffb56c', '#77648f', '#ffb888', .78, 520, .95, '#ff9a4c', .03, 0, [2, .17, .7]),
  K(1, [.52, .5, .7], [.014, .012, .04], 1.3, '#23366c', '#73628f', '#e08e68', '#454774', '#c98a86', .8, 640, .42, '#ff7d48', .4, .25, [2, .17, .12]),
  K(1.2, [.25, .33, .54], [0, .006, .02], 1.1, '#0c1738', '#1a2d57', '#365680', '#1a274b', '#6681ad', .8, 760, 0, '#ff7d48', 1, 1, [.8, .2, 0])];
function isikla() { const g = S.gun; let i = 0; while (i < GUN.length - 2 && g > GUN[i + 1].t) i++; const a = GUN[i], b = GUN[i + 1], u = Math.max(0, Math.min(1, (g - a.t) / (b.t - a.t))), l = k => a[k].map((x, j) => x + (b[k][j] - x) * u); for (const k of ['isik', 'ek', 'g1', 'g2', 'g3', 'bs', 'bl', 'gc']) U[k].value.set(...l(k)); U.sisk.value = l('sis')[0]; const q = l('gun'), w = l('gol'), ay = l('ay')[0]; U.gun.value.set(q[0] * S.GW, q[1], q[2]); U.gun2.value.set(w[0], w[1], w[2] + ay * .0); U.yil.value = l('yil')[0]; U.ay.value.set(S.GW * .7, 190, 31, ay); if (ay > .5) U.gun2.value.set(.9, .2, .34 * ay); if (S.kapali) { const k = S.kapali; for (const [n, r, m] of [['g1', [.42, .47, .55], .88], ['g2', [.55, .59, .65], .88], ['g3', [.68, .69, .7], .8], ['bs', [.4, .43, .5], .85], ['bl', [.64, .67, .72], .85], ['isik', [.72, .76, .84], .85]]) { const v = U[n].value; v.set(...[v.x, v.y, v.z].map((x, i) => x + (r[i] - x) * m * k)); } U.gun.value.z *= 1 - k; U.gun2.value.z *= 1 - k; } } // S.kapali: yağmurlu, güneşsiz gök
export function boyut() { ren.setPixelRatio(Math.min(devicePixelRatio, 1.5)); ren.setSize(innerWidth, innerHeight, false); S.GW = Math.min(2900, H * innerWidth / innerHeight); U.GW.value = S.GW; kam.right = S.GW; if (innerWidth / innerHeight * H > 2900) { const h = 2900 * innerHeight / innerWidth; kam.top = -(H - h) * .55; kam.bottom = kam.top - h; } else { kam.top = 0; kam.bottom = -H; } kam.updateProjectionMatrix(); }
const _v = new THREE.Vector3();
export const ekran = (x, y) => { _v.set(x - S.kx, -y, 0).project(kam); return [(_v.x + 1) / 2 * innerWidth, (1 - _v.y) / 2 * innerHeight]; };
export const dunya = (px, py) => { _v.set(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2, 0).unproject(kam); return [_v.x + S.kx, -_v.y]; };
export const alev = t => 1 + .07 * Math.sin(t * 12.2) + .05 * Math.sin(t * 7.3 + 1) + .06 * Math.sin(t * 19.7 + 2) * Math.sin(t * 1.7); // ışığın titremesi
export function kare(dt) {
  S.t += dt; U.z.value = S.t % 4000; if (!S.az) U.kayma.value = Math.floor(S.t * 6) * .137; isikla(); U.pus.value += (S.pus - U.pus.value) * Math.min(1, dt * .5 + (dt ? 0 : 1)); U.kar.value = S.karalt; U.guz.value = S.guz || 0;
  const sv = S.sis > .002 || siU.yog.value > .002 || S.huz > .002; for (const e of siE) e.visible = sv; if (sv) { const h = dt && S.karalt < .97 ? Math.min(1, dt * .8) : 1; siU.yog.value += (S.sis - siU.yog.value) * h; siU.huz.value += (S.huz - siU.huz.value) * h; siU.kx.value = S.kx; for (let i = 0; i < 7; i++) { const f = S.fen[i]; f ? siU.fn.value[i].set(f.x - S.kx, f.y, f.r || 190, f.g) : siU.fn.value[i].set(0, 0, 1, 0); } const a = S.acik, w = siU.ac.value; a ? w.set(a.x - S.kx, a.y, a.r, a.g ?? 1) : w.set(0, 0, 200, 0); }
  if (S.kg) U.kg.value.set(...S.kg); else U.kg.value.w = 0; const o = S.od; atesE.visible = !!o && o.g > .02; if (o) { U.od.value.set(o.x, o.y - 30, 430 * (.7 + .3 * o.g), o.g * alev(S.t) * (1.12 - U.isik.value.y * .75)); atesE.position.set(o.x - S.kx - AW / 2, -(o.y - AH + 60), 0); atesE.material.uniforms.guc.value = o.g; } else U.od.value.w = 0;
  S.zoom += (S.zh * (S.zt || 1) - S.zoom) * (1 - Math.exp(-2.2 * dt)); kam.zoom = S.zoom; const w = S.GW / 2, h = (kam.top - kam.bottom) / 2, sx = w * (1 - 1 / S.zoom), sy = h * (1 - 1 / S.zoom), kl = (x, a) => Math.max(-a, Math.min(a, x)); kam.position.x = kl(S.zx - S.kx - w, sx); kam.position.y = kl(-S.zy + h - kam.top, sy); kam.updateProjectionMatrix(); kam.updateMatrixWorld();
  for (const q of L) q.off.value = S.kx * q.hiz + S.t * q.es; suE.visible = GRUP === 'dere'; suAk(); suU.sx.value = S.kx; suU.kab.value = S.su || 0; suU.dlg.value = S.dalga ?? -99; ucU.uc.value = S.ucur ?? .9; ucU.kx.value = S.kx; uE.visible = GRUP === 'kaya'; ucurumCiz(); kuslar(); if (S.t - son > 1 / 30 || S.t < son || dt === 0) { son = S.t; figur(); CDR.value = S.cdr || 1; } fe.position.x = fe.userData.sol - S.kx; ren.render(sah, kam);
}
export async function hazirla(cz, ad, ilerleme) { cizer = cz; figurKat(); boyut(); addEventListener('resize', boyut); await sahneKur(ad, ilerleme); return { ren, sah, kam, L }; }
