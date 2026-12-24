// 3D-Коди для React — один файл, без библиотек и без загрузки: только react и WebGL браузера (~29 КБ в gzip).
//   <Kodi3D face="Joy" move="joy" height={320} />
// face  — лицо: Smile, Joy, Sad, Star, Wow, Think, Talk, Talk2
// move  — движение: wave (машет рукой), joy (прыгает от радости), idle (спокойно дышит)
// still — стоит неподвижно; turn — поворот в градусах (минус — влево, плюс — вправо)
// Собирается из tools/kodi3d/web/mini (enc.mjs — сжатие тела, kodi-geo.mjs — голова по формулам, kodi-core.mjs — рисовальщик); руками не править.
import { useEffect, useRef } from 'react';

const headParts = (() => {
  // Голова Коди по формулам tools/kodi3d/build.py: шлем, медный ободок, стекло, уши.
const { PI, abs, sin, cos, max, min } = Math, E = 2.95, RZ = 2.79, SA = .76, SB = .596;
const sup = (a, b, n) => Array.from({ length: n }, (_, j) => { const f = (c) => (c < 0 ? -1 : 1) * abs(c) ** (2 / E), t = 2 * PI * j / n; return [a * f(cos(t)), b * f(sin(t))]; });
const loft = (R, m, cap0, cap1) => { // кольца точек -> сетка; крышка — веер из середины
  const p = [], t = [], n = R[0].length;
  R.forEach((r, i) => r.forEach((v, j) => { p.push(...v); if (i) { const a = (i - 1) * n + j, b = (i - 1) * n + (j + 1) % n; t.push(a, b, b + n, a, b + n, a + n); } }));
  [[cap0, 0, 1], [cap1, R.length - 1, 0]].forEach(([on, i, fl]) => { if (!on) return; const c = p.length / 3; p.push(...[0, 1, 2].map((k) => R[i].reduce((s, v) => s + v[k], 0) / n)); for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; fl ? t.push(c, b, a) : t.push(c, a, b); } });
  return { p, t, m };
};
const screenY = (x, z) => -.728 - .062 * (1 - min(1, (abs(x / SA) ** E + abs((z - RZ) / SB) ** E) ** (1 / E)) ** 2.4);
const headParts = () => {
  const hs = (y) => y > 0 ? max(0, 1 - (y / .775) ** 2.3) ** (1 / 2.3) : 1 - .085 * min(1, -y / .72) ** 2.4;
  const ring = (y, k = 1) => sup(.906, .75, 96).map(([x, z]) => [x * hs(y) * k, y, 2.8 + z * hs(y) * k - .045 * (max(0, y) / .775) ** 2]);
  const ys = [...Array(9)].map((_, q) => -.7 + .7 * q / 8).concat([...Array(15)].map((_, q) => .775 * sin(PI / 2 * (q + 1) / 16)), .7746);
  const ear = (s) => { const g = loft([[.268, .8], [.29, .945], [.286, .985], [.27, 1.018], [.244, 1.032], [.216, 1.028], [.184, .99], [.172, .984], [.15, .998], [.134, 1.003], [.004, 1.004]].map(([r, x]) => [...Array(48)].map((_, j) => [s * x, -.075 + r * cos(2 * PI * j / 48), 2.785 + r * sin(2 * PI * j / 48)])), 1); if (s < 0) g.t.reverse(); return g; };
  const shell = loft([ring(-.66, .86), ring(-.7, .93), ...ys.map((y) => ring(y))], 0, 1, 1);
  shell.t.reverse();
  return [
    shell,
    loft([[-.012, -.64], [-.016, -.68], [-.014, -.72], [0, -.752], [.022, -.774], [.045, -.78], [.066, -.774], [.082, -.756], [.09, -.73], [.092, -.69]].map(([o, y]) => sup(.848 - o, .684 - o * 1.03, 128).map(([x, z]) => [x, y, RZ + z])), 1),
    loft([...Array(12)].map((_, q) => 1 - q / 12).map((k) => sup(SA + .004, SB + .004, 96).map(([x, z]) => [x * k, screenY(x * k, RZ + z * k), RZ + z * k])), 5, 0, 1),
    ear(-1), ear(1),
    loft([1.7, 2.3].map((z) => [...Array(40)].map((_, j) => [0.315 * cos(PI * j / 20), -0.110 + 0.315 * sin(PI * j / 20), z])), 4),
  ];
};

  return headParts;
})();

