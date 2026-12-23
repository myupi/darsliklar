// =============================================================================
// УРОК 28 КУРСА REACT «Загрузка и ошибки» (17.12.2026, заказчик: «Да, Урок 28»).
// Сборка: node tools/react28/build.mjs → lessons/react/27-zagruzka-i-oshibki.jsx
// Решение — docs/resheniya-react/urok-28.md (методист, редактор узбекского, программист; раунд — urok-28/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 28 · React: Загрузка и ошибки =====
//
// ЗАМЫСЕЛ. Страница гостей Урока 27 на медленном интернете три секунды пустая, без интернета — пустая навсегда, а красное
// пишется только в консоль. Коди уверен: «server javob bermasa, React o'zi aytadi» (загадка). Состояние loading (true →
// false) и «Yuklanmoqda…»; без интернета надпись вечная — React молчит (разгадка), .catch и error с понятным текстом;
// .finally вместо двух setLoading(false) и кнопка «Qayta urinish» (loadUsers: setLoading(true), setError(null)).
// Поле (catch, loading), предсказание (нет false, адрес 404, false только в then), сборка трёх видов, «найди и почини»,
// свой «Yangiliklar» с тремя состояниями. Переключатель сети — учебный (rx-api.jsx, API_NET); страница гостей — компонент
// Guests (ранний return движок знает в компонентах, кроме App).
// =============================================================================
const META = {
  lessonId: 'react-27-zagruzka-i-oshibki',
  module: 'react-m1',
  lessonTitle: {
    uz: "28-dars. Yuklanish va xatolar",
    ru: 'Урок 28. Загрузка и ошибки',
    en: 'Lesson 28. Loading and errors'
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
  next: L3("Sayt internetda: GitHub va Vercel", 'Сайт в интернете: GitHub и Vercel', 'Your site online: GitHub and Vercel'),
  components: L3("Components", 'Components', 'Components'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  check: L3('Tekshirish', 'Проверить', 'Check')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, help, hints, last, no, ok, right, why; печатаются: eyebrow, ask*, goal, q, o, ph, checks, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r28-texts.part.jsx@*/


/*@L2_HELPERS@*/

Object.assign(SPOKEN, { help: 1, hints: 1, last: 1, no: 1, ok: 1, right: 1, why: 1 });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../jsengine/jsengine-core.jsx@*/

/*@FILE:../rxengine/rx-engine.jsx@*/

/*@FILE:../rxengine/rx-api-data.part.jsx@*/

/*@FILE:../rxengine/rx-api.jsx@*/

/*@FILE:../rxengine/rx-kit.jsx@*/

/*@FILE:../mysh/mysh.jsx@*/



/*@FILE:r28-logic.jsx@*/
/*@FILE:r28-nt.jsx@*/
/*@FILE:r28-screens.jsx@*/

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
/*@FILE:../mysh/mysh.css@*/
/*@FILE:../react12/r12.css@*/
/*@FILE:../react13/r13.css@*/
/*@FILE:../react18/r18.css@*/
/*@FILE:../react22/r22.css@*/
/*@FILE:../react25/r25.css@*/
/*@FILE:../rxengine/rx-api.css@*/
/*@FILE:r28.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ReactLoading({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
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
