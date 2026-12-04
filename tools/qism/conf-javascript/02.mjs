// Урок 2 курса JavaScript «Переменные» двумя частями (tools/qism/build.mjs 02 javascript, 02.12.2026): сквозные темы 3 и 4.
// Часть 1 «Переменные: let» — s1…s8 + вывод E1 (загадка «console.log("coins") покажет 3» разгадана: значение берут по имени
// без кавычек — это ученик видел в s2 и s4); часть 2 «Константы: const» — крючок H2 (название игры переписано) + s9…s18.
// Методический разбор 02.12.2026: s15 «целая строка let» — в части 1 (там своё письмо); крючок H2 — «угадай» (h2guess.mjs);
// в части 2 — 10 экранов; итог части 2 — const, имя без кавычек, ошибки; s17 — по теме части.
// Правки по отчётам проверяющих (02.12.2026, «исправляй всё»): загадку ученик разгадывает сам (раунд в s4), s5 — сам пишет
// console.log(hero), s7 — второй раунд coins = coins + 10; H2 — угадай с const (верно «Ошибка»), s13 — раунд «коробка до let»,
// s14 — целая строка const gameName = "…" вместо «кавычки или имя»; узбекский — «let so'zidan», «tenglik belgisi».
// Общее решение методиста и редактора 02.12.2026: H2 — угадай с let (верно Oops: название тихо переписано), s10 — 3 раунда
// с близнецами, s12 шаг 3 — const level; (Missing initializer), s13 раунд 1 — gamename.
import { h2Guess } from './h2guess.mjs';

