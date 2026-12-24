// Голова Коди по формулам tools/kodi3d/build.py: шлем, медный ободок, стекло, уши.
const { PI, abs, sin, cos, max, min } = Math, E = 2.95, RZ = 2.79, SA = .76, SB = .596;
const sup = (a, b, n) => Array.from({ length: n }, (_, j) => { const f = (c) => (c < 0 ? -1 : 1) * abs(c) ** (2 / E), t = 2 * PI * j / n; return [a * f(cos(t)), b * f(sin(t))]; });
const loft = (R, m, cap0, cap1) => { // кольца точек -> сетка; крышка — веер из середины
  const p = [], t = [], n = R[0].length;
  R.forEach((r, i) => r.forEach((v, j) => { p.push(...v); if (i) { const a = (i - 1) * n + j, b = (i - 1) * n + (j + 1) % n; t.push(a, b, b + n, a, b + n, a + n); } }));
  [[cap0, 0, 1], [cap1, R.length - 1, 0]].forEach(([on, i, fl]) => { if (!on) return; const c = p.length / 3; p.push(...[0, 1, 2].map((k) => R[i].reduce((s, v) => s + v[k], 0) / n)); for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; fl ? t.push(c, b, a) : t.push(c, a, b); } });
  return { p, t, m };
};
export const screenY = (x, z) => -.728 - .062 * (1 - min(1, (abs(x / SA) ** E + abs((z - RZ) / SB) ** E) ** (1 / E)) ** 2.4);
export const headParts = () => {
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
