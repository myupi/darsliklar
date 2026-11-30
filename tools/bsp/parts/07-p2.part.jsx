// Практика 7 «Навигация сайта», ЧАСТЬ 2: Pagination — номера страниц (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 2 урока 7 (tools/qism/conf-bootstrap/07.mjs): pagination, page-item, page-link, active у li,
// justify-content-center; Navbar части 1 — опора (он на крючке и в своей странице). Хук — второе «обновление»: меню цело,
// у номеров страниц пропали слова. Задания:
//   т1 НОВОЕ — pagination в пустой class у ul (доп.: active у li второй страницы);
//   т2 НОВОЕ — justify-content-start → justify-content-center, слова раздела Alignment с сайта (доп.: justify-content-end);
//   т3 НОВОЕ — пример Pagination с сайта: скопировать, свои слова вместо Previous / Next, active у первой страницы
//              (доп.: номера посередине);
//   т4 — прежнее т5: своя страница (Navbar, номера с active, строка script с сайта). Вывод Fin — прежний, тексты под часть 2.

Object.assign(P7, {
  n2: L3("Robotimiz shahar musobaqasida g'olib bo'ldi!", 'Наш робот победил на городских соревнованиях!', 'Our robot won the city contest!'),
  t1p2: L3("Raqamlar", 'Номера', 'Numbers'), t2p2: L3("O'rtada", 'Посередине', 'Centered'), t3p2: L3("Pagination", 'Pagination', 'Pagination')
});
const P7_PRE2 = (pk) => P7_PRE.concat(P7_NEWS(pk), ['  <p>' + pk(P7.n2) + '</p>']);
const P7_DOCS_AL = { page: L3("Components · Pagination", 'Components · Pagination', 'Components · Pagination'), items: [
  { k: 'al', title: 'Alignment', chips: ['justify-content-center', 'justify-content-end'], copy: false }
] };
const P7_DOCS_PAG = { page: L3("Components · Pagination", 'Components · Pagination', 'Components · Pagination'), items: [
  { k: 'pag', title: 'Pagination · HTML', code: P7_SITE_PAG },
  { k: 'ac', title: 'Active state', chips: ['page-item active', 'page-link'], copy: false }
] };
// Пример сайта, подогнанный: свои слова у стрелок, active у первой страницы; center — дополнительная задача.
const p7Pag2 = (pk, center) => P7_SITE_PAG.split('\n').map((l) => '  ' + l).join('\n')
  .replace('>Previous<', '>' + pk(P7.prev) + '<').replace('>Next<', '>' + pk(P7.next) + '<')
  .replace('<li class="page-item"><a class="page-link" href="#">1<', '<li class="page-item active"><a class="page-link" href="#">1<')
  .replace('<ul class="pagination">', center ? '<ul class="pagination justify-content-center">' : '<ul class="pagination">');
const p7Cen = (D, w) => D.has(D.q('ul.pagination'), 'justify-content-' + w);

// Четыре страницы части 2: номера, посередине, Pagination с сайта и свой сайт.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P7.t1p2, file: 'raqamlar.html' },
  { ico: 'book', c: '#0FA38E', name: P7.t2p2, file: 'ortada.html' },
  { ico: 'mail', c: '#7C5CFA', name: P7.t3p2, file: 'pagination.html' },
  { ico: 'heart', c: '#E44D8A', name: P7.mine, file: 'my.html' }
);
// Крючок части 2: меню цело и до, и после сбоя; пропадают слова номеров страниц.
PR.hook = {
  vw: 800,
  doc: (pk, on) => P7_PRE.concat(p7Nav(pk), P7_NEWS(pk), ['  <p>' + pk(P7.n2) + '</p>'],
    on ? p7Pag(pk) : p7Pag(pk, { ul: false, li: [false, false, false, false, false], a: [false, false, false, false, false] }), P7_POST).join('\n')
};

