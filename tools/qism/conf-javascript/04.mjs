// Урок 4 курса JavaScript «Операторы» двумя частями (tools/qism/build.mjs 04 javascript, 02.12.2026): сквозные темы 7 и 8.
// Экраны переставлены по темам частей: часть 1 «Арифметика и порядок действий» — s1…s4, угадайка G7 (загадка в коде,
// h2Guess с name 'G7', key 'g7'), s11…s13 (порядок и скобки, разгадка загадки «2 + 3 * 4 = 20» — в E1), s15 (выражение
// целиком) + вывод E1 — 10 экранов (s14 «найди строку» убран 02.12.2026: «x вместо *» объясняет показ s2);
// часть 2 «Сравнения: >, <, ===» — крючок H2 (загадка "5" === 5) + s5…s10, s16 (бой с боссом: ученик сам пишет ===), s17, s18 — 10.
// Методический разбор 02.12.2026 (второй круг, «исправляй всё»):
//   часть 1 — магазин s1 без сравнения (последняя строка console.log(coins)); «хватит ли монет — true / false» — только тизер в E1;
//   часть 2 — загадка H2 разгадывается в s8 («я ошибся»), итог s18 только напоминает её одной фразой; s6 и s9 — раунды-близнецы
//   после промаха (tools/js4/j4-screens.jsx, useTwins); s16 — знак === в пропуске последней строки.
import { h2Guess } from './h2guess.mjs';

