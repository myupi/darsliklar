// Практика 2 «Кинотеатр Коди», ЧАСТЬ 2: class или id и своя страница (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 2: когда class, а когда id, знак у селектора, имя буква в букву, поломки, своя страница. Хук —
// вопрос Коди ученику («зал один, мест сотни — что дать названию зала: class или id?»); ответ — в первом задании, вывод
// к нему возвращается. Задания: т1 НОВОЕ — знак у селектора (у заголовка id, правило написано с точкой; рамка на селекторе),
// т2 НОВОЕ — правило по id целиком, т3 две поломки селекторов (прежнее т4: нет точки, большая буква), т4 своя страница
// (прежнее т5). Вывод Fin — прежний, с четырьмя вкладками и новым текстом.

const OLD = Object.assign({}, C);

Object.assign(P2, {
  zalTab: L3("Zal", 'Зал', 'Hall'),
  zalH: L3("Katta zal", 'Большой зал', 'Main hall'),
  front: L3("Oldingi joylar: ekran juda yaqin", 'Передние места: экран совсем рядом', 'Front seats: the screen is very close'),
  back: L3("Orqa joylar: butun zal ko'rinib turadi", 'Задние места: виден весь зал', 'Back seats: you can see the whole hall'),
  seats: L3("Jami 120 ta o'rindiq", 'Всего 120 кресел', '120 seats in total'),
  premTab: L3("Premyera", 'Премьера', 'Premiere'),
  premH: L3("Ertangi premyera", 'Завтрашняя премьера', 'Tomorrow’s premiere'),
  premFilm: L3("Film: Robot va mushuk", 'Фильм: Робот и кот', 'Film: The Robot and the Cat'),
  premTime: L3("Boshlanishi: soat 19:00", 'Начало: в 19:00', 'Starts at 19:00')
});
// Страница зала: у заголовка id, у двух абзацев класс joy («места»). Страница премьеры: у заголовка и у времени начала свой id.
const P2_ZAL = p2Make([['h1', 'id="zal"', P2.zalH], ['p', 'class="joy"', P2.front], ['p', 'class="joy"', P2.back], ['p', '', P2.seats]]);
const P2_PREM = p2Make([['h1', 'id="premyera"', P2.premH], ['p', '', P2.premFilm], ['p', 'id="vaqt"', P2.premTime]]);

