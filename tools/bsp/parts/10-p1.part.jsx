// Практика 10 «Страница турнира», ЧАСТЬ 1: выпадающее меню (tools/bsp/build-parts.mjs, 29.11.2026; сквозная практика 19).
// Тема — часть 1 урока 10: кнопка data-bs-toggle="menu", соседний div.menu с menu-item, строка script, меню с сайта,
// menu-header и menu-divider. Окна (dialog) здесь нет — это часть 2: хук и страницы заданий без кнопки «Yozilish».
// Задания: т1 прежнее, но слово кнопки не «dialog», а «menyu» (по-узбекски; дополнительная — «Menu» с большой буквы),
// т2 прежнее (menu в пустой class; дополнительная — menu-item), т3 НОВОЕ — меню с сайта (Components → Menu): скопировать,
// вставить, свои разделы и надпись кнопки (дополнительная — четвёртый пункт), т4 НОВОЕ — menu-header у двух h6 в открытом
// меню (как в уроке: menu show position-static; дополнительная — menu-divider между группами). Вывод E1 — страница т4.

const P9X = {
  t3: L3("Kun tartibi", 'Распорядок', 'Schedule'), t4: L3("Guruhlar", 'Группы', 'Groups'),
  h4: L3("Musobaqa bo'limlari", 'Разделы турнира', 'Contest sections'),
  g1: L3("Musobaqa", 'Турнир', 'Contest'), g2: L3("Aloqa", 'Связь', 'Contact'),
  tel: L3("Telefon", 'Телефон', 'Phone'), addr: L3("Manzil", 'Адрес', 'Address'),
  i4: L3("Aloqa", 'Контакты', 'Contacts')
};
const P9_DOCS_MENU = { page: L3("Components · Menu", 'Components · Menu', 'Components · Menu'), items: [
  { k: 'menu', title: 'Menu · HTML', code: P9_SITE_MENU }
] };
const P9_DOCS_HDR = { page: L3("Components · Menu", 'Components · Menu', 'Components · Menu'), items: [
  { k: 'hdr', title: 'Headers', chips: ['menu-header'], copy: false },
  { k: 'div', title: 'Dividers', chips: ['menu-divider'], copy: false }
] };
const p9T3Ans = (pk) => P9_SITE_MENU.split('\n').map((l) => '  ' + l).join('\n')
  .replace('Toggle menu', pk(P9.sec)).replace('Menu item 1', pk(P9.i1)).replace('Menu item 2', pk(P9.i2)).replace('Menu item 3', pk(P9.i3));
const p9T3Drill = (pk) => p9T3Ans(pk).replace('</a>\n  </div>', '</a>\n    <a class="menu-item" href="#">' + pk(P9X.i4) + '</a>\n  </div>');
// Меню открыто на месте (как в уроке 10: menu show position-static): две группы — заголовки h6, пункты, черта по желанию.
const p9Groups = (pk, hcls, hr) => ['  <div class="menu show position-static">',
  '    <h6' + p9c(hcls[0]) + '>' + pk(P9X.g1) + '</h6>',
  '    <a class="menu-item" href="#">' + pk(P9.i1) + '</a>',
  '    <a class="menu-item" href="#">' + pk(P9.i2) + '</a>']
  .concat(hr ? ['    <hr class="menu-divider">'] : [], [
    '    <h6' + p9c(hcls[1]) + '>' + pk(P9X.g2) + '</h6>',
    '    <a class="menu-item" href="#">' + pk(P9X.tel) + '</a>',
    '    <a class="menu-item" href="#">' + pk(P9X.addr) + '</a>',
    '  </div>']).join('\n');

