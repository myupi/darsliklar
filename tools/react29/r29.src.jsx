// =============================================================================
// УРОК 29 КУРСА REACT «Сайт в интернете: GitHub и Vercel» (17.12.2026, заказчик: «Да, Урок 29»).
// Сборка: node tools/react29/build.mjs → lessons/react/28-sajt-v-internete.jsx
// Решение — docs/resheniya-react/urok-29.md (методист, редактор узбекского, программист; раунд — urok-29/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 29 · React: Сайт в интернете — GitHub и Vercel =====
//
// ЗАМЫСЕЛ. Сайт Kodi Run готов, друг просит ссылку — Коди шлёт localhost, у друга «Bu saytga ulanib bo'lmadi»: localhost —
// это сам телефон. npm run build собирает dist; node_modules (150 МБ) и dist — в .gitignore шаблона Vite; что уйдёт на
// GitHub — отмечает ученик; git push на GitHub, Vercel собирает сам и даёт адрес kodi-run.vercel.app. Коди уверен: что
// работало на localhost, работает и в интернете (загадка) — /shop напрямую даёт 404: на сервере только index.html, Router
// работает лишь после открытия страницы (разгадка); готовый vercel.json с rewrites. Порядок обновления сайта и «найди и
// почини» (.gitignore, vercel.json, регистр в импорте). Ответы терминала, вывод Vite и Git сверены с живыми; GitHub и
// Vercel — учебные симуляторы (классы курса Git).
// =============================================================================
const META = {
  lessonId: 'react-28-sajt-v-internete',
  module: 'react-m1',
  lessonTitle: {
    uz: "29-dars. Sayt internetda: GitHub va Vercel",
    ru: 'Урок 29. Сайт в интернете: GitHub и Vercel',
    en: 'Lesson 29. Your site online: GitHub and Vercel'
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
  next: L3("Yakuniy loyiha", 'Финальный проект', 'Final project'),
  components: L3("Components", 'Components', 'Components'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  check: L3('Tekshirish', 'Проверить', 'Check')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, help, hints, last, no, ok; печатаются: eyebrow, ask*, chat, goal, ghost, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r29-texts.part.jsx@*/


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

/*@FILE:../mysh/mysh.jsx@*/



/*@FILE:r29-logic.jsx@*/
/*@FILE:r29-kit.jsx@*/
/*@FILE:r29-screens.jsx@*/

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
/*@FILE:r29.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ReactOnline({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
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
