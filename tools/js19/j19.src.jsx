// =============================================================================
// КУРС «JAVASCRIPT» · Урок 34 — «С каждым элементом: forEach» (урок 19, одна тема, 08.12.2026).
// Общий движок tools/jsengine (forEach у массива и списка из querySelectorAll — в ядре), слои DOM dom.part … dom10.part.jsx, библиотека экранов tools/jsscreens.
// Сборка: node tools/js19/build.mjs → lessons/javascript/19-foreach.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 34 · «С каждым элементом: forEach» · модуль js-m1 =====
// Решение: docs/resheniya-js/urok-34 (03 > 02 раздел 5 > 4 > 3 > 01). Загадка: «у списка из querySelectorAll forEach не сработает?» (разгадка — S2 R1: сработает).
// Дуга (9): угадай консоль → forEach по шагам → что выйдет → каждому по нажатию → впиши → «Jamoa» (сборка) → найди и почини → своя программа → итог.
// =============================================================================
const META = {
  lessonId: 'js-19-foreach',
  module: 'js-m1',
  lessonTitle: {
    uz: "34-dars. Har bir element bilan: forEach",
    ru: 'Урок 34. С каждым элементом: forEach',
    en: 'Lesson 34. With each element: forEach'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });
const fillL = (node, vars) => {
  const out = {};
  LANGS.forEach((l) => {
    let s = node[l] !== undefined ? node[l] : node.ru;
    Object.keys(vars || {}).forEach((k) => {
      const v = vars[k];
      s = s.split('{' + k + '}').join(v && typeof v === 'object' ? (v[l] !== undefined ? v[l] : v.ru) : v);
    });
    out[l] = s;
  });
  return out;
};

// Подписи интерфейса, которые читают экраны библиотеки и движок (оставить все ключи; next — название следующего урока).

const UI = {
  check: L3('Tekshirish', 'Проверить', 'Check'),
  run: L3('Ishga tushirish', 'Запустить', 'Run'),
  runN: L3('Ishga tushirish', 'Запуск', 'Run'),
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  yes: L3("To'g'ri", 'Верно', 'True'),
  no: L3("Noto'g'ri", 'Неверно', 'False'),
  err: L3('Xato', 'Ошибка', 'Error'),
  mem: L3('Xotira', 'Память', 'Memory'),
  memEmpty: L3("Hozircha quti yo'q", 'Пока нет ни одной коробки', 'No boxes yet'),
  conEmpty: L3("Konsol hozircha bo'sh", 'Консоль пока пуста', 'The console is empty for now'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3('', '', ''),
  target: L3('', '', ''),
  arrType: L3('massiv', 'массив', 'array'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  twinNext: L3("Endi shunga o'xshash savol.", 'Теперь похожий вопрос.', 'Now a similar one.'),
  unchecked: L3("so'ralmadi", 'не проверялось', 'not checked'),
  truthy: L3('true kabi', 'как true', 'counts as true'),
  falsy: L3('false kabi', 'как false', 'counts as false'),
  player: L3("{n}-o'yinchi", 'Игрок {n}', 'Player {n}'),
  colWho: L3("O'yinchi", 'Игрок', 'Player'),
  colVals: L3('Qiymatlar', 'Значения', 'Values'),
  colLeft: L3('Chap tomon', 'Левая сторона', 'Left side'),
  colRight: L3("O'ng tomon", 'Правая сторона', 'Right side'),
  colRes: L3('Natija', 'Итог', 'Result'),
  colOut: L3('Konsol', 'Консоль', 'Console'),
  expected: L3('Kerak', 'Ожидается', 'Expected'),
  got: L3('Chiqdi', 'Вышло', 'Got'),
  passed: L3('Kirdi', 'Прошёл', 'In'),
  stayed: L3('Kirmadi', 'Не прошёл', 'Out'),
  // Порядковые («uchinchi» / «третьего» / "three") и числа — для текстов с {n} у карточек и своего задания.
  ord: [L3('birinchi', 'первого', 'one'), L3('ikkinchi', 'второго', 'two'), L3('uchinchi', 'третьего', 'three'), L3("to'rtinchi", 'четвёртого', 'four')],
  cnt: [L3('bir', 'одного', 'one'), L3('ikki', 'двоих', 'two'), L3('uch', 'троих', 'three')],
  kinds: []
};

const OUT = {};
const C = {};
const JEX = {}; // подписи вида цикла и styleIgnored: в JE_UI их кладёт j16b.data.jsx

// Тексты кладутся по пути: tx(C, 's2.rounds[0].ask', L3(…)); txk — запись массива say у итога {k, text}.
const tx = (root, path, v) => {
  const ks = path.replace(/\[(\d+)\]/g, '.$1').split('.');
  let o = root;
  ks.forEach((k, i) => {
    if (i === ks.length - 1) { o[k] = v; return; }
    if (o[k] == null) o[k] = /^\d+$/.test(ks[i + 1]) ? [] : {};
    o = o[k];
  });
};
const txk = (root, path, k, v) => {
  const ks = path.replace(/\[(\d+)\]/g, '.$1').split('.');
  let o = root;
  ks.forEach((x) => { if (o[x] == null) o[x] = []; o = o[x]; });
  o.push({ k: k, text: v });
};
// Тексты экранов — docs/resheniya-js/urok-34/02 (раздел 3) с правкой 03 (H2 say[0]); общие подписи и ключи — j19.texts.part.jsx.
/*@FILE:j19.texts.part.jsx@*/
/*@FILE:j19.texts2.part.jsx@*/
/*@FILE:j19.texts3.part.jsx@*/

/*@L2_HELPERS@*/
// Какие поля текстов озвучиваются (как в уроках 11–25; новые поля текста — добавить сюда).
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, msgs: 1, ok: 1, right: 1, no: 1, why: 1, fixNo: 1, hint1: 1, hint2: 1, hint3: 1, hint3Line: 1, msgOk2: 1, msgOk3: 1, msgOkR3: 1,
  riddle: 1, twinNo: 1, msgOk: 1, wrong: 1, hintLit: 1, ownKodi: 1, bridge: 1, msgOk4: 1, msgOk5: 1, msgOk6: 1, okChild: 1, okRemoveChild: 1, msgBelow: 1 });

