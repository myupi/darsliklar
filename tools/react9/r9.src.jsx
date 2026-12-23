// =============================================================================
// УРОК 9 КУРСА REACT «React Icons и npm» (15.12.2026, заказчик через Telegram: «Всё дал, пусть делает следующий урок»).
// Сборка: node tools/react9/build.mjs → lessons/react/08-react-icons-npm.jsx
// Решение — docs/resheniya-react/urok-09.md (методист, редактор узбекского, программист; раунд — urok-09/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 9 · React: React Icons и npm =====
//
// ЗАМЫСЕЛ. В HeroCard пять раз props точка — длинно; Коди делает рамку Panel для новостей и пишет новость между её тегами —
// «Saqlash», рамка пустая (загадка: «внутрь своего компонента ничего не напишешь, всё между тегами пропадает»). Короткая запись
// { name, power } (показ, поле, предсказание), одна кнопка лавки на много дел (ShopButton и kind → className), children — то, что
// между тегами (показ — разгадка, поле), «найди и почини», своя рамка Box. Проект разбирает движок курса (rxProject, tools/rxengine).
// =============================================================================
const META = {
  lessonId: 'react-08-react-icons-npm',
  module: 'react-m1',
  lessonTitle: {
    uz: "9-dars. React Icons va npm",
    ru: 'Урок 9. React Icons и npm',
    en: 'Lesson 9. React Icons and npm'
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
  next: L3("React'da CSS", 'CSS в React', 'CSS in React'),
  props: L3("props", 'props', 'props'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  check: L3('Tekshirish', 'Проверить', 'Check')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, last, why, no, ok, right; печатаются: eyebrow, ask*, nameCard, cards, checks, ph*, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r9-texts.part.jsx@*/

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

/*@FILE:../mysh/mysh.jsx@*/

/*@FILE:r9-icons.part.jsx@*/

/*@FILE:r9-screens.jsx@*/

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
/*@FILE:r9.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ReactIconsNpm({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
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
