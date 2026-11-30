// Практика 8 «Магазин игр Коди», ЧАСТЬ 2: линии по сторонам и поломки (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 8: border-top, border-left и другие стороны (три части значения: толщина, вид линии, цвет),
// отличие от border, id для одной карточки, поломки (радиус без px, тень с запятыми), своя карточка.
// Хук — второе «обновление»: утром у открытого компьютера играл младший брат Коди (без имени) — вопрос «трогал ли он
// код?» (трогал: код стёрт). Задания: т1 НОВОЕ — красная линия по верхнему краю карточек (рамка в пустой строке
// правила, в которое уже вернулась строка с углами), т2 полоса слева только у хита через id (прежнее т3), т3 две
// поломки (прежнее т4), т4 своя карточка (прежнее т5). Вывод Fin — новый текст.

Object.assign(P8, {
  puzzles: L3("Pazllar", 'Головоломки', 'Puzzles'),
  maze: L3("Labirint", 'Лабиринт', 'Maze'),
  cubes: L3("Rangli kublar", 'Цветные кубики', 'Color cubes')
});

// Четыре страницы части 2: головоломки (новая), хиты, скидки, своя карточка.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'book', c: '#0FA38E', name: P8.puzzles, file: 'pazl.html' },
  { ico: 'star', c: '#F59E0B', name: P8.hits, file: 'xitlar.html' },
  { ico: 'pin', c: '#FA4F28', name: P8.sale, file: 'chegirma.html' },
  { ico: 'heart', c: '#E44D8A', name: P8.mine, file: 'mening.html' }
);
// Хук открыт на первой вкладке части 2 — «Головоломки»: страница и вкладка совпадают; до сбоя у карточек три украшения.
PR.hook = {
  page: p8Page(P8.puzzles, [[P8.maze, P8.p10], [P8.cubes, P8.p12]]),
  css: ['  .karta {', '    border-radius: 16px;', '    box-shadow: 0px 6px 12px silver;', '    border-left: 6px solid orange;', '  }']
};

