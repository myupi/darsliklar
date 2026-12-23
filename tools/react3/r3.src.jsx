// =============================================================================
// УРОК 3 КУРСА REACT «JSX» (15.12.2026, заказчик: «Да, Урок 3»).
// Сборка: node tools/react3/build.mjs → lessons/react/02-jsx.jsx
// Решение — docs/resheniya-react/urok-03.md (методист, редактор узбекского, программист; раунд — urok-03/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 3 · React: JSX =====
//
// ЗАМЫСЕЛ. Коди вставляет в App.jsx карточку героя из курса HTML и уверен (загадка): «JSX — это тот же HTML». «Сохранить» —
// красная плашка Vite. Показ: JSX в return; предсказание страницы по JSX; три отличия по одному: className (предупреждение
// React в консоли), закрытые теги img / input / br (плашка Oxc), один родитель — div или пустой тег <> (плашка Oxc,
// Elements). Ученик пишет className, чинит три строки, собирает свою карточку. Разгадка: JSX похож на HTML, но у него три
// правила. Мост к Уроку 4 «Данные в JSX». Всё в окне Chrome считает движок курса tools/rxengine (ошибки — как у живого Vite 8).
// Под ноутбук (курс после Git).
// =============================================================================
const META = {
  lessonId: 'react-02-jsx',
  module: 'react-m1',
  lessonTitle: {
    uz: '3-dars. JSX',
    ru: 'Урок 3. JSX',
    en: 'Lesson 3. JSX'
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
  next: L3("JSX ichida ma'lumotlar", 'Данные в JSX', 'Data in JSX'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  check: L3('Tekshirish', 'Проверить', 'Check')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, ok, ok3, right; печатаются: eyebrow, ask*, clean, checks, ph*, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r3-texts.part.jsx@*/

/*@L2_HELPERS@*/

Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, no: 1, ok: 1, ok3: 1, right: 1 });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../rxengine/rx-engine.jsx@*/

/*@FILE:../rxengine/rx-kit.jsx@*/

/*@FILE:r3-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../rxengine/rx.css@*/
/*@FILE:r3.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ReactJsx({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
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
