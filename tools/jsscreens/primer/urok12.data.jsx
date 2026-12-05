// =============================================================================
// ДАННЫЕ ЭКРАНОВ УРОКА 12 «И и ИЛИ: && и ||» на библиотеке tools/jsscreens (копия для сверки с tools/js6b).
// Тексты — C, OUT, UI урока (j6b.src.jsx) без изменений; здесь только код, раунды, ответы и причины.
// =============================================================================
const AO_KEYS = ['&&', '||', '>=', '<=', '==='];

// H2 · S1 · S3 — крючок и показы.
const H2_CODE = ifCode(['let coins = 80;', 'let hasKey = true;'], 'coins >= 50 || hasKey', 'opened', 'closed');
const S1_BASE = ifCode(['let hasKey = true;', 'let lives = 3;'], 'hasKey && lives > 0', 'boss', 'closed');
const S3_BASE = ifCode(['let isVip = false;', 'let coins = 150;'], 'isVip || coins >= 100', 'disc', 'noDisc');

// S2 — кто войдёт.
const S2_CODE1 = ifCode(['let hasKey = true;', 'let lives = 3;'], 'hasKey && lives > 0', 'boss', 'closed');
const S2_CODE2 = ifCode(['let coins = 100;', 'let level = 3;'], 'coins >= 100 && level > 2', 'boss', 'closed');
const S2_ROUNDS = [
  { code: S2_CODE1, names: ['hasKey', 'lives'], sets: [{ hasKey: true, lives: 3 }, { hasKey: false, lives: 5 }, { hasKey: true, lives: 0 }, { hasKey: false, lives: 0 }],
    twin: { code: S2_CODE1, names: ['hasKey', 'lives'], sets: [{ hasKey: false, lives: 2 }, { hasKey: true, lives: 1 }, { hasKey: true, lives: 0 }, { hasKey: false, lives: 0 }] } },
  { code: S2_CODE2, names: ['coins', 'level'], sets: [{ coins: 100, level: 3 }, { coins: 150, level: 2 }, { coins: 99, level: 5 }, { coins: 200, level: 4 }] }
];
// Причина промаха: никто не отмечен → none; лишний → по левой стороне; пропущен → edge (ровно 100) или missed.
function s2Reason({ runs, sel, extra, missed, R, M, ord }) {
  if (!sel.some(Boolean)) return { m: M.none, j: null };
  let m, j;
  if (extra >= 0) {
    j = extra;
    const left = (runs[j].sides || {}).l;
    m = R.names[0] === 'hasKey' ? (left === false ? M.noKey : M.noLives) : (left === false ? M.fewCoins : M.lowLevel);
  } else {
    j = missed;
    m = R.names[0] === 'coins' && runs[j].vals.coins === 100 ? M.edge : M.missed;
  }
  return { m: fillL(m, { n: ord(j) }), j };
}

// S4 — && или ||: раунды и общий набор близнецов.
const S4_R = [
  { cond: 'hasKey ¤ lives > 0', names: ['hasKey', 'lives'], a: '&&', yes: 'boss', no: 'closed', sets: [{ hasKey: true, lives: 3 }, { hasKey: true, lives: 0 }, { hasKey: false, lives: 2 }, { hasKey: false, lives: 0 }] },
  { cond: 'hasKey ¤ hasStone', names: ['hasKey', 'hasStone'], a: '||', yes: 'opened', no: 'closed', sets: [{ hasKey: true, hasStone: false }, { hasKey: false, hasStone: true }, { hasKey: true, hasStone: true }, { hasKey: false, hasStone: false }] },
  { cond: 'isVip ¤ coins >= 100', names: ['isVip', 'coins'], a: '||', yes: 'disc', no: 'noDisc', sets: [{ isVip: true, coins: 150 }, { isVip: true, coins: 20 }, { isVip: false, coins: 150 }, { isVip: false, coins: 20 }] },
  { cond: 'level > 5 ¤ isNight', names: ['level', 'isNight'], a: '&&', yes: 'night', no: 'noBonus', sets: [{ level: 8, isNight: true }, { level: 8, isNight: false }, { level: 3, isNight: true }, { level: 3, isNight: false }] }
];
const S4_TWINS = [
  { k: 'medal', cond: 'isDone ¤ score >= 50', names: ['isDone', 'score'], a: '&&', yes: 'medal', no: 'noMedal', sets: [{ isDone: true, score: 80 }, { isDone: true, score: 30 }, { isDone: false, score: 90 }, { isDone: false, score: 10 }] },
  { k: 'boat', cond: 'hasBoat ¤ hasBridge', names: ['hasBoat', 'hasBridge'], a: '||', yes: 'crossed', no: 'bank', sets: [{ hasBoat: true, hasBridge: false }, { hasBoat: false, hasBridge: true }, { hasBoat: true, hasBridge: true }, { hasBoat: false, hasBridge: false }] },
  { k: 'birthday', cond: 'isBirthday ¤ friends >= 10', names: ['isBirthday', 'friends'], a: '||', yes: 'gift', no: 'noGift', sets: [{ isBirthday: true, friends: 12 }, { isBirthday: true, friends: 3 }, { isBirthday: false, friends: 15 }, { isBirthday: false, friends: 2 }] },
  { k: 'sword', cond: 'isHero ¤ coins >= 1000', names: ['isHero', 'coins'], a: '&&', yes: 'sword', no: 'noSword', sets: [{ isHero: true, coins: 1500 }, { isHero: true, coins: 200 }, { isHero: false, coins: 2000 }, { isHero: false, coins: 100 }] }
];