// тело, рукав, кисти и надпись — сжатая сетка
const DATA =
  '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';
// Рисовальщик 3D-Коди без библиотек: только WebGL браузера. Тело — сжатая строка DATA, голова и лица — по формулам.

// ── распаковка: двоичный адаптивный кодер, треугольник за треугольником, вершина предсказывается по соседнему
const unpack = () => {
  const s = atob(DATA), at = (i) => i < s.length ? s.charCodeAt(i) : 0, m = {}; let i = 4, r = 0xffffffff, c = ((at(0) << 24) | (at(1) << 16) | (at(2) << 8) | at(3)) >>> 0;
  const bit = (k) => { const p = m[k] === undefined ? 2048 : m[k], x = Math.floor(r / 4096) * p; let b; if (c < x) { r = x; m[k] = p + ((4096 - p) >> 4); b = 0; } else { c -= x; r -= x; m[k] = p - (p >> 4); b = 1; } while (r < 0x1000000) { r = (r * 256) % 4294967296; c = ((c * 256) % 4294967296) + at(i++); } return b; };
  const tree = (k, n) => { let q = 1; for (let j = 0; j < n; j++) q = q * 2 + bit(k + q); return q - (1 << n); };
  const int = (k) => { const n = tree(k + 'c', 4); if (!n) return 0; let a = 1; for (let j = n - 2; j >= 0; j--) a = a * 2 + bit(k + 'm' + n + '_' + j + (j === n - 2 ? '' : 'x')); return bit(k + 's') ? -a : a; };
  return [0, 1, 2, 3, 4, 5, 6, 7].map((part) => {
    const X = part > 4 ? 't' : '', nt = int('T'), P = [], A = [], W = [], t = []; let fifo = [], last = [0, 0, 0], la = 0, lw = 0;
    const vert = (pr, k, a, w) => { if (!bit(X + 'nw' + k)) return A.length - 1 - int(X + 'old'); for (let j = 0; j < 3; j++) P.push(pr[j] + int(X + 'p' + j)); A.push(X ? 15 : a + int('a')); W.push(part === 2 ? w + int('w') : 0); return A.length - 1; };
    const pt = (v) => [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]], seen = (v) => { last = pt(v); la = A[v]; lw = W[v]; return v; };
    for (let f = 0; f < nt; f++) {
      const e = tree(X + 'e', 5);
      if (e < 31) { const [a, b, o] = fifo[e], q = pt(a), u = pt(b), w = pt(o), x = seen(vert(q.map((v, j) => v + u[j] - w[j]), 1, (A[a] + A[b]) >> 1, (W[a] + W[b]) >> 1)); fifo.splice(e, 1); fifo.unshift([a, x, b], [x, b, a]); t.push(b, a, x); }
      else { const a = seen(vert(last, 0, la, lw)), b = seen(vert(last, 0, la, lw)), x = seen(vert(last, 0, la, lw)); fifo.unshift([a, b, x], [b, x, a], [x, a, b]); t.push(a, b, x); }
      fifo.length = Math.min(fifo.length, 31);
    }
    return { p: P.map((v) => v / 640), t, a: A, w: W };
  });
};

