// =============================================================================
// КУРС «JAVASCRIPT» · Урок 17 — «length и последний элемент» (урок 9 плана, часть 2; 05.12.2026).
// На библиотеке экранов tools/jsscreens и общем движке tools/jsengine (подпись length у массива, чтение length горит, ряд счёта).
// Сборка: node tools/js9b/build.mjs → lessons/javascript/09q2-massivy.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 17 · «length и последний элемент» · модуль js-m1 =====
// ЗАМЫСЕЛ (решение методиста и редактора узбекского: docs/resheniya-js/urok-17/01 → 02 → 03). Загадка (H2): «последняя вещь —
// inv[inv.length]»; разгадка — S2 R1 и итог: length считает с одного, индексы — с нуля, индекс последней на один меньше length.
// Дуга (7 + крючок и итог): угадай → length: сколько элементов → что выведет консоль → панель считает сама → последняя вещь в
// меняющейся сумке → последний уровень → найди и почини → своё хранилище → итог.
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you». Термины: massiv, element, indeks (katak raqami), katak, length.
// =============================================================================
const META = {
  lessonId: 'js-09q2-massivy',
  module: 'js-m1',
  lessonTitle: {
    uz: '17-dars. length va oxirgi element',
    ru: 'Урок 17. length и последний элемент',
    en: 'Lesson 17. length and the last element'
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
  next: L3("Massivlarni o'zgartirish: push va pop", 'Изменение массивов: push и pop', 'Changing arrays: push and pop'),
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
  // Урок 13–14: метки у заголовка функции (короткая метка — если длинная не помещается); виды награды S9 (02, раздел 3).
  // Числа словами для {n} в разборах (S3 R2 early): набор прогонов 3 / 4 / 5 / 7 фиксирован.
  numWord: { 2: L3('ikkita', 'два', 'two'), 3: L3('uchta', 'три', 'three'), 4: L3("to'rtta", 'четыре', 'four'), 5: L3('beshta', 'пять', 'five'), 7: L3('yettita', 'семь', 'seven') },
  kinds: []
};

const OUT = {};
const C = {};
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
// Тексты экранов — дословно docs/resheniya-js/urok-17/02 (раздел 3) с правками 03 (раздел 4).
/*@FILE:j9b.texts.part.jsx@*/
/*@FILE:j9b.texts2.part.jsx@*/
UI.kinds = C.s7.cards;

/*@L2_HELPERS@*/
// Какие поля текстов озвучиваются (как в уроках 11–14; новые поля текста — добавить сюда).
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, msgs: 1, ok: 1, right: 1, no: 1, why: 1, fixNo: 1, hint1: 1, hint2: 1, hint3: 1, hint3Line: 1,
  riddle: 1, wrong: 1, below: 1, r1say: 1, r2say: 1, r3say: 1, arrOk: 1, lenOk: 1, msgOk: 1, belowRt: 1, hintLit: 1, ownKodi: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { goal: 1, task: 1, example: 1, ph: 1, colIn: 1, moveLabel: 1, cards: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/
/*@FILE:gen/p17-skin.jsx@*/
/*@FILE:gen/kollazh-paper-data.jsx@*/
/*@FILE:gen/kollazh-paper.jsx@*/
/*@FILE:gen/kollazh-kit.jsx@*/
/*@FILE:gen/kollazh-trans.jsx@*/
/*@FILE:../js1/jzones.jsx@*/
/*@FILE:../jsengine/jsengine.jsx@*/
/*@FILE:../jsscreens/jss-core.jsx@*/
/*@FILE:../jsscreens/jss-screens.jsx@*/
/*@FILE:j9b.data.jsx@*/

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
/*@FILE:../jsscreens/jss.css@*/
/*@FILE:j9b.css@*/
/*@FILE:../js1/jfix.css@*/
/*@FILE:../js1/jzones.css@*/
`;

export default function JsMassivy(props) {
  return <JssLesson props={props} screens={SCREENS} meta={META} artifact={lessonArtifact} />;
}
