// Рисовальщик 3D-Коди без библиотек: только WebGL браузера. Тело — сжатая строка DATA, голова и лица — по формулам.
import { headParts, screenY } from './kodi-geo.mjs';
import DATA from './kodi.b64';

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

export function kodi3d(el, opt) { // -> { set(opt), stop() } или null, если браузер не умеет WebGL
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
