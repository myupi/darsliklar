// Практика 7 «Ремонт кинотеатра», ЧАСТЬ 1: padding и рамка (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 7: padding (внутренний отступ, фон растёт), border (толщина, вид линии, цвет; без вида линии рамки нет).
// margin и box-sizing — в части 2, поэтому из хука убрана строка margin, а задания не говорят о внешнем отступе.
// Хук — «день открытия кинотеатра»: сайт в стилях, «обновление» стирает рамки и отступы. Задания: т1 заменить число в
// padding (прежнее; убрана ветка про margin), т2 НОВОЕ — вписать border в пустое правило (4px solid purple; рамка в строке),
// т3 правило целиком — рамка из чёрточек (прежнее), т4 НОВОЕ — два правила: .card с рамкой из точек и p с padding.
// Вывод E1 — страница акции ученика и умения; дальше — часть 2.

Object.assign(P7, {
  prem: L3("Premyera", 'Премьера', 'Premiere'),
  premText: L3("«Robot va yulduzlar» juma kuni chiqadi!", '«Робот и звёзды» выходит в пятницу!', '“The Robot and the Stars” comes out on Friday!'),
  promo: L3("Aksiya", 'Акция', 'Special offer'),
  promo1: L3("Ikkita chipta olsangiz, popkorn sovg'a!", 'Купи два билета и получи попкорн в подарок!', 'Buy two tickets and get popcorn free!'),
  promo2: L3("Aksiya shanba kuni bo'ladi.", 'Акция пройдёт в субботу.', 'The offer runs on Saturday.')
});
// Страницы новых заданий: объявление о премьере (блок .poster) и акция (коробка .card и абзац).
const p7Poster = (pk) => '<h1>' + pk(P7.prem) + '</h1><div class="poster">' + pk(P7.premText) + '</div>';
const p7Promo = (pk) => '<h1>' + pk(P7.promo) + '</h1><div class="card">' + pk(P7.promo1) + '</div><p>' + pk(P7.promo2) + '</p>';
// Рамка с видом линии записана в каком-то правиле ученика (хотя бы у одного селектора).
const p7Framed = (D) => D.rules.some((r) => r.style && /^(solid|dashed|dotted|double|groove|ridge|inset|outset)$/.test(r.style.getPropertyValue('border-top-style').trim()));
PR.base = P7_BASE + '.poster{background-color:#E0F2FE;color:#0C4A6E;font-size:20px;text-align:center;padding:18px 10px}';

// Четыре страницы части 1: афиша, премьера, отзывы, акция.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'film', c: '#FA4F28', name: P7.afisha, file: 'showtimes.html' },
  { ico: 'rocket', c: '#7C5CFA', name: P7.prem, file: 'premiere.html' },
  { ico: 'heart', c: '#E44D8A', name: P7.reviews, file: 'reviews.html' },
  { ico: 'cart', c: '#F59E0B', name: P7.promo, file: 'offer.html' }
);
// Хук открыт на первой вкладке — «Афиша». Внешнего отступа (margin) в этой части ещё нет.
PR.hook = {
  page: p7Page(P7.afisha, P7.film1, P7.film2),
  css: ['  h1 { border: 3px solid orange; }', '  p { padding: 10px; }']
};
// «Своя» страница части 1 — акция: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p7Promo;
PR.ownDefault = '.card { border: 3px dotted gold; }\np { padding: 16px; }';

// Аудит 30.11.2026: проверка — как в строке задания: отступ «от края» — со всех четырёх сторон, рамка — вокруг всей
// коробки (не одна верхняя сторона); в т3 толщину и цвет ученик выбирает сам — они должны быть записаны.
const P7_SIDES = ['top', 'right', 'bottom', 'left'];
const p7Pad = (D, sel, n) => P7_SIDES.every((x) => p7Is(D, sel, 'padding-' + x, n));
const p7Sides = (D, sel) => P7_SIDES.filter((x) => { const v = D.cs(sel, 'border-' + x + '-style'); return !!v && v !== 'none' && v !== 'hidden'; }).length;
const p7All = (D, sel, style, w, c) => P7_SIDES.every((x) => D.cs(sel, 'border-' + x + '-style') === style &&
  (w == null || p7Is(D, sel, 'border-' + x + '-width', w)) && (c == null || D.same(D.cs(sel, 'border-' + x + '-color'), c)));
