// =============================================================================
// ШАБЛОН УРОКА JAVASCRIPT НА БИБЛИОТЕКЕ tools/jsscreens. Скопировать папку в tools/jsNN/, переименовать файлы,
// заменить META, OUT, C и данные экранов (urok.data.jsx) по решению методиста и редактора узбекского
// (docs/resheniya-js/urok-NN/). Тексты ниже — заглушки, чтобы шаблон собирался и открывался.
// Сборка: node tools/jsNN/build.mjs  → lessons/javascript/<NN>q<K>-<slug>.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК N · «<Тема>» · модуль js-m1 =====
// ЗАМЫСЕЛ: <одной строкой из решения>. Дуга: крючок → показ → своё условие → итог.
// =============================================================================
const META = {
  lessonId: 'js-NNqK-slug',
  module: 'js-m1',
  lessonTitle: { uz: 'N-dars. Mavzu', ru: 'Урок N. Тема', en: 'Lesson N. Topic' }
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
  next: L3('Keyingi mavzu', 'Следующая тема', 'Next topic'),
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
  passed: L3('Kirdi', 'Прошёл', 'In'),
  stayed: L3('Kirmadi', 'Не прошёл', 'Out'),
  // Порядковые («uchinchi» / «третьего» / "three") и числа — для текстов с {n} у карточек и своего задания.
  ord: [L3('birinchi', 'первого', 'one'), L3('ikkinchi', 'второго', 'two'), L3('uchinchi', 'третьего', 'three'), L3("to'rtinchi", 'четвёртого', 'four')],
  cnt: [L3('bir', 'одного', 'one'), L3('ikki', 'двоих', 'two'), L3('uch', 'троих', 'three')]
};

// Тексты в консоли — ключи для logL(ключ, язык) в коде и для want / pass в данных экранов.
const OUT = {
  opened: L3('Eshik ochildi', 'Дверь открылась', 'The door opened'),
  closed: L3('Eshik yopiq', 'Дверь закрыта', 'The door is closed')
};