const T5_OLD = C.t5;

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: линия по верхнему краю — свойство одной стороны (строка с углами уже вернулась из копии).
  (pk) => cpTask(1, {
    kind: 'write-declaration', code0: '.karta {\n  border-radius: 16px;\n  \n}', answer: '.karta {\n  border-radius: 16px;\n  border-top: 4px solid red;\n}',
    page: p8Page(P8.puzzles, [[P8.maze, P8.p10], [P8.cubes, P8.p12]]),
    goal: (D) => {
      const s = p8Sides(D, '.karta');
      if (!s.length) return /border(-(top|right|bottom|left))?\s*:/i.test(D.code) ? C.t1.noStyle : C.t1.no;
      if (s.length === 4) return C.t1.all;
      if (s.length !== 1 || s[0] !== 'top') return C.t1.side;
      return D.same(D.cs('.karta', 'border-top-color'), 'red') ? null : C.t1.color;
    },
    sample: ['p {', '  border-bottom: 3px solid blue;', '}'],
    drill: { page: p8Banner, given: [], code0: '.banner {\n  \n}', answer: '.banner {\n  border-right: 8px solid teal;\n}',
      goal: (D) => { const s = p8Sides(D, '.banner'); return s.length === 1 && s[0] === 'right' && D.same(D.cs('.banner', 'border-right-color'), 'teal') ? null : C.t1.drillNo; } }
  }),
  // Т2 · правило целиком: полоса слева только у хита (селектор #xit — урок 2, border-left — урок 8) (прежнее т3).
  (pk) => cpTask(2, {
    kind: 'write-rule', given: ['.karta { border-radius: 16px; }'], code0: '', answer: '#xit {\n  border-left: 6px solid orange;\n}',
    syms: ['{', '}', ':', ';', '#'],
    page: p8Page(P8.hits, [[P8.foot, P8.p20], [P8.race, P8.p25, 'xit'], [P8.chess, P8.p12]]),
    htmlAid: (pk2) => ['<h1>' + pk2(P8.hits) + '</h1>', '<div class="karta">' + pk2(P8.foot) + '</div>', '<div class="karta" id="xit">' + pk2(P8.race) + '</div>',
      '<div class="karta">' + pk2(P8.chess) + '</div>'],
    goal: (D) => {
      if (D.qa('.karta:not(#xit)').some((el) => p8On(D, el, 'left'))) return C.t2.many;
      const s = p8Sides(D, '#xit');
      if (s.length === 4) return C.t2.all;
      if (s.indexOf('left') < 0) return C.t2.no;
      if (!D.same(D.cs('#xit', 'border-left-color'), 'orange')) return C.t2.color;
      return null;
    },
    sample: ['#yangi {', '  border-left: 6px solid purple;', '}'],
    drill: { code0: '', answer: 'h1 { border-bottom: 3px solid orange; }',
      goal: (D) => { const s = p8Sides(D, 'h1'); return s.length === 1 && s[0] === 'bottom' && D.same(D.cs('h1', 'border-bottom-color'), 'orange') ? null : C.t2.drillNo; } }
  }),
  // Т3 · найти и починить две поломки урока: радиус без px и тень с запятыми; дополнительная — полоса без вида линии (прежнее т4).
  (pk) => cpTask(3, {
    kind: 'fix', code0: '.karta {\n  border-radius: 12;\n  box-shadow: 0px, 6px, 12px, gray;\n}',
    answer: '.karta {\n  border-radius: 12px;\n  box-shadow: 0px 6px 12px gray;\n}',
    page: p8Page(P8.sale, [[P8.robo, P8.p10], [P8.chess, P8.p12]]),
    goal: (D) => {
      if (p8Rad(D, '.karta') !== '12px') return C.t3.no;
      const s = p8Sh(D, '.karta');
      return s && s.x === 0 && s.y === 6 && s.blur === 12 && D.same(s.color, 'gray') ? null : C.t3.noShd;
    },
    sample: ['.kub {', '  border-radius: 20px;', '  box-shadow: 0px 4px 8px silver;', '}'],
    drill: { single: true, code0: '.karta { border-left: 6px orange; }', answer: '.karta { border-left: 6px solid orange; }',
      goal: (D) => (p8Sides(D, '.karta').indexOf('left') >= 0 && D.same(D.cs('.karta', 'border-left-color'), 'orange') ? null : C.t3.drillNo) }
  }),
  // Т4 · своя карточка: углы, тень, линия с одной стороны — значения любые настоящие (прежнее т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '',
    answer: '.karta {\n  border-radius: 16px;\n  box-shadow: 0px 6px 12px silver;\n  border-left: 6px solid purple;\n}',
    page: p8Own,
    // Класс карточки виден на экране, вспоминать его с прошлых заданий не нужно (отзыв, 14.11.2026).
    htmlAid: (pk2) => ['<h1>' + pk2(P8.mine) + '</h1>', '<div class="karta">', '  <b>' + pk2(P8.magic) + '</b> · ' + pk2(P8.soon), '</div>'],
    list: [
      { t: L3("border-radius — burchaklar", 'border-radius — углы', 'border-radius — corners'), ok: (D) => p8Rad(D, '.karta') !== '0px' },
      { t: L3("box-shadow — soya", 'box-shadow — тень', 'box-shadow — shadow'), ok: (D) => !!p8Sh(D, '.karta') },
      { t: L3("bitta tomonda chiziq", 'линия с одной стороны', 'a line on one side'), ok: (D) => { const n = p8Sides(D, '.karta').length; return n > 0 && n < 4; } }
    ],
    goal: (D) => {
      if (p8Rad(D, '.karta') === '0px') return C.t4.needRad;
      if (!p8Sh(D, '.karta')) return C.t4.needShadow;
      const n = p8Sides(D, '.karta').length;
      if (!n) return /border-(top|right|bottom|left)\s*:/i.test(D.code) ? C.t4.noStyle : C.t4.needSide;
      if (n === 4) return C.t4.allSides;
      return null;
    },
    sample: ['.karta {', '  border-radius: 24px;', '  box-shadow: 0px 8px 16px gray;', '  border-top: 4px solid teal;', '}'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
// Образцы третьей ступени у заданий — разные ходы: т1 что в образце, т2 короткий ход, т3 вопрос, т4 шаги.
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("O'yinlar do'koni", 'Магазин игр', 'Game store'),
    say: L3("Do'konning qolgan sahifalari ham tayyor: mana, kartochkalar yumaloq, soyali, chap tomonida esa to'q sariq chiziq turibdi. Faqat ertalab kompyuterim ochiq qolgan ekan, yonida ukam o'ynab o'tirgan edi. Sizningcha, u kodga tegdimi? «Yangilash»ni bossak, bilib olamiz.",
      'Остальные страницы магазина тоже готовы: смотри, карточки круглые, с тенью, а слева у них оранжевая линия. Только утром мой компьютер остался открытым, и рядом играл младший брат. Как думаешь, он трогал код? Нажми «Обновить», и узнаем.',
      'The other pages of the store are ready too: look, the cards are round with a shadow, and they have an orange line on the left. Only this morning my computer was left open, and my little brother was playing next to it. Do you think he touched the code? Tap “Refresh” and we’ll find out.'),
    broke: L3("Ana, tegibdi! Kod butunlay o'chib ketibdi: na burchak bor, na soya, na to'q sariq chiziq. Ukam hamma kodni belgilab, o'chirib yuborgan bo'lsa kerak.",
      'Вот так! Брат всё-таки трогал: кода не осталось совсем, ни углов, ни тени, ни оранжевой линии. Наверное, он выделил весь код и стёр.',
      'Well! He did touch it: no code is left at all, no corners, no shadow, no orange line. He probably selected all the code and deleted it.'),
    done: L3("Hechqisi yo'q, HTML joyida turibdi. Ukamni koyimayman, kodni o'zimiz qaytaramiz. Darsda kartochkaning bitta tomoniga chiziq chizishni o'rgandingiz-ku. Shuni mashq qilamiz, buzilgan qoidalarni ham topib tuzatamiz. Oxirgi sahifada esa o'yiningiz kartochkasi turadi.",
      'Ничего страшного, HTML на месте. Ругать брата не буду, код вернём сами. На уроке мы разобрали, как дать карточке линию с одной стороны: её и потренируем, а заодно найдём и починим сломанные правила. На последней странице будет карточка твоей игры.',
      'No worries, the HTML is fine. I won’t scold my brother, we’ll bring the code back ourselves. In the lesson we covered how to give a card a line on one side, so let’s practice that, and also find and fix broken rules. The last page will have your own game’s card.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Chiziqlar, buzilgan qoidalar va o'z kartochkangiz", 'Линии, поломки и своя карточка', 'Lines, broken rules and your own card')
  },
  t1: {
    eyebrow: L3("Pazllar", 'Головоломки', 'Puzzles'),
    say: L3("Pazllar sahifasidan boshlaymiz. Zaxira nusxadan faqat burchak qatorini topdim, qolganini o'zingiz yozasiz. Kartochkalarning tepasiga qizil chiziq tortamiz: u o'yin turini ko'rsatib turadi. Bo'sh qatorga xususiyat bilan qiymatni yozing.",
      'Начнём со страницы головоломок. Из резервной копии я нашёл только строку с углами, остальное напишешь ты. Проведём красную линию по верхнему краю карточек: она будет показывать вид игры. Впиши в пустую строку свойство и значение.',
      'Let’s start with the puzzles page. From the backup I only found the corners line, and you write the rest. We’ll draw a red line along the top edge of the cards: it shows the kind of game. Write a property and a value on the empty line.'),
    ask: L3("Kartochkalarning tepasiga qizil chiziq chizing", 'Проведи красную линию по верхнему краю карточек', 'Draw a red line along the top edge of the cards'),
    ok: L3("Zo'r, chiziq tepada! Oddiy border to'rtta tomonga chizardi, siz esa bittasini tanladingiz.",
      'Здорово, линия сверху! Обычный border рисует со всех четырёх сторон, а здесь выбрана одна.',
      'Great, the line is on top! A plain border draws on all four sides, and here just one is picked.'),
    hints: [
      L3("Esingizdami, border chiziqni to'rt tomonga birdan chizardi? Har bir tomonning o'z nomi bor edi: tepa tomonniki qanday edi?",
        'Помнишь, border рисует линию сразу со всех четырёх сторон? У каждой стороны есть своё имя: как называется верхняя?',
        'Remember, border draws a line on all four sides at once? Each side has its own name: what’s the top one called?'),
      L3("U border-top deyiladi. Qiymatida uchta bo'lak bo'ladi: qalinlik, chiziq turi va rang. Masalan, to'rt piksel, solid va red.",
        'Оно называется border-top. В значении три части: толщина, вид линии и цвет, например четыре пикселя, solid и red.',
        'It’s called border-top. Its value has three parts: thickness, line style and color, like four pixels, solid and red.'),
      L3("Kod ostidagi namunaga qarang: abzasning faqat tagida chiziq turibdi. Sizga tepa kerak, shuning uchun border-bottom o'rniga border-top qo'ying. Qolganini namunadagidek yozib, «Tekshirish»ni bosing.",
        'Загляни в образец под кодом: у абзаца линия только снизу. Тебе нужен верх, поэтому вместо border-bottom пиши border-top. Остальное запиши по образцу и нажми «Проверить».',
        'Look at the example under the code: the paragraph has a line only at the bottom. You need the top, so write border-top instead of border-bottom. Write the rest like the example and tap Check.')
    ],
    no: L3("Qarang-chi, kartochkalarda chiziq ko'rinmayapti. Chiziqni border-top beradi: qiymatida qalinlik, chiziq turi va rang bo'lsin.",
      'Смотри-ка, на карточках не видно линии. Линию рисует border-top: в значении пусть будут толщина, вид линии и цвет.',
      'Look, there’s no line on the cards. border-top draws it: put a thickness, a line style and a color in the value.'),
    noStyle: L3("Chiziq yozilgan-u, lekin ko'rinmayapti: chiziq turi yetishmayapti. Qalinlik bilan rang o'rtasiga solid so'zini qo'ying.",
      'Линия записана, но её не видно: не хватает вида линии. Поставь solid между толщиной и цветом.',
      'The line is written, but it doesn’t show: the line style is missing. Put solid between the thickness and the color.'),
    all: L3("Chiziq kartochkani to'rt tomondan o'rab oldi. border hamma tomonga chizadi, bizga esa faqat tepa kerak.",
      'Линия обвела карточку со всех четырёх сторон. border рисует везде, а нам нужен только верх.',
      'The line went around the card on all four sides. border draws everywhere, and we only need the top.'),
    side: L3("Chiziq chiqdi, faqat boshqa tomonda. Tepa tomonning nomi border-top bo'ladi.",
      'Линия есть, только на другой стороне. Верхняя сторона называется border-top.',
      'The line is there, just on another side. The top side is called border-top.'),
    color: L3("Chiziq tepada turibdi, rangi esa boshqacha chiqdi. Qizil rang inglizchada red deyiladi.",
      'Линия сверху, но цвет другой. Красный по-английски — red.',
      'The line is on top, but the color is different. Use the word red.'),
    drill: L3("endi banner o'ng tomoniga teal rangli chiziq chizing", 'теперь проведи линию справа у баннера, цвет teal', 'now draw a line on the right of the banner, color teal'),
    drillNo: L3("Bannerning o'ng tomonida chiziq hali ko'rinmayapti. O'ng tomon inglizchada right, shuning uchun border-right yozing, rangi teal bo'lsin.",
      'Справа у баннера линии пока не видно. Правая сторона по-английски right, значит, нужен border-right с цветом teal.',
      'There’s no line on the right of the banner yet. The right side is right in English, so you need border-right with the color teal.')
  },
  t2: {
    eyebrow: L3("Xitlar", 'Хиты', 'Hits'),
    say: L3("Hamma kartochkaga chiziq tortsak, hech biri ajralib turmaydi. Xitlar bo'limida esa faqat bittasini belgilash kerak: uni chap tomondagi to'q sariq chiziq bilan ajratamiz. Burchak qoidasi tepada xira turibdi, uni ham zaxiradan topgandim, qolganini o'zingiz yozing. Xitning o'z id nomi bor, uni HTML qatorlarida ko'rasiz.",
      'Если дать линию всем карточкам, ни одна не выделится. На странице хитов отметить нужно только одну: пометим её оранжевой линией слева. Правило углов тусклое сверху, его я тоже нашёл в копии, остальное пиши сам. У хита есть свой id, он виден в HTML-строках.',
      'If every card gets a line, none of them stands out. On the hits page only one needs a mark: we’ll mark it with an orange line on the left. The corners rule is dimmed at the top, I found that one in the backup too, and you write the rest. The hit has its own id, you can see it in the HTML lines.'),
    ask: L3("Faqat xitni (id nomi xit) chapdan to'q sariq chiziq bilan belgilang", 'Отметь только хит (id="xit") оранжевой линией слева', 'Mark only the hit (id="xit") with an orange line on the left'),
    ok: L3("Mana bu xit! Endi uni birinchi qarashdayoq ko'rasiz: chiziq faqat bitta kartochkada turibdi.",
      'Вот это хит! Теперь его видно с первого взгляда: линия только у одной карточки.',
      'Now that’s a hit! You can spot it at a glance: the line is on just one card.'),
    hints: [
      L3("Oldin selektorni o'ylang: faqat xitni qaysi nom tanlaydi? HTML qatorlariga bir qarang. Keyin bitta tomon uchun xususiyat kerak bo'ladi.",
        'Сначала селектор: какое имя выбирает только хит? Посмотри в HTML-строки. Потом понадобится свойство для одной стороны.',
        'First the selector: which name picks only the hit? Look at the HTML lines. Then you need a property for one side.'),
      L3("Selektor xit, oldiga panjara belgisi qo'yiladi. Xususiyat border-left, qiymatida esa uchta bo'lak bor: qalinlik, chiziq turi va rang. Masalan, olti piksel, solid va orange.",
        'Селектор xit, перед ним решётка. Свойство border-left, в его значении три части: толщина, вид линии и цвет, например шесть пикселей, solid и orange.',
        'The selector is xit with a hash sign before it. The property is border-left, and its value has three parts: thickness, line style and color, like six pixels, solid and orange.'),
      L3("Bitta kartochka, bitta tomon: qoida ham qisqa chiqadi. id oldiga panjara qo'yishni, rang uchun esa orange yozishni unutmang, keyin «Tekshirish»ni bosing.",
        'Одна карточка, одна сторона: правило получится коротким. Не забудь решётку перед id и слово orange для цвета, потом нажми «Проверить».',
        'One card, one side: the rule comes out short. Don’t forget the hash sign before the id and the word orange for the color, then tap Check.')
    ],
    many: L3("Chiziq hamma kartochkada chiqib qoldi-ku. Bizga esa faqat xit kerak: selektorga uning id nomini yozing.",
      'Линия появилась у всех карточек. А нужна только у хита: возьми в селектор его id.',
      'The line appeared on every card. We need only the hit: use its id as the selector.'),
    all: L3("Xit to'rt tomondan chiziqqa o'ralib qoldi. Chap tomonning o'zi uchun alohida nom bor: border-left.",
      'Хит обведён линией со всех сторон. Для одной левой стороны есть отдельное имя: border-left.',
      'The hit is outlined on every side. The left side alone has its own name: border-left.'),
    no: L3("Xitning chap tomonida chiziq ko'rinmayapti. Qiymatda qalinlik, chiziq turi va rang bo'lishi kerak: turi bo'lmasa, chiziq chizilmaydi.",
      'У хита слева линии не видно. В значении нужны толщина, вид линии и цвет: без вида линия не рисуется.',
      'There’s no line on the left of the hit. The value needs a thickness, a line style and a color: without a style the line isn’t drawn.'),
    color: L3("Chiziq bor-u, lekin to'q sariq emas. To'q sariqni inglizchada orange deyishadi.",
      'Линия есть, но не оранжевая. Оранжевый по-английски — orange.',
      'The line is there, but it isn’t orange. Use the word orange.'),
    drill: L3("endi sarlavha tagiga to'q sariq chiziq chizing", 'теперь подчеркни заголовок оранжевой линией снизу', 'now underline the heading with an orange line below'),
    drillNo: L3("Sarlavhaning tagida to'q sariq chiziq hali ko'rinmayapti. Pastki tomon border-bottom bo'ladi, selektor esa h1.",
      'Под заголовком оранжевая линия пока не видна. Нижняя сторона — это border-bottom, а селектор — h1.',
      'The orange line under the heading doesn’t show yet. The bottom side is border-bottom, and the selector is h1.')
  },
  t3: {
    eyebrow: L3("Chegirmalar", 'Скидки', 'Sale'),
    say: L3("Chegirmalar sahifasida qoralamam turibdi, uni chegirma boshlanishidan oldin shoshib yozgan edim. Kartochkalarning burchagi o'tkir, soya esa umuman yo'q. Demak, brauzer kodning ikki joyini tushunmay, o'tkazib yuborgan. Ularni toping-da, tuzating, faqat sonlarni o'zgartirmang.",
      'На странице скидок лежит мой черновик, я писал его в спешке перед началом распродажи. У карточек острые углы, а тени нет совсем. Значит, браузер не понял два места в коде и выбросил их. Найди их и почини, только числа не меняй.',
      'The sale page holds my draft, which I wrote in a hurry before the sale began. The cards have sharp corners and no shadow at all. So the browser didn’t understand two places in the code and threw them away. Find and fix them, just don’t change the numbers.'),
    ask: L3("Ikkita buzilgan joyni toping va tuzating", 'Найди и почини две поломки', 'Find and fix the two broken spots'),
    ok: L3("Tuzaldi! Burchaklar yumaloq, soya ham joyida: brauzer endi ikkala qatorni ham tushundi.",
      'Починено! Углы круглые, тень на месте: теперь браузер понял обе строки.',
      'Fixed! The corners are round and the shadow is back: now the browser understood both lines.'),
    hints: [
      L3("Darsdagi qoidalarni eslab ko'ring: son yonida nima turishi kerak edi? Soyaning bo'laklarini nima ajratib turardi?",
        'Сверь с правилами из урока: что должно стоять рядом с числом? А чем разделяют части тени?',
        'Compare with the rules from the lesson: what goes next to a number? What separates the parts of a shadow?'),
      L3("border-radius qiymatida o'n ikkidan keyin px yo'q. box-shadow qiymatida esa vergullar ortiqcha: bo'laklar faqat bo'sh joy bilan ajratiladi.",
        'В значении border-radius после двенадцати нет px. А в значении box-shadow лишние запятые: части разделяют только пробелами.',
        'In the border-radius value there’s no px after twelve. And the box-shadow value has extra commas: the parts are separated only by spaces.'),
      L3("Ikkala qatorni solishtirib ko'ring: qaysi birida son birliksiz qolgan, qaysi birida ortiqcha vergullar turibdi? Ularni to'g'rilab, «Tekshirish»ni bosing.",
        'Сравни обе строки: в какой число осталось без единицы, а в какой стоят лишние запятые? Исправь их и нажми «Проверить».',
        'Compare both lines: in which one is the number left without a unit, and in which are there extra commas? Fix them and tap Check.')
    ],
    no: L3("Burchak qatori hali tayyor emas. Qiymat o'n ikki piksel bo'lsin: son bilan px yopishib turishi kerak.",
      'Строка с углами пока не готова. Значение должно быть двенадцать пикселей: число и px пишутся слитно.',
      'The corners line isn’t ready yet. The value should be twelve pixels: the number and px are written together.'),
    noShd: L3("Soya qatori hali tayyor emas. Qiymatda to'rtta bo'lak bo'lsin: nol, olti, o'n ikki piksel va gray, o'rtasida esa faqat bo'sh joy.",
      'Строка с тенью пока не готова. В значении должны быть четыре части: ноль, шесть, двенадцать пикселей и gray, а между ними только пробелы.',
      'The shadow line isn’t ready yet. The value should have four parts: zero, six, twelve pixels and gray, with only spaces between them.'),
    drill: L3("endi kartochkalardagi chap chiziqni tuzating", 'теперь почини линию слева у карточек', 'now fix the line on the left of the cards'),
    drillNo: L3("Chap chiziq hali yo'q yoki rangi boshqa. Qalinlik bilan rangning o'rtasiga solid qo'ying, rang esa orange bo'lsin.",
      'Линии слева пока нет, или цвет другой. Поставь solid между толщиной и цветом, а цвет пусть будет orange.',
      'There’s no line on the left yet, or the color is different. Put solid between the thickness and the color, and make the color orange.')
  },
  t4: Object.assign({}, T5_OLD, {
    say: L3("Oxirgi sahifani ukamning qo'li yetmasin deb sizga topshiraman: bu o'yiningiz kartochkasi. Uni o'zingizcha bezang: burchaklarni yumaloqlang, soya bering va bitta tomonga chiziq tortang. Class nomi karta, qiymatlarni esa xohlaganingizcha tanlang. Nima tayyor bo'lganini oyna tagida ko'rib turasiz.",
      'Последнюю страницу я отдаю тебе, чтобы до неё не дотянулся мой брат: это карточка твоей игры. Укрась её по-своему: скругли углы, дай тень и проведи линию с одной стороны. Класс карточки karta, а значения выбирай любые. Что уже готово, видно под окном.',
      'I’m handing you the last page so my brother can’t reach it: it’s your game’s card. Decorate it your way: round the corners, add a shadow and draw a line on one side. The card’s class is karta, and you pick any values. What’s already done shows under the window.'),
    ok: L3("Ura! O'yiningiz kartochkasi tayyor, uni hoziroq haqiqiy do'konga qo'ysa bo'ladi!",
      'Ура! Карточка твоей игры готова, хоть сейчас ставь в настоящий магазин!',
      'Hooray! Your game’s card is ready, you could put it in a real store right now!'),
    hints: [
      T5_OLD.hints[0], T5_OLD.hints[1],
      L3("Qoidani uch qadamda yig'ing: oldin border-radius qatori, keyin box-shadow, oxirida bitta tomon. Qavslar ichida har bir qator yangi qatordan boshlansin. Tayyor bo'lsa, «Tekshirish»ni bosing.",
        'Собирай правило в три шага: сначала строка border-radius, потом box-shadow, в конце одна сторона. Каждая строка в скобках начинается с новой строки. Когда будет готово, нажми «Проверить».',
        'Build the rule in three steps: first a border-radius line, then box-shadow, and finally one side. Each line in the braces starts on a new line. When it’s ready, tap Check.')
    ],
    needRad: L3("Burchaklar yumaloqlanmabdi: border-radius, son va px yozing.",
      'Углы пока острые: напиши border-radius, число и px.',
      'The corners are still sharp: write border-radius, a number and px.'),
    needShadow: L3("Kartochka ostida soya ko'rinmayapti: box-shadow qatorini qo'shing.",
      'У карточки пока нет тени: добавь строку box-shadow.',
      'The card has no shadow yet: add a box-shadow line.'),
    needSide: L3("Bitta tomonga chiziq yozilmabdi: masalan, border-left qo'shing.",
      'Нет линии с одной стороны: напиши, например, border-left.',
      'There’s no line on one side: write, for example, border-left.'),
    noStyle: L3("Chiziqni yozibsiz, lekin brauzer uni chizmayapti: chiziq turi qolib ketibdi. solid, dashed yoki dotted qo'shing.",
      'Линия записана, но её не видно: нет вида линии. Добавь solid, dashed или dotted.',
      'The line is written, but it doesn’t show: there’s no line style. Add solid, dashed or dotted.'),
    allSides: L3("Chiziq to'rtala tomonda chiqib qoldi, bizga esa bitta tomon kerak. border o'rniga, masalan, border-left yozing.",
      'Линия со всех четырёх сторон. А нужна одна: вместо border напиши, например, border-left.',
      'The line is on all four sides. We need just one: instead of border write, for example, border-left.')
  }),
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Do'konning hamma sahifasi yana chiroyli! Ukam hamma kodni o'chirgan edi, sizning qoidalaringiz esa hammasini joyiga qaytardi.",
        'Все страницы магазина снова красивые! Брат стёр весь код, а твои правила вернули всё на место.',
        'All the store’s pages look great again! My brother erased all the code, and your rules put everything back.') },
      { k: 'a', text: L3("Pazllar sahifasida chiziq tepaga tushdi: border-top uni faqat bitta tomonga chizadi, oddiy border esa to'rttasiga birdan.",
        'На странице головоломок линия легла сверху: border-top рисует её только на одной стороне, а обычный border сразу на всех четырёх.',
        'On the puzzles page the line landed on top: border-top draws it on one side only, while a plain border draws on all four at once.') },
      { k: 'b', text: L3("Xitni id ajratib turdi: u chiziqni bitta kartochkaga beradi, class esa hammasiga bergan bo'lardi.",
        'Хит выделил id: он даёт линию одной карточке, а класс дал бы её всем.',
        'The hit stood out thanks to an id: it gives a line to one card, while a class would give it to all of them.') },
      { k: 'c', text: L3("Chegirmalarda buzilgan joylar ham topildi: tushib qolgan px va soyadagi ortiqcha vergullar.",
        'В скидках нашлись и поломки: забытый px и лишние запятые в тени.',
        'The sale page had broken spots too: a forgotten px and extra commas in a shadow.') },
      { k: 'd', text: L3("Oxirgi sahifada esa o'yiningiz kartochkasini o'zingiz bezadingiz: burchak, soya va bitta tomonga chiziq.",
        'А на последней странице карточка твоей игры получила углы, тень и линию с одной стороны, и всё это твой код.',
        'And on the last page your game’s card got corners, a shadow and a line on one side, all of it your code.') },
      { k: null, text: L3("Keyingi darsda elementlar sahifada o'zini qanday tutishini bilib olamiz: ba'zilari butun qatorni to'ldiradi, boshqalari yonma-yon turadi. Ukamning qo'li unga ham yetmasin-chi! Ko'rishguncha!",
        'На следующем уроке узнаем, как элементы ведут себя на странице: одни занимают всю строку, другие стоят рядом. Пусть брат и до этого не дотянется! До встречи!',
        'Next lesson we’ll learn how elements behave on a page: some take the whole line, others sit side by side. Let’s keep my brother away from that one too! See you!') }
    ],
    roles: {
      a: L3("border-top: bitta tomon", 'border-top: одна сторона', 'border-top: one side'),
      b: L3("id: bitta kartochkaga", 'id: одной карточке', 'id: just one card'),
      c: L3("tuzatish: px, vergulsiz", 'починка: px, без запятых', 'fixing: px, no commas'),
      d: L3("o'z kartochkangiz", 'своя карточка', 'your own card')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
