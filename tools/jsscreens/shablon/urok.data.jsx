// =============================================================================
// ДАННЫЕ ЭКРАНОВ УРОКА (шаблон). Только код, раунды, ответы и причины; тексты — C, OUT, UI в urok.src.jsx.
// Виды экранов и их поля — tools/jsscreens/README.md. Код строится помощниками jss-core.jsx: ifCode, letsOf, byLang, logL.
// =============================================================================
const KEYS = ['>=', '<=', '>', '<', '==='];

// h1 — крючок «угадай»: код выполняется после любого ответа.
const H1_CODE = ifCode(['let hasKey = true;'], 'hasKey', 'opened', 'closed');

// s1 — показ: один код, значения let меняются сами, справа таблица и консоль; после прогона i — реплика steps[i].
const S1_CODE = ifCode(['let hasKey = true;'], 'hasKey', 'opened', 'closed');

// s2 — своё условие в пропуск «¤»; проверка прогонами (первые show — в таблице, остальные скрытые).
const S2_D = {
  tpl: byLang((l) => ['let coins = 12;', 'if (¤) {', logL('opened', l), '} else {', logL('closed', l), '}']),
  sets: [5, 9, 10, 12, 0, 50].map((n) => ({ coins: n })), show: 4,
  want: (v) => (v.coins >= 10 ? 'opened' : 'closed'), varsOf: (v) => ({ n: v.coins }),
  names: ['coins'], keys: KEYS, type: 'write-cond', cls: 'j6b-gap', store: 'jNNRule',
  // Свои причины урока: null — дальше общий текст msgs.wrong. Общий разбор ввода (=, =>, русские буквы, половина
  // условия, незнакомое имя) срабатывает раньше сам — jssInput в jss-core.jsx.
  reasons: (x) => {
    const at10 = x.at({ coins: 10 });
    if (at10 && !x.has(at10, 'opened') && x.fails.every((r) => r.vals.coins === 10)) return { m: x.M.edge, at: at10 };
    return null;
  }
};

// e1 — итог: программа ученика из store, таблица прогонов, плашки «что умеем».
const E1_D = {
  prog: (store, pick) => pick(S2_D.tpl).map((l) => l.replace('¤', (store.get('jNNRule') || { cond: 'coins >= 10' }).cond)),
  sets: S2_D.sets.slice(0, 4), names: ['coins'], pass: 'opened', roles: { cond: '#FA4F28' }
};

const SCREENS = jssScreens([
  { id: 'h1', code: 'HOOK', kind: 'hook', d: { code: H1_CODE } },
  { id: 's1', code: 'SHOW', kind: 'show', d: { code: S1_CODE, names: ['hasKey'], sets: [{ hasKey: true }, { hasKey: false }] } },
  { id: 's2', code: 'LEVEL-2', kind: 'gap', d: S2_D },
  { id: 'e1', code: 'ACHIEVEMENT', kind: 'final', d: E1_D }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('jNNRule'); return pr ? { type: 'js-if', rule: pr.cond } : null; };