// Четыре страницы части 2: зал, премьера, билеты и своя.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'pin', c: '#0FA38E', name: P2.zalTab, file: 'zal.html' },
  { ico: 'rocket', c: '#7C5CFA', name: P2.premTab, file: 'premyera.html' },
  { ico: 'cart', c: '#F59E0B', name: P2.tickets, file: 'chiptalar.html' },
  { ico: 'heart', c: '#E44D8A', name: P2.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «Zal»: страница и вкладка совпадают.
PR.hook = {
  page: P2_ZAL.page,
  css: ['  #zal { color: orange; }', '  .joy { color: teal; }', '  body { background-color: lightyellow; }']
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · знак у селектора: у заголовка id, а правило написано с точкой — заменить на решётку (рамка на селекторе).
  (pk) => cpTask(1, {
    kind: 'change-selector', single: true, code0: '.zal { color: blue; }', answer: '#zal { color: blue; }',
    page: P2_ZAL.page, htmlAid: P2_ZAL.aid, syms: ['{', '}', ':', ';', '.', '#'],
    goal: (D) => (p2Has(D, '#zal', 'color') && p2All(D, '#zal', 'blue') ? null : C.t1.no),
    sample: ['#logo { color: orange; }', '.sport { color: green; }'],
    drill: { single: true, code0: '#joy { color: green; }', answer: '.joy { color: green; }',
      goal: (D) => (p2Has(D, '.joy', 'color') && p2All(D, '.joy', 'green') ? null : C.t1.drillNo) }
  }),
  // Т2 · правило по id целиком: заголовок премьеры розовый (id — из HTML под браузером; h1 — своя причина).
  (pk) => cpTask(2, {
    kind: 'write-rule', code0: '', answer: '#premyera {\n  color: pink;\n}',
    page: P2_PREM.page, htmlAid: P2_PREM.aid, syms: ['{', '}', ':', ';', '#'],
    goal: (D) => {
      if (p2Has(D, '#premyera', 'color')) return p2All(D, '#premyera', 'pink') ? null : C.t2.no;
      return D.same(D.cs('h1', 'color'), 'pink') ? C.t2.tag : C.t2.no;
    },
    sample: ['#logo {', '  color: green;', '}'],
    drill: { code0: '', answer: '#vaqt { color: green; }', goal: (D) => (p2Has(D, '#vaqt', 'color') && p2All(D, '#vaqt', 'green') ? null : C.t2.drillNo) }
  }),
  // Т3 · починить два селектора: нет точки; Chegirma с большой буквы (в HTML — chegirma). Дополнительная — нет «#».
  (pk) => cpTask(3, {
    kind: 'fix', code0: 'narx { color: green; }\n.Chegirma { color: red; }',
    answer: '.narx { color: green; }\n.chegirma { color: red; }',
    page: P2_TICKETS.page, htmlAid: P2_TICKETS.aid, syms: ['{', '}', ':', ';', '.', '#'],
    goal: (D) => (p2All(D, '.narx', 'green') && p2All(D, '.chegirma', 'red') ? null : C.t3.no),
    sample: ['.sport { color: blue; }', '#logo { color: orange; }'],
    drill: { single: true, code0: 'kassa { color: purple; }', answer: '#kassa { color: purple; }',
      goal: (D) => (p2All(D, '#kassa', 'purple') ? null : C.t3.drillNo) }
  }),
  // Т4 · своя страница: заголовок через #id, роли через .class, фон body; заголовок не сливается с фоном.
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '',
    answer: '#nom { color: teal; }\n.rol { color: purple; }\nbody { background-color: lavender; }',
    page: P2_MINE.page,
    list: [
      { t: L3("#nom — rang", '#nom — цвет', '#nom — color'), ok: (D) => p2Has(D, '#nom', 'color') },
      { t: L3(".rol — rang", '.rol — цвет', '.rol — color'), ok: (D) => p2Has(D, '.rol', 'color') },
      { t: L3("body — fon", 'body — фон', 'body — background'), ok: (D) => p2Has(D, 'body', 'background-color') }
    ],
    goal: (D) => {
      if (!p2Has(D, '#nom', 'color')) return C.t4.needId;
      if (!p2Has(D, '.rol', 'color')) return C.t4.needCls;
      if (!p2Has(D, 'body', 'background-color')) return C.t4.needBody;
      if (D.same(D.cs('#nom', 'color'), D.cs('body', 'background-color'))) return C.t4.same;
      return null;
    },
    sample: ['#nom { color: crimson; }', '.rol { color: darkgreen; }', 'body { background-color: lightcyan; }'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining kinoteatri", 'Кинотеатр Коди', 'Kodi’s cinema'),
    say: L3("Sahifalarni bezashdan oldin sizdan bir maslahat so'rayman. Kinoteatrimda bitta zal bor, joylar esa yuzlab. Zalning nomiga class beramizmi yoki id? Hozircha o'ylab turing, javobini birga topamiz. Tepadagi to'rtta varaqda saytning qolgan sahifalari turibdi: zal, premyera, chiptalar va sizning filmingiz. Hammasi rangda turibdi, endi «Yangilash»ni bosing-chi.",
      'Прежде чем оформлять страницы, спрошу у тебя совета. В моём кинотеатре зал один, а мест сотни. Что дать названию зала: class или id? Пока подумай, ответ найдём вместе. В четырёх вкладках сверху остальные страницы сайта: зал, премьера, билеты и твой фильм. Всё в цвете, теперь нажми «Обновить».',
      'Before we style the pages, I need your advice. My cinema has one hall and hundreds of seats. Should the hall’s name get a class or an id? Think about it for now, we’ll find the answer together. The four tabs at the top hold the rest of the site: the hall, the premiere, the tickets and your own film. Everything is colorful, now tap “Refresh”.'),
    broke: L3("Ekran yana o'chdi! Sahifadagi hamma rang bir zumda yo'qolib, varaqlar ham so'nib qoldi.",
      'Экран снова погас! Все цвета на странице исчезли в один миг, а вкладки потухли.',
      'The screen went dark again! All the colors on the page vanished at once, and the tabs went dark.'),
    done: L3("Zal ham, joylar ham o'z nomida turibdi: HTML buzilmabdi. Savolimga javobni birinchi sahifadayoq topamiz. Keyin premyera sahifasini bezaymiz, ikkita buzilgan selektorni tuzatamiz, eng oxirgi sahifada esa sizning filmingiz turadi.",
      'И зал, и места на месте со своими именами: HTML не пострадал. Ответ на мой вопрос найдём уже на первой странице. Потом оформим премьеру, починим два сломанных селектора, а на последней странице будет твой фильм.',
      'The hall and the seats are in place with their names: the HTML wasn’t hurt. We’ll find the answer to my question on the very first page. Then we’ll style the premiere, fix two broken selectors, and the last page holds your own film.'),
    ask: OLD.s1.ask,
    askDone: L3("class yoki id, tuzatish va o'z filmingiz", 'class или id, починка и свой фильм', 'class or id, fixing and your own film')
  },
  t1: {
    eyebrow: L3("Zal", 'Зал', 'Hall'),
    say: L3("Savolimning javobini zal sahifasidan izlaymiz. Bu yerda qoida bor, lekin sarlavha hali bo'yalmayapti: selektor sahifadan hech narsani topa olmayapti. HTML kodiga qarang-chi: zal sarlavhasining nomi class atributida yozilganmi yoki id atributida? Shunga qarab selektorning belgisini almashtiring.",
      'Ответ на мой вопрос поищем на странице зала. Правило здесь есть, но заголовок не красится: селектор ничего не находит на странице. Посмотри в HTML: имя заголовка зала записано в атрибуте class или в атрибуте id? По нему замени знак в селекторе.',
      'Let’s look for the answer to my question on the hall page. There’s a rule here, but the heading isn’t colored: the selector finds nothing on the page. Look at the HTML: is the hall heading’s name written in the class attribute or in the id attribute? Change the sign in the selector accordingly.'),
    ask: L3("Zal sarlavhasini ko'k qiling", 'Сделай заголовок зала синим', 'Make the hall heading blue'),
    ok: L3("Topdingiz! Zal bitta, shuning uchun sarlavhasiga id berilgan. Savolimning javobi ham shu ekan: yagona narsaga id beramiz, ko'p narsaga class.",
      'Есть! Зал один, поэтому у заголовка id. Вот и ответ на мой вопрос: единственной вещи дают id, многим вещам — class.',
      'Got it! There’s one hall, so the heading has an id. That’s the answer to my question: a one-of-a-kind thing gets an id, many things get a class.'),
    hints: [
      L3("HTML kodidagi sarlavhaga qarang-chi: zal nomi qaysi atributning ichida turibdi, class atributidami yoki id atributida?",
        'Посмотри на заголовок в HTML: имя zal стоит внутри какого атрибута, class или id?',
        'Look at the heading in the HTML: which attribute holds the name zal, class or id?'),
      L3("Sarlavhada id atributi turibdi. id nomining oldiga nuqta emas, panjara belgisi qo'yiladi. Qoidadagi qolgan hamma narsa joyida, birinchi belgini almashtirsangiz bas.",
        'У заголовка атрибут id. Перед именем id ставят не точку, а решётку. Всё остальное в правиле на месте, достаточно заменить первый знак.',
        'The heading has an id attribute. An id name gets a hash sign, not a dot. Everything else in the rule is in place, you only need to replace the first sign.'),
      L3("Kod ostida ikkita namuna bor: birining oldida panjara belgisi, ikkinchisining oldida nuqta. Sarlavhangizga qaysi biri mos kelishini o'zingiz hal qiling.",
        'Под кодом два образца: у одного впереди решётка, у другого точка. Какой из них подходит твоему заголовку, реши сам.',
        'There are two examples under the code: one starts with a hash sign, the other with a dot. Decide for yourself which one fits your heading.')
    ],
    no: L3("Sarlavha hali id orqali tanlanmadi. Bu mashqda aynan id bilan tanlash kerak: panjara belgisi bilan zal yozing.",
      'Заголовок ещё не выбран по id. В этом задании нужно выбрать именно по id: решётка и zal.',
      'The heading isn’t picked by id yet. This task needs picking by id: a hash sign and zal.'),
    drill: L3("aksincha, joylar bo'yalmayapti: belgini to'g'rilang", 'теперь наоборот: места не красятся, поправь знак', 'now the other way round: the seats aren’t colored, fix the sign'),
    drillNo: L3("Selektor joylarni topa olmadi, shuning uchun rang tushmadi. Ular class bilan berilgan, class nomining oldida esa nuqta turadi.",
      'Селектор не нашёл места, поэтому цвет не лёг. У них класс, а перед именем класса стоит точка.',
      'The selector didn’t find the seats, so the color didn’t land. They have a class, and a class name gets a dot.')
  },
  t2: {
    eyebrow: L3("Premyera", 'Премьера', 'Premiere'),
    say: L3("Premyera ertaga, sahifasi esa hali bezalmagan: kodning o'zi yo'q. Sarlavha pushti rangda tursin, abzaslar esa o'z holicha qolsin. Qoidani boshidan o'zingiz yozasiz, selektorni to'g'ri tanlash uchun esa HTML kodiga bir qarang.",
      'Премьера завтра, а страница ещё не оформлена: кода нет совсем. Пусть заголовок будет розовым, а абзацы останутся как есть. Правило ты напишешь с начала, а чтобы верно выбрать селектор, загляни в HTML.',
      'The premiere is tomorrow, and the page isn’t styled yet: there’s no code at all. Let the heading be pink and the paragraphs stay as they are. You’ll write the rule from the start, and to pick the selector right, check the HTML.'),
    ask: L3("Premyera sarlavhasini pushti qiling: qoidani o'zingiz yozing", 'Сделай заголовок премьеры розовым: пиши правило сам', 'Make the premiere heading pink: write the rule yourself'),
    ok: L3("Barakalla! Panjara belgisi o'z ishini qildi: pushti rang faqat sarlavhaga tushdi, abzaslar esa o'zgarmadi.",
      'Молодец! Решётка сработала: розовый достался только заголовку, а абзацы не изменились.',
      'Well done! The hash sign did its job: only the heading turned pink, and the paragraphs didn’t change.'),
    hints: [
      L3("Sahifada bunday sarlavha nechta: bitta yoki bir nechta? Yagona narsaga qaysi atribut berilishini esingizga tushiring.",
        'Сколько таких заголовков на странице: один или несколько? Вспомни, какой атрибут дают единственной вещи.',
        'How many headings like this are on the page: one or several? Recall which attribute a one-of-a-kind thing gets.'),
      L3("Sarlavhada id atributi bor ekan, nomi premyera. Selektor panjara belgisidan va shu nomdan yasaladi, qavslar ichida esa color bilan pink turadi.",
        'У заголовка атрибут id, и имя у него premyera. Селектор состоит из решётки и этого имени, а внутри скобок стоят color и pink.',
        'The heading has an id attribute, and its name is premyera. The selector is made of a hash sign and that name, and color and pink go inside the braces.'),
      L3("Namunada qoida uch qatorga yozilgan: selektor, qavslar ichidagi bitta qator va yopuvchi qavs. Siz ham shunday uch qator yozing.",
        'В образце правило записано в три строки: селектор, одна строка в скобках и закрывающая скобка. Напиши такие же три строки.',
        'In the example the rule takes three lines: the selector, one line inside the braces and the closing brace. Write the same three lines.')
    ],
    tag: L3("h1 ham sarlavhani pushti qildi, lekin bu mashqda boshqa gap: sarlavhani id nomi bilan tanlang, ya'ni panjara belgisi va premyera yozing.",
      'h1 тоже покрасил заголовок в розовый, но в этом задании другая цель: выбери заголовок по имени id, то есть напиши решётку и premyera.',
      'h1 colored the heading pink too, but this task has another goal: pick the heading by its id name, that is, write a hash sign and premyera.'),
    no: L3("Premyera sarlavhasi hali pushti emas. Qoida panjara belgisi bilan premyera nomini tanlab, color xususiyatiga pink qiymatini berishi kerak.",
      'Заголовок премьеры пока не розовый. Правило должно выбрать имя premyera с решёткой и дать свойству color значение pink.',
      'The premiere heading isn’t pink yet. The rule has to pick the name premyera with a hash sign and give the color property the value pink.'),
    drill: L3("boshlanish vaqtini ham yashil qiling: uning id nomi HTML kodida bor", 'теперь сделай время начала зелёным: его id тоже есть в HTML', 'now make the start time green: its id is in the HTML too'),
    drillNo: L3("Vaqt yozilgan abzas yashil bo'lmadi. Uning id nomini HTML kodidan oling-da, oldiga panjara belgisini qo'ying.",
      'Абзац со временем не стал зелёным. Возьми его имя id из HTML и поставь перед ним решётку.',
      'The paragraph with the time didn’t turn green. Take its id name from the HTML and put a hash sign before it.')
  },
  t3: {
    eyebrow: OLD.t4.eyebrow,
    say: L3("Chiptalar sahifasi uchun eski daftarimdan ikkita qoida topdim. Ular bir paytlar ishlagan edi, hozir esa sahifa rangsiz turibdi. Sizningcha, nimaga? HTML kodi bilan solishtirib ko'ring-da, ikkala selektorni tuzating.",
      'Для страницы билетов я нашёл в старой тетради два правила. Когда-то они работали, а сейчас страница без цветов. Как думаешь, почему? Сверь их с HTML и почини оба селектора.',
      'For the tickets page I found two rules in my old notebook. They used to work, but now the page has no colors. Why do you think that is? Compare them with the HTML and fix both selectors.'),
    ask: OLD.t4.ask,
    ok: OLD.t4.ok,
    hints: [OLD.t4.hints[0], OLD.t4.hints[1],
      L3("Namunadagi selektorlarni bir-bir ko'zdan kechiring: oldin belgi, keyin kichik harflar bilan nom. Qoidalaringizdagi ikkala selektorni ham shu tartibga soling.",
        'Посмотри на селекторы в образце по одному: сначала знак, потом имя маленькими буквами. Приведи оба селектора в своих правилах к такому порядку.',
        'Go through the selectors in the example one by one: a sign first, then the name in lowercase. Put both selectors in your rules into the same order.')],
    no: L3("Ikkala selektor ham o'z elementini topdi. Qolgan ish rangda: narxlar green, chegirma red bo'lsin.",
      'Оба селектора нашли свои элементы. Осталось с цветом: цены green, скидка red.',
      'Both selectors found their elements. What’s left is the color: the prices are green, the discount is red.'),
    drill: OLD.t4.drill,
    drillNo: L3("Qarang-chi: sarlavhada class emas, id turibdi. id nomining oldiga panjara belgisi qo'yiladi, binafsha rang esa purple deyiladi.",
      'Посмотри: у заголовка не класс, а id. Перед именем id ставят решётку, а фиолетовый — это purple.',
      'Look: the heading has an id, not a class. A hash sign goes before an id name, and purple is purple.')
  },
  t4: {
    eyebrow: OLD.t5.eyebrow,
    say: L3("Oxirgi varaq butunlay sizniki: unda o'zingizning filmingiz turadi. Uni uchta qoida bilan bezaysiz: sarlavha nom degan id orqali, rollar rol degan class orqali, butun sahifaning foni esa body orqali. Ranglarni o'zingiz tanlaysiz, faqat sarlavha fon bilan bir xil rangda bo'lib qolmasin. Nima tayyor bo'lgani oyna ostidagi ro'yxatda belgilanib boradi.",
      'Последняя вкладка целиком твоя: на ней твой собственный фильм. Оформи его тремя правилами: заголовок через id nom, роли через класс rol, а фон всей страницы через body. Цвета выбирай сам, только пусть заголовок не сольётся с фоном. Под окном видно, что уже готово.',
      'The last tab is all yours: it holds your own film. Style it with three rules: the heading by the id nom, the roles by the class rol, and the whole page background with body. Pick the colors yourself, just don’t let the heading blend into the background. Under the window you can see what’s done.'),
    ask: OLD.t5.ask,
    ok: OLD.t5.ok,
    hints: OLD.t5.hints,
    needId: OLD.t5.needId,
    needCls: OLD.t5.needCls,
    needBody: OLD.t5.needBody,
    same: OLD.t5.same
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Kinoteatrimning hamma sahifasi yana rangga to'ldi, eng oxirgisi esa o'zingizning filmingiz! Ekran endi o'chib qolmaydi: bu ranglarni sizning selektorlaringiz ushlab turibdi.",
        'Все страницы кинотеатра снова в цвете, а последняя — твой собственный фильм! Теперь экран не погаснет: эти цвета держат твои селекторы.',
        'All the cinema pages are colorful again, and the last one is your own film! The screen won’t go dark now: these colors are held by your selectors.') },
      { k: 'a', text: L3("Esingizdami, men zalning nomiga class beramizmi yoki id, deb so'ragandim? Zal bitta, shuning uchun unga id beramiz.",
        'Помнишь, я спрашивал: что дать названию зала, class или id? Зал один, поэтому ему даём id.',
        'Remember, I asked what to give the hall’s name, a class or an id? There’s one hall, so it gets an id.') },
      { k: 'b', text: L3("Joylar esa ko'p va bir xil, shuning uchun ularga class beramiz.",
        'А мест много, и они одинаковые, поэтому им даём class.',
        'The seats are many and alike, so they get a class.') },
      { k: 'c', text: L3("Nomni HTML kodidagidek, harfma-harf yozamiz: katta harf bilan boshlangan nom kichik harfli nomdan boshqa nom bo'ladi.",
        'Имя пишем так, как в HTML, буква в букву: имя с большой буквы — это другое имя, чем с маленькой.',
        'We write the name exactly as in the HTML, letter for letter: a name with a capital letter is not the same name as one in lowercase.') },
      { k: 'd', text: L3("Selektor ishlamay qolsa, uch narsani tekshirasiz: belgi to'g'rimi, nom harfma-harf bir xilmi va u nom HTML kodida bormi.",
        'Если селектор не работает, проверяешь три вещи: верный ли знак, совпадает ли имя буква в букву и есть ли это имя в HTML.',
        'If a selector doesn’t work, you check three things: is the sign right, does the name match letter for letter, and is that name in the HTML.') },
      { k: null, text: L3("Endi siz nimani bo'yashni ham, uni qanday topishni ham bilasiz. Keyingi darsda ranglarni yozishning yangi usullarini o'rganamiz, shundan keyin kinoteatrning afishalari yanada yorqin bo'ladi. Ko'rishguncha!",
        'Теперь ты знаешь и что красить, и как это найти. На следующем уроке изучим новые способы записать цвет, и афиши кинотеатра станут ещё ярче. До встречи!',
        'Now you know both what to color and how to find it. Next lesson we’ll learn new ways to write a color, and the cinema’s posters will get even brighter. See you!') }
    ],
    roles: {
      a: L3("bitta narsa: #id", 'одна вещь: #id', 'one thing: #id'),
      b: L3("ko'p narsa: .class", 'много вещей: .class', 'many things: .class'),
      c: L3("nom: harfma-harf", 'имя: буква в букву', 'name: letter for letter'),
      d: L3("tuzatish: «.», «#» va nom", 'починка: «.», «#» и имя', 'fixing: “.”, “#” and the name')
    },
    ask: OLD.fin.ask
  }
});
