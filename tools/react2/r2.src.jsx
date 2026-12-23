// =============================================================================
// УРОК 2 КУРСА REACT «Первый проект React» (14.12.2026, заказчик: «Да, Урок 2»).
// Сборка: node tools/react2/build.mjs → lessons/react/01q2-chto-takoe-react.jsx
// Решение — docs/resheniya-react/urok-02.md (методист, редактор узбекского, программист; раунд — urok-02/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 2 · React: первый проект =====
//
// ЗАМЫСЕЛ. Образец Коди (namuna) открывается в браузере кодом и пустой страницей — браузеру нужен помощник. Загадка (Коди ошибается):
// «сайт запустится — друзья сразу откроют его с телефонов». Показ: ставим Node.js с nodejs.org; ученик сам спрашивает версии
// node -v и npm -v; показ: npm — магазин пакетов, node_modules; показ: npm create vite@latest (имя, React); ученик выбирает
// вариант JavaScript; ставит команды по порядку (cd, npm install, npm run dev); показ: localhost:5173 — разгадка, папки проекта;
// ученик меняет заголовок в App.jsx — страница обновляется сама; «верно или нет»; вывод и мост к JSX.
// Основа — набор курса Git (tools/gitkit): учебный терминал, дерево папок, шаблоны экранов. Под ноутбук (курс после Git).
// =============================================================================
const META = {
  lessonId: 'react-01q2-chto-takoe-react',
  module: 'react-m1',
  lessonTitle: {
    uz: '2-dars. Birinchi React loyihasi',
    ru: 'Урок 2. Первый проект React',
    en: 'Lesson 2. Your first React project'
  }
};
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
const UI = {
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3('JSX: JavaScript ichida HTML', 'JSX: HTML внутри JavaScript', 'JSX: HTML inside JavaScript'),
  terminal: L3('Terminal', 'Терминал', 'Terminal'),
  save: L3('Saqlash', 'Сохранить', 'Save')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, why, right, ok, caseOk, auto; печатаются: eyebrow, ask, askDone, items, roles, tags.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r2-texts.part.jsx@*/

/*@L2_HELPERS@*/

Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, no: 1, why: 1, right: 1, ok: 1, caseOk: 1, auto: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { a: 1, q: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../gitkit/gk-engine.jsx@*/

/*@FILE:../gitkit/gk-ui.jsx@*/

/*@FILE:../gitkit/gk-screens.jsx@*/

/*@FILE:r2-kit.jsx@*/

/*@FILE:r2-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../git1/g1.css@*/
/*@FILE:../gitkit/gk.css@*/
/*@FILE:../gitkit/lessons/u02.css@*/
/*@FILE:r2.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ReactLoyiha({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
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
    const t = setTimeout(() => {
      R.audio.warm(heroLines(C[cur.id], R.lang).concat(heroLines(C[nextId], R.lang)).map((s) => spokenHtml(s, R.lang)));
    }, 700);
    return () => clearTimeout(t);
  }, [cur.id, nextId, R.lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = useKzTransition(cur.id + ':' + R.runN);
  const p = { screen: R.i, total: SCREENS.length, next: go(R.next, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: R.finish, name: R.displayName };
  return (
    <R.Shell css={LESSON_CSS + CANON_UI_CSS}>
      <SpokenTags>
        {!R.done ? <Comp key={cur.id + ':' + R.runN} p={p} /> : null}
      </SpokenTags>
    </R.Shell>
  );
}