const T5_TASK = PR.tasks[4];
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · пустой class у ul: pagination (доп.: active у второй страницы).
  (pk) => bpTask(1, {
    kind: 'write-class', vw: 800, pre: P7_PRE2(pk), post: P7_POST,
    code0: p7Pag(pk, { ul: '' }).join('\n'), answer: p7Pag(pk, { ul: 'pagination' }).join('\n'),
    goal: (D) => (p7Pager(D) ? null : C.t1.no),
    sample: ['<ul class="pagination">'],
    drill: { code0: p7Pag(pk, { ul: 'pagination', li: ['page-item', 'page-item', 'page-item', 'page-item', 'page-item'] }).join('\n'),
      answer: p7Pag(pk, { ul: 'pagination', act: 2 }).join('\n'),
      goal: (D) => (D.text('li.page-item.active') === '2' ? null : C.t1.drillNo) }
  }),
  // Т2 · номера у левого края: justify-content-start → justify-content-center (слова раздела Alignment).
  (pk) => bpTask(2, {
    kind: 'change-word', vw: 800, pre: P7_PRE2(pk), post: P7_POST, docs: () => P7_DOCS_AL,
    code0: p7Pag(pk, { ul: 'pagination justify-content-start' }).join('\n'), answer: p7Pag(pk).join('\n'),
    goal: (D) => (p7Cen(D, 'center') ? null : C.t2.no),
    sample: ['<ul class="pagination justify-content-center">'],
    drill: { code0: p7Pag(pk).join('\n'), answer: p7Pag(pk, { ul: 'pagination justify-content-end' }).join('\n'),
      goal: (D) => (p7Cen(D, 'end') ? null : C.t2.drillNo) }
  }),
  // Т3 · пример Pagination с сайта: свои слова у стрелок, active у первой страницы (доп.: посередине).
  (pk) => bpTask(3, {
    kind: 'copy-adapt', vw: 800, pre: P7_PRE2(pk), post: P7_POST, docs: () => P7_DOCS_PAG,
    code0: '', answer: p7Pag2(pk, false),
    goal: (D) => {
      if (!p7Pager(D)) return C.t3.noPag;
      const words = D.qa('a.page-link').map((a) => a.textContent.trim());
      if ((pk(P7.prev) !== 'Previous' && words.indexOf('Previous') >= 0) || (pk(P7.next) !== 'Next' && words.indexOf('Next') >= 0)) return C.t3.sample;
      if (D.q('li.page-item.active')) return null;
      return D.q('a.page-link.active') ? C.t3.actA : C.t3.act;
    },
    sample: ['<li class="page-item active"><a class="page-link" href="#">1</a></li>'],
    drill: { code0: p7Pag2(pk, false), answer: p7Pag2(pk, true),
      goal: (D) => (p7Cen(D, 'center') ? null : C.t3.drillNo) }
  }),
  // Т4 · прежнее т5: своя страница — Navbar, номера страниц с active, строка script с сайта.
  (pk, store) => {
    const t = T5_TASK(pk, store);
    return Object.assign(t, { id: 't4', num: 4, C: C.t4 });
  }
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
const T5_PREV = C.t5;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Sayt menyusi", 'Навигация сайта', 'Site navigation'),
    say: L3("Yana salom! Menyu satri tayyor, endi yangiliklar ham ko'payib ketdi. Ularning hammasi bitta sahifaga sig'maydi, shuning uchun pastda sahifa raqamlari turibdi. Bu safar yangilashga puxta tayyorlandim, hech narsa buzilmaydi. Sizningcha, shundaymi? Qani, «Yangilash»ni bosib ko'ramiz!",
      'Снова привет! Строка меню готова, а новостей стало много. Все на одну страницу не помещаются, поэтому внизу номера страниц. В этот раз я к обновлению подготовился как следует, так что ничего не сломается. Как думаешь, так и будет? Давай нажмём «Обновить».',
      'Hi again! The menu bar is ready, and now there’s lots of news. It doesn’t all fit on one page, so there are page numbers at the bottom. This time I prepared for the update properly, so nothing will break. Do you think so? Let’s tap “Refresh”.'),
    broke: L3("Voy, yana o'sha ahvol! Menyu satri joyida, lekin sahifa raqamlarining so'zlari o'chib ketibdi. Raqamlar oddiy ro'yxat bo'lib, bir-birining ostiga tushib qoldi. «Hech narsa buzilmaydi» degan gapim quruq gap ekan.",
      'Ой, опять то же самое! Строка меню на месте, а слова номеров страниц стёрлись. Номера стали простым списком друг под другом. Зря я говорил «ничего не сломается».',
      'Oh no, the same thing again! The menu bar is fine, but the page numbers’ words got erased. The numbers turned into a plain list, one under another. So much for “nothing will break”.'),
    done: L3("Xayriyat, teglar joyida turibdi, faqat class so'zlari yo'q. Endi navbat sizga! Oldin raqamlarni bir qatorga tizamiz, so'ng o'rtaga suramiz, keyin saytdan tayyor namunani olamiz. Oxirgi sahifa esa butunlay sizniki bo'ladi.",
      'Хорошо, что теги на месте, нет только слов class. Теперь твоя очередь! Сначала выстроим номера в ряд, потом поставим их посередине, потом возьмём готовый пример с сайта. А последняя страница будет полностью твоей.',
      'Luckily the tags are in place, only the class words are gone. Now it’s your turn! First we line the numbers up, then center them, then take a ready example from the site. And the last page will be all yours.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Raqamlar, o'rta, Pagination va o'z saytingiz", 'Номера, середина, Pagination и свой сайт', 'Numbers, centering, Pagination and your own site')
  },
  t1: {
    eyebrow: L3("Raqamlar", 'Номера', 'Numbers'),
    say: L3("Birinchi sahifadan boshlaymiz. Raqamlar bir-birining ostida turibdi, chunki ularni o'rab turgan ul tegining class qiymati bo'm-bo'sh. Darsda raqamlar qatorini qaysi so'z bilan boshlagan edik? Shu so'zni bo'sh joyga yozing.",
      'Начнём с первой страницы. Номера стоят друг под другом, потому что у тега ul вокруг них пустой class. Каким словом на уроке начинали ряд номеров? Впиши его в пустое место.',
      'Let’s start with the first page. The numbers sit one under another because the ul tag around them has an empty class. Which word started the row of numbers in the lesson? Write it in the empty spot.'),
    ask: L3("Raqamlar bir qatorga tizilsin", 'Пусть номера встанут в ряд', 'Line the numbers up in a row'),
    ok: L3("Ajoyib! Raqamlar bir qatorga tizilib, chiroyli tugmachalarga aylandi.", 'Отлично! Номера встали в ряд и превратились в аккуратные кнопки.', 'Great! The numbers lined up and turned into neat buttons.'),
    hints: [
      L3("Raqamlarni o'rab turgan ul tegiga qarang: uning class qiymati bo'sh.", 'Посмотри на тег ul вокруг номеров: его class пустой.', 'Look at the ul tag around the numbers: its class is empty.'),
      L3("li tegida page-item, a tegida page-link turibdi. Butun qatorni boshlaydigan ul tegiga esa pagination so'zi kerak.", 'У li стоит page-item, у a — page-link. А тегу ul, который начинает весь ряд, нужно слово pagination.', 'li has page-item and a has page-link. The ul tag that starts the whole row needs the word pagination.'),
      L3("Pastdagi namunada ul tegining class qiymati pagination. Bo'sh ramkaga ham shu so'zni yozing-da, «Tekshirish»ni bosing.", 'В образце у тега ul class — pagination. Впиши это слово в пустую рамку и нажми «Проверить».', 'In the example the ul tag’s class is pagination. Write that word in the empty frame and tap Check.')
    ],
    no: L3("Hechqisi yo'q! Raqamlar hali ham bir-birining ostida turibdi. ul tegiga pagination so'zi kerak.", 'Номера всё ещё друг под другом. Тегу ul нужно слово pagination.', 'The numbers are still stacked. The ul tag needs the word pagination.'),
    drill: L3("endi ikkinchi sahifani ochiq deb belgilang", 'теперь отметь открытой вторую страницу', 'now mark page two as the open one'),
    drillNo: L3("Ikkinchi sahifa hali ajralib turmaydi. active so'zi 2 raqamining li tegiga, page-item yoniga yoziladi.", 'Вторая страница пока не выделяется. Слово active пишут тегу li номера 2, рядом с page-item.', 'Page two doesn’t stand out yet. The word active goes on the li tag of number 2, next to page-item.')
  },
  t2: {
    eyebrow: L3("O'rtada", 'Посередине', 'Centered'),
    say: L3("Raqamlar qatorga tizildi-yu, lekin chap chekkaga yopishib qolibdi. Sahifaning o'rtasi bo'm-bo'sh turibdi. Kod ostida Bootstrap saytining Alignment bo'limi turibdi: u yerda raqamlarni o'rtaga suradigan so'z bor. justify-content-start o'rniga shu so'zni yozing.",
      'Номера встали в ряд, но прилипли к левому краю, а середина страницы пустая. Под кодом — раздел Alignment сайта Bootstrap: там есть слово, которое ставит номера посередине. Напиши его вместо justify-content-start.',
      'The numbers lined up, but they stuck to the left edge, and the middle of the page is empty. Under the code is the Alignment section of the Bootstrap site: it has a word that centers the numbers. Write it instead of justify-content-start.'),
    ask: L3("Raqamlar o'rtada tursin", 'Поставь номера посередине', 'Center the numbers'),
    ok: L3("Zo'r! Raqamlar sahifaning qoq o'rtasiga keldi.", 'Здорово! Номера встали ровно посередине страницы.', 'Great! The numbers are right in the middle of the page.'),
    hints: [
      L3("Saytdagi Alignment bo'limida ikkita so'z turibdi. Qaysi birining oxirida center turibdi?", 'В разделе Alignment на сайте два слова. У какого из них в конце стоит center?', 'The Alignment section on the site has two words. Which one ends in center?'),
      L3("justify-content so'zining oxiri raqamlar qayerda turishini aytadi: start boshini, center o'rtani, end esa oxirini bildiradi.", 'Конец слова justify-content говорит, где стоят номера: start — в начале, center — посередине, end — в конце.', 'The end of the justify-content word says where the numbers stand: start is the beginning, center the middle, end the end.'),
      L3("Solishtirib ko'ring: namunadagi ul tegida pagination bilan justify-content-center yonma-yon turibdi. Ramkadagi so'zni ham xuddi shunday qiling.", 'В образце у тега ul стоят рядом pagination и justify-content-center. Замени слово в рамке на такое же.', 'In the example the ul tag has pagination and justify-content-center side by side. Change the word in the frame to match.')
    ],
    no: L3("Raqamlar hali chap chekkada turibdi. O'rtaga suradigan so'z justify-content-center bo'ladi.", 'Номера всё ещё у левого края. Посередине их ставит justify-content-center.', 'The numbers are still at the left edge. justify-content-center puts them in the middle.'),
    drill: L3("endi raqamlarni o'ng chekkaga suring", 'теперь сдвинь номера к правому краю', 'now move the numbers to the right edge'),
    drillNo: L3("Raqamlar hali o'ngga o'tmadi. O'ng chekka end deyiladi, demak, justify-content-end yozing.", 'Номера пока не справа. Правый край — это end, значит, напиши justify-content-end.', 'The numbers aren’t on the right yet. The right edge is end, so write justify-content-end.')
  },
  t3: {
    eyebrow: L3("Pagination", 'Pagination', 'Pagination'),
    say: L3("Uchinchi sahifada raqamlar umuman yo'q! Ularni ham noldan yozmaymiz: Bootstrap saytida tayyor Pagination namunasi turibdi. Nusxalang-da, kodga qo'ying. Keyin moslang: Previous va Next o'rniga o'z so'zlaringizni yozing, birinchi sahifani esa active bilan belgilang.",
      'На третьей странице номеров нет совсем! И их писать с нуля не будем: на сайте Bootstrap есть готовый пример Pagination. Скопируй его и вставь в код. Потом подгони: вместо Previous и Next напиши свои слова, а первую страницу отметь словом active.',
      'The third page has no numbers at all! We won’t write them from scratch either: the Bootstrap site has a ready Pagination example. Copy it and paste it into the code. Then adapt it: write your own words instead of Previous and Next, and mark the first page with active.'),
    ask: L3("Saytdan Pagination oling va moslang", 'Возьми Pagination с сайта и подгони', 'Take Pagination from the site and adapt it'),
    ok: L3("Qoyil! Saytdagi raqamlar endi to'garak saytida ishlayapti.", 'Вот это да! Номера с сайта теперь работают на сайте кружка.', 'Wow! The site’s numbers now work on the club’s site.'),
    hints: [
      L3("Kod ostidagi kartada Pagination kodi turibdi, yonida nusxalash belgisi bor. Uni bosing, keyin «Qo'yish»ni bosing.", 'На карточке под кодом — код Pagination, рядом значок копирования. Нажми его, потом «Вставить».', 'The card under the code has the Pagination code with a copy icon next to it. Tap it, then Paste.'),
      L3("Qo'yilgan kodda Previous bilan Next so'zlarini o'zingiznikiga almashtiring. 1 raqamining li tegiga esa page-item yoniga active qo'shing.", 'Во вставленном коде замени Previous и Next на свои слова. А тегу li номера 1 добавь рядом с page-item слово active.', 'In the pasted code, replace Previous and Next with your own words. And add active next to page-item on the li tag of number 1.'),
      L3("Diqqat qiling: namunada active so'zi a tegida emas, li tegida turibdi. Kodingizda ham uni aynan li tegiga yozing.", 'В образце слово active стоит не у тега a, а у тега li. В своём коде тоже пиши его именно тегу li.', 'In the example the word active is on the li tag, not the a tag. Put it on the li tag in your code too.')
    ],
    noPag: L3("Sahifada raqamlar hali yo'q. Saytdan Pagination namunasini nusxalab, kodga qo'ying.", 'На странице пока нет номеров. Скопируй пример Pagination с сайта и вставь в код.', 'There are no numbers on the page yet. Copy the Pagination example from the site and paste it into the code.'),
    sample: L3("Raqamlarda hali saytdagi inglizcha Previous va Next so'zlari turibdi. Ularni o'z so'zlaringizga almashtiring.", 'На номерах ещё английские Previous и Next с сайта. Замени их своими словами.', 'The numbers still have the site’s English Previous and Next. Replace them with your own words.'),
    act: L3("Ochiq sahifa hali belgilanmagan. Birinchi raqamning li tegiga, page-item yoniga active yozing.", 'Открытая страница пока не отмечена. Напиши active тегу li первого номера, рядом с page-item.', 'The open page isn’t marked yet. Write active on the li tag of the first number, next to page-item.'),
    actA: L3("active so'zi a tegiga yozilibdi. Uni li tegiga ko'chiring: ochiq sahifani li belgilaydi.", 'Слово active попало к тегу a. Перенеси его к тегу li: открытую страницу отмечает li.', 'The word active ended up on the a tag. Move it to the li tag: li marks the open page.'),
    drill: L3("endi raqamlarni o'rtaga suring", 'теперь поставь номера посередине', 'now center the numbers'),
    drillNo: L3("Qatorni o'rtaga suradigan so'z hali yo'q. ul tegiga, pagination yoniga justify-content-center so'zini qo'shing.", 'Слова, которое ставит ряд посередине, пока нет. Добавь тегу ul рядом с pagination слово justify-content-center.', 'The word that centers the row isn’t there yet. Add justify-content-center next to pagination on the ul tag.')
  },
  t4: Object.assign({}, T5_PREV, {
    say: L3("Oxirgi sahifa sizniki: o'z saytingiz! Unda menyu satri ham, raqamlar ham bor, lekin so'zlari yo'q: satr rangsiz, nom va havolalarning class qiymati bo'sh, raqamlar oddiy, script qatori ham tushib qolgan. Oyna ostidagi to'rtta shartni bittalab bajaring, tayyorlari yashil bo'lib yonadi.",
      'Последняя страница твоя: твой собственный сайт! В ней есть и строка меню, и номера, но без слов: строка без цвета, у названия и ссылок пустой class, номера простые, а строки script нет. Выполни по одному четыре условия под окном — готовые загорятся зелёным.',
      'The last page is yours: your own site! It has a menu bar and numbers, but no words: the bar has no color, the name and links have empty classes, the numbers are plain, and the script line is missing. Meet the four conditions under the window one by one — the done ones light up green.'),
    hints: [T5_PREV.hints[0], T5_PREV.hints[1],
      L3("Ana, namunada beshta qator bor: satr, nom, havola, ochiq raqam va script. Kodingizdagi bo'sh class joylarini shu tartibda to'ldirib chiqing.", 'В образце пять строк: строка меню, название, ссылка, открытый номер и script. Заполни пустые class в своём коде в таком же порядке.', 'The example has five lines: the bar, the name, a link, the open number and script. Fill the empty classes in your code in the same order.')],
    act: L3("Ochiq sahifa belgilanmagan. Raqamlardan birining li tegiga page-item yoniga active yozing.", 'Открытая страница не отмечена. Напиши active тегу li одного из номеров, рядом с page-item.', 'The open page isn’t marked. Write active on one number’s li tag, next to page-item.')
  }),
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, menyu satri ham, sahifa raqamlari ham yana joyida! Qarang, bu sizning saytingiz.", 'Строка меню и номера страниц снова на месте! Смотри, это твой сайт.', 'The menu bar and the page numbers are back! Look, this is your site.') },
      { k: 'a', text: L3("Raqamlar qatori pagination so'zidan boshlanadi: har bir band page-item, uning ichidagi havola esa page-link bo'ladi.", 'Ряд номеров начинается со слова pagination: каждый пункт — page-item, а ссылка внутри — page-link.', 'The row of numbers starts with the word pagination: each item is page-item, and the link inside is page-link.') },
      { k: 'b', text: L3("Ochiq sahifani active belgilaydi, u li tegiga yoziladi. justify-content-center esa raqamlarni o'rtaga suradi.", 'Открытую страницу отмечает active, его пишут тегу li. А justify-content-center ставит номера посередине.', 'active marks the open page, and it goes on the li tag. And justify-content-center centers the numbers.') },
      { k: 'c', text: L3("Menyu satri ham esingizda: navbar, navbar-brand, nav-link va qora rang uchun data-bs-theme.", 'И строку меню ты помнишь: navbar, navbar-brand, nav-link и data-bs-theme для тёмного цвета.', 'And you remember the menu bar: navbar, navbar-brand, nav-link and data-bs-theme for the dark color.') },
      { k: 'd', text: L3("Tayyor namunani esa saytdan olasiz: nusxalaysiz, qo'yasiz va o'zingizga moslaysiz.", 'А готовый пример берёшь с сайта: копируешь, вставляешь и подгоняешь под себя.', 'And you take a ready example from the site: copy it, paste it and adapt it to yourself.') },
      { k: null, text: L3("Tabriklayman! Keyingi darsda Bootstrap formalarini yasaymiz. Ko'rishguncha!", 'Поздравляю! На следующем уроке соберём формы Bootstrap. До встречи!', 'Congratulations! Next lesson we’ll build Bootstrap forms. See you!') }
    ],
    roles: {
      a: L3("pagination · page-item · page-link", 'pagination · page-item · page-link', 'pagination · page-item · page-link'),
      b: L3("active · justify-content-center", 'active · justify-content-center', 'active · justify-content-center'),
      c: L3("navbar · nav-link · dark", 'navbar · nav-link · dark', 'navbar · nav-link · dark'),
      d: L3("saytdan: nusxa va moslash", 'с сайта: копия и подгонка', 'from the site: copy and adapt')
    },
    ask: L3("Saytingizga qarang", 'Посмотри на свой сайт', 'Look at your site')
  }
});
// Цели прежнего т5 читают тексты из C.t5 — пусть это те же тексты, что у т4.
C.t5 = C.t4;