export default {
  course: 'javascript',
  dir: 'tools/js2',
  src: 'j2.src.jsx',
  screens: 'j2-screens.jsx',
  achievement: 'S18',
  lessonId: 'js-02-peremennye',
  slug: 'peremennye',
  riddleInE1: true,
  lessonTitleParts: [
    { uz: "3-dars. O'zgaruvchilar: let", ru: 'Урок 3. Переменные: let', en: 'Lesson 3. Variables: let' },
    { uz: "4-dars. O'zgarmaslar: const", ru: 'Урок 4. Константы: const', en: 'Lesson 4. Constants: const' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 's3', code: 'LEVEL-1', Comp: S3 }, { id: 's4', code: 'CHECK', Comp: S4 },
  { id: 's5', code: 'LEVEL-2', Comp: S5 }, { id: 's15', code: 'LEVEL-3', Comp: S15 },
  { id: 's6', code: 'SHOW', Comp: S6 }, { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'CHECK', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's9', code: 'SHOW', Comp: S9 }, { id: 's10', code: 'LEVEL-1', Comp: S10 },
  { id: 's11', code: 'LEVEL-2', Comp: S11 }, { id: 's12', code: 'SHOW', Comp: S12 }, { id: 's13', code: 'LEVEL-2', Comp: S13 },
  { id: 's14', code: 'LEVEL-3', Comp: S14 }, { id: 's16', code: 'LEVEL-3', Comp: S16 },
  { id: 's17', code: 'CHECK', Comp: S17 }, { id: 's18', code: 'ACHIEVEMENT', Comp: S18 }` }
  ],
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'let qutilari tayyor', ru: 'Коробки let готовы', en: 'The let boxes are ready' },
    next: { uz: "Keyingi dars: o'zgarmaslar, const", ru: 'Следующий урок: константы, const', en: 'Next lesson: constants, const' },
    roles: true,
    say: [
      { k: 'riddle', text: {
        uz: "Dars boshidagi topishmoq esingizdami? Men qo'shtirnoqdagi coins uchni chiqaradi, degandim. Siz uni o'zingiz yechdingiz: qo'shtirnoq bilan konsolga coins so'zi chiqdi, qo'shtirnoqsiz esa uch. Xato qilibman! Qo'shtirnoqda bu oddiy matn, qutidagi qiymat esa nom bilan, qo'shtirnoqsiz olinadi.",
        ru: 'Помнишь загадку из начала урока? Я говорил, что coins в кавычках выведет три. Ты разгадал её сам: с кавычками в консоли появилось слово coins, а без кавычек — три. Я ошибся! В кавычках — просто текст, а значение из коробки берут по имени, без кавычек.',
        en: 'Remember the riddle from the start of the lesson? I said coins in quotes would print three. You solved it yourself: with quotes the console shows the word coins, and without quotes it shows three. I was wrong! In quotes it’s just text, and a box’s value is taken by its name, without quotes.' } },
      { k: 'box', text: {
        uz: "O'zgaruvchi degani xotiradagi bir quti. let uni ochadi, nom yorliq bo'ladi, tenglik belgisi esa qiymatni soladi.",
        ru: 'Переменная — коробка в памяти. let её открывает, имя становится ярлыком, а знак равно кладёт значение.',
        en: 'A variable is a box in memory. let opens it, the name becomes its label, and the equals sign puts the value in.' } },
      { k: 'change', text: {
        uz: "Qiymatni o'zgartirish uchun let qayta yozilmaydi: nom, tenglik belgisi va yangi qiymat yetadi. Eski qiymat qutidan chiqib ketadi. Yangi qiymatni qutining o'zidan ham hisoblasa bo'ladi: coins tenglik belgisi coins plyus o'n.",
        ru: 'Чтобы поменять значение, let второй раз не пишут: имя, знак равно и новое значение. Старое значение уходит из коробки. А новое можно посчитать из самой коробки: coins знак равно coins плюс десять.',
        en: 'To change a value you don’t write let again: the name, the equals sign and the new value. The old value leaves the box. You can even work out the new value from the box itself: coins equals sign coins plus ten.' } },
      { k: null, text: {
        uz: "Endi o'ylab ko'ring: o'yin nomi hech qachon o'zgarmasligi kerak. Uni tasodifan o'zgartirib yuborishdan qanday saqlaymiz? Javobini keyingi darsda bilib olasiz!",
        ru: 'А теперь подумай: название игры не должно меняться никогда. Как уберечь его от случайной замены? Ответ — на следующем уроке.',
        en: 'Now think about it: a game’s name should never change. How do we protect it from being replaced by accident? The answer comes next lesson.' } }
    ]
  },
  h2Screen: h2Guess(),
  h2: {
    eyebrow: { uz: "O'yin nomi", ru: 'Название игры', en: 'The game name' },
    ask: { uz: 'Taxmin qiling: konsolda nima chiqadi?', ru: 'Угадай: что появится в консоли?', en: 'Guess: what will the console show?' },
    // Решение 02.12.2026: крючок показывает беду с let (название тихо переписано), замок const — в s9.
    say: [
      { k: null, text: {
        uz: "O'tgan darsdagi savol esingizdami: o'yin nomini tasodifan almashtirib yuborishdan qanday saqlaymiz? Oldin xavfni ko'raylik. Nomni let qutisiga soldim, pastdagi qator esa uni almashtirmoqchi. Taxmin qiling: konsolga nima chiqadi?",
        ru: 'Помнишь вопрос с прошлого урока: как уберечь название игры от случайной замены? Сначала посмотрим на опасность. Я положил название в коробку let, а строка ниже хочет его поменять. Угадай: что появится в консоли?',
        en: 'Remember last lesson’s question: how do we protect the game’s name from being replaced by accident? First, let’s see the danger. I put the name in a let box, and the line below wants to change it. Guess: what will the console show?' } },
      { k: null, text: {
        uz: "Ana, ko'rdingizmi? Nom jimgina Oops bo'lib qoldi, konsol esa hech narsa demadi. Hech kim sezmadi! Bugun qutiga qulf qo'yamiz: shunda nomni hech kim tasodifan almashtira olmaydi.",
        ru: 'Видишь? Название тихо стало Oops, а консоль промолчала. Никто не заметил! Сегодня повесим на коробку замок — тогда название никто случайно не поменяет.',
        en: 'See? The name quietly became Oops, and the console said nothing. Nobody noticed! Today we’ll put a lock on the box so no one can change the name by accident.' } }
    ]
  },
  finalKeys: { keys: ['const', 'line', 'errors'], colors: { const: '#7C3AED', line: '#FA4F28', errors: '#DC2626' } },
  partTexts: [
    '',
    `Object.assign(C.h2, { code: ['let gameName = "Kodi Run";', 'gameName = "Oops";', 'console.log(gameName);'], opts: ['Kodi Run', 'Oops', 'err'], a: 1,
  right: L3('Topdingiz!', 'Угадал!', 'You got it!'), wrong: L3("Men ham nom saqlanib qoladi deb o'ylagandim!", 'Я тоже думал, что название уцелеет!', 'I thought the name would stay too!') });
C.s17.rounds[2] = { q: L3("const qutisidagi qiymatni konsolga chiqarsa bo'ladi.", 'Значение из коробки const можно вывести в консоль.', 'You can show the value from a const box in the console.'), a: true, why: L3("Ha, qulf faqat yangi qiymatni to'xtatadi. O'qish mumkin.", 'Да, замок мешает только новому значению. Читать можно.', 'Yes, the lock only stops a new value. Reading is fine.') };
C.s17.hint1 = L3("Shu dars esingizdami: qulfli quti va qizil xabarlar.", 'Вспомни этот урок: коробка с замком и красные сообщения.', 'Remember this lesson: the locked box and the red messages.');
C.s17.hint2 = L3("let o'zgaradi, const qulfli, lekin uni o'qisa bo'ladi. Nomdagi har bir harf muhim.", 'let меняется, const под замком, но читать его можно. Каждая буква в имени важна.', 'let changes, const is locked but can be read. Every letter in a name matters.');
C.s18.say = [
  { k: 'const', text: L3("O'zgarmaydigan narsalar uchun const: o'yin nomi, tug'ilgan yil. Qulfli qutiga yangi qiymat solib bo'lmaydi, konsol qizil bo'ladi.", 'Для того, что не меняется, — const: название игры, год рождения. В коробку под замком новое значение не положить — консоль станет красной.', 'For things that never change, use const: a game’s name, a year of birth. You can’t put a new value into a locked box: the console turns red.') },
  { k: 'line', text: L3("const qatori let qatoriga o'xshaydi: so'z, nom, tenglik belgisi va qiymat. Faqat qiymat shu qatorning o'zida, darrov solinadi.", 'Строка const похожа на строку let: слово, имя, знак равно и значение. Только значение кладут сразу, в этой же строке.', 'A const line looks like a let line: the word, the name, the equals sign and the value. Only the value goes in right away, on that same line.') },
  { k: 'errors', text: L3("Xatoni qizil xabar topib beradi: u muammoni va qator raqamini aytadi. Nomdagi harf, hali ochilmagan quti, qulfli qutiga yangi qiymat: hammasi darrov ko'rinadi.", 'Ошибку подскажет красное сообщение: оно называет проблему и номер строки. Буква в имени, ещё не открытая коробка, новое значение в коробке с замком — всё видно сразу.', 'A red message points to the mistake: it names the problem and the line number. A letter in a name, a box that isn’t open yet, a new value in a locked box: you see it all at once.') },
  C.s18.say[C.s18.say.length - 1]
];
C.s18.ask = L3("const va o'zgaruvchi xatolari", 'const и ошибки в переменных', 'const and variable mistakes');
Object.assign(C.s18.roles, { line: L3("const: qiymat darrov", 'const: значение сразу', 'const: value right away'), errors: L3("Xato qizil chiqadi", 'Ошибка — красным', 'Errors show in red') });`
  ],
  e1Edits: [
    ["store.get('j2Prog') || s16Code(['Robo', '100', '50'])", "['let coins = 3;', 'console.log(\"coins\");', 'console.log(coins);']"],
    ["['riddle', 'box', 'change', 'const'].map", "['riddle', 'box', 'change'].map"]
  ],
  textFixes: [
    ["next: L3(\"Ma'lumot turlari\", 'Типы данных', 'Data types'),", "next: L3(\"Ma'lumot turlari: string, number, boolean\", 'Типы данных: string, number, boolean', 'Data types: string, number, boolean'),"]
  ]
};