export default {
  course: 'javascript',
  dir: 'tools/js4',
  src: 'j4.src.jsx',
  screens: 'j4-screens.jsx',
  achievement: 'S18',
  lessonId: 'js-04-operatory',
  slug: 'operatory',
  riddleInE1: true,
  lessonTitleParts: [
    { uz: '7-dars. Arifmetika va amallar tartibi', ru: 'Урок 7. Арифметика и порядок действий', en: 'Lesson 7. Arithmetic and order of operations' },
    { uz: '8-dars. Solishtirish: >, <, ===', ru: 'Урок 8. Сравнения: >, <, ===', en: 'Lesson 8. Comparisons: >, <, ===' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 's3', code: 'LEVEL-1', Comp: S3 }, { id: 's4', code: 'CHECK', Comp: S4 },
  { id: 'g7', code: 'HOOK', Comp: G7 },
  { id: 's11', code: 'SHOW', Comp: S11 }, { id: 's12', code: 'LEVEL-2', Comp: S12 }, { id: 's13', code: 'CHECK', Comp: S13 },
  { id: 's15', code: 'LEVEL-3', Comp: S15 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's5', code: 'SHOW', Comp: S5 }, { id: 's6', code: 'CHECK', Comp: S6 }, { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'SHOW', Comp: S8 }, { id: 's9', code: 'LEVEL-1', Comp: S9 }, { id: 's10', code: 'CHECK', Comp: S10 },
  { id: 's16', code: 'LEVEL-3', Comp: S16 },
  { id: 's17', code: 'CHECK', Comp: S17 }, { id: 's18', code: 'ACHIEVEMENT', Comp: S18 }` }
  ],
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Hisob va amallar tartibi', ru: 'Счёт и порядок действий', en: 'Math and the order of operations' },
    next: { uz: 'Keyingi dars: solishtirish, >, < va ===', ru: 'Следующий урок: сравнения >, < и ===', en: 'Next lesson: comparisons >, < and ===' },
    roles: true,
    say: [
      { k: 'riddle', text: {
        uz: "Topishmoq yechildi. Men ikki plyus uch karra to'rt yigirma bo'ladi, degandim. Xato qilibman! Ko'paytirish oldin bajariladi: o'n to'rt. Yigirma faqat qavs bilan chiqadi.",
        ru: 'Загадка разгадана. Я говорил, что два плюс три умножить на четыре — двадцать. Я ошибся! Умножение выполняется раньше: четырнадцать. Двадцать выходит только со скобками.',
        en: 'The riddle is solved. I said two plus three times four is twenty. I was wrong! Multiplication goes first: fourteen. Twenty only comes out with brackets.' } },
      { k: 'math', text: {
        uz: "JavaScript plyus, minus, yulduzcha va qiya chiziq bilan hisoblaydi. Yulduzcha ko'paytiradi, qiya chiziq bo'lib beradi.",
        ru: 'С плюсом, минусом, звёздочкой и косой чертой JavaScript считает. Звёздочка умножает, косая черта делит.',
        en: 'With plus, minus, star and slash, JavaScript calculates. The star multiplies, the slash divides.' } },
      { k: null, text: {
        uz: "Do'kon esingizdami? Tangalar kamayib bordi. Lekin tanga qilichga yetadimi, buni qanday bilamiz? JavaScript bunga true yoki false deb javob bera oladi. Qanday qilib? Keyingi darsda bilib olamiz!",
        ru: 'Помнишь магазин? Монеты убывали. Но как узнать, хватит ли их на меч? JavaScript умеет ответить на такой вопрос: true или false. Как? Узнаем на следующем уроке!',
        en: 'Remember the shop? The coins went down. But how do we know if there are enough for a sword? JavaScript can answer that: true or false. How? We’ll find out next lesson!' } }
    ]
  },
  h2Screen: h2Guess({ calc: true }),
  h2: {
    eyebrow: { uz: 'Topishmoq', ru: 'Загадка', en: 'The riddle' },
    ask: { uz: 'Taxmin qiling: konsolda nima chiqadi?', ru: 'Угадай: что появится в консоли?', en: 'Guess: what will the console show?' },
    say: [
      { k: null, text: {
        uz: "Do'kon esingizdami? Tangalar kamayib bordi, lekin ular qilichga yetadimi? Bu darsda JavaScript shunaqa savollarga true yoki false deb javob beradi. Hozir esa topishmoq: qo'shtirnoqdagi besh va oddiy besh tengmi? Menimcha, true! Siz-chi?",
        ru: 'Помнишь магазин? Монеты убывали, а хватит ли их на меч? На этом уроке JavaScript будет отвечать на такие вопросы: true или false. А сейчас загадка: пять в кавычках и просто пять — равны? По-моему, true! А ты как думаешь?',
        en: 'Remember the shop? The coins went down, but are there enough for a sword? In this lesson JavaScript answers questions like that: true or false. Now a riddle: five in quotes and plain five, are they equal? I think true! What do you think?' } },
      { k: null, text: {
        uz: "false chiqdi! Nimaga? Buni shu darsda bilib olamiz. Hozir esa katta, kichik belgilari va uchta tenglik belgisi bilan solishtirishni o'rganamiz.",
        ru: 'Вышло false! Почему? Узнаем на этом уроке. А пока научимся сравнивать знаками «больше», «меньше» и тремя знаками равно.',
        en: 'It came out false! Why? We’ll find out in this lesson. For now, let’s learn to compare with greater-than, less-than and three equals signs.' } }
    ]
  },
  finalKeys: { keys: ['strict', 'cmp', 'eq'], colors: { strict: '#FA4F28', cmp: '#2563EB', eq: '#7C3AED' } },
  partTexts: [
    // Часть 1: магазин без сравнения; загадка — «по ходу урока» (ответ на экране G7); G7 — угадайка «2 + 3 * 4» (тексты C.g7).
    `C.s1.code = ['let coins = 100;', 'let price = 30;', 'coins = coins - price;', 'console.log(coins);'];
C.s1.works = L3("Ko'rdingizmi? Har safar minus tangalarni kamaytirdi: yetmish, qirq, o'n. Konsol esa har safar qolgan tangalarni ko'rsatdi. Plyus va minus kabi belgilar operatorlar deyiladi. Operator, ya'ni amal belgisi degani.", 'Видишь? Каждый раз минус уменьшал монеты: семьдесят, сорок, десять. А консоль каждый раз показывала, сколько осталось. Такие знаки, как плюс и минус, называются операторами.', 'See? Each time the minus reduced the coins: seventy, forty, ten. And the console showed what was left each time. Signs like plus and minus are called operators.');
C.s1.riddle = L3("Bugun operatorlarni o'rganamiz. Lekin oldin bitta topishmoq bor. Ikki plyus uch karra to'rt nechchi bo'ladi? Menimcha, javob yigirma. Men haqmanmi? Dars davomida bilib olamiz.", 'Сегодня изучаем операторы. Но сначала загадка. Два плюс три, умножить на четыре. По-моему, ответ — двадцать. Прав ли я? Узнаем по ходу урока.', 'Today we learn operators. But first, a riddle. Two plus three times four. I think the answer is twenty. Am I right? We’ll find out during the lesson.');
${h2Guess({ name: 'G7', key: 'g7', calc: true })}`,
    // Часть 2: загадка "5" === 5 — разгадка в s8 (Коди ошибся), итог s18 только напоминает её.
    `Object.assign(C.h2, { code: ['let a = "5";', 'let b = 5;', 'console.log(a === b);'], opts: ['true', 'false', 'err'], a: 1,
  right: L3("Topdingiz! Men esa adashdim.", 'Угадал! А я ошибся.', 'You got it! And I was wrong.'), wrong: L3("Ko'pchilik shunday o'ylaydi!", 'Я тоже так думал!', 'I thought so too!') });
C.s8.say = L3("Topishmoq esingizdami? Ikki narsa tengmi, buni uchta tenglik belgisi tekshiradi. Keling, qatorma-qator ko'rib chiqamiz: oxirgi qatorda topishmoqning javobi turibdi!", 'Помнишь загадку? Равны ли две вещи, проверяют три знака равно. Давай разберём строку за строкой: в последней строке — разгадка!', 'Remember the riddle? Three equals signs check whether two things are equal. Let’s go line by line: the last line holds the answer to the riddle!');
C.s8.steps[2] = L3("Mana, topishmoqning javobi! Qo'shtirnoqdagi besh matn bo'ladi, oddiy besh esa son. Men ularni teng degandim. Adashibman! Uchta tenglik belgisi qiymatni ham, turini ham tekshiradi. Turlari har xil, shuning uchun false.", 'Вот и разгадка! Пять в кавычках — это текст, а просто пять — число. Я говорил, что они равны. Я ошибся! Три знака равно проверяют и значение, и тип. Типы разные, поэтому false.', 'Here’s the answer to the riddle! Five in quotes is text, and plain five is a number. I said they were equal. I was wrong! Three equals signs check both the value and the type. The types differ, so false.');
C.s17.rounds[0] = { q: L3("120 < 50 natijasi true.", '120 < 50 даёт true.', '120 < 50 gives true.'), a: false, why: L3("Yo'q, bir yuz yigirma ellikdan kichik emas: false.", 'Нет, сто двадцать не меньше пятидесяти: false.', 'No, a hundred twenty isn’t less than fifty: false.') };
C.s17.rounds[3] = { q: L3("3 > 3 natijasi true.", '3 > 3 даёт true.', '3 > 3 gives true.'), a: false, why: L3("Yo'q, uch uchga teng, katta emas: false.", 'Нет, три равно трём, а не больше: false.', 'No, three equals three, it isn’t bigger: false.') };
C.s17.rounds[4] = { q: L3("x === 7 faqat so'raydi: x qutisidagi qiymat o'zgarmaydi.", 'x === 7 только спрашивает: значение в x не меняется.', 'x === 7 only asks: the value in x doesn’t change.'), a: true,
  why: L3("Ha, uchta tenglik belgisi faqat so'raydi: x yettiga tengmi? Qutiga hech narsa solinmaydi.", 'Да, три знака равно только спрашивают: x равно семи? В коробку ничего не кладут.', 'Yes, three equals signs only ask: does x equal seven? Nothing goes into the box.') };
C.s17.hint1 = L3("Shu darsda nimani ko'rdik, eslang-chi: solishtirish belgilari va uchta tenglik belgisi.", 'Вспомни этот урок: знаки сравнения и три знака равно.', 'Remember this lesson: the comparison signs and three equals signs.');
C.s17.hint2 = L3("Solishtirish true yoki false beradi. Teng sonlar bir-biridan katta emas. Bitta tenglik belgisi qiymatni qutiga soladi, uchtasi solishtiradi. Turlar ham muhim.", 'Сравнение даёт true или false; равные числа не больше друг друга; один знак равно кладёт, три — сравнивают; типы тоже важны.', 'A comparison gives true or false; equal numbers aren’t bigger than each other; one equals sign puts in, three compare; types matter too.');
C.s17.ok = L3("Ajoyib! Siz solishtirishni bilasiz.", 'Отлично! Ты умеешь сравнивать.', 'Excellent! You know how to compare.');
C.s18.say = [
  { k: 'strict', text: L3("Topishmoq esingizdami? Qo'shtirnoqdagi besh oddiy beshga teng emas ekan: uchta tenglik belgisi turini ham tekshiradi.", 'Помнишь загадку? Пять в кавычках не равно просто пяти: три знака равно проверяют и тип.', 'Remember the riddle? Five in quotes isn’t equal to plain five: three equals signs check the type too.') },
  C.s18.say.find((x) => x.k === 'cmp'),
  C.s18.say.find((x) => x.k === 'eq'),
  C.s18.say[C.s18.say.length - 1]
];
C.s18.ask = L3("Solishtirish: >, < va ===", 'Сравнения: >, < и ===', 'Comparisons: >, < and ===');
Object.assign(C.s18.roles, { strict: L3("=== turini ham tekshiradi", '=== проверяет и тип', '=== checks the type too') });`
  ],
  e1Edits: [
    ["store.get('j4Prog') || s16Code('===')", "['let total = 2 + 3 * 4;', 'console.log(total);', 'total = (2 + 3) * 4;', 'console.log(total);']"],
    ["['riddle', 'math', 'cmp', 'eq'].map", "['riddle', 'math'].map"]
  ],
  textFixes: [
    ["next: L3('Shartlar', 'Условия', 'Conditions'),", "next: L3('if sharti', 'Условие if', 'The if condition'),"]
  ]
};
