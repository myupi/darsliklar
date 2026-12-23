// =============================================================================
// УРОК 15 КУРСА REACT «Условный рендеринг» (16.12.2026, заказчик: «Да, Урок 15»).
// Сборка: node tools/react15/build.mjs → lessons/react/14-uslovnyj-rendering.jsx
// Решение — docs/resheniya-react/urok-15.md (методист, редактор узбекского, программист; раунд — urok-15/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 15 · React: условный рендеринг =====
//
// ЗАМЫСЕЛ. Коди пишет if внутри фигурных скобок JSX — «Saqlash» даёт красную плашку Vite (загадка: в скобки JSX можно писать
// if?). Три способа: if и return до основного JSX (лавка: монет меньше 50 — одна надпись), «shart ? A : B» в скобках (надпись
// щита; разгадка — в скобках только выражение, «? :» даёт значение), «shart && Teg» — показать или ничего (кнопка меча). Поле
// условия, предсказание (ловушка 0: items.length && … рисует «0»), «найди и почини», сборка «Game over» из кусочков, свой профиль.
// Проект разбирает движок курса (rxProject, tools/rxengine; с Урока 15 — теги внутри выражений и ранний return).
// =============================================================================
const META = {
  lessonId: 'react-14-uslovnyj-rendering',
  module: 'react-m1',
  lessonTitle: {
    uz: "15-dars. Shartli ko'rsatish",
    ru: 'Урок 15. Условный рендеринг',
    en: 'Lesson 15. Conditional rendering'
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
  next: L3("Massivlar va map", 'Массивы и map()', 'Arrays and map()'),
  components: L3("Components", 'Components', 'Components'),
  redrawn: L3("Qayta chizildi: {n} marta", 'Перерисован: {n} раз', 'Re-rendered: {n} times'),
  clicks: L3("Bosishlar", 'Нажатия', 'Clicks'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  check: L3('Tekshirish', 'Проверить', 'Check')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, help, hints, last, no, ok, ok1, right, why; печатаются: eyebrow, ask*, parts, runs, coins, empty, checks, ph*, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r15-texts.part.jsx@*/

/*@L2_HELPERS@*/

Object.assign(SPOKEN, { help: 1, hints: 1, last: 1, no: 1, ok: 1, ok1: 1, right: 1, why: 1 });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../jsengine/jsengine-core.jsx@*/

/*@FILE:../rxengine/rx-engine.jsx@*/

/*@FILE:../rxengine/rx-kit.jsx@*/

/*@FILE:../mysh/mysh.jsx@*/



/*@FILE:r15-logic.jsx@*/
/*@FILE:r15-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../rxengine/rx.css@*/
/*@FILE:../react3/r3.css@*/
/*@FILE:../react4/r4.css@*/
/*@FILE:../react5/r5.css@*/
/*@FILE:../react6/r6.css@*/
/*@FILE:../react7/r7.css@*/
/*@FILE:../react8/r8.css@*/
/*@FILE:../mysh/mysh.css@*/
/*@FILE:../react12/r12.css@*/
/*@FILE:../react13/r13.css@*/
/*@FILE:r15.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ConditionalRendering({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
  setLmsVoice(voiceGender);
  const R = useLessonRoot({
    meta: META, total: SCREENS.length, studentName, lang, ttsApiBase, ttsKey, studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,
    extraPayload: () => ({ artifact: null })
  });
  rxLang(R.lang); // сайт и строки кода — на языке урока (19.12.2026)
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
