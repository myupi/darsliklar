// =============================================================================
// ===== ПРАКТИКА 9 · «Sirli eshiklar» · к теме 9 «Условие if» =====
// ЗАМЫСЕЛ (09.12.2026). В замке Коди двери открываются только при условии. Ученик: коробка в условие if
// (скрытый запуск без ключа — блок молчит) → строка внутри блока → почини `if coins > 100 {` и потерянную `}`
// (скрытый запуск с 50 монетами: строка после блока работает всегда) → своя дверь. 6 слайдов.
// =============================================================================
const META = {
  lessonId: 'javascript-05p1-usloviya-1',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "9-amaliyot. Sirli eshiklar", ru: 'Практика 9. Таинственные двери', en: 'Practice 9. Mysterious doors' }
};
const lg = (s) => 'console.log("' + s + '");';
const P9 = {
  open: L3("Eshik ochildi!", 'Дверь открылась!', 'The door opened!'),
  shop: L3("Do'kon ochiq!", 'Магазин открыт!', 'The shop is open!'),
  chest: L3("Sandiq ochildi!", 'Сундук открыт!', 'The chest is open!'),
  go: L3("O'yin davom etadi", 'Игра продолжается', 'The game goes on'),
  bridge: L3("Ko'prikdan o'tdingiz!", 'Ты прошёл по мосту!', 'You crossed the bridge!'),
  heal: L3("Jon qo'shildi!", 'Жизнь добавлена!', 'A life was added!'),
  boss: L3("Boss bilan jang!", 'Битва с боссом!', 'Boss fight!')
};
const p9If = (R) => /\bif\s*\(([^)]*)\)\s*\{/.exec(jpQuotes(R.code));

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("if va else: ikkidan biri", 'if и else: одна ветка из двух', 'if and else: one branch of two'),
  tabs: [
    { ico: 'key', c: '#F59E0B', name: L3("Kalit", 'Ключ', 'Key') },
    { ico: 'cart', c: '#0FA38E', name: L3("Do'kon", 'Магазин', 'Shop') },
    { ico: 'door', c: '#7C5CFA', name: L3("Sandiq", 'Сундук', 'Chest') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening eshigim", 'Моя дверь', 'My door') }
  ],
  hook: { code: (pk) => ['let hasKey = false;', lg(pk(P9.open))] },
  ownDefault: (pk) => ['let level = 5;', 'if (level >= 5) {', '  ' + lg(pk(P9.boss)), '}', lg(pk(P9.go))].join('\n'),
  tasks: [
    // З1 · коробка в условие: дверь открывается только с ключом.
    (pk) => jpTask(1, {
      kind: 'slot-cond', code0: ['let hasKey = true;', 'if () {', '  ' + lg(pk(P9.open)), '}'].join('\n'), answer: ['let hasKey = true;', 'if (hasKey) {', '  ' + lg(pk(P9.open)), '}'].join('\n'), ph: L3("shart", 'условие', 'condition'),
      want: [pk(P9.open)],
      goal: (R) => (jpSame(R, [pk(P9.open)]) && jpSame(R.with([['let hasKey = true;', 'let hasKey = false;']]), []) ? null : false),
      why: (R) => (R.err ? null : jpSame(R, [pk(P9.open)]) ? C.t1.always : C.t1.no),
      sample: ['if (isOpen) {'],
      drill: { code0: ['let hasMap = true;', 'if () {', '  ' + lg(pk(P9.bridge)), '}'].join('\n'), answer: ['let hasMap = true;', 'if (hasMap) {', '  ' + lg(pk(P9.bridge)), '}'].join('\n'), want: [pk(P9.bridge)],
        goal: (R) => (jpSame(R, [pk(P9.bridge)]) && jpSame(R.with([['let hasMap = true;', 'let hasMap = false;']]), []) ? null : C.t1.drillNo) }
    }),
    // З2 · строка внутри блока: при 120 монетах — «Магазин открыт!», при 50 — тишина.
    (pk) => jpTask(2, {
      kind: 'block', code0: ['let coins = 120;', 'if (coins >= 100) {', '  ', '}'].join('\n'), answer: ['let coins = 120;', 'if (coins >= 100) {', '  ' + lg(pk(P9.shop)), '}'].join('\n'), ph: L3("kod", 'код', 'code'),
      want: [pk(P9.shop)],
      goal: (R) => (jpSame(R, [pk(P9.shop)]) && jpSame(R.with([['let coins = 120;', 'let coins = 50;']]), []) ? null : false),
      why: (R) => (R.err ? null : !jpSame(R, [pk(P9.shop)]) ? C.t2.no : null),
      sample: ['if (lives < 3) {', '  ' + lg(pk(P9.heal)), '}'],
      drill: { code0: ['let lives = 1;', 'if (lives < 3) {', '  ', '}'].join('\n'), answer: ['let lives = 1;', 'if (lives < 3) {', '  ' + lg(pk(P9.heal)), '}'].join('\n'), want: [pk(P9.heal)],
        goal: (R) => (jpSame(R, [pk(P9.heal)]) ? null : C.t2.drillNo) }
    }),
    // З3 · почини: нет скобок у условия и потерялась } (строка после блока работает всегда).
    (pk) => jpTask(3, {
      kind: 'fix-if', show0: true, code0: ['let coins = 150;', 'if coins > 100 {', '  ' + lg(pk(P9.chest)), lg(pk(P9.go))].join('\n'),
      answer: ['let coins = 150;', 'if (coins > 100) {', '  ' + lg(pk(P9.chest)), '}', lg(pk(P9.go))].join('\n'),
      want: [pk(P9.chest), pk(P9.go)],
      goal: (R) => (jpSame(R, [pk(P9.chest), pk(P9.go)]) && jpSame(R.with([['let coins = 150;', 'let coins = 50;']]), [pk(P9.go)]) ? null : false),
      why: (R) => (R.err ? null : jpSame(R, [pk(P9.chest), pk(P9.go)]) ? C.t3.brace : C.t3.no),
      sample: ['if (coins > 100) {', '  ' + lg(pk(P9.chest)), '}', lg(pk(P9.go))],
      drill: { show0: true, code0: ['let lives = 2;', 'If (lives > 0) {', '  ' + lg(pk(P9.go)), '}'].join('\n'), answer: ['let lives = 2;', 'if (lives > 0) {', '  ' + lg(pk(P9.go)), '}'].join('\n'), want: [pk(P9.go)],
        goal: (R) => (jpSame(R, [pk(P9.go)]) ? null : C.t3.drillNo) }
    }),
    // З4 · своя дверь: коробка, if с условием на коробке, блок с сообщением, строка после блока.
    (pk, store) => jpTask(4, {
      kind: 'own-door', big: true, code0: '', answer: ['let level = 5;', 'if (level >= 5) {', '  ' + lg(pk(P9.boss)), '}', lg(pk(P9.go))].join('\n'),
      list: [
        { t: L3("quti", 'коробка', 'a box'), ok: (R) => jpMemOf(R).some((b) => !b.fr) && !R.err },
        { t: L3("if (shart) quti bilan", 'if (условие) с коробкой', 'if (condition) with a box'), ok: (R) => { const m = p9If(R); return !!m && jpMemOf(R).some((b) => new RegExp('\\b' + b.name + '\\b').test(m[1])) && !R.err; } },
        { t: L3("blok ichida console.log", 'console.log внутри блока', 'console.log inside the block'), ok: (R) => /\{\s*\n?[^}]*console\.log[^}]*\}/.test(jpQuotes(R.code)) && !R.err },
        { t: L3("blokdan keyin yana qator", 'после блока ещё строка', 'another line after the block'), ok: (R) => /\}\s*\n\s*console\.log/.test(jpQuotes(R.code)) && !R.err }
      ],
      goal: (R) => {
        if (R.err) return false;
        const m = p9If(R);
        if (!m) return C.t4.noIf;
        if (!jpMemOf(R).some((b) => new RegExp('\\b' + b.name + '\\b').test(m[1]))) return C.t4.noBox;
        if (!/\{\s*\n?[^}]*console\.log[^}]*\}/.test(jpQuotes(R.code))) return C.t4.block;
        if (!/\}\s*\n\s*console\.log/.test(jpQuotes(R.code))) return C.t4.after;
        return null;
      },
      sample: ['let stars = 3;', 'if (stars === 3) {', '  ' + lg('Super!'), '}', lg('Keyingi daraja')],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Sirli qasr", 'Таинственный замок', 'The mysterious castle'),
    say: L3("Salom! Qasrimdagi eshik faqat kalit bo'lsa ochilishi kerak. Hozir kalit yo'q: hasKey false. Qani, ishga tushiring-chi, eshik nima qilarkin?",
      'Привет! Дверь в моём замке должна открываться, только если есть ключ. Сейчас ключа нет: hasKey — false. Запусти: что сделает дверь?',
      'Hi! The door in my castle should only open if there’s a key. Right now there’s no key: hasKey is false. Run it: what will the door do?'),
    broke: L3("Eshik ochilib ketdi! Kalitsiz-a!", 'Дверь открылась! Без ключа!', 'The door opened! Without a key!'),
    done: L3("Sababi: kod hech narsani so'ramayapti, har bir qatorni ketma-ket bajaradi. Shart kerak: agar kalit bo'lsa, eshik ochilsin. Buni if qiladi: qavs ichida shart, jingalak qavslar ichida esa faqat shart true bo'lganda ishlaydigan qatorlar. To'rtta eshikni shart bilan qo'riqlaymiz.",
      'Всё дело в том, что код ничего не спрашивает, а выполняет строки подряд. Нужно условие: если есть ключ — дверь откроется. Это делает if: условие в круглых скобках, а в фигурных — строки, которые работают, только когда условие true. Поставим условие на четыре двери.',
      'The code doesn’t ask anything, it just runs every line. We need a condition: if there’s a key, the door opens. That’s what if does: the condition goes in round brackets, and the curly braces hold lines that only run when the condition is true. Let’s guard four doors with conditions.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("To'rtta eshikka shart qo'yamiz", 'Поставим условие на четыре двери', 'Let’s put conditions on four doors')
  },
  t1: {
    eyebrow: L3("Kalit", 'Ключ', 'Key'),
    say: L3("Boshlaymiz! if bor, lekin qavs ichi bo'sh. Eshik faqat kalit bo'lganda ochilsin: shartga hasKey qutisini yozing. Men kodni kalitsiz ham sinab ko'raman.",
      'Начнём! if есть, но скобки пустые. Пусть дверь открывается, только когда есть ключ: впиши в условие коробку hasKey. Я проверю код и без ключа.',
      'Let’s start! There’s an if, but the brackets are empty. The door should open only when there’s a key: put the hasKey box in the condition. I’ll test the code without a key too.'),
    ask: L3("Shartga hasKey qutisini yozing", 'Впиши в условие hasKey', 'Put hasKey in the condition'),
    ok: L3("Zo'r! Kalit bor — eshik ochildi, kalitsiz esa yopiq qoldi!", 'Отлично! С ключом дверь открылась, а без ключа — нет!', 'Great! With a key the door opens, and without one it stays shut!'),
    hints: [
      L3("Shart true bo'lsa, blok ishlaydi. Qaysi quti true yoki false saqlayapti?", 'Если условие true, блок работает. Какая коробка хранит true или false?', 'If the condition is true, the block runs. Which box holds true or false?'),
      L3("Qavs ichiga hasKey qutisining nomini yozing.", 'Впиши в скобки имя коробки hasKey.', 'Type the name of the hasKey box into the brackets.'),
      L3("Namunada shartda quti nomi turibdi. Shunday yozing.", 'В образце в условии стоит имя коробки. Напиши так же.', 'In the example the condition is a box name. Write it the same way.')
    ],
    always: L3("Kalit bor paytda eshik ochildi, lekin kalitsiz ham ochilyapti. Shartga true emas, hasKey qutisini yozing.", 'С ключом дверь открылась, но без ключа тоже открывается. Пиши в условие не true, а коробку hasKey.', 'With a key the door opens, but it opens without one too. Put the hasKey box in the condition, not true.'),
    no: L3("Eshik hali ochilmadi. Shartda hasKey turishi kerak.", 'Дверь пока не открылась. В условии должен быть hasKey.', 'The door hasn’t opened yet. hasKey must be in the condition.'),
    drill: L3("ko'prikdan faqat xarita bilan o'tish mumkin", 'по мосту можно пройти только с картой', 'you can only cross the bridge with a map'),
    drillNo: L3("Hali emas: shartga hasMap qutisini yozing.", 'Пока нет: впиши в условие коробку hasMap.', 'Not yet: put the hasMap box in the condition.')
  },
  t2: {
    eyebrow: L3("Do'kon", 'Магазин', 'Shop'),
    say: L3("Kalitli eshik tayyor! Do'kon faqat 100 va undan ko'p tangasi borlarga ochiladi. Shart yozilgan, blok esa bo'sh. Blok ichiga console.log yozing: konsolda «Do'kon ochiq!» chiqsin.",
      'Дверь с ключом готова! Магазин открыт только для тех, у кого 100 монет и больше. Условие написано, а блок пустой. Впиши в блок console.log: пусть в консоли будет «Магазин открыт!».',
      'The key door is done! The shop only opens for players with 100 coins or more. The condition is written, but the block is empty. Write a console.log in the block: the console should say “The shop is open!”.'),
    ask: L3("Blok ichiga console.log yozing", 'Напиши console.log внутри блока', 'Write a console.log inside the block'),
    ok: L3("Ajoyib! 120 tanga bilan do'kon ochiq, 50 bilan esa jim!", 'Класс! Со 120 монетами магазин открыт, а с 50 — тишина!', 'Awesome! With 120 coins the shop is open, and with 50 there’s silence!'),
    hints: [
      L3("Blok — bu jingalak qavslar orasidagi joy. Bo'sh qatorga qarang.", 'Блок — это место между фигурными скобками. Посмотри на пустую строку.', 'The block is the space between the curly braces. Look at the empty line.'),
      L3("console.log, qavs ichida qo'shtirnoqda Do'kon ochiq!", 'console.log, в скобках в кавычках «Магазин открыт!».', 'console.log, with “The shop is open!” in quotes inside the brackets.'),
      L3("Namunada blok ichida bitta console.log. Siz ham shunday yozing.", 'В образце внутри блока один console.log. Напиши так же.', 'In the example there’s one console.log inside the block. Write it the same way.')
    ],
    no: L3("Konsolda hali «Do'kon ochiq!» chiqmadi. «Kerak» bilan solishtiring.", 'Пока нет «Магазин открыт!». Сравни с «Нужно».', 'There’s no “The shop is open!” yet. Compare with “Expected”.'),
    drill: L3("jonlar 3 dan kam bo'lsa, jon qo'shilsin", 'если жизней меньше 3 — добавь жизнь', 'if there are fewer than 3 lives, add a life'),
    drillNo: L3("Hali emas: blok ichiga console.log yozing.", 'Пока нет: напиши console.log в блоке.', 'Not yet: write console.log in the block.')
  },
  t3: {
    eyebrow: L3("Sandiq", 'Сундук', 'Chest'),
    say: L3("Ikkita eshik tayyor! Sandiq kodini men shoshib yozgandim: konsolda qizil yozuv. Bu yerda ikkita muammo bor. Biri qizil yozuvda ko'rinadi, ikkinchisi yashirin: men kodni 50 tanga bilan ham sinab ko'raman.",
      'Две двери готовы! Код сундука я писал в спешке: в консоли красная строка. Здесь две поломки. Одну видно по красной строке, вторая спрятана: я проверю код и с 50 монетами.',
      'Two doors done! I wrote the chest code in a hurry: there’s a red line in the console. There are two problems. One shows in the red line, the other is hidden: I’ll test the code with 50 coins too.'),
    ask: L3("Ikkita muammoni tuzating", 'Почини две поломки', 'Fix the two problems'),
    ok: L3("Mana bu ish! Sandiq faqat boylarga ochiladi, o'yin esa doim davom etadi!", 'Вот это да! Сундук открывается только богатым, а игра продолжается всегда!', 'That’s it! The chest only opens for the rich, and the game always goes on!'),
    hints: [
      L3("Shart qanday belgilar ichida turishi kerak? Blok qayerda yopiladi?", 'В каких скобках стоит условие? Где закрывается блок?', 'What brackets does the condition go in? Where does the block close?'),
      L3("coins katta 100 ni oddiy qavsga oling. Yopuvchi jingalak qavsni sandiq qatoridan keyin, O'yin davom etadi qatoridan oldin qo'ying.", 'Возьми coins > 100 в круглые скобки. Закрывающую фигурную поставь после строки сундука, перед «Игра продолжается».', 'Put coins > 100 in round brackets. Put the closing curly brace after the chest line, before “The game goes on”.'),
      L3("Namunada qavslar o'z joyida. Kodingizni u bilan solishtiring.", 'В образце скобки на местах. Сравни с ним свой код.', 'In the example the brackets are in place. Compare your code with it.')
    ],
    brace: L3("150 tanga bilan to'g'ri, lekin 50 bilan «O'yin davom etadi» ham chiqmayapti. Bu qator blokdan tashqarida bo'lishi kerak: yopuvchi qavsni undan oldin qo'ying.", 'Со 150 монетами верно, но с 50 не выходит и «Игра продолжается». Эта строка должна быть вне блока: поставь закрывающую скобку перед ней.', 'With 150 coins it’s right, but with 50 “The game goes on” doesn’t come out either. That line must be outside the block: put the closing brace before it.'),
    no: L3("Konsolda hali kerakli ikki qator chiqmadi.", 'В консоли пока не те две строки.', 'The console doesn’t show the two lines yet.'),
    drill: L3("bu kodda bitta harf adashgan, tuzating", 'здесь перепутана одна буква, почини', 'one letter is mixed up here, fix it'),
    drillNo: L3("Hali emas: if kichik harflar bilan yoziladi.", 'Пока нет: if пишут маленькими буквами.', 'Not yet: if is written in lowercase.')
  },
  t4: {
    eyebrow: L3("Mening eshigim", 'Моя дверь', 'My door'),
    say: L3("Uchta eshik tayyor! Endi o'zingizning eshigingiz: quti yarating, if bilan shart qo'ying, blok ichida xabar chiqsin. Blokdan keyin yana bitta qator yozing: u har doim ishlaydi.",
      'Три двери готовы! Теперь твоя дверь: создай коробку, поставь условие через if, внутри блока — сообщение. После блока напиши ещё строку: она работает всегда.',
      'Three doors done! Now your own door: create a box, set a condition with if, and put a message inside the block. After the block, write one more line: it always runs.'),
    ask: L3("O'z eshigingizni yozing: if", 'Напиши свою дверь: if', 'Write your own door: if'),
    ok: L3("Ura! Eshigingiz faqat shart bajarilganda ochiladi!", 'Ура! Твоя дверь открывается, только когда условие выполнено!', 'Hooray! Your door only opens when the condition is met!'),
    hints: [
      L3("Avval quti: masalan, daraja yoki yulduzlar soni.", 'Сначала коробка: например, уровень или число звёзд.', 'First a box: for example, the level or the number of stars.'),
      L3("if, qavs ichida quti bilan shart, jingalak qavs, ichida console.log, yopuvchi qavs, keyin yana console.log.", 'if, в скобках условие с коробкой, фигурная скобка, внутри console.log, закрывающая скобка, потом ещё console.log.', 'if, a condition with the box in brackets, a curly brace, a console.log inside, a closing brace, then another console.log.'),
      L3("Namunani o'z shartingiz bilan yozing.", 'Напиши образец со своим условием.', 'Write the example with your own condition.')
    ],
    noIf: L3("Hali if yo'q: if, qavs ichida shart va jingalak qavs yozing.", 'Пока нет if: напиши if, условие в скобках и фигурную скобку.', 'There’s no if yet: write if, a condition in brackets and a curly brace.'),
    noBox: L3("Shartda quti yo'q. Shart qutining qiymatini so'rasin.", 'В условии нет коробки. Пусть условие спрашивает значение коробки.', 'There’s no box in the condition. Let the condition ask about a box’s value.'),
    block: L3("Blok ichiga console.log yozing.", 'Напиши console.log внутри блока.', 'Write a console.log inside the block.'),
    after: L3("Blokdan keyin, yopuvchi qavsdan pastda, yana bitta console.log yozing.", 'После блока, под закрывающей скобкой, напиши ещё один console.log.', 'After the block, below the closing brace, write one more console.log.'),
    no: L3("Eshik hali tayyor emas: ro'yxatga qarang.", 'Дверь пока не готова: посмотри на список.', 'The door isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Qasr endi xavfsiz: har bir eshik o'z shartini tekshiradi!", 'Замок теперь в безопасности: каждая дверь проверяет своё условие!', 'The castle is safe now: every door checks its own condition!') },
      { k: 'a', text: L3("if shartni so'raydi: shart qavs ichida turadi.", 'if спрашивает условие: оно стоит в круглых скобках.', 'if asks a condition: it goes in round brackets.') },
      { k: 'b', text: L3("Jingalak qavslar ichidagi blok faqat shart true bo'lganda ishlaydi.", 'Блок в фигурных скобках работает, только когда условие true.', 'The block in curly braces only runs when the condition is true.') },
      { k: 'c', text: L3("Blokdan keyingi qator har doim ishlaydi.", 'Строка после блока работает всегда.', 'The line after the block always runs.') },
      { k: null, text: L3("Keyingi darsda shart false bo'lganda nima qilishni o'rganamiz: else. Ko'rishguncha!", 'На следующем уроке научимся, что делать, когда условие false: else. До встречи!', 'Next lesson we’ll learn what to do when the condition is false: else. See you!') }
    ],
    roles: {
      a: L3("if (shart)", 'if (условие)', 'if (condition)'),
      b: L3("{ blok }", '{ блок }', '{ block }'),
      c: L3("blokdan keyin — doim", 'после блока — всегда', 'after the block — always')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