// ── сборка одной общей сетки: точка, нормаль, [кость, кость 2, вес, материал], затенение
// кости: 0 ноги, 1 тело, 2 голова, 3–5 левая рука (плечо, локоть, кисть), 6–8 правая, 9 и 10 — раскрытые ладони
const build = () => {
  const P = [], N = [], D = [], T = []; let n = 0;
  const put = ({ p, t, a, w }, mat, b, b2 = b, mirror) => {
    const nn = new Float32Array(p.length), q = mirror ? p.map((v, i) => i % 3 ? v : -v) : p;
    for (let k = 0; k < t.length; k += 3) {
      const [i, j, l] = mirror ? [t[k] * 3, t[k + 2] * 3, t[k + 1] * 3] : [t[k] * 3, t[k + 1] * 3, t[k + 2] * 3], u = [0, 1, 2].map((c) => q[j + c] - q[i + c]), v = [0, 1, 2].map((c) => q[l + c] - q[i + c]);
      const x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const e of [i, j, l]) for (let c = 0; c < 3; c++) nn[e + c] += x[c]; T.push(n + i / 3, n + j / 3, n + l / 3);
    }
    for (let i = 0; i < q.length; i += 3) { P.push(q[i], q[i + 1], q[i + 2], a ? a[i / 3] / 15 : 1); const l = Math.hypot(nn[i], nn[i + 1], nn[i + 2]) || 1; N.push(nn[i] / l, nn[i + 1] / l, nn[i + 2] / l); D.push(b, b2, w ? w[i / 3] / 15 : 0, mat); }
    n += q.length / 3;
  };
  const [legs, shirt, sleeve, hand, palm, label, t1, t2] = unpack(), [shell, rim, glass, e1, e2, neck] = headParts();
  put(legs, 0, 0); put(shirt, 2, 1); put(sleeve, 2, 6, 7); put(sleeve, 2, 3, 4, 1); put(hand, 0, 8); put(hand, 0, 5, 5, 1); put(palm, 0, 9); put(palm, 0, 10, 10, 1);
  put(label, 3, 1); put(t1, 4, 1); put(t2, 4, 1); put(shell, 0, 2); put(rim, 1, 2); put(glass, 5, 2); put(e1, 1, 2); put(e2, 1, 2); neck.a = neck.p.map(() => 9); put(neck, 0, 1);
  return { P, N, D, T };
};

// ── матрицы 4×4 по столбцам
const I = () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
const mul = (a, b) => { const o = []; for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o.push(a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]); return o; };
const about = ([x, y, z], ax, deg, k = 1) => { // поворот вокруг оси (0 x, 1 y, 2 z) через точку, с размером k
  const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180), m = I(), i = (ax + 1) % 3, j = (ax + 2) % 3; m[i * 5] = c; m[j * 5] = c; m[i * 4 + j] = s; m[j * 4 + i] = -s;
  for (let q = 0; q < 12; q++) m[q] *= k; const p = [x, y, z]; for (let r = 0; r < 3; r++) m[12 + r] = p[r] - m[r] * x - m[4 + r] * y - m[8 + r] * z; return m;
};
const move = (x, y, z) => { const m = I(); m[12] = x; m[13] = y; m[14] = z; return m; };

// ── движения: [секунда, угол], между ними плавно. Каждое замкнуто.
const ease = (K, t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const [a, u] = K[i], [b, v] = K[i + 1], q = Math.min(1, Math.max(0, (t - a) / (b - a))); return u + (v - u) * q * q * (3 - 2 * q); };
const wave = (t) => { t %= 4; return { armR: ease([[0, 0], [.25, 5], [.75, -84], [1.2, -81], [1.7, -86], [2.2, -81], [2.7, -84], [3.4, 3], [4, 0]], t), foreR: ease([[0, 0], [.3, 3], [.8, -24], [1.12, 6], [1.46, -23], [1.8, 6], [2.12, -24], [2.46, 4], [2.8, -20], [3.4, 0], [4, 0]], t), handR: ease([[0, 0], [.62, 4], [.88, 0], [1.2, -22], [1.54, 0], [1.88, -22], [2.2, 0], [2.54, -20], [3, 0], [4, 0]], t), palmR: ease([[0, 0], [.46, 0], [.56, 1], [3, 1], [3.1, 0], [4, 0]], t), armL: ease([[0, 0], [1, 5], [2.75, 5], [4, 0]], t), head: ease([[0, 0], [.9, -6], [2.4, -6], [3.3, 1], [4, 0]], t), nod: ease([[0, 0], [.9, 0], [1.6, 3], [2.4, 0], [4, 0]], t), body: ease([[0, 0], [.9, -2.5], [2.4, -2.5], [4, 0]], t) }; };
const joy = (t) => { t %= 1.6; const h = t < .8 ? Math.sin(Math.PI * t / .8) : 0, a = -80 + 8 * Math.sin(t * 7.854 * 2); return { armR: a, armL: -a, foreR: -34, foreL: 34, palmR: 1, palmL: 1, up: h * .2, head: 5 * Math.sin(t * 3.927), sq: t > .8 && t < 1.1 ? -Math.sin((t - .8) * 10.47) * .05 : 0 }; };
const idle = (t) => ({ armR: -2 - 2 * Math.sin(t * 1.6), armL: 2 + 2 * Math.sin(t * 1.6), head: 2.5 * Math.sin(t * .8), nod: 1.2 * Math.sin(t * 1.1), body: .7 * Math.sin(t * .8) });
const MOVES = { wave, joy, idle };
const bones = (o, turn) => {
  const g = (k) => o[k] || 0, s = 1 + g('sq'), sq = I(); sq[10] = s; sq[0] = sq[5] = 1 / Math.sqrt(s);
  const root = mul(about([0, 0, 0], 2, turn), mul(move(0, 0, g('up')), sq)), body = mul(root, about([0, -.11, .95], 1, g('body'))), head = mul(body, mul(about([0, 0, 2.02], 1, g('head')), about([0, 0, 2.02], 0, g('nod')))), out = [root, body, head];
  const hands = []; for (const [k, x] of [['L', -1], ['R', 1]]) { const a = mul(body, about([x * .555, -.11, 1.785], 1, g('arm' + k))), f = mul(a, about([x * .712, -.11, 1.461], 1, g('fore' + k))), w = [x * .86, -.11, 1.15], h = g('hand' + k), q = g('palm' + k); out.push(a, f, mul(f, about(w, 1, h, 1 - q * .999))); hands.unshift(mul(f, about(w, 1, h, .001 + q * .999))); }
  return new Float32Array([...out, ...hands].flat());
};

