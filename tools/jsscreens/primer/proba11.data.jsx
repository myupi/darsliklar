// Данные пробы Урока 11: s2 — показ фазами, s3 — угадай вывод с близнецами, s5 — порядок карточек.
const medalCode = (v) => byLang((l) => ['let score = ' + v + ';', 'if (score > 100) {', logL('gold', l), '} else if (score > 50) {', logL('silver', l), '} else {', logL('again', l), '}']);
const twinCode = (v) => byLang((l) => ['let stars = ' + v + ';', 'if (stars > 7) {', logL('champ', l), '} else if (stars > 4) {', logL('good', l), '} else {', logL('train', l), '}']);
const S3_D = {
  optKeys: ['gold', 'silver', 'both', 'again'], type: 'predict-medal',
  rounds: C.s3.rounds.map((x) => Object.assign({}, x, { code: medalCode(x.v), twin: Object.assign({ opts: C.s3.rounds[0].twin.opts }, x.twin, { code: twinCode(x.twin.v) }) }))
};
const S5_CARDS = [{ key: 10, label: 'coins > 10', out: 'plainCh' }, { key: 100, label: 'coins > 100', out: 'goldCh' }, { key: 300, label: 'coins > 300', out: 'diamond' }];
const S5_D = {
  cards: S5_CARDS, order: [300, 100, 10], first: [10, 100, 300], vals: [500, 150, 50, 5], col: UI.colCoins, type: 'order-branches',
  codeOf: (order, l, o) => {
    const out = ['let coins = 500;'];
    order.forEach((n, i) => { const cd = S5_CARDS.find((x) => x.key === n); out.push((i === 0 ? 'if' : '} else if') + ' (coins > ' + n + ') {'); out.push(logL(cd.out, l)); });
    if (!(o && o.open)) out.push('} else {', logL('noCh', l), '}');
    return out;
  },
  letOf: (n) => 'let coins = ' + n + ';',
  want: (n) => (n > 300 ? 'diamond' : n > 100 ? 'goldCh' : n > 10 ? 'plainCh' : 'noCh'),
  miss: ({ k, key }) => (k === 0 ? (key === 10 ? C.s5.miss.p1_10 : C.s5.miss.p1_100) : C.s5.miss.p2_10)
};
const SCREENS = jssScreens([
  { id: 's2', code: 'SHOW', kind: 'show', d: { phases: [{ code: medalCode(80), stops: [2, 4, 4], poses: ['point', 'smile', 'explain'] }, { code: medalCode(30), stops: [3, 4], poses: ['explain', 'smile'] }] } },
  { id: 's3', code: 'PREDICT', kind: 'predict', d: S3_D },
  { id: 's5', code: 'LEVEL-2', kind: 'order', d: S5_D }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