// Записано ли свойство в правиле ученика явно (border: dashed оставляет толщину medium и цвет currentcolor).
const p7Set = (D, sel, prop) => D.rules.some((r) => r.sel && r.style && cpNormSel(r.sel) === cpNormSel(sel) &&
  !/^(|medium|initial|currentcolor)$/i.test(r.style.getPropertyValue(prop).trim()));
const P7_PART = L3("Chegara hamma tomondan chiqmadi. Butun qutini to'rt tomondan o'rash uchun border xususiyatini tomonning nomisiz yozing.",
  'Рамка получилась не со всех сторон. Чтобы обвести коробку со всех четырёх, пиши border без названия стороны.',
  'The frame isn’t on every side. To frame the box on all four sides, write border without a side name.');

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · заменить число в готовом правиле: внутренний отступ афиши 2px → 12px (прежнее; без ветки про margin).
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: 'p { padding: 2px; }', answer: 'p { padding: 12px; }',
    page: p7Page(P7.afisha, P7.film1, P7.film2),
    goal: (D) => (p7Pad(D, 'p', 12) ? null : C.t1.no),
    sample: ['h1 { padding: 10px; }'],
    drill: { single: true, code0: 'p { padding: 2px; }', answer: 'p { padding: 20px; }',
      goal: (D) => (p7Pad(D, 'p', 20) ? null : C.t1.drillNo) }
  }),
  // Т2 · НОВОЕ: вписать border в пустое правило .poster: четыре пикселя, сплошная линия, фиолетовая (рамка в строке).
  (pk) => cpTask(2, {
    kind: 'write-declaration', code0: '.poster {\n  \n}', answer: '.poster {\n  border: 4px solid purple;\n}',
    page: p7Poster,
    goal: (D) => {
      if (!p7Sides(D, '.poster')) return /border/i.test(D.code) ? C.t2.noLine : C.t2.noFrame;
      if (p7Sides(D, '.poster') < 4) return P7_PART;
      return p7All(D, '.poster', 'solid', 4, 'purple') ? null : C.t2.no;
    },
    sample: ['.box {', '  border: 2px solid green;', '}'],
    drill: { code0: 'h1 {\n  \n}', answer: 'h1 {\n  border: 3px solid green;\n}',
      goal: (D) => (p7All(D, 'h1', 'solid', 3, 'green') ? null : C.t2.drillNo) }
  }),
  // Т3 · правило целиком: рамка из чёрточек у каждого отзыва (прежнее; новая причина — рамка не у абзацев).
  (pk) => cpTask(3, {
    kind: 'write-rule', code0: '', answer: 'p {\n  border: 2px dashed gray;\n}',
    page: p7Page(P7.reviews, P7.rev1, P7.rev2),
    goal: (D) => {
      if (p7All(D, 'p', 'dashed')) return p7Set(D, 'p', 'border-top-width') && p7Set(D, 'p', 'border-top-color') ? null : C.t3.pick;
      if (p7Sides(D, 'p')) return p7Sides(D, 'p') < 4 ? P7_PART : C.t3.notDashed;
      if (!/border/i.test(D.code)) return C.t3.no;
      return p7Framed(D) ? C.t3.otherSel : C.t3.noLine;
    },
    sample: ['h1 {', '  border: 3px dotted green;', '}'],
    drill: { code0: '', answer: 'h1 { border: 3px solid black; }',
      goal: (D) => (p7All(D, 'h1', 'solid') ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: два правила — коробка акции в рамке из точек (.card) и абзац с внутренним отступом 16px (p).
  (pk, store) => cpTask(4, {
    kind: 'write-rules', code0: '', answer: '.card {\n  border: 3px dotted gold;\n}\np {\n  padding: 16px;\n}',
    page: p7Promo,
    htmlAid: (pk2) => ['<h1>' + pk2(P7.promo) + '</h1>', '<div class="card">' + pk2(P7.promo1) + '</div>', '<p>' + pk2(P7.promo2) + '</p>'],
    goal: (D) => {
      if (!p7Sides(D, '.card')) {
        if (!/border/i.test(D.code)) return C.t4.needCard;
        return p7Framed(D) ? C.t4.otherSel : C.t4.noLine;
      }
      if (p7Sides(D, '.card') < 4) return P7_PART;
      if (!P7_SIDES.some((x) => D.val('p', 'padding-' + x))) return C.t4.needPad;
      if (!p7All(D, '.card', 'dotted')) return C.t4.notDotted;
      return p7Pad(D, 'p', 16) ? null : C.t4.no;
    },
    sample: ['.panel { border: 4px dotted pink; }', '.note { padding: 8px; }'],
    drill: { code0: '', answer: '.card { padding: 24px; }',
      goal: (D) => (p7Pad(D, '.card', 24) ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: tashqi bo'shliq va quti kengligi", 'Следующий урок: margin и ширина коробки', 'Next lesson: margin and box width')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining kinoteatri", 'Кинотеатр Коди', 'Kodi’s cinema'),
    say: L3("Bugun kinoteatrimning ochilish kuni! Soat o'nda birinchi tomoshabinlar keladi, ular esa oldin saytga qarab oladi. Qarang-chi, afisha sahifasi qanday ozoda: sarlavha chegara ichida, matn esa sariq fonning chetidan nariroqda turibdi. Tepadagi yorliqlarda saytning to'rtta sahifasi bor. Hozir yangi seanslarni yuklayman, siz «Yangilash»ni bosing.",
      'Сегодня открытие моего кинотеатра! В десять придут первые зрители, и сначала они заглянут на сайт. Смотри, какая аккуратная страница афиши: заголовок в рамке, а текст отодвинут от края жёлтого фона. На вкладках сверху четыре страницы сайта. Сейчас я загружу новые сеансы, а ты нажми «Обновить».',
      'Today is the opening day of my cinema! The first viewers arrive at ten, and they’ll look at the site first. Look how neat the showtimes page is: the heading has a frame, and the text is moved away from the edge of the yellow background. The tabs at the top hold the site’s four pages. I’m about to upload the new showtimes, and you tap “Refresh”.'),
    broke: L3("Seanslar yuklandi-yu, chegara bilan bo'shliqlar yo'qolibdi: sarlavhaning chegarasi ketdi, matn esa sariq fonning chetiga taqalib qoldi. Tepadagi yorliqlar ham so'ndi.",
      'Сеансы загрузились, а рамки и отступы пропали: у заголовка нет рамки, а текст прилип к краю жёлтого фона. Вкладки сверху тоже погасли.',
      'The showtimes uploaded, but the frames and the spacing are gone: the heading has no frame, and the text is stuck to the edge of the yellow background. The tabs at the top went dark too.'),
    done: L3("Ranglar o'z joyida, faqat qutilarning bezagi yo'qolgan. Darsda ichki bo'shliq bilan chegarani o'rgandik-ku. Shu ikkisini to'rtta sahifaga qaytaramiz, kodni esa siz yozasiz. Ochilishga ulgurishimiz kerak!",
      'Цвета на месте, пропало только оформление коробок. На уроке мы ведь разбирали внутренний отступ и рамку. Вернём эти два на четыре страницы, а код пишешь ты. Надо успеть к открытию!',
      'The colors are fine, only the box styling is gone. In the lesson we covered the inner space and the frame, remember? We’ll bring those two back on four pages, and you write the code. We have to make it before the opening!'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("To'rtta sahifani ochilishga yetkazamiz", 'Успеем с четырьмя страницами к открытию', 'Four pages before the opening')
  },
  t1: {
    eyebrow: L3("Afisha", 'Афиша', 'Showtimes'),
    say: L3("Oldin afishadan boshlaymiz: tomoshabinlar saytni aynan shu sahifadan ochadi. Filmlarning nomlari sariq qutining chetiga taqalib turibdi. Qoralama daftarimda afishaning qoidasi saqlanib qolgan ekan, lekin ichki bo'shliq bor-yo'g'i ikki piksel. Uni o'n ikki piksel qiling, buning uchun qoidadagi sonni almashtirsangiz bo'ldi.",
      'Начнём с афиши: зрители откроют сайт именно с неё. Названия фильмов прилипли к краю жёлтой коробки. В черновике сохранилось правило афиши, но внутренний отступ в нём всего два пикселя. Сделай его двенадцать пикселей: замени число в правиле.',
      'Let’s start with the showtimes: viewers will open the site from that very page. The movie titles are stuck to the edge of the yellow box. My draft notebook still has the showtimes rule, but its inner space is only two pixels. Make it twelve pixels: change the number in the rule.'),
    ask: L3("Matnni chetdan 12 pikselga uzoqlashtiring", 'Отодвинь текст от края на 12 пикселей', 'Move the text 12 pixels away from the edge'),
    ok: L3("Mana bu boshqa gap! Matn endi sariq qutining chetidan nariroqda, afishani o'qish ham yengil bo'ldi.",
      'Вот это другое дело! Текст больше не прилипает к краю жёлтой коробки, афишу легко читать.',
      'Now that’s better! The text no longer sticks to the edge of the yellow box, and the showtimes are easy to read.'),
    hints: [
      L3("Qoidaga bir qarang-chi: padding matn atrofida, qutining ichida joy ochadi. Hozir unga qancha joy berilgan ekan?",
        'Посмотри на правило: padding даёт место вокруг текста, внутри коробки. Сколько места ему сейчас дано?',
        'Look at the rule: padding gives room around the text, inside the box. How much room does it have now?'),
      L3("padding qiymati ikki bo'lakdan turadi: son va px. Joy qancha kerak bo'lsa, son ham shuncha bo'ladi, px esa joyida qoladi. Busiz brauzer qiymatni tushunmaydi va o'tkazib yuboradi.",
        'Значение padding состоит из двух частей: числа и px. Сколько нужно места, такое и число, а px остаётся на месте, иначе браузер не поймёт значение и выбросит его.',
        'The padding value has two parts: a number and px. The number is as big as the room you need, and px stays, otherwise the browser won’t understand the value and will throw it away.'),
      L3("Ramkadagi ikkining ustiga bir bosing, u belgilanadi. Uning o'rniga o'n ikki yozing-da, «Tekshirish»ni bosing.",
        'Нажми на двойку в рамке, и она выделится. Набери вместо неё двенадцать и нажми «Проверить».',
        'Tap the two in the box and it gets selected. Type twelve instead of it and tap Check.')
    ],
    no: L3("Matn atrofida qancha joy kerak edi? O'n ikki piksel. Hozirgi son boshqacha chiqdi, uni almashtiring.",
      'Сколько места нужно вокруг текста? Двенадцать пикселей. Сейчас число другое, поменяй его.',
      'How much room do we need around the text? Twelve pixels. The number is different now, change it.'),
    drill: L3("endi ichki bo'shliqni yanada kattaroq qiling: 20 piksel", 'теперь сделай внутренний отступ ещё больше: 20 пикселей', 'now make the inner space even bigger: 20 pixels'),
    drillNo: L3("Yigirma piksel kerak edi, qoidadagi son esa boshqa. Uni yigirmaga almashtirib ko'ring.",
      'Нужно двадцать пикселей, а число в правиле другое. Попробуй заменить его на двадцать.',
      'We need twenty pixels, but the number in the rule is different. Try changing it to twenty.')
  },
  t2: {
    eyebrow: L3("Premyera", 'Премьера', 'Premiere'),
    say: L3("Afisha o'qishga qulay bo'ldi, endi premyerani ko'zga tashlanadigan qilamiz. Juma kuni yangi multfilm chiqadi, uning e'loni esa chegarasiz turibdi. Qoidaning nomi turibdi, ichi esa bo'm-bo'sh. Qavslar ichiga chegara yozing: qalinligi to'rt piksel, chizig'i yaxlit, rangi binafsha bo'lsin.",
      'Афиша стала удобной для чтения, теперь сделаем заметной премьеру. В пятницу выходит новый мультфильм, а его объявление пока без рамки. Имя правила на месте, а внутри пусто. Впиши между скобками рамку: толщина четыре пикселя, линия сплошная, цвет фиолетовый.',
      'The showtimes are easy to read now, so let’s make the premiere stand out. A new cartoon comes out on Friday, and its announcement has no frame yet. The rule’s name is there, but it’s empty inside. Write a frame between the braces: four pixels thick, a solid line, purple.'),
    ask: L3("E'longa 4px yaxlit binafsha chegara chizing", 'Обведи объявление сплошной фиолетовой рамкой в 4px', 'Put a solid purple 4px frame around the announcement'),
    ok: L3("Chiroyli chiqdi! Chegaraning uch bo'lagi ham joyida: qalinligi, chizig'i va rangi. Premyera e'loni endi ko'zga tashlanib turibdi.",
      'Красиво получилось! Все три части рамки на месте: толщина, линия и цвет. Объявление о премьере теперь бросается в глаза.',
      'That looks great! All three parts of the frame are in place: thickness, line and color. The premiere announcement stands out now.'),
    hints: [
      L3("Chegara qiymatida nechta bo'lak bor edi? Qaysi biri bo'lmasa, chegara umuman chizilmasdi?",
        'Сколько частей в значении рамки? Без какой из них рамка вообще не рисуется?',
        'How many parts does a border’s value have? Which one must be there, or no frame is drawn at all?'),
      L3("Xususiyat border, qiymati esa uch bo'lakdan turadi: qalinlik, chiziq turi va rang. Yaxlit chiziq solid deyiladi, binafsha rang esa purple. Bo'laklarni bo'sh joy bilan ajratib yozing.",
        'Свойство border, а значение из трёх частей: толщина, вид линии и цвет. Сплошная линия называется solid, а фиолетовый — purple. Части пиши через пробел.',
        'The property is border, and its value has three parts: thickness, line type and color. A solid line is solid, and purple is purple. Write the parts separated by spaces.'),
      L3("Kod tagidagi namunada chegara ikki piksel qalinlikda va yashil rangda. Chiziq turi sizniki bilan bir xil, yaxlit. Demak, ikkita bo'lakni o'zgartirasiz: qalinlikni to'rt piksel, rangni binafsha qilasiz.",
        'В образце под кодом рамка толщиной два пикселя и зелёная. Вид линии такой же, как у тебя, сплошной. Значит, меняешь две части: толщина четыре пикселя, цвет фиолетовый.',
        'In the example under the code the frame is two pixels thick and green. The line type is the same as yours, solid. So you change two parts: four pixels thick, purple.')
    ],
    no: L3("Chegara bor, lekin qalinligi, chizig'i yoki rangi boshqa. Bizga to'rt piksel, solid va purple kerak.",
      'Рамка есть, но толщина, линия или цвет другие. Нужны четыре пикселя, solid и purple.',
      'There’s a frame, but its thickness, line or color is different. We need four pixels, solid and purple.'),
    noLine: L3("Chegara hali ko'rinmayapti: unda chiziq turi yo'q. Yaxlit chiziqning nomi solid, shu so'zni qo'shing.",
      'Рамки пока не видно: у неё нет вида линии. Сплошная линия называется solid, добавь это слово.',
      'The frame doesn’t show yet: it has no line type. A solid line is called solid, add that word.'),
    noFrame: L3("Premyera e'loni hali chegarasiz turibdi. Chegara kerak bo'lsa, border yozing.",
      'Объявление о премьере пока без рамки. Нужна рамка — пиши border.',
      'The premiere announcement has no frame yet. If you need a frame, write border.'),
    drill: L3("endi sarlavhaga ham chegara chizing: 3px yaxlit yashil", 'теперь обведи и заголовок: сплошная зелёная рамка 3px', 'now put a frame around the heading too: solid green 3px'),
    drillNo: L3("Oz qoldi: sarlavhadagi chegara uch piksel, solid va green bo'lishi kerak. Qiymatingizni shu uchtasi bilan solishtiring.",
      'Совсем немного: рамка у заголовка должна быть три пикселя, solid и green. Сверь своё значение с этими тремя.',
      'Almost there: the heading’s frame has to be three pixels, solid and green. Check your value against those three.')
  },
  t3: {
    eyebrow: L3("Fikrlar", 'Отзывы', 'Reviews'),
    say: L3("Tomoshabinlar fikr qoldirgan sahifaga o'tamiz. Har bir fikr chiziqchalardan yasalgan chegara ichida tursa, qanday bo'larkin? Bu yerda kodning o'zi yo'q: na qoida, na qavs. Qoidani boshidan oxirigacha o'zingiz yozasiz, qalinligi bilan rangini ham o'zingiz tanlaysiz.",
      'Переходим к странице, где зрители оставили отзывы. Как красиво было бы, если бы каждый отзыв стоял в рамке из чёрточек! Здесь кода нет совсем: ни правила, ни скобок. Правило пишешь от начала до конца, а толщину и цвет выбираешь сам.',
      'Now the page where viewers left their reviews. How nice it would be if every review sat inside a frame made of dashes! There’s no code here at all: no rule, no braces. You write the rule from start to finish and pick the thickness and color yourself.'),
    ask: L3("Har bir fikrni chiziqchali chegara bilan o'rang", 'Обведи каждый отзыв рамкой из чёрточек', 'Put a dashed frame around each review'),
    ok: L3("Ko'ryapsizmi, har bir fikr endi o'z chizig'i ichida turibdi! Qalinlik bilan rang sizning tanlovingiz.",
      'Видишь, каждый отзыв теперь в своей рамке! Толщина и цвет здесь твой выбор.',
      'See, every review now sits inside its own frame! The thickness and the color were your choice.'),
    hints: [
      L3("Qoidani uchta savol bilan yozamiz: nimani bezaymiz, qaysi xususiyat bilan, qanday qiymat bilan? Fikrlar abzaslarda turibdi, demak, birinchi savolning javobi tayyor.",
        'Правило пишем по трём вопросам: что оформляем, каким свойством и с каким значением. Отзывы стоят в абзацах, значит, ответ на первый вопрос уже есть.',
        'We write a rule by three questions: what we style, with which property and with which value. The reviews are in paragraphs, so the first question is already answered.'),
      L3("Selektor p bo'ladi, xususiyat esa border. Chiziqchalarni dashed chizadi: masalan, ikki piksel, dashed va gray yozing.",
        'Селектор p, свойство border. Чёрточки рисует dashed: например, два пикселя, dashed и gray.',
        'The selector is p, the property is border. Dashes are drawn by dashed: for example, two pixels, dashed and gray.'),
      L3("Qoidaning shakli oddiy: oldin selektor, keyin jingalak qavslar, ularning ichida esa border va uch bo'lakli qiymat. Ikkala qavs ham joyidami, tekshirib chiqing-da, «Tekshirish»ni bosing.",
        'Форма правила простая: сначала селектор, потом фигурные скобки, а в них border и значение из трёх частей. Проверь, что обе скобки на месте, и нажми «Проверить».',
        'The shape of a rule is simple: first a selector, then curly braces, and inside them border and a value of three parts. Check that both braces are there and tap Check.')
    ],
    no: L3("Fikrlar atrofida hali chegara yo'q. border yozing: unga qalinlik, chiziq turi va rang kerak.",
      'Вокруг отзывов пока нет рамки. Напиши border: ему нужны толщина, вид линии и цвет.',
      'There’s no frame around the reviews yet. Write border: it needs a thickness, a line type and a color.'),
    noLine: L3("Chegara yozilgan-u, lekin ko'rinmayapti: chiziq turi tushib qolibdi. Uni dashed deb yozing.",
      'Рамка записана, но не видна: пропал вид линии. Впиши его словом dashed.',
      'The frame is written but doesn’t show: the line type is missing. Write it as dashed.'),
    pick: L3("Chiziqchali chegara chiqdi! Endi uning qalinligi bilan rangini o'zingiz tanlang: border qiymatiga piksel bilan son va rangni qo'shing.",
      'Рамка из чёрточек появилась! Теперь выбери ей толщину и цвет сам: допиши в значение border число в пикселях и цвет.',
      'The dashed frame is there! Now choose its thickness and color yourself: add a number in pixels and a color to the border value.'),
    notDashed: L3("Hechqisi yo'q, chegara chiqdi-ku! Faqat u chiziqchalardan emas. Chiziqchali chegara dashed so'zi bilan chiqadi.",
      'Ничего страшного, рамка есть! Только она не из чёрточек. Рамка из чёрточек получается со словом dashed.',
      'No worries, there’s a frame! It just isn’t made of dashes. A dashed frame comes from the word dashed.'),
    otherSel: L3("Chegara chizilibdi, lekin fikrlar atrofida emas. Fikrlar abzaslarda turibdi, demak, selektor p bo'lsin.",
      'Рамка нарисована, но не вокруг отзывов. Отзывы стоят в абзацах, значит, селектор должен быть p.',
      'A frame was drawn, but not around the reviews. The reviews are in paragraphs, so the selector should be p.'),
    drill: L3("endi sarlavhaga yaxlit chegara chizing, qoidani o'zingiz yozing", 'теперь обведи заголовок сплошной рамкой, правило пиши сам', 'now put a solid frame around the heading, write the rule yourself'),
    drillNo: L3("Sarlavha atrofida yaxlit chegara chiqdimi? Hali yo'q. Yaxlit chiziqni solid chizadi.",
      'Появилась ли сплошная рамка вокруг заголовка? Пока нет. Сплошную линию рисует solid.',
      'Is there a solid frame around the heading? Not yet. A solid line is drawn by solid.')
  },
  t4: {
    eyebrow: L3("Aksiya", 'Акция', 'Special offer'),
    say: L3("Soat to'qqiz bo'ldi, ochilishga bir soat qoldi. Oxirgi sahifa aksiyaniki: ikkita chipta olganga popkorn sovg'a. Bu yerda ikkita qoida kerak bo'ladi: biri aksiya qutisini nuqtali chegara bilan o'raydi, ikkinchisi abzasga o'n olti piksel ichki bo'shliq beradi. Qutining class nomi pastdagi HTML kodida turibdi.",
      'Девять часов, до открытия остался час. Последняя страница — акция: к двум билетам попкорн в подарок. Здесь нужны два правила: одно обводит коробку акции рамкой из точек, другое даёт абзацу внутренний отступ в шестнадцать пикселей. Имя класса коробки видно в HTML внизу.',
      'It’s nine o’clock, an hour until the opening. The last page is the special offer: free popcorn with two tickets. You need two rules here: one puts a dotted frame around the offer box, the other gives the paragraph sixteen pixels of inner space. The box’s class name is in the HTML below.'),
    ask: L3("Qutiga nuqtali chegara, abzasga 16px ichki bo'shliq bering", 'Дай коробке рамку из точек, а абзацу 16px внутреннего отступа', 'Give the box a dotted frame and the paragraph 16px of inner space'),
    ok: L3("Aksiya sahifasi tayyor! Quti nuqtali chegarada turibdi, abzasning matni esa chetdan nariroqda.",
      'Страница акции готова! Коробка в рамке из точек, а текст абзаца отодвинут от края.',
      'The offer page is done! The box has a dotted frame, and the paragraph’s text is moved away from the edge.'),
    hints: [
      L3("Oldin ikkala qoida kimni bezashini aniqlab oling. HTML kodida qutining nomi ham, abzasning tegi ham ko'rinib turibdi.",
        'Сначала реши, кого оформляет каждое правило. В HTML видно и имя коробки, и тег абзаца.',
        'First work out what each rule styles. The HTML shows both the box’s name and the paragraph’s tag.'),
      L3("Birinchi qoida card nomli qutiga: nuqta bilan card yozasiz, ichiga border qo'yasiz. Chiziq turi dotted bo'ladi, u nuqtalarni chizadi. Ikkinchi qoida abzasga: p yozib, ichiga padding va o'n olti piksel qo'ying.",
        'Первое правило для коробки card: точка и card, внутри border, а вид линии dotted, он рисует точки. Второе правило для абзаца: p, а внутри padding и шестнадцать пикселей.',
        'The first rule is for the box called card: a dot and card, border inside, and the line type is dotted, which draws dots. The second rule is for the paragraph: p, with padding and sixteen pixels inside.'),
      L3("Kodingizni kod tagidagi namuna bilan solishtiring: chegara qiymatida uchta bo'lak bormi? padding qiymatida son bilan px yonma-yon turibdimi? Hammasi joyida bo'lsa, «Tekshirish»ni bosing.",
        'Сравни свой код с образцом под кодом: в значении рамки три части? В значении padding число стоит рядом с px? Если всё на месте, нажми «Проверить».',
        'Compare your code with the example under the code: does the border’s value have three parts? In the padding value, is the number right next to px? If everything is in place, tap Check.')
    ],
    needCard: L3("Aksiya qutisida hali chegara yo'q. Qutining nomi card, uning oldiga nuqta qo'yishni unutmang.",
      'У коробки акции пока нет рамки. Она называется card, и перед именем нужна точка.',
      'The offer box has no frame yet. It’s called card, and the name needs a dot in front.'),
    needPad: L3("Endi abzas navbati: p qoidasiga padding yozing.",
      'Теперь абзац: напиши для p свойство padding.',
      'Now the paragraph: write the padding property for p.'),
    noLine: L3("Chegara qiymatiga qarang-chi: chiziq turi tushib qolibdi, shuning uchun u ko'rinmayapti. Nuqtalar dotted so'zi bilan chiqadi.",
      'Посмотри на значение рамки: пропал вид линии, поэтому её не видно. Точки получаются со словом dotted.',
      'Look at the border’s value: the line type is missing, so the frame doesn’t show. Dots come from the word dotted.'),
    notDotted: L3("Chegara chiqdi, lekin nuqtalardan emas. Nuqtali chiziqning nomi dotted.",
      'Рамка есть, но не из точек. Линия из точек называется dotted.',
      'There’s a frame, but not of dots. The line of dots is called dotted.'),
    otherSel: L3("Chegara chizilibdi, lekin aksiya qutisida emas. Qutini card nomi tanlaydi, shuning uchun qoidaning boshida nuqta bilan card nomi tursin.",
      'Рамка нарисована, но не у коробки акции. Коробку выбирает её имя card, поэтому правило должно начинаться с точки и card.',
      'A frame was drawn, but not on the offer box. The box is picked by its name card, so the rule should start with a dot and card.'),
    no: L3("Ikkala qoida ishlayapti, ammo abzasning ichki bo'shlig'i o'n olti piksel emas. padding qiymatini tekshiring.",
      'Оба правила работают, но внутренний отступ абзаца не шестнадцать пикселей. Проверь значение padding.',
      'Both rules work, but the paragraph’s inner space isn’t sixteen pixels. Check the padding value.'),
    drill: L3("endi qutining ichida ham joy ochamiz: 24 piksel", 'теперь пусть и внутри коробки будет просторно: 24 пикселя', 'now let there be room inside the box too: 24 pixels'),
    drillNo: L3("Aksiya qutisining ichki bo'shlig'i yigirma to'rt piksel bo'lishi kerak. card qoidasiga padding yozing, sonni esa tekshirib ko'ring.",
      'Внутренний отступ коробки акции должен быть двадцать четыре пикселя. Напиши для card свойство padding и проверь число.',
      'The offer box’s inner space has to be twenty-four pixels. Write the padding property for card and check the number.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, ochilishga ulgurdik: kinoteatrning to'rtta sahifasi ham yana o'z qiyofasida! Birinchi tomoshabin eshikdan kirib, afishaga qarashi mumkin.",
        'Успели к открытию: все четыре страницы кинотеатра снова выглядят как надо! Первый зритель может заходить и смотреть афишу.',
        'We made it before the opening: all four cinema pages look right again! The first viewer can walk in and look at the showtimes.') },
      { k: 'a', text: L3("padding matnni chetdan uzoqlashtirdi: u qutining ichida joy ochadi, fon ham shunga yarasha kattalashadi.",
        'padding отодвинул текст от края: он даёт место внутри коробки, а фон растёт вместе с ним.',
        'padding moved the text away from the edge: it makes room inside the box, and the background grows with it.') },
      { k: 'b', text: L3("Premyera e'lonida chegaraning uch bo'lagini ham yozdingiz: qalinlik, chiziq turi va rang.",
        'На объявлении о премьере записаны все три части рамки: толщина, вид линии и цвет.',
        'On the premiere announcement you wrote all three parts of the frame: thickness, line type and color.') },
      { k: 'c', text: L3("Chiziq turlarini ham sinab ko'rdingiz: yaxlit solid, chiziqchali dashed va nuqtali dotted.",
        'Все три вида линии тоже попробованы: сплошная solid, чёрточки dashed и точки dotted.',
        'You tried all three line types too: solid, dashed and dotted.') },
      { k: 'd', text: L3("Aksiya sahifasida ikkita qoida yozdingiz: biri qutini o'radi, ikkinchisi abzasga joy berdi. Har birining o'z selektori bor.",
        'Для акции получилось два правила: одно обводит коробку, другое даёт место абзацу. У каждого свой селектор.',
        'The offer page got two rules: one frames the box, the other gives the paragraph room. Each has its own selector.') },
      { k: null, text: L3("Lekin qutining tashqarisidagi bo'shliqqa hali tegmadik. Uni keyingi darsda, kinoteatr ochilgan kunning ertasida tuzatamiz. Ertalab ko'rishamiz!",
        'Но до внешнего отступа мы ещё не добрались. Займёмся им на следующем уроке, наутро после открытия. До встречи утром!',
        'But we haven’t touched the space outside the box yet. We’ll do that in the next lesson, the morning after the opening. See you in the morning!') }
    ],
    roles: {
      a: L3("padding — ichki", 'padding — внутри', 'padding — inside'),
      b: L3("border: qalinlik, tur, rang", 'border: толщина, вид, цвет', 'border: thickness, type, color'),
      c: L3("solid · dashed · dotted", 'solid · dashed · dotted', 'solid · dashed · dotted'),
      d: L3("ikkita qoida", 'два правила', 'two rules')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — акция ученика и его два правила; плашки загораются за речью.
// ─────────────────────────────────────────────────────────────────────────────
function E1({ p }) {
  const pick = usePick();
  const store = useStore();
  const c = C.e1;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'curious' : i === 0 ? 'celebrate' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tabs = useCpTabs(true);
  const own = store.get('myCss') || PR.ownDefault;
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finishP1} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className="cp-work">
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><CpPage html={PR.ownPage(pick)} css={own} base={PR.base} vw={PR.ownVw} /></CpBrowser>
            <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
          </div>
          <div className="cp-main">
            <CpCode lines={['<style>'].concat(String(own).split('\n'), ['</style>'])} />
            <div className="kz-roles cp-roles">
              {keys.map((k, i) => (
                <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--c': COLS[i % COLS.length] }}>
                  <i aria-hidden="true" />{pick(c.roles[k])}
                </span>
              ))}
            </div>
            <div className="kz-next"><Icon name="doc" size={18} /><span><b>{pick(UI.nextPart)}</b></span></div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}