// Тексты экранов: C[id экрана]. Какие поля читает каждый вид экрана — tools/jsscreens/README.md.
const C = {
  h1: {
    eyebrow: L3('Sehrli eshik', 'Волшебная дверь', 'The magic door'),
    ask: L3('Taxmin qiling: konsolda nima chiqadi?', 'Угадай: что появится в консоли?', 'Guess: what will the console show?'),
    opts: L3(['Eshik ochildi', 'Eshik yopiq', 'Qizil xato'], ['Дверь открылась', 'Дверь закрыта', 'Красная ошибка'], ['The door opened', 'The door is closed', 'A red error']),
    say: [
      L3("Mana, eshikning kodi. Kalit bor. Nima deb o'ylaysiz, eshik ochiladimi?", 'Вот код двери. Ключ есть. Как думаешь, дверь откроется?', 'Here is the door code. The key is there. Will the door open?'),
      L3('Ochildi! Kalit bor ekan, shart true bo\'ldi.', 'Открылась! Ключ есть, условие true.', 'It opened! The key is there, so the condition is true.')
    ]
  },
  s1: {
    eyebrow: L3('Kalit', 'Ключ', 'The key'),
    ask: L3('Kuzatib turing', 'Следи', 'Keep watching'),
    askDone: L3('if: shart true bo\'lsa', 'if: если условие true', 'if: when the condition is true'),
    say: L3("Kalit har xil bo'lsa, nima bo'larkin? Kuzatib turing.", 'Что будет, если ключ разный? Следи.', 'What happens with a different key? Keep watching.'),
    steps: [
      L3('Kalit bor: true, eshik ochildi.', 'Ключ есть: true, дверь открылась.', 'Key there: true, the door opened.'),
      L3("Kalit yo'q: false, eshik yopiq.", 'Ключа нет: false, дверь закрыта.', 'No key: false, the door is closed.')
    ],
    help: [
      L3('Uchinchi qatorga qarang.', 'Посмотри на третью строку.', 'Look at line three.'),
      L3('true bo\'lsa, birinchi blok ishlaydi.', 'Если true, работает первый блок.', 'If true, the first block runs.'),
      L3('Eshik kalit bilan ochiladi.', 'Дверь открывается ключом.', 'A door opens with a key.')
    ]
  },
  s2: {
    eyebrow: L3('Yangi eshik', 'Новая дверь', 'A new door'),
    ask: L3('Shartni yozing va ishga tushiring', 'Напиши условие и запусти', 'Write the condition and run it'),
    goal: L3("Qoida: tanga kamida o'nta bo'lsa, eshik ochiladi.", 'Правило: дверь открывается, если монет не меньше десяти.', 'Rule: the door opens with at least ten coins.'),
    ph: L3('shart', 'условие', 'condition'),
    example: L3('coins >= 10', 'coins >= 10', 'coins >= 10'),
    say: L3("Endi navbat sizga. Shartni o'zingiz yozing.", 'Теперь ты. Напиши условие сам.', 'Your turn. Write the condition yourself.'),
    msgs: {
      edge: L3("Tanga roppa-rosa o'nta bo'lganda ham eshik ochilishi kerak edi.", 'При ровно десяти монетах дверь тоже должна открыться.', 'With exactly ten coins the door should open too.'),
      wrong: L3("Tanga {n} bo'lganda «{need}» kerak edi, lekin «{got}» chiqdi.", 'При {n} монетах нужно «{need}», а вышло «{got}».', 'With {n} coins it should say “{need}”, but it says “{got}”.')
    },
    hints: [
      L3('Quti nomidan boshlang: coins.', 'Начни с имени коробки: coins.', 'Start with the box name: coins.'),
      L3('«Kamida» — bu >= belgisi.', '«Не меньше» — это знак >=.', '“At least” is the >= sign.'),
      L3('Shunday yozing: coins >= 10', 'Напиши так: coins >= 10', 'Write it like this: coins >= 10')
    ],
    ok: L3("Barakalla! Eshik o'nta tangadan boshlab ochiladi.", 'Отлично! Дверь открывается с десяти монет.', 'Great! The door opens from ten coins.')
  },
  e1: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    ask: L3('if: shart true bo\'lsa', 'if: если условие true', 'if: when the condition is true'),
    roles: { cond: L3('Shart: true yoki false', 'Условие: true или false', 'Condition: true or false') },
    say: [
      { k: 'cond', text: L3('if shartni so\'raydi: true bo\'lsa, blok ishlaydi.', 'if задаёт вопрос: если true, блок работает.', 'if asks a question: if true, the block runs.') },
      { k: 'own', text: L3('Mana, sizning shartingiz va jadvali.', 'Вот твоё условие и его таблица.', 'Here is your condition and its table.') },
      { k: null, text: L3('Qoyil! Keyingi darsda davom etamiz.', 'Здорово! Продолжим на следующем уроке.', 'Nice! We will continue next lesson.') }
    ]
  }
};

/*@L2_HELPERS@*/
// Какие поля текстов озвучиваются (как в уроках 11–12; новые поля текста — добавить сюда).
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, msgs: 1, ok: 1, right: 1, no: 1, why: 1, fixNo: 1, wrongLine: 1, below: 1, hint1: 1, hint2: 1, hint3: 1, hint3Line: 1, miss: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { goal: 1, v: 1, a: 1, opts: 1 }, twin: { goal: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/
/*@FILE:gen/p17-skin.jsx@*/
/*@FILE:gen/kollazh-paper-data.jsx@*/
/*@FILE:gen/kollazh-paper.jsx@*/
/*@FILE:gen/kollazh-kit.jsx@*/
/*@FILE:gen/kollazh-trans.jsx@*/
/*@FILE:../jsengine/jsengine.jsx@*/
/*@FILE:../jsscreens/jss-core.jsx@*/
/*@FILE:../jsscreens/jss-screens.jsx@*/
/*@FILE:urok.data.jsx@*/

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
/*@FILE:../js1/jfix.css@*/
`;

export default function JsUrokNN(props) {
  return <JssLesson props={props} screens={SCREENS} meta={META} artifact={lessonArtifact} />;
}
