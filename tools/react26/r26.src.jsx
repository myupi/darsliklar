// =============================================================================
// УРОК 26 КУРСА REACT «Что такое API» (17.12.2026, заказчик: «Да, Урок 26»).
// Сборка: node tools/react26/build.mjs → lessons/react/25-chto-takoe-api.jsx
// Решение — docs/resheniya-react/urok-26.md (методист, редактор узбекского, программист; раунд — urok-26/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 26 · React: что такое API =====
//
// ЗАМЫСЕЛ. Урок про понятие, кода React нет. Приложение погоды Коди: «Yangilash» — число меняется, а полоска улетает за
// край окна (данные не в коде). Клиент и сервер: запрос — конверт, ответ — коробка с данными, API — официант. Адрес API
// в Chrome: Коди ждёт красивую страницу (загадка), открывается сырой JSON (разгадка). JSON — объекты и массивы JavaScript
// текстом (рядом «Память»). Чтение JSON, выбор адреса (users, posts, todos, номер, опечатка — 404), вкладка Network
// (200 и 404, время), «найди в ответе». Сервер — учебная копия JSONPlaceholder (tools/rxengine/rx-api.jsx).
// =============================================================================
const META = {
  lessonId: 'react-25-chto-takoe-api',
  module: 'react-m1',
  lessonTitle: {
    uz: "26-dars. API nima?",
    ru: 'Урок 26. Что такое API',
    en: 'Lesson 26. What is an API'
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
  next: L3("Axios", 'Axios', 'Axios'),
  components: L3("Components", 'Components', 'Components'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  check: L3('Tekshirish', 'Проверить', 'Check')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, help, hints, no, ok, ok1, ok3, right, why; печатаются: eyebrow, ask*, goal, q, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r26-texts.part.jsx@*/

/*@L2_HELPERS@*/

Object.assign(SPOKEN, { help: 1, hints: 1, no: 1, ok: 1, ok1: 1, ok3: 1, right: 1, why: 1 });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../rxengine/rx-api-data.part.jsx@*/

/*@FILE:../rxengine/rx-api.jsx@*/

/*@FILE:../rxengine/rx-kit.jsx@*/

/*@FILE:../mysh/mysh.jsx@*/



/*@FILE:r26-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../rxengine/rx.css@*/
/*@FILE:../react3/r3.css@*/
/*@FILE:../mysh/mysh.css@*/
/*@FILE:../react12/r12.css@*/
/*@FILE:../react13/r13.css@*/
/*@FILE:../react18/r18.css@*/
/*@FILE:../rxengine/rx-api.css@*/
/*@FILE:r26.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ReactApi({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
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
