// Урок 5 курса JavaScript «Условия — 1 часть» двумя частями (tools/qism/build.mjs 05 javascript, 02.12.2026): сквозные
// темы 9 и 10. Экраны по темам: часть 1 «Условие if» — s1…s5, s11 (разгадка: при false пропускается только блок),
// s15 (условие под правило, без else) + вывод E1; часть 2 «if и else: одна ветка из двух» — крючок H2 (Game over
// через else) + s6…s10, s12…s14, s16…s18 (везде, где есть else).
// Методический разбор 02.12.2026: в части 1 нет else — дверь s1 без else (молчит без ключа), «какие строки» s12 (раунд 1)
// и «сломанная строка» s13 (раунды 1–2) — в части 1; в части 2 нет s9 (пароль объясняет s10) и s13; крючок H2 — «угадай»
// (дверь с else); s12 части 2 — раунд с else; s17 и итог — по else и знаку равно в условии.
// Правки по независимой проверке 02.12.2026: часть 1 — условие-коробка в s1 и в s3 (раунд hasShield), s5 — жизни
// (lives < 1, а не score > 100 урока 4), s4 — сначала причина промаха, потом подсказка строки, последнее задание —
// своё условие по правилу со строкой после блока (s19, вместо выбора s15); часть 2 — ученик пишет else сам (s20 вместо
// пароля s10), поломка else (s21 вместо s14 «один знак равно»), своя дверь s16 — угадай до запуска, готово после двух
// угаданных веток (if и else).
// Общее решение методиста и редактора 02.12.2026: часть 1 — s12 («какие строки») перед s11 (показ подтверждает ответ
// запуском), s5 — правило без подсказки знака, s3 — близнецы; часть 2 — s16 с условием ученика (проверка прогоном
// score = 50, 100, 101, 150), плашка итога noCond («у else нет своего условия») вместо eq.
import { h2Guess } from './h2guess.mjs';

