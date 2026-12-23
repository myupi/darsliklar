// =============================================================================
// УРОК 18 КУРСА REACT «Input и useState» (16.12.2026, заказчик: «Да, Урок 18»).
// Сборка: node tools/react18/build.mjs → lessons/react/17-input-i-usestate.jsx
// Решение — docs/resheniya-react/urok-18.md (методист, редактор узбекского, программист; раунд — urok-18/).
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 18 · React: input и useState =====
//
// ЗАМЫСЕЛ. Страница «Qahramon yaratish»: поле «Ism» с value={name} без onChange — ученик печатает, а буквы не появляются
// (загадка «дал полю value — можно писать»). value только показывает состояние, onChange на каждую букву отдаёт
// event.target.value в setName — круг «буква → состояние → перерисовка» (разгадка). Стрелка в onChange, живые подсказки
// по длине, поле прозвища из кусочков, «найди и почини», своё поле (игра, девиз, пароль).
// =============================================================================
const META = {
  lessonId: 'react-17-input-i-usestate',
  module: 'react-m1',
  lessonTitle: {
    uz: "18-dars. Input va useState",
    ru: 'Урок 18. Input и useState',
    en: 'Lesson 18. Input and useState'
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
  next: L3("Boladan ota komponentga ma'lumot", 'Данные от ребёнка к родителю', 'From child to parent'),
  components: L3("Components", 'Components', 'Components'),
  redrawn: L3("Qayta chizildi: {n} marta", 'Перерисован: {n} раз', 'Re-rendered: {n} times'),
  clicks: L3("Bosishlar", 'Нажатия', 'Clicks'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  check: L3('Tekshirish', 'Проверить', 'Check')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, help, hints, last, no, ok, right, okInput; печатаются: eyebrow, ask*, opts, cards, checks, checkP, ph, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r18-texts.part.jsx@*/

/*@L2_HELPERS@*/

Object.assign(SPOKEN, { help: 1, hints: 1, last: 1, no: 1, ok: 1, right: 1, okInput: 1 });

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



/*@FILE:r18-logic.jsx@*/
/*@FILE:r18-screens.jsx@*/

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
/*@FILE:r18.css@*/
`;
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function InputAndState({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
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
