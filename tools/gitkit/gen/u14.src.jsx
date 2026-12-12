// =============================================================================
// УРОК 14 КУРСА «GIT И GITHUB» (собран tools/gitkit/build.mjs 14; решение — docs/resheniya-git/urok-14/).
// =============================================================================
/*@CANON@*/
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });
const fillL = (node, vars) => {
  const out = {};
  LANGS.forEach((l) => {
    let s = node[l] !== undefined ? node[l] : node.ru;
    Object.keys(vars || {}).forEach((k) => { const v = vars[k]; s = s.split('{' + k + '}').join(v && typeof v === 'object' ? (v[l] !== undefined ? v[l] : v.ru) : v); });
    out[l] = s;
  });
  return out;
};
/*@FILE:t14.part.jsx@*/
// Глубокое слияние текстов решения с печатными подписями урока (eyebrow, ask, askDone, переводы ролей…).
const gkC = (a, b) => {
  const isL = (x) => x && typeof x === 'object' && (x.uz !== undefined || x.ru !== undefined);
  if (!b) return a;
  if (!a || isL(b) || typeof b !== 'object' || Array.isArray(b)) return b;
  const o = Object.assign({}, a);
  Object.keys(b).forEach((k) => { o[k] = gkC(a[k], b[k]); });
  return o;
};
const UI = Object.assign({
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson')
}, TX.ui || {});
/*@L2_HELPERS@*/
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, no: 1, right: 1, why: 1, twin: 1, note: 1, tip: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { a: 1, q: 1 } });
/*@FILE:b16-chrome.jsx@*/
/*@FILE:p17-skin.jsx@*/
/*@FILE:kollazh-paper-data.jsx@*/
/*@FILE:kollazh-paper.jsx@*/
/*@FILE:kollazh-kit.jsx@*/
/*@FILE:kollazh-trans.jsx@*/
/*@FILE:../gk-engine.jsx@*/
/*@FILE:../gk-ui.jsx@*/
/*@FILE:../gk-hub.jsx@*/
/*@FILE:../gk-screens.jsx@*/
// ───────────────────────────── УРОК 14: экраны ─────────────────────────────
/*@FILE:../lessons/u14.jsx@*/
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
export default function GitLesson({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
  setLmsVoice(voiceGender);
  const R = useLessonRoot({
    meta: META, total: SCREENS.length, studentName, lang, ttsApiBase, ttsKey, studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,
    extraPayload: () => ({ artifact: null })
  });
  useParallax();
  const cur = SCREENS[R.i];
  const Comp = cur.Comp;
  const nextId = SCREENS[R.i + 1] && SCREENS[R.i + 1].id;
  useEffect(() => {
    if (!R.audio || !R.audio.warm) return undefined;
    const t = setTimeout(() => { R.audio.warm(heroLines(C[cur.id], R.lang).concat(heroLines(C[nextId], R.lang)).map((s) => spokenHtml(s, R.lang))); }, 700);
    return () => clearTimeout(t);
  }, [cur.id, nextId, R.lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = useKzTransition(cur.id + ':' + R.runN);
  const p = { screen: R.i, total: SCREENS.length, next: go(R.next, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: R.finish, name: R.displayName };
  return (
    <R.Shell css={LESSON_CSS + CANON_UI_CSS}>
      <SpokenTags>{!R.done ? <Comp key={cur.id + ':' + R.runN} p={p} /> : null}</SpokenTags>
    </R.Shell>
  );
}
const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:kollazh.css@*/
/*@FILE:b16.css@*/
/*@FILE:p17.css@*/
/*@FILE:r28.css@*/
/*@FILE:../../git1/g1.css@*/
/*@FILE:../gk.css@*/
/*@FILE:../gk-hub.css@*/
/*@FILE:../lessons/u14.css@*/
`;