export default {
  course: 'javascript',
  dir: 'tools/js5',
  src: 'j5.src.jsx',
  screens: 'j5-screens.jsx',
  achievement: 'S18',
  lessonId: 'js-05-usloviya-1',
  slug: 'usloviya-1',
  riddleInE1: true,
  lessonTitleParts: [
    { uz: '9-dars. if sharti', ru: 'Урок 9. Условие if', en: 'Lesson 9. The if condition' },
    { uz: "10-dars. if va else: ikki yo'ldan bittasi", ru: 'Урок 10. if и else: одна ветка из двух', en: 'Lesson 10. if and else: one path of two' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 's3', code: 'CHECK', Comp: S3 }, { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'LEVEL-2', Comp: S5 }, { id: 's12', code: 'CHECK', Comp: S12 }, { id: 's11', code: 'SHOW', Comp: S11 },
  { id: 's13', code: 'LEVEL-2', Comp: S13 }, { id: 's19', code: 'LEVEL-3', Comp: S19 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's6', code: 'SHOW', Comp: S6 }, { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'LEVEL-2', Comp: S8 }, { id: 's20', code: 'LEVEL-2', Comp: S20 },
  { id: 's12', code: 'CHECK', Comp: S12 },
  { id: 's21', code: 'LEVEL-2', Comp: S21 }, { id: 's16', code: 'LEVEL-3', Comp: S16 },
  { id: 's17', code: 'CHECK', Comp: S17 }, { id: 's18', code: 'ACHIEVEMENT', Comp: S18 }` }
  ],
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Shart: if', ru: 'Условие if', en: 'The if condition' },
    next: { uz: "Keyingi dars: if va else, ikki yo'ldan bittasi", ru: 'Следующий урок: if и else, одна ветка из двух', en: 'Next lesson: if and else, one path of two' },
    roles: true,
    say: [
      { k: 'riddle', text: {
        uz: "Topishmoq yechildi: shart false bo'lsa, dastur to'xtamaydi. Faqat blok o'tkazib yuboriladi, yopuvchi jingalak qavsdan keyingi qatorlar baribir ishlaydi.",
        ru: 'Загадка разгадана: если условие false, программа не останавливается. Пропускается только блок, а строки после закрывающей фигурной скобки всё равно работают.',
        en: 'The riddle is solved: if the condition is false, the program doesn’t stop. Only the block is skipped, and the lines after the closing curly brace still run.' } },
      { k: 'if', text: {
        uz: "Shart true bo'lsa, if jingalak qavslar ichidagi blokni bajaradi.",
        ru: 'if выполняет блок в фигурных скобках, когда условие true.',
        en: 'if runs the block in curly braces when the condition is true.' } },
      { k: 'cond', text: {
        uz: "Shart qavs ichida turadi, uning javobi true yoki false bo'ladi: katta yoki kichik belgisi, uchta tenglik belgisi yoki qutining o'zi.",
        ru: 'Условие стоит в скобках, и его ответ — true или false: «больше», «меньше», три знака равно или сама коробка.',
        en: 'The condition goes in brackets, and its answer is true or false: greater-than, less-than, three equals signs or the box itself.' } },
      { k: null, text: {
        uz: "Dars boshidagi eshik esingizdami? Kalitsiz u indamadi: konsol bo'sh qoldi. Shart false bo'lganda ham eshik Kalit kerak, deb aytishi uchun nima yozamiz? Keyingi darsda bilib olamiz!",
        ru: 'Помнишь дверь из начала урока? Без ключа она молчала: консоль осталась пустой. Как сделать, чтобы при false она сказала «Нужен ключ»? Узнаем на следующем уроке!',
        en: 'Remember the door from the start of the lesson? Without a key it stayed silent: the console was empty. How do we make it say You need a key when the condition is false? We’ll find out next lesson!' } }
    ]
  },
  h2Screen: h2Guess({ calc: true }),
  h2: {
    eyebrow: { uz: "Ikki yo'l", ru: 'Два пути', en: 'Two paths' },
    ask: { uz: 'Taxmin qiling: konsolda nima chiqadi?', ru: 'Угадай: что появится в консоли?', en: 'Guess: what will the console show?' },
    say: [
      { k: null, text: {
        uz: "Eshigim esingizdami? Kalitsiz u indamasdi. Men kodga yangi so'z qo'shdim: else. Kalit yo'q. Taxmin qiling: konsolga nima chiqadi?",
        ru: 'Помнишь мою дверь? Без ключа она молчала. Я дописал в код новое слово — else. Ключа нет. Угадай: что появится в консоли?',
        en: 'Remember my door? Without a key it stayed silent. I added a new word to the code: else. There’s no key. Guess: what will the console show?' } },
      { k: null, text: {
        uz: "Kalit kerak! if bloki o'tkazib yuborildi, else bloki esa ishladi. else, ya'ni aks holda degani. Bu darsda ikki yo'ldan bittasini tanlashni o'rganamiz.",
        ru: '«Нужен ключ»! Блок if пропущен, а сработал блок else — «иначе». На этом уроке научимся выбирать одну ветку из двух.',
        en: 'You need a key! The if block was skipped, and the else block ran: else means otherwise. In this lesson we’ll learn to choose one path of two.' } }
    ]
  },
  finalKeys: { keys: ['if', 'else', 'noCond'], colors: { if: '#FA4F28', else: '#7C3AED', noCond: '#0FA38E' } },
  partTexts: [
    `C.s1.code = L3(['if (hasKey) {', '  console.log("Eshik ochildi!");', '}'], ['if (hasKey) {', '  console.log("Дверь открыта!");', '}'], ['if (hasKey) {', '  console.log("The door is open!");', '}']);
C.s1.locked = L3("Eshik ochilmadi, konsol esa bo'sh. Qarang, xabar qatori o'chib qoldi: JavaScript uni o'tkazib yubordi. Endi kalitni oling.", 'Дверь не открылась, а в консоли пусто. Смотри: строка с сообщением погасла, JavaScript её пропустил. Теперь возьми ключ.', 'The door didn’t open, and the console is empty. Look: the message line went grey, JavaScript skipped it. Now take the key.');
C.s1.riddle = L3("Bugun shartlarni o'rganamiz. Lekin oldin topishmoq. Menimcha, shart false bo'lsa, dastur shu joyda to'xtaydi: pastdagi qatorlar endi ishlamaydi. Men haqmanmi? Dars davomida bilib olamiz.", 'Сегодня изучаем условия. Но сначала загадка. По-моему, если условие false, программа останавливается прямо там: строки ниже больше не работают. Прав ли я? Узнаем по ходу урока.', 'Today we learn conditions. But first, a riddle. I think if the condition is false, the program stops right there: the lines below don’t run anymore. Am I right? We’ll find out during the lesson.');
C.s12.rounds = [C.s12.rounds[0]];
C.s12.say = L3("Topishmoqni endi siz tekshirasiz! Shart false bo'lsa, qaysi qatorlar ishlaydi? Ularni belgilang-da, «Tekshirish»ni bosing. Yopuvchi jingalak qavs turgan qatorni belgilash shart emas.", 'Теперь загадку проверяешь ты! Если условие false, какие строки выполнятся? Отметь их и нажми «Проверить». Строку только с закрывающей фигурной скобкой отмечать не нужно.', 'Now you test the riddle! If the condition is false, which lines run? Mark them and tap Check. No need to mark the line with only a closing curly brace.');
C.s12.after = L3("Oxirgi qator blokdan tashqarida turibdi. Shart faqat blokni boshqaradi, demak bu qator ham ishlaydi.", 'Последняя строка стоит вне блока. Условие управляет только блоком — значит, эта строка тоже выполнится.', 'The last line is outside the block. The condition only controls the block, so this line runs too.');
C.s12.ok = L3("Zo'r! Endi javobingizni ishga tushirib tekshiramiz.", 'Супер! Теперь проверим твой ответ запуском.', 'Awesome! Now let’s check your answer by running it.');
C.s11.say = L3("Javobingizni ishga tushirib tekshiramiz. Shart false bo'lsa, dastur to'xtaydimi? Blokdan keyin yana bitta qator bor. Qani, u ishlarmikan?", 'Проверим твой ответ запуском. Если условие false, программа останавливается? После блока есть ещё строка. Сработает ли она?', 'Let’s check your answer by running it. If the condition is false, does the program stop? There’s one more line after the block. Will it run?');
C.s12.hint2 = L3("Quti qatori, shart qatori, blok ishlasa va blokdan keyingi qator.", 'Строка с коробкой, строка с условием, блок, если он сработает, и строка после блока.', 'The box line, the condition line, the block if it runs, and the line after the block.');
C.s13.rounds = C.s13.rounds.slice(0, 2);
C.s13.hint2 = L3("Shart qatorini tekshiring: qavslar va kichik harf.", 'Проверь строку с условием: скобки и маленькие буквы.', 'Check the condition line: brackets and lowercase.');`,
    `Object.assign(C.h2, { code: L3(['let hasKey = false;', 'if (hasKey) {', '  console.log("Eshik ochildi!");', '} else {', '  console.log("Kalit kerak");', '}'], ['let hasKey = false;', 'if (hasKey) {', '  console.log("Дверь открыта!");', '} else {', '  console.log("Нужен ключ");', '}'], ['let hasKey = false;', 'if (hasKey) {', '  console.log("The door is open!");', '} else {', '  console.log("You need a key");', '}']),
  opts: L3(['Eshik ochildi!', 'Kalit kerak', 'err'], ['Дверь открыта!', 'Нужен ключ', 'err'], ['The door is open!', 'You need a key', 'err']), a: 1,
  right: L3('Topdingiz!', 'Угадал!', 'You got it!'), wrong: L3("Kalit yo'q edi-ku!", 'Ключа-то не было!', 'There was no key, remember!') });
C.s12.rounds = [C.s12.rounds[1]];
C.s17.rounds[0] = { q: L3("Shart true bo'lsa, else bloki o'tkazib yuboriladi.", 'Если условие true, блок else пропускается.', 'If the condition is true, the else block is skipped.'), a: true, why: L3("Ha, faqat if bloki ishlaydi.", 'Да, работает только блок if.', 'Yes, only the if block runs.') };
C.s17.rounds[2] = { q: L3("else ham o'z shartini qavs ichida yozadi: else (lives === 0).", 'У else тоже своё условие в скобках: else (lives === 0).', 'else has its own condition in brackets too: else (lives === 0).'), a: false, why: L3("Yo'q, else so'zida shart yo'q: u if sharti false bo'lganda ishlaydi.", 'Нет, у else нет условия: он работает, когда условие if — false.', 'No, else has no condition: it runs when the if condition is false.') };
C.s17.hint1 = L3("Shu darsda nimani ko'rdik, esingizdami? Ikki yo'l: if va else.", 'Вспомни, что было на этом уроке: две ветки, if и else.', 'Remember what we saw in this lesson: two paths, if and else.');
C.s18.say = [
  C.s18.say.find((x) => x.k === 'if'),
  C.s18.say.find((x) => x.k === 'else'),
  { k: 'noCond', text: L3("else yonida shart yozilmaydi: u if sharti false bo'lganda o'zi ishlaydi.", 'У else нет своего условия: он сам работает, когда условие if — false.', 'else has no condition of its own: it runs by itself when the if condition is false.') },
  C.s18.say[C.s18.say.length - 1]
];
Object.assign(C.s18.roles, { noCond: L3("else: shartsiz", 'else — без условия', 'else: no condition') });`
  ],
  e1Edits: [
    ["store.get('j5Prog') || s16Code(['120', 'score > 100', pick(c.def[0]), pick(c.def[1])])", "['let coins = 30;', 'if (coins > 100) {', '  console.log(\"' + pick(L3(\"Sovg'a!\", 'Подарок!', 'A gift!')) + '\");', '}', 'console.log(\"' + pick(L3('Keyingi daraja', 'Следующий уровень', 'Next level')) + '\");']"],
    ["['riddle', 'if', 'else', 'cond'].map", "['riddle', 'if', 'cond'].map"]
  ],
  textFixes: [
    ["next: L3('Shartlar: 2-qism', 'Условия — 2 часть', 'Conditions, part 2'),", "next: L3(\"else if: ko'p yo'l\", 'else if: много веток', 'else if: many branches'),"],
    ["Keyingi darsda shartlar davom etadi: bir nechta yo'l va ikkita shart birga.", "Keyingi darsda shartlar davom etadi: else if bilan bir nechta yo'l."],
    ['На следующем уроке условия продолжаются: несколько путей и два условия сразу.', 'На следующем уроке условия продолжаются: несколько путей с else if.'],
    ['Next lesson, conditions continue: several paths and two conditions at once.', 'Next lesson, conditions continue: several paths with else if.']
  ]
};