// S5 — промежуток 10…20 включительно. Прогоны 9, 10, 15, 20, 21 (в таблице), скрытые 5, 25, 30.
const S5_D = {
  tpl: byLang((l) => ['let level = 15;', 'if (¤) {', logL('bonus', l), '} else {', logL('noBonus', l), '}']),
  sets: [9, 10, 15, 20, 21, 5, 25, 30].map((n) => ({ level: n })), show: 5,
  want: (v) => (v.level >= 10 && v.level <= 20 ? 'bonus' : 'noBonus'), varsOf: (v) => ({ n: v.level }),
  names: ['level'], keys: AO_KEYS, type: 'write-range-and', cls: 'j6b-gap',
  reasons: (x) => {
    const M = x.M;
    const chest = (r) => x.has(r, 'bonus');
    const fp = x.runs.find((r) => chest(r) && !(r.vals.level >= 10 && r.vals.level <= 20));
    if (!x.logic && x.cmpN >= 2 && fp) return { m: fillL(M.chain, { n: fp.vals.level }), at: fp };
    if (/\|\|/.test(x.v) && fp) return { m: fillL(M.or, { n: fp.vals.level }), at: fp };
    if (!x.logic && x.cmpN <= 1 && fp) return { m: fillL(M.one, { n: fp.vals.level }), at: fp };
    if (x.fails.every((r) => r.vals.level === 10 || r.vals.level === 20)) return { m: fillL(M.edge, { n: x.fails[0].vals.level }), at: x.fails[0] };
    if (!x.runs.some(chest)) return { m: M.never, at: x.fails[0] };
    return null;
  }
};

// S6 — конец игры: жизни 0 или время 0. В таблице первые четыре, скрытые (1,1) (5,0).
const S6_D = {
  tpl: byLang((l) => ['let lives = 3;', 'let time = 10;', 'if (¤) {', logL('over', l), '} else {', logL('cont', l), '}']),
  sets: [{ lives: 3, time: 10 }, { lives: 0, time: 10 }, { lives: 3, time: 0 }, { lives: 0, time: 0 }, { lives: 1, time: 1 }, { lives: 5, time: 0 }], show: 4,
  want: (v) => (v.lives === 0 || v.time === 0 ? 'over' : 'cont'), varsOf: (v) => ({ l: v.lives, t: v.time }),
  names: ['lives', 'time'], keys: AO_KEYS, type: 'write-or', cls: 'j6b-gap',
  reasons: (x) => {
    const M = x.M;
    const over = (r) => x.has(r, 'over');
    const R = (l, t) => x.at({ lives: l, time: t });
    const bareName = (n) => !!n && n.k === 'ref' && n.path.length === 1 && (n.path[0] === 'lives' || n.path[0] === 'time');
    if (x.node && isLogicN(x.node) && (bareName(x.node.a) || bareName(x.node.b)) && over(R(3, 10))) return { m: M.bare, at: R(3, 10) };
    if (over(R(3, 10)) && !over(R(0, 0))) return { m: M.flip, at: R(3, 10) };
    if (/&&/.test(x.v) && !over(R(0, 10))) return { m: M.and, at: R(0, 10) };
    if (!x.logic) {
      const f1 = x.fails.find((r) => (r.vals.lives === 0 || r.vals.time === 0) && !over(r));
      if (f1) return { m: fillL(M.one, { l: f1.vals.lives, t: f1.vals.time }), at: f1 };
    }
    return null;
  }
};

