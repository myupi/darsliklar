// =============================================================================
// УРОК 6 КУРСА REACT «Import и export» (15.12.2026, заказчик: «Да, Урок 6»).
// Сборка: node tools/react6/build.mjs → lessons/react/05-import-export.jsx
// Решение — docs/resheniya-react/urok-06.md (методист, редактор узбекского, программист; раунд — urok-06/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 6 · React: import и export =====
//
// ЗАМЫСЕЛ. App.jsx стал длинным — Коди переносит HeroCard в src/components/HeroCard.jsx; загадка: «файл в этом же проекте —
// React найдёт его сам». «Сохранить» — белая страница, HeroCard is not defined. Показ: «export default» в файле, «import» в App, путь
// по частям (./ — эта папка, components — папка, HeroCard — файл). Поле (имя в export, путь в import), предсказание, показ
// именованного экспорта в фигурных скобках, «со скобками или без», «найди и почини» в двух файлах, порядок переноса Footer, свой
// компонент из Урока 5 в своём файле. Файлы проекта разбирает движок курса (rxProject, tools/rxengine) — ответы как у Vite 8.
// =============================================================================
const META = {
  lessonId: 'react-05-import-export',
  module: 'react-m1',
  lessonTitle: {
    uz: '6-dars. Import va export',
    ru: 'Урок 6. Import и export',
    en: 'Lesson 6. Import and export'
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
  next: L3("Props: asoslari", 'Props: основы', 'Props: the basics'),
  withBraces: L3("Qavs bilan", 'Со скобками', 'With braces'),
  noBraces: L3("Qavssiz", 'Без скобок', 'Without braces'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  check: L3('Tekshirish', 'Проверить', 'Check')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, last, why, no, ok, right; печатаются: eyebrow, ask*, nameCard, cards, checks, ph*, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r6-texts.part.jsx@*/

/*@L2_HELPERS@*/

Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, last: 1, why: 1, no: 1, ok: 1, right: 1 });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../jsengine/jsengine-core.jsx@*/

/*@FILE:../rxengine/rx-engine.jsx@*/

/*@FILE:../rxengine/rx-kit.jsx@*/

/*@FILE:r6-screens.jsx@*/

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
/*@FILE:r6.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ReactImportExport({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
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
