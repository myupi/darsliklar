// =============================================================================
// УРОК 24 КУРСА REACT «Сайт на нескольких языках» (16.12.2026, заказчик: «Да, Урок 24»).
// Сборка: node tools/react24/build.mjs → lessons/react/23-i18n.jsx
// Решение — docs/resheniya-react/urok-24.md (методист, редактор узбекского, программист; раунд — urok-24/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 24 · React: сайт на нескольких языках (react-i18next) =====
//
// ЗАМЫСЕЛ. Коди копирует сайт для русских друзей и переводит вручную; ученик меняет цену — в узбекской копии 60, в русской
// 50 (загадка «для трёх языков — три копии»). npm install i18next react-i18next, файл i18n.js со словарями (одни ключи,
// слова своего языка), import "./i18n" в main.jsx; t("ключ") берёт слово текущего языка — сайт один, словарей три
// (разгадка). Поле, переключатель changeLanguage, запасной язык fallbackLng, сборка словаря меню, «найди и почини» (нет
// import, опечатка ключа, вызов changeLanguage при отрисовке — вкладка зависает) и свой профиль на трёх языках.
// =============================================================================
const META = {
  lessonId: 'react-23-i18n',
  module: 'react-m1',
  lessonTitle: {
    uz: "24-dars. Bir nechta tilli sayt",
    ru: 'Урок 24. Сайт на нескольких языках',
    en: 'Lesson 24. A website in several languages'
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
  next: L3("useEffect: asoslar", 'useEffect: основы', 'useEffect: the basics'),
  components: L3("Components", 'Components', 'Components'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  check: L3('Tekshirish', 'Проверить', 'Check')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, help, hints, last, no, ok, ok3, right, why, whyT; печатаются: eyebrow, ask*, card, opts, checks, ph, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r24-texts.part.jsx@*/

/*@L2_HELPERS@*/

Object.assign(SPOKEN, { help: 1, hints: 1, last: 1, no: 1, ok: 1, ok3: 1, right: 1, why: 1, whyT: 1 });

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



/*@FILE:r24-logic.jsx@*/
/*@FILE:r24-screens.jsx@*/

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
/*@FILE:../react18/r18.css@*/
/*@FILE:../react19/r19.css@*/
/*@FILE:../react22/r22.css@*/
/*@FILE:../react23/r23.css@*/
/*@FILE:r24.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ReactI18n({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
  setLmsVoice(voiceGender);
  const R = useLessonRoot({
    meta: META, total: SCREENS.length, studentName, lang, ttsApiBase, ttsKey, studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,
    extraPayload: () => ({ artifact: null })
  });
  rxLang('uz'); // Урок 24: языки сайта — сама тема урока, перевода нет.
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