// ── лица: светящиеся клетки на стекле (те же формы, что в Blender-модели)
const PX = .0215, EZ = 2.862, EX = .3375, hyp = Math.hypot;
const seg = (L, w) => (x, z) => L.some((a, i) => { const b = L[i + 1]; if (!b) return false; const u = b[0] - a[0], v = b[1] - a[1], q = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v))); return hyp(x - a[0] - u * q, z - a[1] - v * q) < w / 2; });
const bz = (p, q, r) => [...Array(17)].map((_, k) => { const t = k / 16; return [0, 1].map((i) => (1 - t) ** 2 * p[i] + 2 * t * (1 - t) * q[i] + t * t * r[i]); });
const disc = (cx, cz, rx, rz, h = 0) => (x, z) => { const r = hyp((x - cx) / rx, (z - cz) / rz); return r >= h && r < 1; };
const star = (cx, r) => { const L = [...Array(10)].map((_, k) => [cx + r * (k % 2 ? .45 : 1) * Math.sin(Math.PI * k / 5), EZ + r * (k % 2 ? .45 : 1) * Math.cos(Math.PI * k / 5)]); return (x, z) => L.reduce((s, a, i) => { const b = L[(i + 1) % 10]; return s ^ ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]); }, 0); };
const two = (f) => [f(-EX), f(EX)], eye = two((c) => disc(c, EZ, .111, .113)), grin = (x, z) => z < 2.63 && (x / .19) ** 2 + ((z - 2.63) / .2) ** 2 < 1;
const TEAL = '#62E3D6', GOLD = '#FFD24A';
const FACES = {
  Smile: [TEAL, eye, seg([...Array(29)].map((_, i) => [.222 * (i - 14) / 14, 2.488 + .117 * Math.abs((i - 14) / 14) ** 2.3]), .066)],
  Joy: [GOLD, two((c) => seg(bz([c - .115, EZ - .05], [c, EZ + .12], [c + .115, EZ - .05]), .058)), grin],
  Star: [GOLD, two((c) => star(c, .155)), grin],
  Wow: ['#7FEFFF', two((c) => disc(c, EZ, .125, .125, .6)), disc(0, 2.54, .085, .1, .45)],
  Think: [TEAL, [disc(-EX, EZ, .111, .113), disc(EX, EZ, .111, .07)], seg(bz([-.13, 2.52], [.05, 2.5], [.17, 2.62]), .06)],
  Talk: [TEAL, eye, disc(0, 2.545, .125, .052)],
  Talk2: [TEAL, eye, (x, z) => z < 2.61 && (x / .15) ** 2 + ((z - 2.61) / .155) ** 2 < 1],
  Sad: ['#7E8A99', two((c) => disc(c, EZ - .03, .111, .06)), seg([[-.13, 2.54], [.13, 2.54]], .055)],
};
const drawFace = (cv, name, open) => { // open — насколько открыты глаза (моргание)
  const g = cv.getContext('2d'), S = 512, [col, eyes, mouth] = FACES[name] || FACES.Smile, fx = (x) => (x + .76) / 1.52 * S, fz = (z) => (3.386 - z) / 1.192 * S, w = PX * .91 / 1.52 * S, h = PX * .91 / 1.192 * S, L = [];
  for (let i = -26; i < 26; i++) for (let j = -16; j < 16; j++) { const x = (i + .5) * PX; let z = EZ + (j + .5) * PX; if (eyes.some((f) => f(x, z))) L.push([x, EZ + (z - EZ) * open, open]); z = 2.54 + (j + .5) * PX; if (mouth(x, z)) L.push([x, z, 1]); }
  const dots = () => L.forEach(([x, z, k]) => g.fillRect(fx(x) - w / 2, fz(z) - h * k / 2, w, h * k));
  g.globalAlpha = 1; g.shadowBlur = 0; g.fillStyle = '#000'; g.fillRect(0, 0, S, S); g.fillStyle = col; g.shadowColor = col; g.globalAlpha = .05; g.shadowBlur = 34; dots(); g.globalAlpha = 1; g.shadowBlur = 0; dots();
};