// Четыре страницы части 1: меню, разделы (прежние), распорядок и группы (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P9.t1, file: 'menyu.html' },
  { ico: 'book', c: '#0FA38E', name: P9.t2, file: 'bolimlar.html' },
  { ico: 'mail', c: '#7C5CFA', name: P9X.t3, file: 'kun-tartibi.html' },
  { ico: 'leaf', c: '#F59E0B', name: P9X.t4, file: 'guruhlar.html' }
);
// Хук: страница с меню (окна в части 1 нет); после «Yangilash» слов меню нет — разделы видны простыми ссылками.
PR.hook = {
  vw: 480,
  doc: (pk, on) => P9_PRE(pk).concat(on ? [p9MenuBtn(pk)] : [p9MenuBtn(pk, { btn: false })], p9Menu(pk, on ? {} : { menu: false, items: [false, false, false] }), P9_POST).join('\n')
};
// Вывод части 1 — страница групп из т4.
PR.ownDefault = (pk) => P9_PRE(pk, P9X.h4).concat([p9Groups(pk, ['menu-header', 'menu-header'])], P9_POST).join('\n');
PR.next = L3("Dialog: sahifadagi oyna", 'Dialog: окно на странице', 'Dialog: a window on the page');

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · data-bs-toggle у кнопки меню: «menyu» (по-узбекски) → menu. Дополнительная — «Menu» с большой буквы.
  (pk) => bpTask(1, {
    kind: 'change-word', vw: 480, pre: P9_PRE(pk), post: P9_POST,
    code0: [p9MenuBtn(pk, { toggle: 'menyu' })].concat(p9Menu(pk)).join('\n'), answer: [p9MenuBtn(pk)].concat(p9Menu(pk)).join('\n'),
    goal: (D) => (p9MenuOk(D) ? null : C.t1.no),
    sample: ['<button … data-bs-toggle="menu">'],
    drill: { code0: [p9MenuBtn(pk, { toggle: 'Menu' })].concat(p9Menu(pk)).join('\n'), answer: [p9MenuBtn(pk)].concat(p9Menu(pk)).join('\n'),
      goal: (D) => (p9MenuOk(D) ? null : C.t1.drillNo) }
  }),
  // Т2 · пустой class у списка разделов: menu (без него ссылки видны всегда). Дополнительная — menu-item второго пункта.
  (pk) => bpTask(2, {
    kind: 'write-class', vw: 480, pre: P9_PRE(pk).concat([p9MenuBtn(pk)]), post: P9_POST,
    code0: p9Menu(pk, { menu: '' }).join('\n'), answer: p9Menu(pk).join('\n'),
    goal: (D) => {
      if (p9MenuOk(D)) return null;
      if (D.q('div.menu-item')) return C.t2.item;
      return C.t2.no;
    },
    sample: ['<div class="menu">', '  <a class="menu-item" href="#">…</a>'],
    drill: { code0: p9Menu(pk, { items: ['menu-item', '', 'menu-item'] }).join('\n'), answer: p9Menu(pk).join('\n'),
      goal: (D) => (D.qa('.menu > .menu-item').length === 3 ? null : C.t2.drillNo) }
  }),
  // Т3 · НОВОЕ: меню с сайта (Components → Menu) — скопировать, вставить, свои разделы и надпись кнопки.
  (pk) => bpTask(3, {
    kind: 'copy-adapt', vw: 480, pre: P9_PRE(pk, P9.h3), post: P9_POST, docs: () => P9_DOCS_MENU,
    code0: '', answer: p9T3Ans(pk),
    goal: (D) => {
      if (!D.q('.menu') || !p9MenuOk(D)) return C.t3.noMenu;
      if (p9Sample(D.q('.menu'))) return C.t3.sample;
      const b = D.q('[data-bs-toggle="menu"]');
      return b && /Toggle menu/.test(b.textContent) ? C.t3.btn : null;
    },
    sample: ['<button … data-bs-toggle="menu" …>', '  ' + pk(P9.sec), '</button>', '  <a class="menu-item" href="#">' + pk(P9.i1) + '</a>'],
    drill: { code0: p9T3Ans(pk), answer: p9T3Drill(pk),
      goal: (D) => (D.qa('.menu .menu-item').length >= 4 && !p9Sample(D.q('.menu')) ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: меню из двух групп — menu-header у обоих заголовков h6. Дополнительная — черта menu-divider между группами.
  (pk, store) => bpTask(4, {
    kind: 'fix', vw: 480, pre: P9_PRE(pk, P9X.h4), post: P9_POST, docs: () => P9_DOCS_HDR,
    code0: p9Groups(pk, [false, false]), answer: p9Groups(pk, ['menu-header', 'menu-header']),
    goal: (D) => {
      const h = D.qa('.menu h6');
      const n = h.filter((x) => x.classList.contains('menu-header')).length;
      if (!n) return C.t4.hdr;
      return n < h.length ? C.t4.hdr2 : null;
    },
    sample: ['<h6 class="menu-header">' + pk(P9X.g1) + '</h6>'],
    drill: { code0: p9Groups(pk, ['menu-header', 'menu-header']), answer: p9Groups(pk, ['menu-header', 'menu-header'], true),
      goal: (D) => (D.q('.menu > hr.menu-divider') ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myDoc', P9_PRE(pk, P9X.h4).concat([st.code.replace(/\s+$/, '')], P9_POST).join('\n'))
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: sahifadagi oyna", 'Следующий урок: окно на странице', 'Next lesson: a window on the page')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, фразы целей, drillNo; печатаются: eyebrow, ask, roles. ──
Object.assign(C.s1, {
  say: L3("Salom! Bu robotlar musobaqasining sahifasi. Bo'limlar tugmasini bosib ko'ring: menyu ochiladi, ichida qoidalar, jadval va g'oliblar bor. Saytda to'rtta sahifa bor. Hozir saytni yangilayman, qani, «Yangilash»ni bosing-chi!",
    'Привет! Это страница турнира роботов. Нажми «Разделы»: откроется меню, а в нём правила, расписание и победители. На сайте четыре страницы. Сейчас я обновлю сайт, нажми «Обновить».',
    'Hi! This is the robot contest page. Tap “Sections”: a menu opens with the rules, the schedule and the winners. The site has four pages. I’m about to update it, tap “Refresh”.'),
  broke: L3("Voy! Yangilashda menyuning so'zlari o'chib ketdi. Bo'limlar oddiy havolalarga aylanib, doim ko'rinib qoldi. Varaqlar ham o'chdi.",
    'Ой! При обновлении стёрлись слова меню. Разделы стали простыми ссылками и видны всегда. Вкладки погасли.',
    'Oh no! The update erased the menu words. The sections turned into plain links that are always visible. The tabs went dark.'),
  done: L3("Kodga qarang: teglar joyida, faqat so'zlar yo'q. Darsda menyuni uzun kodsiz yasagan edik-ku: bitta tugma, bitta quti va bir nechta so'z. Shu so'zlar bilan to'rtta sahifani birma-bir tuzatamiz, kodni esa siz yozasiz.",
    'Посмотри на код: теги на месте, нет только слов. На уроке мы делали меню без длинного кода: одна кнопка, одна коробка и несколько слов. Этими словами починим четыре страницы по одной, а код будешь писать ты.',
    'Look at the code: the tags are in place, only the words are gone. In the lesson we built a menu without long code: one button, one box and a few words. With those words let’s fix four pages one by one, and you’ll write the code.'),
  askDone: L3("To'rtta sahifada menyuni tiklaymiz", 'Восстановим меню на четырёх страницах', 'Let’s restore the menu on four pages')
});
C.t1 = {
  eyebrow: L3("Menyu", 'Меню', 'Menu'),
  say: L3("Birinchi sahifa: menyu. Bo'limlar tugmasini bosib ko'ring: hech narsa ochilmayapti! Men tugmaning so'zini o'zbekchalab menyu deb yozib qo'yibman. Bootstrap esa faqat o'z so'zini taniydi. Qani, to'g'rilang.",
    'Первая страница: меню. Нажми «Разделы»: ничего не открывается! Я написал слово кнопки по-узбекски: menyu. А Bootstrap понимает только своё слово. Поправь.',
    'The first page is the menu. Tap “Sections”: nothing opens! I wrote the button’s word the Uzbek way: menyu. But Bootstrap only understands its own word. Fix it.'),
  ask: L3("Tugma menyuni ochsin", 'Пусть кнопка открывает меню', 'Make the button open the menu'),
  ok: L3("Zo'r! Tugma endi menyuni ochadi. Bosib ko'ring!", 'Здорово! Теперь кнопка открывает меню. Нажми!', 'Great! Now the button opens the menu. Give it a tap!'),
  hints: [
    L3("Bo'limlar tugmasining data-bs-toggle qiymatiga qarang: u nima ochilishini aytadi.", 'Посмотри на data-bs-toggle у кнопки «Разделы»: он говорит, что открыть.', 'Look at data-bs-toggle on the Sections button: it says what to open.'),
    L3("Bootstrap so'zlari inglizcha yoziladi: menyu emas, menu. Shu so'zni ramkaga yozing.", 'Слова Bootstrap пишутся по-английски: не menyu, а menu. Впиши это слово в рамку.', 'Bootstrap words are written in English: not menyu but menu. Write that word in the frame.'),
    L3("Kod ostidagi namunada tugmaning data-bs-toggle qiymati bor. O'sha so'zni harfma-harf ko'chiring.", 'В образце под кодом есть значение data-bs-toggle кнопки. Перепиши это слово буква в букву.', 'The example under the code has the button’s data-bs-toggle value. Copy that word letter by letter.')
  ],
  no: L3("Tugma hali menyuni ochmayapti. Uning data-bs-toggle qiymati inglizcha harflar bilan menu bo'lsin.", 'Кнопка пока не открывает меню. Пусть её data-bs-toggle будет menu, английскими буквами.', 'The button doesn’t open the menu yet. Make its data-bs-toggle menu, in English letters.'),
  drill: L3("endi bu tugmani ham tuzating", 'теперь почини и эту кнопку', 'now fix this button too'),
  drillNo: L3("Bootstrap so'zlari kichik harf bilan yoziladi. Katta M harfini kichigiga almashtiring.", 'Слова Bootstrap пишутся маленькими буквами. Замени большую M на маленькую.', 'Bootstrap words are written in lowercase. Change the capital M to a small one.')
};
C.t2.hints = [C.t2.hints[0], C.t2.hints[1],
  L3("Namunada div tegining class qiymati ko'rsatilgan. Bo'sh qo'shtirnoq o'rtasiga xuddi shu so'zni yozing.", 'В образце показан class тега div. Впиши это же слово в пустые кавычки.', 'The example shows the div tag’s class. Write the same word in the empty quotes.')];
C.t3 = {
  eyebrow: L3("Kun tartibi", 'Распорядок', 'Schedule'),
  say: L3("Uchinchi sahifa: musobaqa kuni. Bu yerda menyu umuman yo'q. Bootstrap saytidagi Menu namunasini nusxalab, shu yerga qo'ying. Keyin uni moslang: tugmaga Bo'limlar deb, Menu item o'rniga esa bo'limlar nomini yozasiz.",
    'Третья страница: день турнира. Здесь меню совсем нет. Скопируй пример Menu с сайта Bootstrap и вставь сюда. Потом подгони его: на кнопке напиши «Разделы», а вместо Menu item — названия разделов.',
    'The third page is the contest day. There’s no menu here at all. Copy the Menu example from the Bootstrap site and paste it here. Then adapt it: write Sections on the button and section names instead of Menu item.'),
  ask: L3("Saytdan menyu oling va moslang", 'Возьми меню с сайта и подгони', 'Take a menu from the site and adapt it'),
  ok: L3("Qoyil! Saytdagi menyu endi musobaqa bo'limlarini ochyapti!", 'Вот это да! Меню с сайта теперь открывает разделы турнира!', 'Wow! The site’s menu now opens the contest sections!'),
  hints: [
    L3("Saytdagi Menu kodi yonida nusxalash belgisi bor: oldin uni, keyin Qo'yish tugmasini bosing.", 'Рядом с кодом Menu на сайте есть значок копирования: нажми его, потом «Вставить».', 'There’s a copy icon next to the Menu code on the site: tap it, then Paste.'),
    L3("Qo'yilgan kodda tugma ichida Toggle menu, havolalarda esa Menu item yozilgan. Ularni o'zbekcha nomlar bilan almashtiring: Bo'limlar, Qoidalar, Jadval, G'oliblar.", 'Во вставленном коде на кнопке написано Toggle menu, а в ссылках — Menu item. Замени их своими названиями: Разделы, Правила, Расписание, Победители.', 'In the pasted code the button says Toggle menu and the links say Menu item. Replace them with your own names: Sections, Rules, Schedule, Winners.'),
    L3("Namunaga qarang: tugmada Bo'limlar, birinchi havolada Qoidalar turibdi. Qolgan ikki havolaga ham bo'lim nomini yozing.", 'Посмотри на образец: на кнопке «Разделы», в первой ссылке «Правила». Двум другим ссылкам тоже напиши названия разделов.', 'Look at the example: the button says Sections and the first link says Rules. Write section names on the other two links as well.')
  ],
  noMenu: L3("Sahifada menyu hali yo'q. Saytdan Menu namunasini nusxalang va Qo'yish tugmasini bosing.", 'На странице пока нет меню. Скопируй пример Menu с сайта и нажми «Вставить».', 'There’s no menu on the page yet. Copy the Menu example from the site and tap Paste.'),
  sample: L3("Menyu ishlayapti, lekin havolalarda hali saytdagi Menu item yozuvi turibdi. Ularning o'rniga bo'limlar nomini yozing.", 'Меню работает, но в ссылках ещё Menu item с сайта. Напиши вместо них названия разделов.', 'The menu works, but the links still say Menu item from the site. Write section names instead.'),
  btn: L3("Havolalar tayyor! Faqat tugmada hali Toggle menu turibdi. Unga Bo'limlar deb yozing.", 'Ссылки готовы! Только на кнопке ещё Toggle menu. Напиши на ней «Разделы».', 'The links are ready! Only the button still says Toggle menu. Write Sections on it.'),
  drill: L3("endi menyuga yana bitta bo'lim qo'shing", 'теперь добавь в меню ещё один раздел', 'now add one more section to the menu'),
  drillNo: L3("Menyuda hali uchta havola bor. Oxirgisining ostiga menu-item so'zi bilan yana bitta havola qo'shing va unga bo'lim nomini yozing.", 'В меню пока три ссылки. Под последней добавь ещё одну со словом menu-item и напиши название раздела.', 'The menu still has three links. Under the last one, add another link with menu-item and write a section name.')
};
C.t4 = {
  eyebrow: L3("Guruhlar", 'Группы', 'Groups'),
  say: L3("To'rtinchi sahifa: musobaqa bo'limlari. Menyuda havolalar ko'payib ketdi, ularni ikki guruhga ajratmoqchiman: musobaqa va aloqa. Bu sahifada menyu ochiq turibdi, shunda o'zgarish darrov ko'rinadi. Guruh nomlari h6 tegida yozilgan, lekin hozircha oddiy qalin matnga o'xshaydi. Saytda menyu sarlavhasi uchun alohida so'z bor. Topib, ikkala sarlavhaga yozing.",
    'Четвёртая страница: разделы турнира. Пунктов в меню стало много, хочу разбить их на две группы: турнир и связь. Здесь меню открыто, чтобы изменения были видны сразу. Названия групп написаны в теге h6, но пока выглядят как обычный жирный текст. На сайте есть своё слово для заголовка меню. Найди его и впиши обоим заголовкам.',
    'The fourth page is the contest sections. The menu has a lot of items now, and I want to split them into two groups: contest and contact. The menu is open here, so you see changes right away. The group names are in h6 tags, but for now they look like plain bold text. The site has its own word for a menu header. Find it and write it on both headers.'),
  ask: L3("Ikkala guruh nomini menyu sarlavhasiga aylantiring", 'Сделай оба названия групп заголовками меню', 'Turn both group names into menu headers'),
  ok: L3("Ajoyib! Guruh nomlari endi kichik va kulrang, xuddi Bootstrap saytidagidek. Menyuni o'qish osonlashdi!", 'Отлично! Названия групп стали маленькими и серыми, как на сайте Bootstrap. Меню читается легче!', 'Great! The group names are now small and gray, just like on the Bootstrap site. The menu is easier to read!'),
  hints: [
    L3("Sayt kartochkasidagi Headers bo'limiga qarang: u yerda menyu sarlavhasining so'zi turibdi.", 'Посмотри на раздел Headers в карточке сайта: там слово для заголовка меню.', 'Look at the Headers section on the site card: the menu header word is there.'),
    L3("Menyu sarlavhasi menu-header deyiladi. Ikkala h6 tegiga class qo'shing va ichiga menu-header deb yozing.", 'Заголовок меню называется menu-header. Добавь обоим тегам h6 class и впиши в него menu-header.', 'A menu header is called menu-header. Add a class to both h6 tags and write menu-header in it.'),
    L3("Kod ostiga qarang: u yerda bitta h6 tegi to'liq yozilgan. Kodingizdagi ikkala sarlavhani ham shunday qiling.", 'В образце один тег h6 написан полностью. Сделай так оба заголовка в своём коде.', 'The example shows one full h6 tag. Make both headers in your code look like it.')
  ],
  hdr: L3("Guruh nomlari hali oddiy qalin matn bo'lib turibdi. h6 tegiga class qo'shing, uning ichiga menu-header yozing.", 'Названия групп пока обычный жирный текст. Добавь тегу h6 class и впиши в него menu-header.', 'The group names are still plain bold text. Add a class to the h6 tag and write menu-header in it.'),
  hdr2: L3("Bitta sarlavha tayyor! Ikkinchi h6 tegiga ham menu-header kerak.", 'Один заголовок готов! Второму тегу h6 тоже нужно menu-header.', 'One header is done! The second h6 tag needs menu-header too.'),
  drill: L3("endi guruhlar o'rtasiga chiziq qo'ying", 'теперь поставь черту между группами', 'now put a line between the groups'),
  drillNo: L3("Birinchi guruhning oxirgi havolasidan keyin hr tegini qo'ying, uning class qiymati menu-divider bo'lsin.", 'После последнего пункта первой группы поставь тег hr, а в его class напиши menu-divider.', 'After the last item of the first group, add an hr tag with menu-divider in its class.')
};
C.e1 = {
  eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
  say: [
    { k: null, text: L3("Mana, to'rtala sahifada menyu yana ochilyapti! Rahmat, buni siz tuzatdingiz.", 'На всех четырёх страницах меню снова открывается! Спасибо, это ты починил.', 'The menu opens again on all four pages! Thanks, you fixed it.') },
    { k: 'a', text: L3("Menyuni tugma ochadi: uning data-bs-toggle qiymati menu bo'ladi va faqat kichik inglizcha harflar bilan yoziladi.", 'Меню открывает кнопка: её data-bs-toggle — menu, только английскими маленькими буквами.', 'A button opens the menu: its data-bs-toggle is menu, only in small English letters.') },
    { k: 'b', text: L3("Havolalarni o'rab turgan quti menu deyiladi, har bir havola esa menu-item.", 'Коробка вокруг ссылок называется menu, а каждая ссылка — menu-item.', 'The box around the links is called menu, and each link is a menu-item.') },
    { k: 'c', text: L3("Havolalarni guruhlarga menu-header sarlavhasi ajratadi, ular o'rtasiga menu-divider chizig'ini ham qo'yish mumkin.", 'Пункты делит на группы заголовок menu-header, а между группами можно поставить черту menu-divider.', 'A menu-header splits the items into groups, and you can put a menu-divider line between them.') },
    { k: 'd', text: L3("Saytdagi namunani olsangiz, uni moslashni unutmang: inglizcha so'zlar o'rniga o'z bo'limlaringizni yozasiz.", 'Взял пример с сайта — не забудь подогнать: вместо английских слов пишешь свои разделы.', 'When you take an example from the site, don’t forget to adapt it: write your own sections instead of the English words.') },
    { k: null, text: L3("Barakalla! Keyingi darsda sahifaga oyna qo'shishni o'rganamiz: u ham tugma bosilganda ochiladi. Qani, davom etamiz!", 'Молодец! На следующем уроке научимся добавлять на страницу окно: оно тоже открывается по нажатию кнопки. Идём дальше!', 'Well done! Next lesson we’ll learn to add a window to the page: it also opens when you tap a button. Let’s go on!') }
  ],
  roles: {
    a: L3("data-bs-toggle: menu", 'data-bs-toggle: menu', 'data-bs-toggle: menu'),
    b: L3("menu · menu-item", 'menu · menu-item', 'menu · menu-item'),
    c: L3("menu-header · menu-divider", 'menu-header · menu-divider', 'menu-header · menu-divider'),
    d: L3("saytdan: nusxalash va moslash", 'с сайта: копия и подгонка', 'from the site: copy and adapt')
  },
  ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
};
delete C.t5;
delete C.fin;

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, открыта страница групп с меню ученика; плашки загораются за речью.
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
  const own = store.get('myDoc') || PR.ownDefault(pick);
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finishP1} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className={'cp-work' + (PR.ownVw ? ' has-phone' : '')}>
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><BpPage full={own} vw={PR.ownVw} /></CpBrowser>
            <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
          </div>
          <div className="cp-main">
            <CpCode lines={String(own).split('\n')} />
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
