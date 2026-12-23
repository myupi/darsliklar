// =============================================================================
// УРОК 4 КУРСА REACT «Данные в JSX» (15.12.2026, заказчик: «Да, Урок 4»).
// Сборка: node tools/react4/build.mjs → lessons/react/03-dannye-v-jsx.jsx
// Решение — docs/resheniya-react/urok-04.md (методист, редактор узбекского, программист; раунд — urok-04/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 4 · React: данные в JSX =====
//
// ЗАМЫСЕЛ. Коди кладёт имя в коробку name и пишет в заголовок просто name — уверен (загадка), что React сам найдёт коробку.
// На странице слово «name». Показ: фигурные скобки зовут коробку, имя в коробке меняется — карточка тоже. Предсказание,
// поле в строке ({name}, {power}; скрытый прогон с другой коробкой), объект и выражения (hero.name, hero.power * 2; {hero} —
// белая страница и ошибка React), атрибуты (src={hero.photo}; в кавычках — сломанная картинка), сборка img из кусочков,
// «найди и почини» (в том числе hero.coin — пусто и тихо), свой герой. Разгадка, мост к компонентам.
// Значения в { } считает ядро движка JS курса (tools/jsengine), ошибки — как у живых Vite 8 и React 19 (сверено 15.12.2026).
// =============================================================================
const META = {
  lessonId: 'react-03-dannye-v-jsx',
  module: 'react-m1',
  lessonTitle: {
    uz: "4-dars. JSX ichida ma'lumotlar",
    ru: 'Урок 4. Данные в JSX',
    en: 'Lesson 4. Data in JSX'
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
  next: L3("Komponentlar", 'Компоненты', 'Components'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  check: L3('Tekshirish', 'Проверить', 'Check')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, ok, right, r.say; печатаются: eyebrow, ask*, checks, ph*, *Slot, test, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r4-texts.part.jsx@*/

/*@L2_HELPERS@*/

Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, no: 1, ok: 1, right: 1, r: 1 });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../jsengine/jsengine-core.jsx@*/

/*@FILE:../rxengine/rx-engine.jsx@*/

/*@FILE:../rxengine/rx-kit.jsx@*/

/*@FILE:r4-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../rxengine/rx.css@*/
/*@FILE:../react3/r3.css@*/
/*@FILE:r4.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ReactJsxData({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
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