const VS = `attribute vec4 p;attribute vec3 n;attribute vec4 d;uniform mat4 B[11];uniform mat4 V;varying vec3 N,W,R;varying float A,M;
void main(){mat4 m=B[int(d.x)]*(1.-d.z)+B[int(d.y)]*d.z;vec4 w=m*vec4(p.xyz,1.);W=w.xyz;R=p.xyz;N=mat3(m[0].xyz,m[1].xyz,m[2].xyz)*n;A=p.w;M=d.w;gl_Position=V*w;if(d.w>2.5&&d.w<4.5)gl_Position.z-=.0035*(d.w-1.5)*gl_Position.w;}`;
const FS = `precision highp float;varying vec3 N,W,R;varying float A,M;uniform vec3 E;uniform sampler2D F;
float h3(vec3 q){return fract(sin(dot(floor(q),vec3(12.99,78.23,37.72)))*43758.55);}
vec3 env(vec3 r,float b){ // студия: тёплый пол, светлый потолок, большое окно слева и полоса справа
vec3 c=mix(vec3(.42,.37,.32),vec3(.80,.86,.92),smoothstep(-.5-b,.6+b,r.z));vec3 k=normalize(vec3(-.52,-.72,.62));vec3 u=normalize(cross(k,vec3(0,0,1)));vec3 v=cross(u,k);float f=max(dot(r,k),.001);vec2 q=vec2(dot(r,u),dot(r,v))/f;
float s=(1.-smoothstep(.30-b*.3,.34+b,abs(q.x)))*(1.-smoothstep(.24-b*.25,.28+b,abs(q.y)))*step(.01,f);float e=smoothstep(.80-b*.5,.95,dot(r,normalize(vec3(.86,-.32,.30))));return c*.55+vec3(1.,.95,.88)*s*3.2/(1.+b*2.5)+vec3(.75,.88,1.)*e*.8;}
void main(){vec3 n=normalize(N),e=normalize(E-W),l=normalize(vec3(-.42,-.72,.62));float v=max(dot(n,e),0.),f=pow(1.-v,5.);int m=int(M+.5);
vec3 c=vec3(.672,.638,.539);float r=.45,s=.04;if(m==1){c=vec3(.52,.21,.095);r=.24;}else if(m==2){c=vec3(.012,.028,.052);r=.8;s=.006;c*=.72+.56*h3(R*vec3(95.,95.,95.));}else if(m==3){c=vec3(.75,.13,.014);r=.6;}else if(m==4){c=vec3(.88,.88,.855);r=.6;}else if(m==5){c=vec3(.0012,.002,.002);r=.05;s=.013;}
float a=mix(.22,1.,A);vec3 q=reflect(-e,n);float d=max(dot(n,l),0.),w=max((dot(n,l)+.35)/1.35,0.);
vec3 amb=mix(vec3(.42,.37,.32),vec3(.66,.69,.71),n.z*.5+.5);
vec3 o;if(m==1){vec3 g=env(q,.12);o=mix(c,vec3(1.),f*.6)*g*mix(.5,1.25,d*.5+.5);}
else{o=c*(amb*a+vec3(1.,.96,.90)*mix(d,w,.5)*1.12*mix(.45,1.,A));o+=env(q,r*.6)*(s+(1.-r*.8)*f*(m==5?.22:m==2?.2:.5))*a;if(m==2)o+=vec3(.022,.040,.066)*pow(1.-v,2.5)*(.4+.6*w)*a;}
if(m==5){vec3 t=texture2D(F,vec2((R.x+.76)/1.52,(R.z-2.194)/1.192)).rgb;o+=t*t*1.3;}
o=o/(1.+max(max(o.r,max(o.g,o.b))-.78,0.)*.9);gl_FragColor=vec4(pow(clamp(o,0.,1.),vec3(.4545)),1.);}`;

