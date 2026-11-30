// Практика 7 «Ремонт кинотеатра», ЧАСТЬ 2: margin и ширина коробки (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 7: margin (внешний отступ, раздвигает соседей, фон не растёт), box-sizing: border-box (width — для всей
// коробки), поломки (рамка без вида линии, padding вместо margin), своя заметка из padding, border и margin.
// Хук — «утро после открытия»: Коди запустил обновление на ночь, утром сайт ещё в стилях, «Обновить» — и стили уходят.
// Задания: т1 НОВОЕ — заменить число в margin (4px → 24px; рамка в строке), т2 билет шириной с линейку (прежнее т2, без правки),
// т3 две поломки в меню буфета (прежнее т4; цель — тот же margin, но «двадцать» названо в реплике), т4 своя афиша (прежнее т5).
// Вывод Fin — тот же экран, новый текст.

Object.assign(P7, {
  contacts: L3("Aloqa", 'Контакты', 'Contacts'),
  addr: L3("Manzil: Kino ko'chasi, 5", 'Адрес: улица Кино, 5', 'Address: 5 Cinema Street'),
  hours: L3("Ish vaqti: 10:00 dan 23:00 gacha", 'Работаем с 10:00 до 23:00', 'Open from 10 am to 11 pm')
});

// Четыре страницы части 2: контакты (новая), билеты и буфет (прежние), своя афиша.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'mail', c: '#FA4F28', name: P7.contacts, file: 'contacts.html' },
  { ico: 'star', c: '#7C5CFA', name: P7.tickets, file: 'tickets.html' },
  { ico: 'cup', c: '#F59E0B', name: P7.bar, file: 'snacks.html' },
  { ico: 'palette', c: '#0FA38E', name: P7.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «Контакты»: страница и вкладка совпадают (здесь внешний отступ уже пройден).
PR.hook = {
  page: p7Page(P7.contacts, P7.addr, P7.hours),
  css: ['  h1 { border: 3px solid orange; }', '  p { padding: 10px; margin: 20px; }']
};

// Прежнее т2 (билет шириной с линейку) переходит как есть: оно уже т2, его проверка берёт тексты C.t2.no и C.t2.other.
const T2_OLD = PR.tasks[1];
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: заменить число в margin: между абзацами контактов 4px → 24px (рамка в строке).
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: 'p { margin: 4px; }', answer: 'p { margin: 24px; }',
    page: p7Page(P7.contacts, P7.addr, P7.hours),
    goal: (D) => (p7Is(D, 'p', 'margin-top', 24) ? null : C.t1.no),
    sample: ['h1 { margin: 30px; }'],
    drill: { single: true, code0: 'p { margin: 4px; }', answer: 'p { margin: 40px; }',
      goal: (D) => (p7Is(D, 'p', 'margin-top', 40) ? null : C.t1.drillNo) }
  }),
  T2_OLD,
  // Т3 · найти и починить две поломки: рамка без вида линии и padding вместо margin (прежнее т4; в цели — «двадцать»).
  (pk) => cpTask(3, {
    kind: 'fix', code0: '.menu { border: 3px orange; }\np { padding: 20px; }',
    answer: '.menu { border: 3px solid orange; }\np { margin: 20px; }',
    page: p7Menu,
    goal: (D) => {
      if (!p7Line(D, '.menu')) return /border/i.test(D.code) ? C.t3.noLine : C.t3.noFrame;
      if (parseFloat(D.cs('p', 'padding-top')) > 8) return C.t3.fat;
      if (parseFloat(D.cs('p', 'margin-top')) < 19.5) return C.t3.no;
      return null;
    },
    sample: ['.box { border: 2px solid gray; }', 'h1 { margin: 10px; }'],
    drill: { single: true, code0: 'p { padding: 12; }', answer: 'p { padding: 12px; }',
      goal: (D) => (p7Is(D, 'p', 'padding-top', 12) ? null : C.t3.drillNo) }
  }),
  // Т4 · своя афиша: padding, border (видна) и margin — значения любые (прежнее т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '', answer: 'p { padding: 12px; border: 2px solid teal; margin: 16px; }',
    page: p7Page(P7.mine, P7.mine1),
    list: [
      { t: L3("padding", 'padding', 'padding'), ok: (D) => p7Any(D, 'padding-top') },
      { t: L3("border", 'border', 'border'), ok: (D) => p7Line(D, 'p') || p7Line(D, 'h1') },
      { t: L3("margin", 'margin', 'margin'), ok: (D) => p7Any(D, 'margin-top') }
    ],
    goal: (D) => {
      if (!p7Any(D, 'padding-top')) return C.t4.needPad;
      if (!p7Line(D, 'p') && !p7Line(D, 'h1')) return /border/i.test(D.code) ? C.t4.noLine : C.t4.needBorder;
      if (!p7Any(D, 'margin-top')) return C.t4.needMargin;
      return null;
    },
    sample: ['h1 {', '  padding: 8px;', '  border: 3px dotted crimson;', '  margin: 30px;', '}'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining kinoteatri", 'Кинотеатр Коди', 'Kodi’s cinema'),
    say: L3("Ochilish kunining ertasi keldi. Kecha kechqurun yangilanishni ishga tushirib, uxlab qolibman. Ertalab qarasam, saytning yangi qismi joyida: aloqa, chiptalar, bufet va sizning kinoteatringiz. Hammasi yaxshi ko'rinyapti, lekin yangilanish tugadimi yo'qmi, bilmayman. Qani, sahifani yangilab ko'ramiz: «Yangilash»ni bosing.",
      'Наутро после открытия кинотеатра. Вчера вечером я запустил обновление и уснул. Утром смотрю: новая часть сайта на месте, там контакты, билеты, буфет и твой кинотеатр. Всё выглядит хорошо, но закончилось ли обновление, не знаю. Давай обновим страницу: нажми «Обновить».',
      'The morning after the cinema opened. Last night I started the update and fell asleep. This morning I look: the new part of the site is in place with contacts, tickets, the snack bar and your cinema. Everything looks fine, but I don’t know whether the update has finished. Let’s refresh the page: tap “Refresh”.'),
    broke: L3("Yangilanish endigina tugabdi, bo'shliqlar bilan chegaralar esa u bilan birga ketibdi. Abzaslar bir-biriga yaqinlashib qoldi, tepadagi yorliqlar so'ndi.",
      'Обновление только что закончилось, а отступы и рамки ушли вместе с ним. Абзацы сблизились, вкладки сверху погасли.',
      'The update has only just finished, and the spacing and frames went away with it. The paragraphs moved closer together and the tabs at the top went dark.'),
    done: L3("Demak, tungi yangilanish ham kechagisi kabi ish qilibdi. Bugun tashqi bo'shliq bilan quti kengligini qaytaramiz: oldin aloqa sahifasi, keyin chiptalar va bufet. Oxirgi sahifada o'z kinoteatringizni bezaysiz.",
      'Выходит, ночное обновление сработало так же, как вчерашнее. Сегодня вернём внешний отступ и ширину коробки: сначала страница контактов, потом билеты и буфет. А на последней странице оформишь свой кинотеатр.',
      'So the overnight update acted just like yesterday’s. Today we bring back the outer space and the box width: first the contacts page, then the tickets and the snack bar. And on the last page you style your own cinema.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Tashqi bo'shliq, quti kengligi va o'z kinoteatringiz", 'Внешний отступ, ширина коробки и свой кинотеатр', 'Outer space, box width and your own cinema')
  },
  t1: {
    eyebrow: L3("Aloqa", 'Контакты', 'Contacts'),
    say: L3("Kinoteatrga kelganlar manzilni oldin aloqa sahifasidan qidiradi, u esa hozir juda zich: manzil bilan ish vaqti bir-biriga yaqin turibdi. Qoralama daftarimdan margin qoidasi chiqdi, lekin tashqi bo'shliq unda bor-yo'g'i to'rt piksel. Abzaslar orasini yigirma to'rt piksel qiling, qoidadagi sonni almashtirsangiz bo'ldi.",
      'Те, кто идёт в кинотеатр, сначала ищут адрес на странице контактов, а она сейчас очень тесная: адрес и время работы стоят близко друг к другу. В черновике нашлось правило margin, но внешний отступ в нём всего четыре пикселя. Сделай между абзацами двадцать четыре пикселя: замени число в правиле.',
      'People heading to the cinema look for the address on the contacts page first, and right now it’s very cramped: the address and the opening hours sit close together. My draft turned up a margin rule, but its outer space is only four pixels. Put twenty-four pixels between the paragraphs: change the number in the rule.'),
    ask: L3("Abzaslar orasi 24 piksel bo'lsin", 'Сделай между абзацами 24 пикселя', 'Put 24 pixels between the paragraphs'),
    ok: L3("Zo'r! Yozuvlar o'rtasida yaxshigina masofa paydo bo'ldi, o'qish ham osonlashdi.",
      'Здорово! Между строками появился приличный промежуток, читать стало проще.',
      'Great! A decent gap appeared between the lines, and it’s easier to read.'),
    hints: [
      L3("Abzaslar sarg'ish fonda turibdi, ular orasidagi bo'sh joy esa fonsiz. Bu qaysi bo'shliq: ichkimi yoki tashqi?",
        'Сами абзацы на жёлтом фоне, а промежуток между ними без фона. Какой это отступ: внутренний или внешний?',
        'The paragraphs themselves are on a yellow background, and the gap between them has none. Which space is it: inner or outer?'),
      L3("Bu tashqi bo'shliq, uni margin beradi. Qiymati yana son bilan px: yigirma to'rt piksel kerak, hozir esa to'rt.",
        'Это внешний отступ, его задаёт margin. Значение снова число и px: нужно двадцать четыре пикселя, а сейчас четыре.',
        'It’s the outer space, and margin sets it. The value is a number and px again: we need twenty-four pixels, and now it’s four.'),
      L3("Qoida oddiy: margin qiymatidagi son qancha katta bo'lsa, abzaslar bir-biridan shuncha uzoq turadi. To'rtni yigirma to'rtga almashtiring-da, «Tekshirish»ni bosing.",
        'Правило простое: чем больше число в margin, тем дальше абзацы друг от друга. Замени четыре на двадцать четыре и нажми «Проверить».',
        'The rule is simple: the bigger the number in margin, the further apart the paragraphs are. Change four to twenty-four and tap Check.')
    ],
    no: L3("Abzaslar orasi yigirma to'rt piksel bo'lishi kerak edi, hozirgi o'lcham boshqacha chiqdi. Qoidadagi sonni almashtiring.",
      'Между абзацами должно быть двадцать четыре пикселя, а сейчас размер другой. Поменяй число в правиле.',
      'There should be twenty-four pixels between the paragraphs, and the size is different now. Change the number in the rule.'),
    drill: L3("endi abzaslar orasini yanada kengroq qiling: 40 piksel", 'теперь сделай промежуток между абзацами ещё шире: 40 пикселей', 'now make the gap between the paragraphs even wider: 40 pixels'),
    drillNo: L3("Abzaslar orasi aniq qirq piksel bo'lishi kerak. margin qiymatidagi sonni tekshirib ko'ring.",
      'Между абзацами должно быть ровно сорок пикселей. Проверь число в margin.',
      'There must be exactly forty pixels between the paragraphs. Check the number in margin.')
  },
  t2: {
    eyebrow: L3("Chiptalar", 'Билеты', 'Tickets'),
    say: L3("Chiptalar sahifasida esa boshqa muammo bor. Chipta qoidalarining bir qismi yangilanishdan omon qolibdi: kengligi, ichki bo'shlig'i va chegarasi saqlangan. Tepadagi ko'k chizg'ich roppa-rosa ikki yuz piksel, chiptaning kengligi ham ikki yuz, lekin chipta chizg'ichdan kengroq chiqibdi. Sababi shuki, padding bilan chegara kenglikka qo'shilib ketyapti. Chiptani chizg'ichga tenglashtiring: qoidaga bitta xususiyat yozing.",
      'А на странице билетов другая беда. Часть правил билета пережила обновление: в них остались ширина, внутренний отступ и рамка. Синяя линейка сверху ровно двести пикселей, ширина билета тоже двести, но билет вышел шире линейки. Всё потому, что padding и рамка прибавляются к ширине. Сделай билет как линейка: впиши в правило одно свойство.',
      'But the tickets page has another problem. Part of the ticket’s rules survived the update: the width, the inner space and the frame are still there. The blue ruler on top is exactly two hundred pixels, and the ticket’s width is two hundred too, yet the ticket came out wider than the ruler. That’s because padding and the border are added to the width. Make the ticket as wide as the ruler: write one property in the rule.'),
    ask: L3("Chiptani chizg'ich bilan teng qiling", 'Сделай билет шириной с линейку', 'Make the ticket as wide as the ruler'),
    ok: L3("Ana, chipta chizg'ich bilan bir xil bo'ldi! Ichkaridagi joy esa o'zi torayib, padding bilan chegaraga o'rin berdi.",
      'Вот, билет как линейка! А место внутри само сузилось и уступило padding и рамке.',
      'There, the ticket matches the ruler! And the room inside narrowed by itself and made space for the padding and the border.'),
    hints: [
      L3("Darsdagi bir xususiyat esingizdami? U padding bilan chegara qo'shilsa ham, qutini width qiymatidagi kenglikda ushlab turardi.",
        'Помнишь свойство из урока? Оно держало коробку той ширины, что написана в width, даже с padding и рамкой.',
        'Remember the property from the lesson? It kept the box at the width written in width, padding and frame included.'),
      L3("Bu box-sizing, qiymati esa border-box bo'ladi. Ikki nuqtani va nuqtali vergulni unutmang.",
        'Это box-sizing, а значение — border-box. Не забудь двоеточие и точку с запятой.',
        'It’s box-sizing, and the value is border-box. Don’t forget the colon and the semicolon.'),
      L3("Kod tagidagi namunada box nomli quti shu qator bilan o'z kengligini saqlayapti. Qoidaning nomi boshqa, qatorning o'zi esa bir xil: uni chipta qoidasiga yozing.",
        'В образце под кодом коробка box держит свою ширину именно такой строкой. Имя правила другое, а сама строка та же: впиши её в правило билета.',
        'In the example under the code the box called box keeps its width with exactly this line. The rule’s name is different, but the line itself is the same: write it in the ticket’s rule.')
    ],
    no: L3("Chipta hozircha chizg'ichdan keng. Sababi: padding bilan chegara kenglikka qo'shilib ketyapti. Buni box-sizing to'xtata oladi.",
      'Билет пока шире линейки. Причина: padding и рамка прибавляются к ширине. Это останавливает box-sizing.',
      'The ticket is still wider than the ruler. The reason: padding and the border are added to the width. box-sizing stops that.'),
    other: L3("Chipta chizg'ichga teng bo'ldi, lekin boshqa yo'l bilan. Chegara bilan padding o'z joyida qolsin, kenglikni esa box-sizing ushlab tursin.",
      'Билет стал с линейку, но другим путём. Пусть рамка и padding остаются, а ширину держит box-sizing.',
      'The ticket matches the ruler, but in a different way. Keep the border and padding, and let box-sizing hold the width.'),
    drill: L3("endi VIP chiptani ham chizg'ichga tenglashtiring", 'теперь сделай с линейку и VIP-билет', 'now make the VIP ticket as wide as the ruler too'),
    drillNo: L3("VIP chipta hozircha chizg'ichdan kengroq. Unga ham box-sizing kerak bo'ladi.",
      'VIP-билет пока шире линейки. Ему тоже нужен box-sizing.',
      'The VIP ticket is still wider than the ruler. It needs box-sizing too.')
  },
  t3: {
    eyebrow: L3("Bufet", 'Буфет', 'Snack bar'),
    say: L3("Endi bufet menyusi. Uning qoidalarini internetdagi bir maslahat bo'yicha yozgandim: «Taomlar bir-biridan uzoqroq tursin desangiz, ularga padding bering». Natijada chegara chiqmadi, taomlar semirib ketdi, orasi esa o'sha-o'shaligicha qoldi. Kodda ikkita buzuq joy bor: ikkalasini toping-da, tuzating. Taomlar orasi yigirma piksel bo'lsin.",
      'Теперь меню буфета. Правила для него я писал по совету из интернета: «Хочешь, чтобы блюда стояли дальше друг от друга, дай им padding». В итоге рамка не появилась, блюда стали толще, а расстояние между ними осталось прежним. В коде два сломанных места: найди оба и почини. Между блюдами должно быть двадцать пикселей.',
      'Now the snack bar menu. I wrote its rules following a tip from the internet: “If you want the dishes further apart, give them padding.” As a result the frame didn’t show up, the dishes got fatter, and the gap between them stayed the same. The code has two broken spots: find both and fix them. There should be twenty pixels between the dishes.'),
    ask: L3("Ikkita buzuq joyni toping va tuzating", 'Найди и почини две поломки', 'Find and fix the two broken spots'),
    ok: L3("Menyu o'z o'rnini topdi: chegara chiqdi, taomlar orasi ham kengaydi!",
      'Меню встало на место: рамка появилась, а между блюдами стало свободнее!',
      'The menu is back in shape: the frame appeared and the dishes have room between them!'),
    hints: [
      L3("Chegaraning qiymatini sanab ko'ring-chi: uchala bo'lak ham bormi? Taomlarni bir-biridan uzoqlashtirish uchun esa qaysi bo'shliq kerak, ichkimi yoki tashqi?",
        'В значении рамки есть все три части? А чтобы раздвинуть блюда, какой нужен отступ: внутренний или внешний?',
        'Does the border’s value have all three parts? And to move the dishes apart, which space do you need: inner or outer?'),
      L3("border qiymatida chiziq turi tushib qolibdi, masalan, solid yo'q. Taomlarni esa padding emas, margin uzoqlashtiradi.",
        'В border нет вида линии, например solid. А раздвигает блюда margin, а не padding.',
        'border has no line type, like solid. And margin moves the dishes apart, not padding.'),
      L3("Kodni tuzatib bo'lgach, o'zingizdan so'rang: chegara qiymatida uchta bo'lak bormi? Taomlarni uzoqlashtiradigan xususiyat to'g'rimi? Kod tagida ishlaydigan namuna ham turibdi, uni solishtirib ko'ring.",
        'Поправив код, спроси себя: в значении рамки три части? Свойство, которое раздвигает блюда, то самое? Под кодом стоит рабочий образец, сравни с ним.',
        'After fixing the code, ask yourself: does the border’s value have three parts? Is the property that moves the dishes apart the right one? A working example is under the code, compare with it.')
    ],
    noLine: L3("Menyuning chegarasi ko'rinmayapti, chunki border qiymatida chiziq turi yetishmayapti. Masalan, solid qo'shib ko'ring.",
      'Рамки вокруг меню пока нет: в border не хватает вида линии. Например, solid.',
      'There’s no frame around the menu yet: border is missing a line type. For example, solid.'),
    noFrame: L3("Menyu atrofida chegara yo'q. border yozing, unda qalinlik, chiziq turi va rang bo'lsin.",
      'Вокруг меню нет рамки: напиши border с толщиной, видом линии и цветом.',
      'There’s no frame around the menu: write border with a thickness, a line type and a color.'),
    fat: L3("Chegara chiqdi! Lekin taomlar hali ham semiz: padding ichkaridan joy qo'shadi. Qo'shnilarni esa margin nari suradi.",
      'Рамка появилась! Но блюда всё ещё толстые: padding даёт место внутри. Раздвигает соседей margin.',
      'The frame is there! But the dishes are still fat: padding gives room inside. margin pushes the neighbours away.'),
    no: L3("Taomlar ozib qoldi, lekin hali bir-biriga yaqin. Ularni margin bilan uzoqlashtiring: yigirma piksel bering.",
      'Блюда похудели, но всё ещё близко друг к другу. Раздвинь их margin: дай двадцать пикселей.',
      'The dishes slimmed down, but they’re still close together. Move them apart with margin: give it twenty pixels.'),
    drill: L3("endi yana bitta buzuq qoidani tuzating", 'теперь почини ещё одно сломанное правило', 'now fix one more broken rule'),
    drillNo: L3("Taomlarda hali ichki bo'shliq paydo bo'lmadi. Son yonida px turishi kerak.",
      'Внутреннего отступа у блюд пока нет. Рядом с числом нужен px.',
      'The dishes have no inner space yet. A number needs px next to it.')
  },
  t4: {
    eyebrow: L3("Mening kinoteatrim", 'Мой кинотеатр', 'My cinema'),
    say: L3("Ertalabki tuzatishlar tugadi, oxirgi sahifa esa sizniki: o'z kinoteatringizning e'lonini bezang. Matnga ichki bo'shliq bering, atrofiga chegara chizing, tashqi bo'shliqni ham unutmang. Qiymatlarni o'zingiz tanlaysiz. Qaysi biri tayyorligini oyna ostidagi belgilardan ko'rib turasiz.",
      'Утренние правки закончены, а последняя страница твоя: оформи объявление своего кинотеатра. Дай тексту внутренний отступ, рамку и внешний отступ. Значения выбирай сам. Под окном видно, что уже готово.',
      'The morning fixes are done, and the last page is yours: style your own cinema’s announcement. Give the text inner space, a frame and outer space. Pick the values yourself. Under the window you can see what’s done.'),
    ask: L3("E'lonni bezang: padding, border, margin", 'Оформи объявление: padding, border, margin', 'Style the announcement: padding, border, margin'),
    ok: L3("Ajoyib! E'loningiz endi ozoda qutida turibdi: ichida joy bor, atrofida chegara, tashqarida esa qo'shnilar uchun masofa.",
      'Отлично! Твоё объявление теперь в аккуратной коробке: внутри есть место, вокруг рамка, а снаружи расстояние до соседей.',
      'Excellent! Your announcement now sits in a neat box: there’s room inside, a frame around it, and distance to its neighbours outside.'),
    hints: [
      L3("Qaysi xususiyatdan boshlaysiz? Bittasini yozing, sahifada nima o'zgarganini ko'ring, keyin keyingisiga o'ting.",
        'С какого свойства начнёшь? Напиши одно, посмотри, что изменилось на странице, потом переходи к следующему.',
        'Which property will you start with? Write one, see what changed on the page, then move on to the next.'),
      L3("p qoidasiga uchta xususiyat kerak: padding, border va margin. Chegarada chiziq turini unutmang, aks holda u ko'rinmaydi.",
        'Для p нужны три свойства: padding, border и margin. В рамке не забудь вид линии, иначе её не будет видно.',
        'For p you need three properties: padding, border and margin. Don’t forget the line type in the border, or it won’t show.'),
      L3("Uchta qator yetadi: padding, border va margin. Ularni bittalab qo'shing, oyna ostidagi belgilar ham bittalab yonadi. Uchalasi yonganda «Tekshirish»ni bosing.",
        'Хватит трёх строк: padding, border и margin. Добавляй их по одной, и значки под окном будут загораться по одному. Когда загорятся все три, нажми «Проверить».',
        'Three lines are enough: padding, border and margin. Add them one at a time, and the marks under the window will light up one by one. When all three are lit, tap Check.')
    ],
    needPad: L3("Ichki bo'shliq hali yo'q ekan. p qoidasiga padding yozing.",
      'Нет внутреннего отступа: напиши для p свойство padding.',
      'There’s no inner space: write padding for p.'),
    needBorder: L3("Chegara hali chizilmabdi. border yozing: qalinlik, chiziq turi va rang bo'lsin.",
      'Нет рамки: напиши border с толщиной, видом линии и цветом.',
      'There’s no frame: write border with a thickness, a line type and a color.'),
    noLine: L3("Chegara ko'rinmayapti, chunki chiziq turi yozilmagan. Masalan, solid yoki dashed qo'shing.",
      'Рамки не видно: у неё нет вида линии. Добавь, например, solid или dashed.',
      'The frame doesn’t show: it has no line type. Add solid or dashed, for example.'),
    needMargin: L3("Tashqi bo'shliq hali yo'q. margin ham yozing.",
      'Нет внешнего отступа: напиши margin.',
      'There’s no outer space: write margin.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, ertalabki yangilanishdan keyin ham kinoteatrning hamma sahifasi joyida! Endi yangilanishdan qo'rqmayman: bo'shliqlar bilan chegaralarni qanday qaytarishni bilib oldik.",
        'Все страницы кинотеатра на месте и после утреннего обновления! Теперь обновления меня не пугают: мы знаем, как вернуть отступы и рамки.',
        'All the cinema pages are in place even after the morning update! Updates don’t scare me anymore: we know how to bring back the spacing and the frames.') },
      { k: 'a', text: L3("margin qutining tashqarisida joy ochadi: u qo'shnilarni bir-biridan uzoqlashtiradi, fon esa kattalashmaydi.",
        'margin даёт место снаружи коробки: он отодвигает соседей друг от друга, а фон не растёт.',
        'margin makes room outside the box: it pushes neighbours apart, and the background doesn’t grow.') },
      { k: 'b', text: L3("box-sizing border-box chiptani chizg'ichga tenglashtirdi: endi width qiymatiga padding bilan chegara ham kiradi.",
        'box-sizing border-box сравнял билет с линейкой: теперь padding и рамка входят в width.',
        'box-sizing border-box made the ticket match the ruler: now padding and the border fit inside width.') },
      { k: 'c', text: L3("Tuzatishda ikki narsani esladik: chiziq turi bo'lmasa, chegara ko'rinmaydi, taomlar orasini esa padding emas, margin kengaytiradi.",
        'При починке мы вспомнили две вещи: без вида линии рамки не видно, а промежуток между блюдами расширяет margin, а не padding.',
        'While fixing we recalled two things: without a line type there’s no visible frame, and it’s margin, not padding, that widens the gap between the dishes.') },
      { k: 'd', text: L3("O'z e'loningizda uchalasini birga ishlatdingiz: padding, border va margin.",
        'В своём объявлении все три работают вместе: padding, border и margin.',
        'In your own announcement all three work together: padding, border and margin.') },
      { k: null, text: L3("Kartochkalarning burchaklarini yumaloqlash va ularga soya berish qoldi, buni keyingi darsda qilamiz. Kinoteatr esa tayyor, mehmonlarni kutamiz!",
        'Осталось скруглить углы карточек и дать им тень, этим займёмся на следующем уроке. А кинотеатр готов, ждём гостей!',
        'What’s left is rounding the cards’ corners and giving them a shadow, which we’ll do in the next lesson. The cinema is ready, we’re waiting for guests!') }
    ],
    roles: {
      a: L3("margin — tashqi", 'margin — снаружи', 'margin — outside'),
      b: L3("box-sizing: border-box", 'box-sizing: border-box', 'box-sizing: border-box'),
      c: L3("tuzatish: tur va margin", 'починка: вид линии и margin', 'fixing: line type and margin'),
      d: L3("padding · border · margin", 'padding · border · margin', 'padding · border · margin')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