Object.assign(NOT_SPOKEN_IN, { rounds: { goal: 1, task: 1, example: 1, ph: 1, empty: 1, cards: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/
/*@FILE:gen/p17-skin.jsx@*/
/*@FILE:gen/kollazh-paper-data.jsx@*/
/*@FILE:gen/kollazh-paper.jsx@*/
/*@FILE:gen/kollazh-kit.jsx@*/
/*@FILE:gen/kollazh-trans.jsx@*/
/*@FILE:../js1/jzones.jsx@*/
/*@FILE:../jsengine/jsengine.jsx@*/
/*@FILE:../jsengine/dom.part.jsx@*/
/*@FILE:../jsengine/dom2.part.jsx@*/
/*@FILE:../jsengine/dom3.part.jsx@*/
/*@FILE:../jsengine/dom4.part.jsx@*/
/*@FILE:../jsengine/dom5.part.jsx@*/
/*@FILE:../jsengine/dom6.part.jsx@*/
/*@FILE:../jsengine/dom7.part.jsx@*/
/*@FILE:../jsengine/dom8.part.jsx@*/
/*@FILE:../jsengine/dom9.part.jsx@*/
/*@FILE:../jsengine/dom10.part.jsx@*/
/*@FILE:../jsscreens/jss-core.jsx@*/
/*@FILE:../jsscreens/jss-screens.jsx@*/
/*@FILE:j19.helpers.jsx@*/
/*@FILE:j19.data.jsx@*/
/*@FILE:j19.data2.jsx@*/
/*@FILE:j19.data3.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css1/c1.css@*/
/*@FILE:../js1/j1.css@*/
/*@FILE:../js2/j2.css@*/
/*@FILE:../js3/j3.css@*/
/*@FILE:../js4/j4.css@*/
/*@FILE:../js5/j5.css@*/
/*@FILE:../jsengine/jsengine.css@*/
/*@FILE:../jsengine/dom.css@*/
/*@FILE:../jsengine/dom2.css@*/
/*@FILE:../jsengine/dom3.css@*/
/*@FILE:../jsengine/dom4.css@*/
/*@FILE:../jsengine/dom5.css@*/
/*@FILE:../jsengine/dom6.css@*/
/*@FILE:../jsengine/dom7.css@*/
/*@FILE:../jsengine/dom8.css@*/
/*@FILE:../jsengine/dom9.css@*/
/*@FILE:../jsengine/dom10.css@*/
/*@FILE:../jsscreens/jss.css@*/
/*@FILE:../js14/j14.css@*/
/*@FILE:../js14b/j14b.css@*/
/*@FILE:../js15/j15.css@*/
/*@FILE:../js16/j16.css@*/
/*@FILE:../js16b/j16b.css@*/
/*@FILE:../js17/j17.css@*/
/*@FILE:../js18/j18.css@*/
/*@FILE:../js18b/j18b.css@*/
/*@FILE:j19.css@*/
/*@FILE:../js1/jfix.css@*/
/*@FILE:../js1/jzones.css@*/
`;

export default function JsForEach(props) {
  return <JssLesson props={props} screens={SCREENS} meta={META} artifact={lessonArtifact} />;
}