function kodi3d(el, opt) { // -> { set(opt), stop() } или null, если браузер не умеет WebGL
  const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { antialias: true, alpha: true, powerPreference: 'low-power' }); if (!gl) return null;
  let o = { face: 'Smile', move: 'wave', turn: 0, ...opt }, raf = 0, last = 0, t0 = performance.now(), seen = false, shown = '', off = false;
  cv.style.cssText = 'display:block;width:100%;height:100%'; el.appendChild(cv);
  const pr = gl.createProgram(); [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([k, s]) => { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.error('Kodi3D', gl.getShaderInfoLog(h)); gl.attachShader(pr, h); }); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); return null; } gl.useProgram(pr);
  const { P, N, D, T } = build(); [['p', P, 4], ['n', N, 3], ['d', D, 4]].forEach(([k, a, z]) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); const i = gl.getAttribLocation(pr, k); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, z, gl.FLOAT, false, 0, 0); });
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(T), gl.STATIC_DRAW);
  const U = (k) => gl.getUniformLocation(pr, k), uB = U('B'), uV = U('V'), fc = document.createElement('canvas'); fc.width = fc.height = 512;
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.clearColor(0, 0, 0, 0); const cam = [0, -10.4, 2.15]; gl.uniform3fv(U('E'), cam);
  const draw = () => {
    const t = (performance.now() - t0) / 1000, b = t % 3.7, open = o.still ? 1 : b < .24 ? Math.max(.12, Math.abs(b - .12) / .12) : 1, key = o.face + (open * 8 | 0);
    if (key !== shown) { shown = key; drawFace(fc, o.face, open); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, fc); gl.generateMipmap(gl.TEXTURE_2D); }
    gl.uniformMatrix4fv(uB, false, bones(o.still ? {} : (MOVES[o.move] || idle)(t), o.turn)); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.drawElements(gl.TRIANGLES, T.length, gl.UNSIGNED_SHORT, 0);
  };
  const fit = () => {
    const k = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(el.clientWidth * k), h = Math.round(el.clientHeight * k); if (!w || !h) return; cv.width = w; cv.height = h; gl.viewport(0, 0, w, h);
    const f = 1 / Math.tan(12 * Math.PI / 180), z = [cam[1], cam[2] - 1.72], q = Math.hypot(...z), c = -z[0] / q, s = z[1] / q; // взгляд на (0, 0, 1.72)
    const view = [1, 0, 0, 0, 0, s, -c, 0, 0, c, s, 0, 0, -(s * cam[1] + c * cam[2]), c * cam[1] - s * cam[2], 1], n = 5, r = 20;
    gl.uniformMatrix4fv(uV, false, new Float32Array(mul([f * h / w, 0, 0, 0, 0, f, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0], view))); draw();
  };
  const tick = (t) => { raf = requestAnimationFrame(tick); if (t - last < 32) return; last = t; draw(); };
  const run = () => { cancelAnimationFrame(raf); if (off) return; if (seen && !o.still && !document.hidden) raf = requestAnimationFrame(tick); else draw(); };
  const ro = new ResizeObserver(fit), io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }); ro.observe(el); io.observe(el); document.addEventListener('visibilitychange', run); fit();
  return { set: (n) => { if (n.move !== undefined && n.move !== o.move) t0 = performance.now(); o = { ...o, ...n }; run(); }, stop: () => { off = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', run); const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); cv.remove(); } };
}

export default function Kodi3D({ face = 'Smile', move = 'wave', still = false, turn = 0, height = 320 }) {
  const box = useRef(null), kodi = useRef(null);
  useEffect(() => { // «меньше движения» в настройках телефона — Коди стоит
    const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    kodi.current = kodi3d(box.current, { face, move, turn, still: still || calm });
    return () => { if (kodi.current) kodi.current.stop(); kodi.current = null; };
  }, []);
  useEffect(() => { if (kodi.current) kodi.current.set({ face, move, turn }); }, [face, move, turn]);
  return <div ref={box} role="img" aria-label="Kodi" style={{ width: '100%', height }} />;
}