// S7 — найди и почини (раунд 1: магазин в строке 4 работает верно; раунд 2: SyntaxError, строка 2 не запустилась).
const S7_D = {
  type: 'fix-and-or',
  rounds: [
    { code: byLang((l) => ['let hasKey = false;', 'let lives = 3;', 'let coins = 40;', 'if (coins >= 10 && lives > 0) {', logL('shop', l), '}', 'if (¤) {', logL('boss', l), '}']),
      at: 6, notes: { 3: 'shopLine' }, bad: 'lives > 0 || hasKey',
      fixes: [['ok', 'lives > 0 && hasKey'], ['lives3', 'lives > 3 || hasKey'], ['same', 'lives > 0 || hasKey === true']],
      names: ['hasKey', 'lives'], sets: [{ hasKey: false, lives: 3 }, { hasKey: true, lives: 3 }, { hasKey: false, lives: 5 }, { hasKey: true, lives: 0 }],
      want: (v) => (v.lives > 0 ? ['shop'] : []).concat(v.hasKey && v.lives > 0 ? ['boss'] : []) },
    { code: byLang((l) => ['let level = 12;', 'console.log("' + jssOutL('check', l) + '");', 'if (¤) {', logL('bonus', l), '} else {', logL('noBonus', l), '}']),
      at: 2, notes: { 1: 'below' }, sayKey: 'r2say', bad: 'level >= 10 && <= 20',
      fixes: [['ok', 'level >= 10 && level <= 20'], ['chain', 'level >= 10 <= 20'], ['or', 'level >= 10 || level <= 20']],
      names: ['level'], sets: [{ level: 12 }, { level: 5 }, { level: 25 }],
      want: (v) => ['check', v.level >= 10 && v.level <= 20 ? 'bonus' : 'noBonus'] }
  ]
};

// S8 — своё правило с чек-листом; E2 — итог с правилом ученика.
const S8_TPL = byLang((l) => ['let hasKey = true;', 'let lives = 3;', 'let coins = 20;', 'if (¤) {', logL('boss', l), '} else {', logL('closed', l), '}']);
const S8_SETS = [{ hasKey: true, lives: 3, coins: 20 }, { hasKey: false, lives: 5, coins: 150 }, { hasKey: true, lives: 0, coins: 90 }, { hasKey: false, lives: 1, coins: 10 }];
const S8_NAMES = ['hasKey', 'lives', 'coins'];
const S8_D = {
  tpl: S8_TPL, sets: S8_SETS, pass: 'boss', names: S8_NAMES, keys: AO_KEYS, max: 48, type: 'own-rule', who: true, cls: 'j6b-gap j6b-s8',
  check: jssOwnLogic({ pass: 'boss', bareOk: ['hasKey'] }), checklist: ['two', 'full', 'mix'], store: 'j6bRule',
  okText: (v, pick) => { const n = jssPassCount(pick, pick(S8_TPL).map((l) => l.replace('¤', v)), S8_SETS, 'boss'); return fillL(C.s8.ok, { n: UI.cnt[n - 1] || n }); }
};
const E2_D = {
  prog: (store, pick) => pick(S8_TPL).map((l) => l.replace('¤', (store.get('j6bRule') || { cond: 'coins >= 50 && lives > 1' }).cond)),
  sets: S8_SETS, names: S8_NAMES, pass: 'boss', cls: 'j6b-end',
  roles: { and: '#7C3AED', or: '#FA4F28', full: '#0FA38E', range: '#2563EB' }
};

const SCREENS = jssScreens([
  { id: 'h2', code: 'HOOK', kind: 'hook', d: { code: H2_CODE } },
  { id: 's1', code: 'SHOW', kind: 'show', d: { code: S1_BASE, names: ['hasKey', 'lives'], sets: [{ hasKey: true, lives: 3 }, { hasKey: true, lives: 0 }, { hasKey: false, lives: 3 }] } },
  { id: 's2', code: 'LEVEL-1', kind: 'cards', d: { rounds: S2_ROUNDS, pass: 'boss', reason: s2Reason, type: 'who-gets-in' } },
  { id: 's3', code: 'SHOW', kind: 'show', d: { code: S3_BASE, names: ['isVip', 'coins'], poses: { 2: 'shy' }, sets: [{ isVip: false, coins: 150 }, { isVip: true, coins: 20 }, { isVip: true, coins: 150 }, { isVip: false, coins: 20 }] } },
  { id: 's4', code: 'LEVEL-1', kind: 'pick', d: { rounds: S4_R, pool: S4_TWINS, type: 'pick-and-or' } },
  { id: 's5', code: 'LEVEL-2', kind: 'gap', d: S5_D },
  { id: 's6', code: 'LEVEL-2', kind: 'gap', d: S6_D },
  { id: 's7', code: 'CHECK', kind: 'fix', d: S7_D },
  { id: 's8', code: 'TRANSFER', kind: 'gap', d: S8_D },
  { id: 'e2', code: 'ACHIEVEMENT', kind: 'final', d: E2_D }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j6bRule'); return pr ? { type: 'js-and-or', rule: pr.cond } : null; };
