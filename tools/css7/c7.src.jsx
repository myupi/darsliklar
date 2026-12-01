// =============================================================================
// КУРС «CSS» · Урок 7 — «Box Model»
// (облик «Редактор», как уроки курса HTML; 06.11.2026). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/css7/build.mjs → lessons/css/07-box-model.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 7 · «Box Model» · модуль css-m1-osnovy =====
//
// ЗАМЫСЕЛ (06.11.2026). Уроки 1–6: правило, селекторы, цвета, фон, текст, размеры. Коди сделал страницу заметок:
// текст прилип к краю жёлтого фона, рамки нет. Ученик узнаёт, что каждый элемент — коробка: padding (внутренний
// отступ, растёт вместе с фоном), border (рамка из трёх частей: толщина, вид, цвет; без вида рамки нет), margin
// (внешний отступ, прозрачный, отодвигает соседей) и box-sizing: border-box (width — для всей коробки).
// «Инспектор», как DevTools: размер всей коробки у каждого элемента, у подсвеченного — padding зелёным, margin оранжевым.
// Загадка (без имён): чтобы раздвинуть заметки, Коди пишет padding 30px и уверен, что они разойдутся.
// Разгадка: заметки толще, а расстояние то же; раздвигает margin.
//
// ДУГА (17 экранов; минимум 17 — заказчик, 05.11.2026). Типы заданий — по разделу 3а навыка:
//   s1 крючок (текст у края, рамки нет → padding, border, margin; загадка про padding)
//   padding: s2 показ (8px → 24px, фон растёт) · s3 вписать 20px (Fill) · s4 padding ↔ заметка (Matching)
//   border:  s5 показ (solid · dashed · dotted · без вида — рамки нет) · s6 вписать dashed (Fill) · s7 какой код у рамки (выбор)
//   margin:  s8 показ (свой margin абзаца → 0px → 30px, фон не растёт) · s9 вписать 30px (Fill) · s10 padding или margin (Sort)
//   ширина:  s11 показ (200 → +padding 240 → +border 250 → border-box 200) · s12 вписать border-box (Fill) · s13 найти сломанное правило
//   w1 правило целиком: h1 { border: 2px solid black; } (перенос) · s14 своя заметка: padding, border, margin («Готово»)
//   итог: q1 верно или нет · s15 вывод с разгадкой.
//
// ОСОБЫЕ ПРАВИЛА УРОКА
//   · Честный браузер: верная ли запись — решает Chrome (CSS.supports): «20» без px не принимается; «border: 3px red»
//     браузер принимает, но рамки не рисует (нет вида линии) — так и показано. У абзаца свой margin, как в браузере.
//   · Узбекский — по /uzbekcha; в речи нет символов: «piksel», числа словами.
//
// СИСТЕМА СЛОВ: padding — ichki bo'shliq / внутренний отступ; margin — tashqi bo'shliq / внешний отступ;
// border — chegara / рамка; eslatma — заметка; quti — коробка. В речи названия свойств — по-английски.
//
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'css-07-box-model',
  module: 'css-m1-osnovy',
  lessonTitle: {
    uz: '7-dars. Box Model',
    ru: 'Урок 7. Box Model',
    en: 'Lesson 7. Box Model'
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

const UI = {
  inspector: L3('Qoida', 'Правило', 'Rule'),
  check: L3('Tekshirish', 'Проверить', 'Check'),
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  goal: L3('Vazifa', 'Задание', 'Task'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  saved: L3('Saqlandi', 'Сохранено', 'Saved'),
  author: L3('Muallif', 'Автор', 'Author'),
  code: L3('Kod', 'Код', 'Code'),
  result: L3('Natija', 'Результат', 'Result'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3('Chiroyli kartochkalar', 'Красивые карточки', 'Beautiful cards'),
  turn: L3('Aylantirish', 'Превратить', 'Transform'),
  ready: L3('Tayyor', 'Готово', 'Done'),
  tab: L3('Yorliq', 'Вкладка', 'Tab'),
  win: L3('Oyna', 'Окно', 'Window'),
  mySite: L3('Mening saytim', 'Мой сайт', 'My site'),
  hello: L3('Salom, dunyo!', 'Привет, мир!', 'Hello, world!'),
  play: L3("O'ynash", 'Играть', 'Play'),
  noTags: L3("Bu yerga faqat so'z yozing, burchakli qavslar kerak emas.", 'Здесь нужны только слова, без угловых скобок.', 'Only words here, no angle brackets.'),
  hintN: L3('Yordam', 'Подсказка', 'Hint'),
  up: L3('Yuqoriga', 'Вверх', 'Up'),
  down: L3('Pastga', 'Вниз', 'Down'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson')
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, done, ok, msgs, hints, why, miss …; печатаются: eyebrow, ask, card, site.
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  // Страница заметок Коди (не звучит).
  site: {
    title: L3("Kodining eslatmalari", 'Заметки Коди', 'Kodi’s notes'),
    n1: L3("Soat beshda futbol!", 'В пять — футбол!', 'Football at five!'),
    n2: L3("Kitobni qaytarish kerak.", 'Вернуть книгу в библиотеку.', 'Return the library book.'),
    note: L3("Eslatma", 'Заметка', 'Note')
  },
  s1: {
    eyebrow: L3("Eslatmalar", 'Заметки', 'Notes'),
    say: L3("Eslatmalar sahifamni ko'ryapsizmi? Matnlar sariq fonning chetiga taqalib turibdi, atrofida chegara ham yo'q. Unchalik chiroyli emas-a? Buni «Aylantirish» tugmasi tuzatadi: bir bosib ko'ring-chi, qanday o'zgarar ekan.",
      'Привет! Я сделал страницу с заметками. Но смотри: текст прилип к самому краю жёлтого фона, а рамки нет. Не очень красиво, правда? Нажми «Превратить».',
      'Hi! I made a page of notes. But look: the text is stuck to the very edge of the yellow background, and there’s no frame. Not very pretty, right? Tap “Transform”.'),
    magic: L3("Ana, eslatmalar o'zgarib qoldi! Matn sariq fonning chetidan nariroqqa surildi, atrofida chegara paydo bo'ldi, eslatmalar ham bir-biridan ajralib turibdi. Inspektor esa bularning hammasini rangli qilib ko'rsatyapti.",
      'Вот! Текст отошёл от края, вокруг появилась рамка, а заметки разошлись. Инспектор показывает это цветом.',
      'There! The text moved away from the edge, a frame appeared around it, and the notes moved apart. The Inspector shows it with colors.'),
    magicP: L3("Kodga qarang: unga uchta yangi qoida qo'shilibdi. Matn atrofida ichki bo'shliqni padding ochgan, chegarani border chizgan. Eslatmalarni bir-biridan esa margin uzoqlashtirgan: u qutining o'zidan tashqarida ishlaydi. Shu uchalasini birga Box Model deyishadi, ya'ni quti modeli degani.",
      'Это сделали три свойства: padding, то есть внутренний отступ, border, то есть рамка, и margin, то есть внешний отступ. Вместе их называют Box Model, то есть модель коробки.',
      'Three properties did it: padding, meaning the inner space, border, meaning the frame, and margin, meaning the outer space. Together they’re called the Box Model, meaning the model of a box.'),
    done: L3("Sahifadagi har bir element aslida quti ekan, bugun ularni bezashni o'rganamiz. Kecha kichkina ukam mendan maslahat so'radi: «Eslatmalarim bir-biriga yopishib qoldi, qanday ajrataman?» Men o'ylab ham o'tirmay, padding o'ttiz piksel yozsang ajralib ketadi, deb javob berdim. Endi ichimda shubha bor: to'g'ri maslahat berdimmi? Siz bo'lganingizda ukamga nima derdingiz? Buni oxirida eslatmalarning o'zida sinab ko'ramiz.",
      'Сегодня ты научишься оформлять каждый элемент как коробку. Но сначала загадка. Вчера мой младший брат спросил, как раздвинуть заметки на его странице, а я, не подумав, ответил: «Напиши padding тридцать пикселей». Как думаешь, я посоветовал верно? Проверим это в конце урока.',
      'Today you’ll learn to style every element like a box. But first, a riddle. Yesterday my little brother asked how to move the notes apart on his page, and without thinking I said, “Write padding thirty pixels.” What do you think, was that the right advice? We’ll check it at the end of the lesson.'),
    ask: L3('«Aylantirish» tugmasini bosing', 'Нажми «Превратить»', 'Tap “Transform”'),
    askDone: L3("padding · border · margin", 'padding · border · margin', 'padding · border · margin')
  },
  s2: {
    eyebrow: L3("Ichki bo'shliq", 'Внутренний отступ', 'Inner space'),
    help: [
      L3("Yashil joy qayerda turibdi? Matn bilan qutining cheti o'rtasida. Kodda son kattalashsa, yashil qism ham shunga yarasha kengayadi.", 'Посмотри на зелёное: оно между текстом и краем коробки. Число растёт — растёт и зелёное.', 'Look at the green part: it’s between the text and the edge of the box. A bigger number makes the green bigger.'),
      L3("Bu yashil joyning nomi padding. U matnning atrofida, lekin qutining ichida turadi, shuning uchun sariq fon uni ham o'z rangiga bo'yaydi.", 'padding — это внутренний отступ: место вокруг текста внутри коробки. Фон закрашивает и его.', 'padding is the inner spacing: room around the text inside the box. The background covers it too.'),
      L3("Telefonni g'ilofga solsangiz, telefon bilan g'ilofning cheti o'rtasida ozgina joy qoladi. Matn bilan qutida ham shunday: matn telefon, quti g'ilof, o'rtadagi bo'sh joyni esa padding deymiz.", 'Когда кладёшь телефон в чехол, между телефоном и краем чехла есть место. padding — такое же место между текстом и краем.', 'When you put a phone in a case, there’s room between the phone and the case’s edge. padding is that room between the text and the edge.')
    ],
    say: L3("Tasavvur qiling: sahifadagi har bir element bitta quti. Ichida matn turadi, atrofida esa bo'sh joylar bor. Birinchisining nomi padding, ya'ni ichki bo'shliq degani. U matn bilan qutining cheti o'rtasida qoladigan joy. Inspektor uni yashil rangda ko'rsatadi. Hozircha u nol, shuning uchun matn chetga taqalib turibdi.",
      'Каждый элемент — как коробка: внутри текст, а вокруг — отступы. Первый из них — padding, то есть внутренний отступ: место между текстом и краем коробки. В Инспекторе он зелёный. Сейчас он равен нулю.',
      'Every element is like a box: text inside, and space around it. The first kind is padding, meaning the inner space: the room between the text and the edge of the box. In the Inspector it’s green. Right now it’s zero.'),
    sayPad: L3("Endi eslatmaga padding sakkiz piksel berdik. Ana, matn chetdan sal uzoqlashdi, sariq fon esa kattalashdi! Matn atrofidagi yashil qism o'sha sakkiz piksel bo'ladi.",
      'Заметке padding восемь пикселей. Смотри: текст отошёл от края, а жёлтый фон стал больше. Зелёная полоса — это те самые восемь пикселей.',
      'The note gets padding eight pixels. Look: the text moved away from the edge, and the yellow background got bigger. The green strip is those eight pixels.'),
    sayBig: L3("Endi sonni yigirma to'rt pikselga oshirdik. Ichki bo'shliq kattalashdi, eslatma ham semirib qoldi. Matn esa o'sha-o'sha, faqat uning atrofida joy ko'paydi.",
      'Теперь двадцать четыре пикселя. Внутренний отступ больше, и заметка стала толще. Текст тот же, просто вокруг него больше места.',
      'Now twenty-four pixels. The inner space is bigger, and the note got thicker. The text is the same, there’s just more room around it.'),
    done: L3("Demak, padding matnning atrofida, qutining ichida joy ochadi. Sariq fon esa bu joyga ham yoyiladi.",
      'Значит, padding даёт место вокруг текста, внутри коробки. Фон занимает и это место.',
      'So padding gives room around the text, inside the box. The background fills that room too.'),
    askStart: L3("Qarang: yashil — padding", 'Смотри: зелёное — padding', 'Watch: green is padding'),
    askPad: L3("Qarang: padding 8px", 'Смотри: padding 8px', 'Watch: padding 8px'),
    askBig: L3("Qarang: padding 24px", 'Смотри: padding 24px', 'Watch: padding 24px'),
    askDone: L3("padding — ichki bo'shliq", 'padding — внутренний отступ', 'padding is the inner space')
  },
  s3: {
    eyebrow: L3("Eslatma ichida", 'Отступ внутри', 'Space inside'),
    say: L3("Endi eslatmaning ichini siz kengaytiring: matn bilan sariq fonning cheti o'rtasida yigirma piksel joy bo'lsin. Buning uchun padding qiymatini yozing.",
      'Теперь твоя очередь. Пусть внутри заметки вокруг текста будет двадцать пикселей: впиши значение для padding.',
      'Now it’s your turn. Let there be twenty pixels around the text inside the note: type the value for padding.'),
    msgs: {
      empty: L3("Maydon hali bo'sh turibdi. Oldin son yozing, ketidan px qo'shing.", 'Впиши значение: число и px.', 'Type the value: a number and px.'),
      noUnit: L3("Eslatma o'zgarmadi: sonning yoniga px yozishni unutibsiz. Brauzer o'lchov birligi yo'q sonni tushunmaydi, shuning uchun qoidani o'tkazib yuboradi. Sonning yoniga px qo'shing.", 'Написано только число. Браузер его выбрасывает: добавь к числу px.', 'Only a number. The browser throws it away: add px to the number.'),
      bad: L3("Eslatma o'zgarmadi, chunki brauzer bunday yozuvni o'qiy olmadi. Son bilan px yonma-yon yoziladi, o'rtasida bo'sh joy bo'lmaydi.", 'Браузер не узнал это значение. Напиши число и px без пробела.', 'The browser didn’t recognize that value. Write a number and px with no space.'),
      other: L3("Ichki bo'shliq paydo bo'ldi, lekin o'lchami boshqa. Matn atrofida yigirma piksel joy bo'lishi kerak edi.", 'Это другой размер. Внутренний отступ должен быть двадцать пикселей.', 'That’s a different size. The inner space should be twenty pixels.')
    },
    hints: [
      L3("padding qiymati ikki bo'lakdan yasaladi: oldin son, keyin o'lchov birligi.", 'Значение — число и единица.', 'The value is a number and a unit.'),
      L3("Son yigirma bo'ladi, o'lchov birligi esa px.", 'Число двадцать, единица px.', 'The number is twenty, the unit is px.'),
      L3("Yigirma sonini yozing, yoniga px qo'shing-da, «Tekshirish»ni bosing.", 'Впиши число двадцать, допиши px и нажми «Проверить».', 'Type the number twenty, add px and tap Check.')
    ],
    ok: L3("Eslatma yengil tortdi: matn endi chetga taqalmaydi! Atrofida yigirma piksel joy bor, Inspektordagi yashil qism ham shuni ko'rsatib turibdi.", 'Огонь! Вокруг текста двадцать пикселей, и зелёная полоса в Инспекторе это показывает.', 'Awesome! Twenty pixels around the text, and the green strip in the Inspector shows it.'),
    ask: L3("Eslatma ichida 20px bo'shliq bo'lsin", 'Сделай внутренний отступ заметки 20px', 'Give the note 20px of inner space')
  },
  s4: {
    eyebrow: L3("Juftini toping", 'Найди пару', 'Find the pair'),
    say: L3("Bu yerda uchta eslatma turibdi, lekin qaysi biriga qancha padding berilgani yozilmagan. Ko'z bilan chamalab ko'ramizmi? Oldin qiymatni tanlang, keyin unga mos eslatmani toping.",
      'Теперь соедини значения padding с заметками. Нажми значение слева, а потом заметку с таким внутренним отступом справа.',
      'Now match the padding values with the notes. Tap a value on the left, then the note with that inner space on the right.'),
    why: {
      p4: L3("Hechqisi yo'q, to'rt piksel juda kichik-ku: bunday eslatmada matn chetga deyarli tegib turadi.", 'Четыре пикселя — совсем мало: текст почти касается края.', 'Four pixels is tiny: the text almost touches the edge.'),
      p16: L3("O'n olti piksel o'rtacha joy beradi, shuning uchun matn atrofida ozgina bo'sh joy qoladi. Shunday eslatmani qidiring.", 'Шестнадцать пикселей — средне: вокруг текста немного места.', 'Sixteen pixels is medium: a little room around the text.'),
      p32: L3("O'ttiz ikki hammasidan katta son, demak, bunday eslatma eng semiz chiqadi.", 'Тридцать два пикселя — больше всех: заметка самая толстая.', 'Thirty-two pixels is the biggest: the note is the thickest.')
    },
    pairOk: {
      p4: L3("Eng ingichkasi topildi!", 'Верно, это самая тонкая.', 'Right, that’s the thinnest.'),
      p16: L3("O'rtachasi esa shu ekan.", 'Верно, это средняя.', 'Right, that’s the medium one.'),
      p32: L3("Eng semizi bo'lsa, mana bu!", 'Верно, это самая толстая.', 'Right, that’s the thickest.')
    },
    pickFirst: L3("Oldin chapdan qiymatni tanlang.", 'Сначала выбери значение слева.', 'First pick a value on the left.'),
    hints: [
      L3("Son qancha katta bo'lsa, matn atrofidagi joy ham shuncha ko'p bo'ladi, to'g'rimi?", 'Чем больше число, тем больше места вокруг текста.', 'The bigger the number, the more room around the text.'),
      L3("Demak, to'rt piksel eng ingichka eslatmaga to'g'ri keladi, o'ttiz ikki eng semiziga, o'n olti esa o'rtachasiga.", 'Четыре пикселя — самая тонкая заметка, тридцать два — самая толстая, шестнадцать — посередине.', 'Four pixels is the thinnest note, thirty-two the thickest, sixteen in between.'),
      L3("Oldin yonib turgan qiymatni, keyin yonib turgan eslatmani bosing.", 'Нажми горящую пару.', 'Tap the glowing pair.')
    ],
    ok: L3("Hamma eslatma o'z qiymatini topdi, yaxshi chamalabsiz! Ichki bo'shliq qanchaligini endi ko'z bilan ilg'ay olasiz.", 'Отлично! Ты прикидываешь внутренний отступ на глаз.', 'Great! You can estimate inner space by eye.'),
    ask: L3("Qiymatni, keyin eslatmani bosing", 'Нажми значение, потом заметку', 'Tap a value, then a note'),
    askPlace: L3("Endi shunday eslatmani bosing", 'Теперь нажми такую заметку', 'Now tap that note')
  },
  s5: {
    eyebrow: L3("Chegara", 'Рамка', 'Border'),
    help: [
      L3("Kodda border qiymatiga qarang: unda uchta bo'lak turibdi. Qaysi bo'lak o'zgarsa, chegara qanday o'zgaradi? Kuzatib turing.", 'Посмотри на значение border в коде: в нём три части. Следи, как меняется рамка, когда меняется каждая.', 'Look at the border value in the code: it has three parts. Watch how the frame changes when each part changes.'),
      L3("Birinchi bo'lak chegaraning qalinligini, ikkinchisi chiziq turini, uchinchisi rangini aytadi. Chiziq turi solid, dashed yoki dotted bo'ladi. Agar turi yozilmasa, brauzer chegarani umuman chizmaydi.", 'border состоит из трёх частей: толщина, вид линии и цвет. Вид линии — solid, dashed или dotted. Без вида линии рамки нет.', 'border has three parts: thickness, line style and color. The line style is solid, dashed or dotted. Without a line style there’s no frame.'),
      L3("Chizg'ich bilan daftarga chiziq tortayotganda uch narsani tanlaysiz: qanchalik yo'g'on bo'lsin, yaxlitmi yoki uzuq-uzuq va qaysi rangda. border ham chegarani chizishdan oldin shu uchtasini so'raydi.", 'Когда выбираешь рамку для картины, ты говоришь три вещи: какой толщины, с каким узором и какого цвета. В CSS — те же три.', 'When you pick a frame for a picture, you say three things: how thick, what pattern and what color. CSS needs the same three.')
    ],
    say: L3("Endi qutiga chegara chizamiz. Buni border xususiyati qiladi. border so'zini tarjima qilsak, «chegara» chiqadi. Qiymati uchta bo'lakdan yasaladi: qalinlik, chiziq turi va rang. Ularni ketma-ket, o'rtasiga bo'sh joy qo'yib yozamiz.",
      'Теперь рамка, то есть border. Её значение из трёх частей: толщина, вид линии и цвет. Они пишутся подряд через пробел.',
      'Now the frame, that is border. Its value has three parts: thickness, line type and color. They’re written one after another with spaces.'),
    saySolid: L3("Mana, birinchisi: uch piksel, solid va black. Eslatma atrofida ingichka, yaxlit qora chegara chiqdi, xuddi qora qalamda chizilgandek.",
      'Три пикселя, solid, то есть сплошная линия, цвет black, то есть чёрный. Вокруг заметки появилась тонкая чёрная рамка.',
      'Three pixels, solid, meaning a solid line, color black. A thin black frame appeared around the note.'),
    sayDashed: L3("Endi olti piksel, dashed va orange yozdik. Chegara qalinlashdi, o'zi ham uzuq-uzuq chiziqchalarga bo'linib ketdi. Demak, dashed ana shunday chegara chizar ekan.",
      'Шесть пикселей, dashed, то есть чёрточки, цвет orange. Рамка стала толще и прерывистой.',
      'Six pixels, dashed, meaning dashes, color orange. The frame got thicker and broken into dashes.'),
    sayDotted: L3("dotted bo'lsa-chi? To'rt piksel va purple rang bilan chegara endi mayda nuqtalardan terilib chiqdi.",
      'А dotted — это точки. Четыре пикселя, точками, цвет purple.',
      'And dotted means dots. Four pixels, dotted, color purple.'),
    sayNoStyle: L3("Endi diqqat qiling: uch piksel va qizil rang yozdik, lekin chiziq turini yozmadik. Voy, chegara umuman g'oyib bo'ldi! Chunki chiziq turi bo'lmasa, brauzer qanaqa chiziq chizishni bilmaydi va chegarani chizmaydi.",
      'А теперь внимание: три пикселя, красный, но вида линии нет. Смотри, рамка совсем пропала! Без вида линии браузер рамку не рисует.',
      'Now watch closely: three pixels, red, but no line type. Look, the frame is gone! Without a line type the browser doesn’t draw the frame.'),
    done: L3("Demak, border uchun uchala bo'lak ham kerak: qalinlik, tur va rang. Eng muhimi chiziq turi: solid, dashed yoki dotted, usiz chegara umuman chiqmaydi-ku.",
      'Значит, для border нужны все три части: толщина, вид и цвет. Особенно вид: solid, dashed или dotted.',
      'So border needs all three parts: thickness, type and color. Especially the type: solid, dashed or dotted.'),
    askStart: L3("Qarang: qalinlik · tur · rang", 'Смотри: толщина · вид · цвет', 'Watch: thickness · type · color'),
    askSolid: L3("Qarang: solid — yaxlit chiziq", 'Смотри: solid — сплошная', 'Watch: solid is a solid line'),
    askDashed: L3("Qarang: dashed — chiziqchalar", 'Смотри: dashed — чёрточки', 'Watch: dashed is dashes'),
    askDotted: L3("Qarang: dotted — nuqtalar", 'Смотри: dotted — точки', 'Watch: dotted is dots'),
    askNoStyle: L3("Qarang: tur yo'q — chegara yo'q", 'Смотри: нет вида — нет рамки', 'Watch: no type, no frame'),
    askDone: L3("border: qalinlik tur rang", 'border: толщина вид цвет', 'border: thickness type color')
  },
  s6: {
    eyebrow: L3("Chiziqchali chegara", 'Рамка из чёрточек', 'Dashed border'),
    say: L3("Chegaramiz deyarli tayyor: qalinligi bilan rangi kodda bor, chiziq turi esa yo'q ekan. Uni siz tanlang: chegara chiziqcha-chiziqcha bo'lsin. Qaysi so'z shunday chiziq chizadi?",
      'Теперь твой ход. Толщина и цвет уже есть, не хватает вида линии. Пусть рамка будет из чёрточек.',
      'Now you do it. The thickness and color are there, the line type is missing. Make the frame out of dashes.'),
    msgs: {
      empty: L3("Bu yerga chiziq turini aytadigan bitta so'z kerak, maydon esa bo'sh qoldi.", 'Впиши вид линии.', 'Type the line type.'),
      solid: L3("solid yaxlit chiziq chizadi-ku. Bizga esa uzuq-uzuq chiziqchalar kerak edi.", 'Это сплошная линия. А нужны чёрточки.', 'That’s a solid line. We need dashes.'),
      dotted: L3("dotted bilan chegara nuqtalardan chiqdi. Nuqta emas, chiziqchalar kerak.", 'Это точки. А нужны чёрточки.', 'Those are dots. We need dashes.'),
      bad: L3("CSS bunday so'zni bilmaydi, shuning uchun chegara chizilmadi. Harflarini yana bir tekshirib ko'ring.", 'Браузер не узнал это слово и не нарисовал рамку. Проверь слово.', 'The browser didn’t recognize that word and didn’t draw the frame. Check the word.'),
      other: L3("Bu ham chiziq turi, lekin boshqasi. Bizga chiziqcha-chiziqcha chegara kerak.", 'Это другой вид. Нужны чёрточки.', 'That’s a different type. We need dashes.'),
      extra: L3("Qalinligi uch piksel va orange rangi kodda allaqachon turibdi. Siz faqat chiziq turini yozing, bitta so'z kifoya.", "Толщина 3px и цвет orange уже есть в коде. Впиши только вид линии — одно слово.", "The 3px thickness and the orange color are already in the code. Type only the line type: one word.")
    },
    hints: [
      L3("Chiziq turlari uchta edi: solid, dashed va dotted. Qaysi birida chegara chiziqchalardan chiqadi?", 'Виды линии: solid, dashed и dotted. Какой из них — чёрточки?', 'Line types: solid, dashed and dotted. Which one is dashes?'),
      L3("Chiziqchali chegarani dashed so'zi chizadi.", 'Чёрточки называются dashed.', 'Dashes are called dashed.'),
      L3("dashed deb yozing-da, «Tekshirish»ni bosing.", 'Впиши dashed и нажми «Проверить».', 'Type dashed and tap Check.')
    ],
    ok: L3("Mana shu-da! Chegara chiziqcha-chiziqcha bo'lib chiqdi, xuddi biz xohlagandek.", 'Молодец! Рамка из чёрточек.', 'Well done! The frame is made of dashes.'),
    ask: L3("Chegara chiziqchalardan bo'lsin", 'Сделай рамку из чёрточек', 'Make the border dashed')
  },
  s7: {
    eyebrow: L3("Qaysi kod?", 'Какой код?', 'Which code?'),
    say: L3("Qarshingizda tayyor chegarali quti turibdi, kodini esa yashirib qo'ydim. Chegarasiga diqqat bilan qarang-da, uni qaysi kod chizganini toping.",
      'Теперь проверь себя. Я покажу коробку с рамкой, а ты выбери, какой код её нарисовал.',
      'Now check yourself. I’ll show a box with a frame, and you pick which code drew it.'),
    ask: L3("Bu chegarani qaysi kod beradi?", 'Какой код даёт эту рамку?', 'Which code gives this frame?'),
    hint1: L3("Chegarani sinchiklab ko'ring: u yaxlitmi, chiziqchalardanmi yoki nuqtalardanmi?", 'Посмотри на рамку: сплошная, чёрточками или точками?', 'Look at the frame: solid, dashes or dots?'),
    hint2: L3("solid yaxlit chiziq chizadi, dashed chiziqchalar, dotted esa nuqtalar. Keyin qalinligi bilan rangini ham solishtirib ko'ring.", 'solid — сплошная, dashed — чёрточки, dotted — точки. Сравни ещё толщину и цвет.', 'solid is solid, dashed is dashes, dotted is dots. Compare the thickness and color too.'),
    rounds: [
      { want: 'border: 4px solid black;', opts: ['border: 4px dashed black;', 'border: 4px solid black;', 'border: 4px dotted black;'],
        why: L3("Chegara yaxlit va qop-qora chiqibdi: buni solid bilan black chizgan.", 'Рамка сплошная и чёрная: solid и black.', 'The frame is solid and black: solid and black.') },
      { want: 'border: 2px dashed orange;', opts: ['border: 2px dashed orange;', 'border: 10px dashed orange;', 'border: 2px solid orange;'],
        why: L3("Chiziqchalar ingichka ekan: bunisini ikki piksel bilan dashed chizgan.", 'Тонкие чёрточки: два пикселя и dashed.', 'Thin dashes: two pixels and dashed.') },
      { want: 'border: 6px dotted purple;', opts: ['border: 6px dotted green;', 'border: 6px solid purple;', 'border: 6px dotted purple;'],
        why: L3("Chegara binafsha nuqtalardan terilgan: buni dotted bilan purple chizgan.", 'Фиолетовые точки: dotted и purple.', 'Purple dots: dotted and purple.') }
    ],
    right: L3("To'ppa-to'g'ri!", 'Точно!', 'Exactly!'),
    ok: L3("Uchala chegarani ham ko'zingiz bilan ushladingiz! Endi chegarani ko'rishingiz bilan uning kodini ayta olasiz.", 'Всё верно! Ты читаешь рамки с одного взгляда.', 'All correct! You read frames at a glance.')
  },
  s8: {
    eyebrow: L3("Tashqi bo'shliq", 'Внешний отступ', 'Outer space'),
    help: [
      L3("Endi to'q sariq qismga qarang: u qutining tashqarisida, chegaradan keyin turibdi. Son kattalashgani sari qo'shni qutilar nariroq suriladi.", 'Посмотри на оранжевое: оно снаружи коробки, за рамкой. Число растёт — соседние коробки отодвигаются.', 'Look at the orange part: it’s outside the box, past the frame. A bigger number pushes the neighbor boxes away.'),
      L3("Bu to'q sariq joy margin deyiladi. U qutidan tashqaridagi bo'sh joy, shuning uchun qo'shnilarni nariga itaradi, sariq fon esa unga o'tmaydi.", 'margin — это внешний отступ: место снаружи коробки. Он отодвигает соседей, а фон на него не заходит.', 'margin is the outer spacing: room outside the box. It pushes the neighbors away, and the background doesn’t cover it.'),
      L3("Sinfdagi partalar esingizdami? Ularning o'rtasida yo'lak bor, shuning uchun partalar bir-biriga tegmaydi. margin ham qutilar o'rtasida xuddi shunday yo'lak qoldiradi.", 'Вспомни проход между партами: парты не касаются друг друга. margin делает такой же проход между коробками.', 'Think of the aisle between school desks: the desks don’t touch. margin makes that kind of aisle between boxes.')
    ],
    say: L3("Eslatmalarni bir-biridan ajratishga o'tamiz. Buni uchinchi xususiyat qiladi: margin, ya'ni tashqi bo'shliq degani. U qutining tashqarisida, chegaradan keyin turadi va qo'shni qutilarni nariga suradi. Inspektor uni to'q sariq rangda ko'rsatadi. Hozir turgan ozgina masofa ham margin: brauzerning o'zi har bir abzasga shunday margin berib qo'ygan.",
      'Теперь третье: margin, то есть внешний отступ. Он снаружи коробки, за рамкой, и отодвигает соседей. В Инспекторе он оранжевый. Смотри, браузер сам даёт каждому абзацу небольшой margin.',
      'Now the third one: margin, meaning the outer space. It’s outside the box, beyond the frame, and pushes the neighbours away. In the Inspector it’s orange. Look, the browser gives every paragraph a little margin by itself.'),
    sayZero: L3("Endi margin nol piksel bo'ldi. Eslatmalar bir-biriga yopishib qoldi, o'rtasida hech qanday joy qolmadi.",
      'margin ноль пикселей. Смотри: заметки слиплись, между ними совсем нет места.',
      'margin zero pixels. Look: the notes are stuck together, there’s no room between them.'),
    sayBig: L3("Keyin margin o'ttiz piksel qildik. Ana, eslatmalar bir-biridan ham, sahifaning chetidan ham uzoqlashdi! Lekin sariq fon kattalashmadi, chunki margin fondan tashqarida turadi va u shaffof bo'ladi.",
      'Теперь тридцать пикселей. Заметки разошлись и отодвинулись от края. Но жёлтый фон не вырос: margin снаружи фона, он прозрачный.',
      'Now thirty pixels. The notes moved apart and away from the edge. But the yellow background didn’t grow: margin is outside the background, it’s transparent.'),
    done: L3("Demak, padding qutining ichida bo'ladi va fon uni ham bo'yaydi. margin esa tashqarida, fonsiz turadi va qo'shnilarni nariga suradi.",
      'Значит, padding — внутри, вместе с фоном. А margin — снаружи, без фона, он отодвигает соседей.',
      'So padding is inside, together with the background. And margin is outside, without the background, and pushes the neighbours away.'),
    askStart: L3("Qarang: to'q sariq — margin", 'Смотри: оранжевое — margin', 'Watch: orange is margin'),
    askZero: L3("Qarang: margin 0px", 'Смотри: margin 0px', 'Watch: margin 0px'),
    askBig: L3("Qarang: margin 30px", 'Смотри: margin 30px', 'Watch: margin 30px'),
    askDone: L3("margin — tashqi bo'shliq", 'margin — внешний отступ', 'margin is the outer space')
  },
  s9: {
    eyebrow: L3("Eslatmalar orasi", 'Между заметками', 'Between the notes'),
    say: L3("Endi eslatmalarni bir-biridan o'zingiz uzoqlashtirasiz. Kodda margin bor, faqat qiymati yozilmagan. Qiymatini o'ttiz piksel qilib yozing-da, eslatmalar qanday ajralishini kuzating.",
      'Теперь ты. Пусть между заметками будет тридцать пикселей: впиши значение для margin.',
      'Your turn. Let there be thirty pixels between the notes: type the value for margin.'),
    msgs: {
      empty: L3("Qiymat hali yozilmagan-ku. Bu yerga ham son bilan px yozing.", 'Впиши значение: число и px.', 'Type the value: a number and px.'),
      noUnit: L3("Faqat son yozilibdi, o'lchov birligi tushib qolgan. Birligi yo'q qiymatni brauzer o'tkazib yuboradi, shuning uchun son yoniga px qo'shing.", 'Написано только число. Добавь к числу px.', 'Only a number. Add px to the number.'),
      bad: L3("Eslatmalar joyidan qimirlamadi: bunday qiymat brauzerga notanish. Sonni yozing, yoniga esa bo'sh joysiz px qo'shing.", 'Браузер не узнал это значение. Напиши число и px без пробела.', 'The browser didn’t recognize that value. Write a number and px with no space.'),
      other: L3("Eslatmalar uzoqlashdi, lekin masofa boshqacha chiqdi. Ular o'rtasida aynan o'ttiz piksel bo'lishi kerak.", 'Это другое расстояние. Между заметками должно быть тридцать пикселей.', 'That’s a different distance. There should be thirty pixels between the notes.')
    },
    hints: [
      L3("Qiymat yana o'sha ikki bo'lakdan yasaladi: son va px.", 'Значение — число и px.', 'The value is a number and px.'),
      L3("Son o'ttiz bo'ladi, o'lchov birligi esa px.", 'Число тридцать, единица px.', 'The number is thirty, the unit is px.'),
      L3("O'ttiz sonini yozing, unga px qo'shing-da, «Tekshirish»ni bosing.", 'Впиши число тридцать, допиши px и нажми «Проверить».', 'Type the number thirty, add px and tap Check.')
    ],
    ok: L3("Qoyil! Eslatmalar o'rtasida o'ttiz piksel joy paydo bo'ldi, Inspektor uni to'q sariq qilib ko'rsatyapti.", 'Отлично! Между заметками тридцать пикселей, в Инспекторе — оранжевая полоса.', 'Great! Thirty pixels between the notes, an orange strip in the Inspector.'),
    ask: L3("Eslatmalar o'rtasida 30px bo'lsin", 'Сделай 30px между заметками', 'Put 30px between the notes')
  },
  s10: {
    eyebrow: L3("Ichkarimi, tashqarimi?", 'Внутри или снаружи?', 'Inside or outside?'),
    say: L3("Endi Inspektorni o'chirib qo'ydim, kodda esa xususiyatning nomini yashirdim. Sahifaga qarab toping-chi: eslatmalarga padding berilganmi yoki margin?",
      'Теперь проверь себя. В коде имя свойства спрятано. Посмотри на страницу и реши: это padding или margin?',
      'Now check yourself. The property name is hidden in the code. Look at the page and decide: is it padding or margin?'),
    ask: L3("Qaysi biri: padding yoki margin?", 'Это padding или margin?', 'Is it padding or margin?'),
    hint1: L3("Sariq eslatmaning ichiga qarang: matn bilan sariq chet o'rtasida joy bormi? Yoki eslatmalarning o'zi bir-biridan uzoqlashganmi?", "Посмотри внутрь жёлтой заметки: есть место между текстом и краем жёлтого? Или раздвинулись сами заметки?", "Look inside the yellow note: is there room between the text and the yellow edge? Or did the notes themselves move apart?"),
    hint2: L3("Matn sariq chetdan uzoqda tursa, bu padding bo'ladi. Matn chetga yopishib turgan-u, eslatmalar o'rtasida joy bo'lsa, bu margin.", "Текст далеко от края жёлтого — это padding. Текст у самого края, а между заметками промежуток — это margin.", "If the text is far from the yellow edge, it’s padding. If the text is at the edge and there’s a gap between the notes, it’s margin."),
    items: [
      { code: '20px', right: 'pad', why: L3("Sariq fon kattalashib, matn chetdan uzoqlashibdi, demak, bu padding ishi.", 'Жёлтый фон вырос, текст отошёл от края: это padding.', 'The yellow background grew, the text moved from the edge: it’s padding.') },
      { code: '30px', right: 'mar', why: L3("Fon o'sha-o'sha qolibdi, eslatmalarning o'zi esa bir-biridan uzoqlashibdi. Buni margin qilgan.", 'Фон не изменился, а заметки разошлись: это margin.', 'The background didn’t change, but the notes moved apart: it’s margin.') },
      { code: '32px', right: 'pad', why: L3("Eslatmalar semirib ketibdi-yu, oralig'i odatdagidek qolibdi. Eslatmani ichkaridan padding semirtiradi.", 'Заметки очень толстые, а расстояние обычное: это padding.', 'The notes are very thick, and the gap is normal: it’s padding.') },
      { code: '4px', right: 'mar', why: L3("Eslatmalar o'rtasida deyarli joy yo'q, sariq fon esa o'zgarmagan, demak, margin juda kichkina.", 'Заметки почти слиплись, а текст касается края: это маленький margin.', 'The notes almost touch, and the text touches the edge: it’s a small margin.') }
    ],
    right: L3("Topdingiz!", 'Точно!', 'Exactly!'),
    ok: L3("Padding bilan margin endi sizga tanish: to'rttala sahifada ham to'g'ri topdingiz!", 'Всё верно! Ты не путаешь padding и margin.', 'All correct! You don’t mix up padding and margin.')
  },
  s11: {
    eyebrow: L3("Haqiqiy kenglik", 'Настоящая ширина', 'The real width'),
    help: [
      L3("Inspektordagi kenglik soniga qarang: padding bilan chegara qo'shilganda u qanday o'zgaryapti? Oxirida esa yana ikki yuzga qaytib keladi.", 'Смотри на число ширины в Инспекторе: как оно меняется, когда добавляются padding и рамка? В конце оно снова двести.', 'Watch the width number in the Inspector: how does it change when padding and a frame are added? At the end it’s two hundred again.'),
      L3("Sabab shunda: odatda padding bilan chegara width qiymatiga qo'shilib ketadi, shuning uchun quti kattalashadi. Lekin box-sizing border-box yozsak, width butun qutining o'lchami bo'lib qoladi.", 'Обычно padding и рамка прибавляются к width, и коробка становится больше. А с box-sizing border-box width — это вся коробка целиком.', 'Normally padding and the frame are added to width, so the box gets bigger. With box-sizing border-box, width is the whole box.'),
      L3("Karton qutining ustiga «eni yigirma santimetr» deb yozilgan bo'lsa, devorlarining qalinligi ham shu yigirma santimetrga kiradi. border-box ham xuddi shunday: width butun qutining o'lchamini bildiradi, padding bilan chegara esa shu o'lcham ichiga sig'adi.", 'Если на картонной коробке написано «ширина двадцать сантиметров», толщина стенок входит в эти двадцать. border-box так же: width — это вся коробка, а padding и рамка помещаются внутрь.', 'If a cardboard box says “twenty centimeters wide”, the thickness of its walls is part of those twenty. border-box works the same way: width is the whole box, and the padding and the frame fit inside it.')
    ],
    say: L3("Endi quti kengligining sirini ochamiz. Eslatmaga width ikki yuz piksel berdik. Inspektorga qarang: hozircha uning eni ikki yuz piksel, xuddi kodda yozilgandek.",
      'А теперь один секрет. Мы дали заметке width двести пикселей. Посмотри на Инспектор: пока ровно двести.',
      'Now a secret. We gave the note width two hundred pixels. Look at the Inspector: so far exactly two hundred.'),
    sayPad: L3("Endi padding yigirma piksel qo'shdik. Eslatma kengayib, ikki yuz qirq piksel bo'lib qoldi, chunki ichki bo'shliq chapdan ham, o'ngdan ham qo'shildi: yigirma va yana yigirma.",
      'Добавим padding двадцать пикселей. Смотри: заметка стала шире, уже двести сорок! Ведь отступ добавился и слева, и справа.',
      'Let’s add padding twenty pixels. Look: the note got wider, now two hundred forty! Because the inner space was added on the left and on the right.'),
    sayBorder: L3("Keyin besh piksellik chegara chizdik, u ham ikki tomonda turadi. Ana, endi ikki yuz ellik! width qiymatida ikki yuz deb yozilgan bo'lsa ham, quti undan kattaroq chiqyapti.",
      'Рамка — ещё пять пикселей, тоже с двух сторон. Теперь двести пятьдесят. Хотя в width написано двести, коробка больше.',
      'The frame adds five pixels, also on both sides. Now two hundred fifty. Even though width says two hundred, the box is bigger.'),
    sayBox: L3("Buni box-sizing border-box tuzatadi. U brauzerga «width butun qutining eni bo'lsin, chegarasi bilan birga», deb aytadi. Eslatma yana ikki yuz piksel bo'lib qoldi, ichkaridagi joy esa o'zi torayib, padding bilan chegaraga o'rin berdi.",
      'Это исправляет box-sizing border-box. Он говорит браузеру: width — для всей коробки, вместе с рамкой. Смотри, снова ровно двести! А место внутри само стало уже.',
      'box-sizing border-box fixes it. It tells the browser: width is for the whole box, frame included. Look, exactly two hundred again! And the room inside got narrower by itself.'),
    done: L3("Demak, odatda padding bilan chegara width qiymatiga qo'shiladi. border-box yozsak, quti width qiymatida qancha yozilgan bo'lsa, shuncha keng bo'lib qoladi.",
      'Значит, обычно padding и рамка прибавляются к width. А с border-box коробка остаётся той ширины, что написана в width.',
      'So normally padding and the frame are added to width. With border-box the box stays the width written in width.'),
    askStart: L3("Qarang: width 200px", 'Смотри: width 200px', 'Watch: width 200px'),
    askPad: L3("Qarang: padding bilan 240", 'Смотри: с padding — 240', 'Watch: with padding, 240'),
    askBorder: L3("Qarang: chegara bilan 250", 'Смотри: с рамкой — 250', 'Watch: with the border, 250'),
    askBox: L3("Qarang: border-box — yana 200", 'Смотри: border-box — снова 200', 'Watch: border-box — 200 again'),
    askDone: L3("border-box: width — butun quti", 'border-box: width — вся коробка', 'border-box: width is the whole box')
  },
  s12: {
    eyebrow: L3("Aniq 200", 'Ровно 200', 'Exactly 200'),
    say: L3("Eslatmada width ikki yuz, padding esa yigirma piksel. Lekin Inspektor ikki yuz qirq ko'rsatyapti-ku! Eslatmani yana ikki yuzga qaytaring: box-sizing uchun to'g'ri so'zni toping.",
      'Теперь ты. У заметки width двести и padding двадцать, а Инспектор показывает двести сорок. Пусть заметка будет ровно двести: впиши значение для box-sizing.',
      'Your turn. The note has width two hundred and padding twenty, and the Inspector shows two hundred forty. Make the note exactly two hundred: type the value for box-sizing.'),
    msgs: {
      empty: L3("Hali hech narsa yozmadingiz. box-sizing qiymati ikki so'zdan yasaladi, ular chiziqcha bilan ulanadi.", 'Впиши значение: два слова через чёрточку.', 'Type the value: two words joined by a dash.'),
      content: L3("content-box odatiy holatning o'zi-ku: bunda padding baribir kenglikka qo'shiladi. Bizga boshqa qiymat kerak.", 'content-box — обычный режим: padding прибавляется к ширине. Нужно другое значение.', 'content-box is the normal mode: padding is added to the width. We need the other value.'),
      bad: L3("Bu qiymat box-sizing uchun yaramaydi. Ikkala so'zni bir-biriga chiziqcha bilan ulang, o'rtasida bo'sh joy qoldirmang.", 'Браузер не узнал это значение. Два слова пишутся через чёрточку, без пробелов.', 'The browser didn’t recognize that value. The two words are joined by a dash, with no spaces.')
    },
    hints: [
      L3("Qiymat butun quti haqida bo'ladi, chegarasi bilan birga. Chegara inglizchada qanday edi?", 'Значение — про всю коробку, вместе с рамкой.', 'The value is about the whole box, frame included.'),
      L3("Ikki so'z kerak: oldin border, keyin box, o'rtasida chiziqcha turadi.", 'Два слова: border и box, между ними чёрточка.', 'Two words: border and box, with a dash between them.'),
      L3("border-box deb yozing-da, «Tekshirish»ni bosing.", 'Впиши border-box и нажми «Проверить».', 'Type border-box and tap Check.')
    ],
    ok: L3("Mana bu boshqa gap! Eslatma yana ikki yuz piksel bo'ldi, padding esa ichkariga sig'ib ketdi.", 'Огонь! Заметка ровно двести пикселей, а padding поместился внутри.', 'Awesome! The note is exactly two hundred pixels, and the padding fit inside.'),
    ask: L3("Eslatma aniq 200px bo'lsin", 'Сделай заметку ровно 200px', 'Make the note exactly 200px')
  },
  s13: {
    eyebrow: L3('Xatoni toping', 'Найди ошибку', 'Find the bug'),
    say: L3("Eslatmalarimni bezab bo'ldim, lekin sahifaga qarang: bezaklardan biri ko'rinmayapti! Uchala qoidaning qaysi biri o'z ishini qilmayotganini toping-da, o'sha qatorni bosing.",
      'Теперь проверь себя. В коде три правила, но одно не работает. Посмотри на страницу и нажми сломанное правило.',
      'Now check yourself. There are three rules in the code, but one doesn’t work. Look at the page and tap the broken rule.'),
    say2: L3("Birinchi buzuq qoida topildi, ammo eslatmalarning yana bir joyi chatoq. Bu safar qaysi qoida ishlamayapti ekan?", 'Класс, первая найдена! Теперь сломалось другое. Какое правило?', 'Great, the first one is found! Now something else broke. Which rule?'),
    ask: L3('Ishlamayotgan qoidani bosing', 'Нажми правило, которое не работает', 'Tap the rule that doesn’t work'),
    fine: L3("Yo'q, bu qoida ishlayapti, sahifada uning izi ko'rinib turibdi. Kodda yozilgan qaysi narsa sahifada yo'q ekan?", 'Это правило работает: на странице видно, что оно сделало. Что не так, как в коде?', 'This rule works: you can see what it did on the page. What doesn’t match the code?'),
    found: {
      unit: L3("Ha, shu! Yigirma sonining yonida px yo'q edi, shuning uchun brauzer bu qoidani o'tkazib yuborgan.", 'Есть! После двадцати не было px.', 'Found it! There was no px after twenty.'),
      style: L3("Ushladingiz! Chegarada chiziq turi yo'q edi, shuning uchun brauzer uni chizmagan.", 'Есть! У рамки не было вида линии, поэтому её не видно.', 'Found it! The frame had no line type, so it wasn’t visible.')
    },
    hint1: L3("Kodda yozilgan qaysi narsa eslatmalarda ko'rinmayapti? Sahifaga qarang.", 'Посмотри на страницу: что не так, как в коде?', 'Look at the page: what doesn’t match the code?'),
    hint2: {
      unit: L3("Eslatmalarning ichida bo'shliq bormi o'zi? padding qiymatini bir tekshirib ko'ring.", 'Есть ли отступ внутри заметок? Проверь значение padding.', 'Is there space inside the notes? Check the padding value.'),
      style: L3("Kodda eslatmalarga chegara yozilgan, lekin sahifada u yo'q. Chegaraning qaysi bo'lagi tushib qolgan?", 'В коде у заметок есть рамка, а на странице её нет. Чего не хватает?', 'The code gives the notes a frame, but the page has none. What’s missing?')
    },
    hint3: {
      unit: L3("Buzilgan joy birinchi qoidada, unda px yo'q. O'sha qatorni bosing.", 'Ошибка в первом правиле: нет px. Нажми эту строку.', 'The bug is in the first rule: no px. Tap that line.'),
      style: L3("Bu safar ikkinchi qoida buzilgan, unda chiziq turi yo'q. O'sha qatorni bosing.", 'Ошибка во втором правиле: нет вида линии. Нажми эту строку.', 'The bug is in the second rule: no line type. Tap that line.')
    },
    ok: L3("Eslatmalarim qaytib o'z qiyofasini oldi: ichida bo'shliq ham, atrofida chegara ham bor! Ikkala buzuq qoidani topdingiz, endi kodni tekshirishda menga yordamchi bo'lasiz.", 'Супер! Обе найдены. Ты проверяешь коробки как настоящий дизайнер.', 'Super! Both found. You check boxes like a real designer.')
  },
  w1: {
    eyebrow: L3("Qoidani o'zingiz yozing", 'Напиши правило целиком', 'Write the rule yourself'),
    say: L3("Bu safar men faqat bo'sh qator qoldirdim: qoidani boshidan oxirigacha o'zingiz yozasiz. Sarlavham atrofida chegara bo'lsin: qalinligi ikki piksel, yaxlit va qora. Selektor esa h1 bo'ladi.",
      'Теперь напиши правило целиком. Пусть вокруг заголовка будет рамка: два пикселя, сплошная, чёрная. Селектор — h1.',
      'Now write the whole rule yourself. Put a frame around the heading: two pixels, solid, black. The selector is h1.'),
    msgs: {
      empty: L3("Qator hali bo'sh turibdi. Oldin selektorni yozing, keyin jingalak qavslar ichiga xususiyat bilan qiymatni qo'shing.", 'Напиши правило: сначала селектор, потом в фигурных скобках свойство и значение.', 'Write the rule: first the selector, then the property and value inside curly braces.'),
      braces: L3("Qoidada jingalak qavslar yo'q ekan. Unga ikkalasi ham kerak: ochuvchisi ham, yopuvchisi ham.", 'Правилу нужны фигурные скобки: открывающая и закрывающая.', 'The rule needs curly braces: an opening one and a closing one.'),
      colon: L3("Xususiyat bilan qiymat o'rtasida ikki nuqta tushib qolibdi.", 'Между свойством и значением нет двоеточия.', 'There’s no colon between the property and the value.'),
      sel: L3("Bu qoida sarlavhani tanlamayapti. Sarlavha uchun h1 selektori kerak.", 'Для заголовка нужен селектор h1.', 'The heading needs the h1 selector.'),
      prop: L3("Bu xususiyat chegara chizmaydi. Chegarani faqat border chiza oladi.", 'Рамку задаёт свойство border.', 'The border property sets the frame.'),
      bad: L3("Brauzer border qiymatini tushunmadi. Uchala bo'lakni bo'sh joy bilan ajratib yozing: qalinlik, tur va rang.", 'Браузер не узнал это значение. Напиши три части через пробел: толщина, вид и цвет.', 'The browser didn’t recognize that value. Write three parts with spaces: thickness, type and color.'),
      noStyle: L3("Chiziq turi yozilmabdi, shuning uchun chegara ko'rinmayapti. Qiymatga solid so'zini qo'shing.", 'Нет вида линии, поэтому рамки не видно. Добавь слово solid.', 'There’s no line type, so the frame isn’t visible. Add the word solid.'),
      other: L3("Chegara chiqdi-ku, lekin biz o'ylagandek emas. Bizga ikki piksel, solid va black kerak edi.", 'Рамка есть, но другая. Нужно: два пикселя, solid и black.', 'There’s a frame, but a different one. We need two pixels, solid and black.')
    },
    hints: [
      L3("Sarlavhani qaysi selektor tanlaydi-yu, chegarani qaysi xususiyat chizadi?", 'Какой селектор выбирает заголовок? Какое свойство даёт рамку?', 'Which selector picks the heading? Which property gives a frame?'),
      L3("Selektor h1 bo'ladi, xususiyat border, qiymati esa uch bo'lakdan: ikki piksel, solid va black.", 'Селектор h1, свойство border, значение из трёх частей: два пикселя, solid, black.', 'Selector h1, property border, a value of three parts: two pixels, solid, black.'),
      L3("Kod ostida tayyor namuna chiqdi. Uni harfma-harf qatorga ko'chiring-da, «Tekshirish»ni bosing.", "Образец появился под кодом. Перепиши его в поле и нажми «Проверить».", "An example appeared under the code. Copy it into the field and tap Check.")
    ],
    ok: L3("Sarlavham endi qop-qora chegara ichida turibdi! Selektorni ham, jingalak qavslarni ham, qiymatni ham o'zingiz yozdingiz.", 'Отлично! Заголовок в рамке. Правило написано тобой целиком.', 'Great! The heading has a frame. You wrote the whole rule yourself.'),
    ask: L3("Sarlavhaga 2px solid black chegara bering", 'Дай заголовку рамку 2px solid black', 'Give the heading a 2px solid black border')
  },
  s14: {
    eyebrow: L3("O'z eslatmangiz", 'Своя заметка', 'Your own note'),
    say: L3("Endi eslatmani o'zingiz bezaysiz. Ichki bo'shliq, chegara va tashqi bo'shliqqa xohlagan qiymatingizni yozing, hammasi yoqqanda «Tayyor»ni bosing.",
      'Теперь укрась свою заметку. Впиши любые значения для внутреннего отступа, рамки и внешнего отступа. Потом нажми «Готово».',
      'Now decorate your own note. Type any values for the inner space, the frame and the outer space. Then tap “Done”.'),
    msgs: {
      bad: L3("Bu qiymat tushunarsiz chiqdi: \u2063{w}\u2064. Son yozing-da, yoniga bo'sh joysiz px qo'shing.", 'Браузер не узнал такое значение: \u2063{w}\u2064. Напиши число и px без пробела.', 'The browser didn’t recognize this value: \u2063{w}\u2064. Write a number and px with no space.'),
      badB: L3("Bunday chegarani brauzer chiza olmaydi. Uchala bo'lakni yozing: qalinlik, tur va rang.", 'Браузер не узнал рамку. Напиши три части: толщина, вид и цвет.', 'The browser didn’t recognize the frame. Write three parts: thickness, type and color.'),
      noStyle: L3("Chegarangizda chiziq turi yo'q ekan. solid, dashed yoki dotted so'zlaridan birini qo'shing.", 'У рамки нет вида линии: добавь solid, dashed или dotted.', 'The frame has no line type: add solid, dashed or dotted.')
    },
    hints: [
      L3("Har bir maydonga bittadan qiymat yozing.", 'В каждое поле — одно значение.', 'One value in each field.'),
      L3("padding bilan margin uchun son va px yetadi, chegaraga esa qalinlik, tur va rang kerak bo'ladi.", 'Для padding и margin — число и px, а для рамки — толщина, вид и цвет.', 'For padding and margin, a number and px; for the frame, thickness, type and color.'),
      L3("Masalan, padding o'n olti piksel, chegara uch piksel dashed purple, margin yigirma piksel bo'lsin. Keyin «Tayyor»ni bosing.", 'Например: padding шестнадцать пикселей, рамка три пикселя dashed purple, margin двадцать пикселей. Потом нажми «Готово».', 'For example: padding sixteen pixels, a frame of three pixels dashed purple, margin twenty pixels. Then tap “Done”.')
    ],
    ok: L3("Ana, eslatma siz tanlagan bezakni kiyib oldi, qanday chiroyli chiqdi!", 'Ого, как красиво! Это твоя заметка.', 'Wow, how pretty! This is your note.'),
    ask: L3("Uchta qiymatni yozing, «Tayyor»ni bosing", 'Впиши три значения и нажми «Готово»', 'Type three values, tap “Done”')
  },
  q1: {
    eyebrow: L3("To'g'rimi?", 'Верно или нет?', 'True or false?'),
    say: L3("Men qutilar haqida to'rtta gap tayyorladim, lekin hammasi ham rost emas: ba'zisiga tuzoq yashirganman. Har birini o'qing-da, tanlang.", 'Теперь быстрая проверка. Я говорю фразу, а ты выбери: верно или неверно.', 'Now a quick check. I say a sentence, and you choose: true or false.'),
    ask: L3("To'g'rimi yoki noto'g'rimi?", 'Верно или неверно?', 'True or false?'),
    card: L3("Fikr", 'Фраза', 'Statement'),
    yes: L3("To'g'ri", 'Верно', 'True'),
    no: L3("Noto'g'ri", 'Неверно', 'False'),
    right: L3('Barakalla!', 'Точно!', 'Exactly!'),
    hint1: L3("Bu fikr qaysi xususiyat haqida ekan: padding, margin, border yoki box-sizing?", 'О каком свойстве фраза: padding, margin, border или box-sizing?', 'Which property is the sentence about: padding, margin, border or box-sizing?'),
    hint2: L3("Eslab ko'ring: padding ichkarida turadi, shuning uchun fon uni ham bo'yaydi. margin esa tashqarida. Chiziq turi yozilmasa, border chizilmaydi. border-box esa qutining enini o'zgartirmaydi.", 'Вспомни: padding — внутри и с фоном, margin — снаружи, у border нужен вид линии, а border-box держит ширину.', 'Remember: padding is inside with the background, margin is outside, border needs a line type, and border-box keeps the width.'),
    items: [
      { t: L3("padding matn bilan chegara o'rtasida ichki bo'shliq qoldiradi.", 'padding — внутренний отступ между текстом и рамкой.', 'padding is the inner space between the text and the frame.'), right: true,
        why: L3("padding haqiqatan ham ichkarida, chegaraning ichida turadi.", 'Верно: padding внутри, внутри рамки.', 'Right: padding is inside, within the frame.') },
      { t: L3("margin eslatmaning sariq fonini kattalashtiradi.", 'margin делает жёлтый фон заметки больше.', 'margin makes the note’s yellow background bigger.'), right: false,
        why: L3("Aslida margin tashqarida turadi va shaffof bo'ladi: fon kattalashmaydi, faqat qo'shnilar nariga suriladi.", 'На самом деле margin снаружи и прозрачный: фон не растёт, а соседи отодвигаются.', 'Actually margin is outside and transparent: the background doesn’t grow, the neighbours move away.') },
      { t: L3("Bu qoida qizil chegara chizadi.", 'Это правило рисует красную рамку.', 'This rule draws a red frame.'), right: false, code: 'brd',
        why: L3("Bu qoidada chiziq turi yo'q-ku, shuning uchun chegara umuman chizilmaydi.", 'На самом деле нет вида линии, поэтому рамка не рисуется.', 'Actually there’s no line type, so the frame isn’t drawn.') },
      { t: L3("border-box bilan width ikki yuz piksel bo'lsa, padding qo'shsak ham quti ikki yuz pikselligicha qoladi.", 'С border-box при width двести пикселей коробка остаётся двести пикселей, даже если добавить padding.', 'With border-box and width two hundred pixels, the box stays two hundred pixels even with padding added.'), right: true,
        why: L3("border-box bo'lsa, padding bilan chegara qutining eni ichiga sig'adi, eni esa o'zgarmaydi.", 'Верно: border-box включает padding и рамку в ширину.', 'Right: border-box puts the padding and the frame inside the width.') }
    ],
    ok: L3("To'rttala gapni ham aniq ajratdingiz! Box Model endi sizga yaxshi tanish.", 'Всё верно! Ты отлично разбираешься в Box Model.', 'All correct! You know the Box Model really well.')
  },
  s15: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { text: L3("Ukamga bergan maslahatimni eslatmalarimda sinab ko'rdim: padding o'ttiz piksel. Eslatmalar semirib ketdi-yu, oralig'i o'sha-o'sha qoldi. Maslahatim ish bermadi! padding joyni qutining ichida beradi: eslatma kattalashgani uchun pastdagisi biroz suriladi, lekin ularning orasiga bo'sh joy qo'shilmaydi.",
        'Проверяю совет, который я дал брату: padding тридцать пикселей. Смотри: заметки стали толще, а расстояние между ними не изменилось. Мой совет не сработал! padding даёт место внутри коробки: заметка выросла, поэтому нижняя чуть сдвинулась, но промежутка между ними не прибавилось.',
        'I’m testing the advice I gave my brother: padding thirty pixels. Look: the notes got thicker, but the gap between them didn’t change. My advice didn’t work! padding gives room inside the box: the note grew, so the one below moved down a bit, but the gap between them didn’t get any bigger.'), k: 'riddle' },
      { text: L3("Ukamga to'g'ri maslahat shu: eslatmalarni margin ajratadi. Mana, margin o'ttiz piksel, endi eslatmalar bir-biridan ancha uzoqda turibdi!",
        'Брату нужно было сказать: заметки раздвигает margin. Вот margin тридцать пикселей: теперь они далеко друг от друга.',
        'I should have told my brother: margin moves the notes apart. Here’s margin thirty pixels: now they’re far apart.'), k: 'riddle2' },
      { text: L3("Mana, siz bezagan eslatma: padding ham, chegara ham, margin ham sizning tanlovingiz.", 'Смотри, вот заметка, которую ты украсил: padding, рамка и margin — твой выбор!', 'Look, here’s the note you decorated: the padding, the frame and the margin are all your choice!'), k: 'own' },
      { text: L3("Endi eslatmalarimning tuzilishini sanab chiqaman. Eng ichkarida padding turadi: u matn atrofida joy ochadi va fon uni ham bo'yaydi.", 'Пересчитаю, из чего состоят мои заметки. Ближе всего к тексту — padding: он даёт место вокруг текста, и фон закрашивает его тоже.', 'Let me count what my notes are made of. Closest to the text is padding: it makes room around the text, and the background covers it too.'), k: 'pad' },
      { text: L3("Eng tashqarida margin bor: u qo'shni qutilarni nariga suradi, o'zi esa fonsiz, shaffof turadi.", 'Снаружи — margin: он отодвигает соседей, а сам прозрачный, без фона.', 'On the outside is margin: it pushes the neighbors away and is transparent itself, with no background.'), k: 'mar' },
      { text: L3("Ularning o'rtasida chegara turadi. Uni border chizadi, buning uchun qalinlik, chiziq turi va rang kerak.", 'Между ними — рамка. Её рисует border, ей нужны толщина, вид линии и цвет.', 'Between them is the frame. border draws it, and it needs a thickness, a line type and a color.'), k: 'brd' },
      { text: L3("Kenglik sirimiz ham shunday yechildi: box-sizing border-box yozsak, padding bilan chegara width ichiga sig'adi va quti kodda yozilgan enida qoladi.", 'А загадка с шириной решена так: с box-sizing border-box padding и рамка помещаются внутрь width, и коробка остаётся той ширины, что написана в коде.', 'And the width puzzle is solved like this: with box-sizing border-box the padding and the frame fit inside width, and the box stays the width written in the code.'), k: 'bs' },
      { text: L3("Eslatmalarim endi haqiqiy qutilarga o'xshab qoldi: ichida joy, atrofida chegara, bir-biridan esa masofa bor, eni ham kodda yozilganicha chiqyapti. Siz ham har qanday elementni shunday qutiga aylantira olasiz. Keyingi darsda ularni kartochkaga aylantiramiz: burchaklarini yumaloqlab, soya ham beramiz. Yangi darsda ko'rishamiz!",
        'Ура! Теперь каждый элемент — аккуратная коробка. На следующем уроке сделаем карточки ещё красивее: скруглим углы и добавим тень. До встречи!',
        'Hooray! Now every element is a neat box. Next lesson we’ll make cards even prettier: round the corners and add a shadow. See you!') }
    ],
    roles: {
      pad: L3("padding — ichki", 'padding — внутри', 'padding — inside'),
      mar: L3("margin — tashqi", 'margin — снаружи', 'margin — outside'),
      brd: L3("border — qalinlik, tur, rang", 'border — толщина, вид, цвет', 'border — thickness, type, color'),
      bs: L3("border-box — kenglik saqlanadi", 'border-box — ширина та же', 'border-box — width stays')
    },
    ask: L3('Sahifangizga qarang', 'Посмотри на свою страницу', 'Look at your page')
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { help: 1, hint1: 1, hint2: 1, hint3: 1, why: 1, magic: 1, magicP: 1, msgs: 1, sayPad: 1, sayBig: 1, saySolid: 1, sayDashed: 1,
  sayDotted: 1, sayNoStyle: 1, sayZero: 1, sayBorder: 1, sayBox: 1, miss: 1, say2: 1, fine: 1, found: 1, items: 1, right: 1, rounds: 1, pairOk: 1 });
Object.assign(NOT_SPOKEN_IN, { items: { code: 1, css: 1 }, rounds: { want: 1, opts: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:c7-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:c7.css@*/
`;
