// =============================================================================
// УРОК 30 КУРСА REACT «Финальный проект» (17.12.2026, заказчик: «Да, Урок 30»).
// Сборка: node tools/react30/build.mjs → lessons/react/29-final-proekt.jsx
// Решение — docs/resheniya-react/urok-30.md (методист, редактор узбекского, программист; раунд — urok-30/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 30 · React: Финальный проект =====
//
// ЗАМЫСЕЛ. Ученик выбирает тему своего сайта (клуб, блог, задачи) и за девять станций собирает его из всего курса:
// компонент Header, props и map, состояние и событие (сердце FaHeart), форма, поиск, страницы Router, данные с сервера
// (axios, загрузка, ошибка), два языка (i18next), свой стиль (styled $color и иконка). Потом «найди и почини» — где
// сталкиваются две темы, и публикация: build, push, Vercel, свой адрес. Загадка Коди: «настоящий сайт пишут месяцами и
// командой» — разгадка в итоге. Каждое поле проверяется настоящим прогоном сайта в движке курса. Моста нет — курс кончается.
// =============================================================================
const META = {
  lessonId: 'react-29-final-proekt',
  module: 'react-m1',
  lessonTitle: {
    uz: "30-dars. Yakuniy loyiha",
    ru: 'Урок 30. Финальный проект',
    en: 'Lesson 30. Final project'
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
  save: L3('Saqlash', 'Сохранить', 'Save'),
  check: L3('Tekshirish', 'Проверить', 'Check')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, help, hints, last, no, ok; печатаются: eyebrow, ask*, chat, goal, ghost, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r30-texts.part.jsx@*/


/*@L2_HELPERS@*/

Object.assign(SPOKEN, { help: 1, hints: 1, last: 1, no: 1, ok: 1 });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../jsengine/jsengine-core.jsx@*/

/*@FILE:../rxengine/rx-engine.jsx@*/

/*@FILE:../rxengine/rx-kit.jsx@*/

/*@FILE:../rxengine/rx-api-data.part.jsx@*/

/*@FILE:../rxengine/rx-api.jsx@*/

/*@FILE:../mysh/mysh.jsx@*/



/*@FILE:../react29/r29-logic.jsx@*/
/*@FILE:../react29/r29-kit.jsx@*/
/*@FILE:r30-logic.jsx@*/
/*@FILE:r30-kit.jsx@*/
/*@FILE:r30-screens.jsx@*/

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
/*@FILE:../mysh/mysh.css@*/
/*@FILE:../react18/r18.css@*/
/*@FILE:../react22/r22.css@*/
/*@FILE:../react25/r25.css@*/
/*@FILE:../gitkit/gk-hub.css@*/
/*@FILE:../gitkit/lessons/u14.css@*/
/*@FILE:../rxengine/rx-api.css@*/
/*@FILE:../react29/r29.css@*/
/*@FILE:r30.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ReactFinal({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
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
