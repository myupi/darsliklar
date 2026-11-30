// Практика 7 «Навигация сайта», ЧАСТЬ 1: Navbar — строка меню (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 1 урока 7 (tools/qism/conf-bootstrap/07.mjs): navbar, navbar-brand, nav-link, active, ☰ и ящик drawer,
// md:navbar-expand, data-bs-theme, bg-primary. Номеров страниц здесь нет (это часть 2): крючок — только меню и новость.
// Задания — прежние т1–т4 целой практики (все про Navbar), дополнительные задачи у т2–т4 новые (прежние были про номера):
//   т1 data-bs-theme light → dark (доп.: navbar-brand у названия);
//   т2 nav-link в пустой class третьей ссылки (доп.: active у первой ссылки);
//   т3 Navbar с сайта, своё название и ссылки (доп.: bg-1 → bg-primary, раздел Color schemes);
//   т4 navbar-expand-lg → md:navbar-expand и data-bs-target без «#» (доп.: data-bs-dismiss="modal" → "drawer").
// Вывод E1 — страница т4 (починенный Navbar) и умения; дальше — часть 2 (номера страниц).

const P7_PRE1 = P7_PRE;
const P7_POST1 = P7_NEWS;
// Пример сайта для части 1 — только Navbar и слова раздела Color schemes.
const P7_DOCS_NAV1 = { page: L3("Components · Navbar", 'Components · Navbar', 'Components · Navbar'), items: [
  { k: 'nav', title: 'Navbar · HTML', code: P7_SITE_NAV },
  { k: 'c', title: 'Color schemes', chips: ['data-bs-theme="dark"', 'bg-primary', 'bg-1'], copy: false }
] };
const P7_DOCS_FIX1 = { page: L3("Components · Navbar", 'Components · Navbar', 'Components · Navbar'), items: [
  { k: 'n', title: 'Navbar', chips: ['navbar md:navbar-expand', 'data-bs-toggle="drawer"', 'data-bs-target="#…"'], copy: false },
  { k: 'd', title: 'Drawer', chips: ['drawer', 'btn-close', 'data-bs-dismiss="drawer"'], copy: false }
] };
const p7Site1 = (pk) => P7_SITE_NAV.split('\n').map((l) => '  ' + l).join('\n').replace('>Navbar<', '>' + pk(P7.club) + '<').replace('>Home<', '>' + pk(P7.l1) + '<').replace('>Link<', '>' + pk(P7.l2) + '<').replace('>Disabled<', '>' + pk(P7.l4) + '<');
const p7Doc1 = (pk, code) => P7_PRE.concat([String(code).replace(/\s+$/, '')], P7_NEWS(pk), P7_POST).join('\n');

Object.assign(P7, {
  t1p1: L3("Rang", 'Цвет', 'Color'), t2p1: L3("Havolalar", 'Ссылки', 'Links'), t3p1: L3("Navbar", 'Navbar', 'Navbar'), t4p1: L3("Tuzatish", 'Починка', 'Fix')
});

// Четыре страницы части 1 — прежние «Цвет», «Ссылки», «Navbar», «Починка»; своей страницы нет.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P7.t1p1, file: 'rang.html' },
  { ico: 'book', c: '#0FA38E', name: P7.t2p1, file: 'havolalar.html' },
  { ico: 'mail', c: '#7C5CFA', name: P7.t3p1, file: 'navbar.html' },
  { ico: 'leaf', c: '#F59E0B', name: P7.t4p1, file: 'tuzatish.html' }
);
// Крючок части 1: тёмный Navbar и новость; после «Yangilash» у Navbar нет слов — ссылки простым списком.
PR.hook = {
  vw: 800,
  doc: (pk, on) => P7_PRE.concat(on ? p7Nav(pk) : p7Nav(pk, { nav: false, theme: false, brand: false, links: [false, false, false, false] }), P7_NEWS(pk), P7_POST).join('\n')
};
// Вывод части 1 — страница т4: Navbar с md:navbar-expand и рабочей ☰ (по умолчанию — починенный Navbar).
PR.ownDefault = (pk) => p7Doc1(pk, p7Nav(pk).join('\n'));

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · значение data-bs-theme: light → dark (тёмная строка меню).
  (pk) => bpTask(1, {
    kind: 'change-word', vw: 800, pre: P7_PRE1, post: P7_POST1(pk).concat(P7_POST),
    code0: p7Nav(pk, { theme: 'light' }).join('\n'), answer: p7Nav(pk).join('\n'),
    goal: (D) => (p7Dark(D) ? null : C.t1.no),
    sample: ['<nav class="navbar …" data-bs-theme="dark">'],
    drill: { code0: p7Nav(pk, { brand: 'nav-link' }).join('\n'), answer: p7Nav(pk).join('\n'),
      goal: (D) => (D.q('a.navbar-brand') ? null : C.t1.drillNo) }
  }),
  // Т2 · пустой class у третьей ссылки: nav-link (доп.: active у первой ссылки).
  (pk) => bpTask(2, {
    kind: 'write-class', vw: 800, pre: P7_PRE1, post: P7_POST1(pk).concat(P7_POST),
    code0: p7Nav(pk, { links: ['nav-link active', 'nav-link', '', 'nav-link'] }).join('\n'), answer: p7Nav(pk).join('\n'),
    goal: (D) => {
      if (D.qa('.navbar-nav .nav-link').length === 4) return null;
      if (D.q('.navbar-nav .nav-item > a.nav-item')) return C.t2.item;
      return C.t2.no;
    },
    sample: ['<li class="nav-item"><a class="nav-link" href="#">…</a></li>'],
    drill: { code0: p7Nav(pk, { links: ['nav-link', 'nav-link', 'nav-link', 'nav-link'] }).join('\n'), answer: p7Nav(pk).join('\n'),
      goal: (D) => (D.q('.navbar-nav .nav-link.active') ? null : C.t2.drillNo) }
  }),
  // Т3 · Navbar с сайта (Components → Navbar): скопировать, вставить, своё название и ссылки (доп.: синяя строка bg-primary).
  (pk) => bpTask(3, {
    kind: 'copy-adapt', vw: 800, pre: P7_PRE1, post: P7_POST1(pk).concat(P7_POST), docs: () => P7_DOCS_NAV1,
    code0: '', answer: p7Site1(pk),
    goal: (D) => {
      const nav = D.q('nav.navbar');
      if (!nav) return C.t3.noNav;
      const brand = nav.querySelector('.navbar-brand');
      if (p7Sample(brand) || D.qa('.nav-link').some((a) => p7Sample(a))) return C.t3.sample;
      if (!p7TogOk(D)) return C.t3.tgt;
      return brand && brand.textContent.trim().length > 1 ? null : C.t3.noText;
    },
    sample: ['<nav class="navbar md:navbar-expand bg-1">', '  <a class="navbar-brand" href="#">…</a>', '  <a class="nav-link" href="#">…</a>'],
    drill: { code0: p7Site1(pk), answer: p7Site1(pk).replace('md:navbar-expand bg-1"', 'md:navbar-expand bg-primary"'),
      goal: (D) => (D.has(D.q('nav.navbar'), 'bg-primary') ? null : C.t3.drillNo) }
  }),
  // Т4 · имя версии 5 и пропущенная решётка: navbar-expand-lg → md:navbar-expand, data-bs-target="menyu" → "#menyu".
  (pk, store) => bpTask(4, {
    kind: 'fix', vw: 800, pre: P7_PRE1, post: P7_POST1(pk).concat(P7_POST), docs: () => P7_DOCS_FIX1,
    code0: p7Nav(pk, { nav: 'navbar navbar-expand-lg bg-1', target: 'menyu' }).join('\n'), answer: p7Nav(pk).join('\n'),
    goal: (D) => {
      if (!p7Expand(D)) return C.t4.expand;
      return p7TogOk(D) ? null : C.t4.tgt;
    },
    sample: ['<nav class="navbar md:navbar-expand bg-1" …>', '<button … data-bs-target="#menyu">'],
    drill: { code0: p7Nav(pk).join('\n').replace('data-bs-dismiss="drawer"', 'data-bs-dismiss="modal"'), answer: p7Nav(pk).join('\n'),
      goal: (D) => (D.q('dialog.drawer [data-bs-dismiss="drawer"]') ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myDoc', p7Doc1(pk, st.code))
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: sahifa raqamlari", 'Следующий урок: номера страниц', 'Next lesson: page numbers')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Sayt menyusi", 'Навигация сайта', 'Site navigation'),
    say: L3("Salom! Mana, robot to'garagining yangiliklar sayti. Tepada qora menyu satri turibdi: chapda to'garakning nomi, o'ngda bo'limlar havolalari. Telefonda bu havolalar ☰ tugmasi ortiga yashirinadi. Saytda to'rtta sahifa bor. Men uni bir oz yangilamoqchiman. «Yangilash»ni bosing-chi, nima bo'larkin?",
      'Привет! Это сайт новостей кружка роботов. Сверху тёмная строка меню: слева название кружка, справа ссылки разделов. На телефоне эти ссылки прячутся за кнопкой ☰. На сайте четыре страницы. Сейчас я обновлю сайт, нажми «Обновить».',
      'Hi! This is the robot club’s news site. On top is a dark menu bar: the club name on the left and section links on the right. On a phone these links hide behind the ☰ button. The site has four pages. I’m about to update it, tap “Refresh”.'),
    broke: L3("Voy-voy, qarang! Yangilashda menyu satrining so'zlari o'chib ketibdi! Havolalar oddiy ro'yxatga aylanib, bir-birining ostiga tushib qolibdi, varaqlar ham xiralashibdi.",
      'Ой, что случилось? При обновлении стёрлись слова строки меню! Ссылки стали простым списком друг под другом, а вкладки погасли.',
      'Oh no, what happened? The update erased the menu bar’s words! The links turned into a plain list, one under another, and the tabs went dark.'),
    done: L3("Kodga qarang-chi: teglar joyida turibdi, faqat class so'zlari yo'q. Darsdagi topishmoq esingizdami? Telefon va noutbuk uchun ikkita menyu yozish shart emas: bitta Navbar telefonda o'zi ixchamlanib, ☰ ortiga yashirinadi. Shu Navbarni to'rtta sahifada bittalab tiklaymiz, kodni esa siz yozasiz.",
      'Посмотри на код: теги на месте, нет только слов class. Помнишь загадку урока? Для телефона и ноутбука не нужно писать два меню: один Navbar сворачивается сам. Восстановим этот Navbar на четырёх страницах по одной, а код пишешь ты.',
      'Look at the code: the tags are in place, only the class words are gone. Remember the lesson’s riddle? A phone and a laptop don’t need two menus: one Navbar folds up by itself. Let’s restore that Navbar on four pages one by one, and you write the code.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("To'rtta sahifada Navbarni tiklaymiz", 'Восстановим Navbar на четырёх страницах', 'Let’s restore the Navbar on four pages')
  },
  t1: {
    eyebrow: L3("Rang", 'Цвет', 'Color'),
    say: L3("Birinchi sahifadan boshlaymiz! Bu yerda menyu satri oppoq bo'lib qolibdi, yozuvlari esa qorayib ketgan. Satrning rangi nav tegidagi data-bs-theme atributida yashaydi. Uning qiymatini o'zgartirib, satrni yana qora qila olasizmi?",
      'Начнём с первой страницы! Здесь строка меню стала белой, а надписи на ней потемнели. Цвет строки живёт в атрибуте data-bs-theme у тега nav. Сможешь поменять его значение и снова сделать строку тёмной?',
      'Let’s start with the first page! Here the menu bar turned white, and its labels went dark. The bar’s color lives in the data-bs-theme attribute on the nav tag. Can you change its value and make the bar dark again?'),
    ask: L3("Menyu satri qora bo'lsin", 'Пусть строка меню будет тёмной', 'Make the menu bar dark'),
    ok: L3("Zo'r! Menyu satri yana qora, yozuvlari esa oppoq bo'ldi.", 'Здорово! Строка меню снова тёмная, а надписи светлые.', 'Great! The menu bar is dark again, and the labels are light.'),
    hints: [
      L3("Rangga e'tibor bering: data-bs-theme qiymatida hozir qaysi so'z turibdi?", 'Обрати внимание на цвет: какое слово сейчас стоит в значении data-bs-theme?', 'Pay attention to the color: which word is in the data-bs-theme value right now?'),
      L3("light so'zi yorug' degani, shuning uchun satr oq bo'lib qolgan. Qorong'i rang esa dark deyiladi.", 'light — это светлая, поэтому строка белая. А тёмная — dark.', 'light means light, that’s why the bar is white. Dark is dark.'),
      L3("Kod ostidagi namunada data-bs-theme qiymati dark. Ramkaga ham shu so'zni yozing-da, «Tekshirish»ni bosing.", 'В образце под кодом у data-bs-theme значение dark. Впиши это слово в рамку и нажми «Проверить».', 'In the example under the code, data-bs-theme is dark. Write that word in the frame and tap Check.')
    ],
    no: L3("Hechqisi yo'q, satr hali ham oq. data-bs-theme qiymati dark bo'lsa, u qorayadi.", 'Строка всё ещё белая. Она станет тёмной, когда в data-bs-theme будет dark.', 'The bar is still white. It turns dark when data-bs-theme is dark.'),
    drill: L3("endi sayt nomini kattalashtiring", 'теперь сделай название сайта крупным', 'now make the site name big'),
    drillNo: L3("Sayt nomi hali menyu havolasidek mayda. Unga navbar-brand so'zi kerak.", 'Название сайта пока мелкое, как ссылка меню. Ему нужно слово navbar-brand.', 'The site name is still small, like a menu link. It needs the word navbar-brand.')
  },
  t2: {
    eyebrow: L3("Havolalar", 'Ссылки', 'Links'),
    say: L3("Ikkinchi sahifada bitta havola qatordan chiqib ketibdi: u ko'k rangda va tagiga chizilgan. Qarang-chi, uchinchi havolaning class qiymati bo'm-bo'sh. Qolgan havolalarda qaysi so'z turibdi? Xuddi shu so'zni bo'sh joyga yozing.",
      'На второй странице одна ссылка выбилась из ряда: синяя и подчёркнутая. Смотри, у третьей ссылки class совсем пустой. Какое слово стоит у остальных ссылок? Впиши его в пустое место.',
      'On the second page one link broke out of the row: it’s blue and underlined. Look, the third link’s class is completely empty. Which word do the other links have? Write it in the empty spot.'),
    ask: L3("Uchinchi havola ham menyu havolasi bo'lsin", 'Пусть третья ссылка тоже будет ссылкой меню', 'Make the third link a menu link too'),
    ok: L3("Ajoyib! Hamma havolalar bir xil bo'ldi, menyu satri ham tartibli.", 'Отлично! Все ссылки одинаковые, строка меню аккуратная.', 'Great! All the links match, and the menu bar is neat.'),
    hints: [
      L3("Uchinchi havolani qolganlari bilan solishtirib ko'ring: farq class qiymatida.", 'Сравни третью ссылку с остальными: разница в class.', 'Compare the third link with the others: the difference is in class.'),
      L3("Menyu havolalariga nav-link so'zi yoziladi. nav-item esa havolaga emas, uni o'rab turgan li tegiga beriladi.", 'Ссылкам меню пишут nav-link. А nav-item дают не ссылке, а тегу li вокруг неё.', 'Menu links get nav-link. nav-item goes not on the link but on the li tag around it.'),
      L3("Pastdagi namunaga qarang-chi: li ichidagi havolaning class qiymati nav-link. Bo'sh ramkaga ham aynan shuni qo'ying.", 'В образце ссылка стоит внутри li, и её class — nav-link. Поставь это слово в пустую рамку.', 'In the example the link sits inside li, and its class is nav-link. Put that word in the empty frame.')
    ],
    no: L3("Qarang: uchinchi havola hali ham ko'k va tagiga chizilgan. Menyu havolasi bo'lishi uchun unga nav-link so'zi kerak.", 'Третья ссылка пока выглядит как обычная синяя ссылка. Ей нужно слово nav-link.', 'The third link still looks like a plain blue link. It needs the word nav-link.'),
    item: L3("nav-item so'zi li tegi uchun, u havolani o'rab turadi. Havolaning o'ziga esa nav-link yoziladi.", 'nav-item — для тега li, который обнимает ссылку. А самой ссылке пишут nav-link.', 'nav-item is for the li tag that wraps the link. The link itself gets nav-link.'),
    drill: L3("endi ochiq sahifani belgilang: birinchi havola ajralib tursin", 'теперь отметь открытую страницу: пусть выделяется первая ссылка', 'now mark the open page: make the first link stand out'),
    drillNo: L3("Ochiq sahifa hali belgilanmagan. Birinchi havolaning class qiymatiga, nav-link yoniga active so'zini qo'shing.", 'Открытая страница пока не отмечена. Добавь в class первой ссылки рядом с nav-link слово active.', 'The open page isn’t marked yet. Add the word active next to nav-link in the first link’s class.')
  },
  t3: {
    eyebrow: L3("Navbar", 'Navbar', 'Navbar'),
    say: L3("Uchinchi sahifada esa menyu satri umuman yo'q! Uni noldan yozish shart emas: Bootstrap saytida tayyor Navbar namunasi turibdi. Nusxalang-da, kodga qo'ying. Keyin uni to'garakka moslang: Navbar so'zi o'rniga to'garakning nomini, Home, Link va Disabled o'rniga o'z bo'limlaringizni yozing.",
      'А на третьей странице строки меню нет совсем! Писать её с нуля не нужно: на сайте Bootstrap есть готовый пример Navbar. Скопируй его и вставь в код. Потом подгони под кружок: вместо слова Navbar — название кружка, вместо Home, Link и Disabled — свои разделы.',
      'And the third page has no menu bar at all! No need to write it from scratch: the Bootstrap site has a ready Navbar example. Copy it and paste it into the code. Then adapt it to the club: the club name instead of Navbar, and your own sections instead of Home, Link and Disabled.'),
    ask: L3("Saytdan Navbar oling va moslang", 'Возьми Navbar с сайта и подгони', 'Take a Navbar from the site and adapt it'),
    ok: L3("Qoyil! Saytdagi menyu satri endi to'garakniki bo'ldi!", 'Вот это да! Строка меню с сайта теперь у кружка!', 'Wow! The site’s menu bar now belongs to the club!'),
    hints: [
      L3("Kod ostidagi getbootstrap.com kartasiga qarang: Navbar kodi yonida nusxalash belgisi bor. Uni bosing, keyin «Qo'yish»ni bosing.", 'Посмотри на карточку getbootstrap.com под кодом: рядом с кодом Navbar есть значок копирования. Нажми его, а потом «Вставить».', 'Look at the getbootstrap.com card under the code: next to the Navbar code there’s a copy icon. Tap it, then Paste.'),
      L3("Qo'yilgan kodda navbar-brand ichida Navbar so'zi, nav-link havolalarida esa Home, Link va Disabled turibdi. Shu inglizcha so'zlarni o'zingiznikiga almashtiring.", 'Во вставленном коде в navbar-brand стоит Navbar, а в ссылках nav-link — Home, Link и Disabled. Замени эти английские слова на свои.', 'In the pasted code, navbar-brand says Navbar and the nav-link links say Home, Link and Disabled. Replace those English words with your own.'),
      L3("Kod ostidagi namuna qisqartirilgan: unda navbar-brand ichida nom, nav-link ichida bo'lim qolgan. Kodingizda ham aynan shu joylarga o'z so'zlaringizni yozing.", 'В образце оставлены только нужные строки: в navbar-brand — название, в nav-link — раздел. В своём коде напиши свои слова на тех же местах.', 'The example keeps only the lines that matter: the name in navbar-brand, a section in nav-link. Write your own words in exactly those spots in your code.')
    ],
    noNav: L3("Sahifada menyu satri hali yo'q. Saytdan Navbar namunasini nusxalab, kodga qo'ying.", 'На странице пока нет строки меню. Скопируй пример Navbar с сайта и вставь в код.', 'There’s no menu bar on the page yet. Copy the Navbar example from the site and paste it into the code.'),
    sample: L3("Menyu satrida hali saytdagi inglizcha so'zlar turibdi. Nom va havolalarni o'zingiznikiga almashtiring.", 'В строке меню ещё английские слова с сайта. Замени название и ссылки на свои.', 'The menu bar still has the site’s English words. Replace the name and links with your own.'),
    tgt: L3("☰ tugmasi havolalar qutisini topa olmayapti. data-bs-target atributida panjara belgisi va qutining id nomi turishi kerak.", 'Кнопка ☰ не находит ящик со ссылками. В data-bs-target должны стоять решётка и id ящика.', 'The ☰ button can’t find the link drawer. data-bs-target needs a hash sign and the drawer’s id.'),
    noText: L3("Sayt nomi bo'sh qolibdi. navbar-brand ichiga to'garakning nomini yozing.", 'Название сайта пустое. Напиши название кружка в navbar-brand.', 'The site name is empty. Write the club name in navbar-brand.'),
    drill: L3("endi menyu satrini ko'k qiling", 'теперь сделай строку меню синей', 'now make the menu bar blue'),
    drillNo: L3("Satr hali ko'k emas. nav tegidagi bg-1 so'zini bg-primary bilan almashtiring.", 'Строка пока не синяя. Замени у тега nav слово bg-1 на bg-primary.', 'The bar isn’t blue yet. Swap bg-1 on the nav tag for bg-primary.')
  },
  t4: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("To'rtinchi sahifani eski darslikdan ko'chirgan edim, endi uning ikki joyi buzilib qolibdi. Noutbukda ham havolalar ☰ tugmasi ortida yashirinib turibdi, telefonda esa bu tugma qutini ochmayapti. Kodda eski misollardagi bitta nom va tushib qolgan bitta belgi bor. Ikkalasini topib, tuzata olasizmi?",
      'Четвёртую страницу я списал из старого учебника, и в ней две поломки. Даже на ноутбуке ссылки спрятаны за кнопкой ☰, а на телефоне эта кнопка не открывает ящик. В коде одно имя из старых примеров и один пропавший знак. Найдёшь и починишь оба?',
      'I copied the fourth page from an old tutorial, and it has two broken spots. Even on a laptop the links hide behind the ☰ button, and on a phone that button doesn’t open the drawer. The code has one name from old examples and one missing symbol. Can you find and fix both?'),
    ask: L3("Havolalar qatorga chiqsin, ☰ ishlasin", 'Пусть ссылки встанут в ряд, а ☰ работает', 'Make the links line up and ☰ work'),
    ok: L3("Zo'r ish! Havolalar qatorga tizildi, ☰ tugmasi ham qutini topdi.", 'Отличная работа! Ссылки в ряд, и ☰ находит ящик.', 'Nice work! The links are in a row, and ☰ finds the drawer.'),
    hints: [
      L3("Ikki joyga qarang: nav tegidagi class qiymatiga va ☰ tugmasidagi data-bs-target atributiga.", 'Посмотри на два места: на class у тега nav и на data-bs-target у кнопки ☰.', 'Look at two spots: the class on the nav tag and data-bs-target on the ☰ button.'),
      L3("navbar-expand-lg eski misollardagi nom, oltinchi versiyada uning o'rniga md:navbar-expand yoziladi. id nomining oldiga esa panjara belgisini qo'ying.", 'navbar-expand-lg — имя из старых примеров, в шестой версии вместо него пишут md:navbar-expand. А перед id поставь решётку.', 'navbar-expand-lg is a name from old examples; in version 6 you write md:navbar-expand instead. And put a hash sign before the id.'),
      L3("Ikkala tuzatilgan qator kod ostida turibdi: class ichida md:navbar-expand, data-bs-target ichida esa panjara va menyu id nomi. Kodingizni ular bilan qatorma-qator solishtirib chiqing.", 'В образце обе строки исправлены: в class — md:navbar-expand, в data-bs-target — решётка и id menyu. Сверь свой код с ним строчка за строчкой.', 'In the example both lines are fixed: md:navbar-expand in class, and a hash with the id menyu in data-bs-target. Compare your code with it line by line.')
    ],
    expand: L3("Shoshilmang! Noutbukda havolalar hali ham ☰ ortida turibdi. Oltinchi versiyada nav tegiga md:navbar-expand yoziladi.", 'Ссылки пока не встают в ряд. В шестой версии тегу nav пишут md:navbar-expand.', 'The links don’t line up yet. In version 6 the nav tag gets md:navbar-expand.'),
    tgt: L3("Havolalar qatorda, endi ☰ tugmasi qoldi: u hali qutini topmayapti. menyu id nomining oldida panjara belgisi bo'lishi kerak.", 'Ссылки в ряд, осталась кнопка ☰: она пока не находит ящик. Перед id menyu нужна решётка.', 'The links are in a row, now the ☰ button: it still can’t find the drawer. The id menyu needs a hash sign before it.'),
    drill: L3("endi qutining yopish tugmasini tuzating", 'теперь почини кнопку закрытия ящика', 'now fix the drawer’s close button'),
    drillNo: L3("Yopish tugmasi hali qutini yopmaydi. data-bs-dismiss atributiga drawer so'zini yozing, modal esa eski misollardagi nom.", 'Кнопка закрытия пока не закрывает ящик. Напиши в data-bs-dismiss слово drawer, а modal — имя из старых примеров.', 'The close button doesn’t close the drawer yet. Write drawer in data-bs-dismiss; modal is a name from old examples.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, to'rttala sahifada menyu satri yana joyida! Hammasini o'z kodingiz bilan tikladingiz, rahmat!", 'На всех четырёх страницах строка меню снова на месте! Всё это ты вернул своим кодом, спасибо!', 'The menu bar is back on all four pages! You brought it all back with your own code, thanks!') },
      { k: 'a', text: L3("Menyu satri navbar so'zidan boshlanadi. Uning ichida nom navbar-brand bilan, havolalar esa nav-link bilan yoziladi.", 'Строка меню начинается со слова navbar. Внутри название пишут с navbar-brand, а ссылки — с nav-link.', 'The menu bar starts with the word navbar. Inside it, the name gets navbar-brand and the links get nav-link.') },
      { k: 'b', text: L3("Rangni data-bs-theme beradi: dark satrni qora qiladi. Ochiq sahifani esa active so'zi ajratib turadi.", 'Цвет даёт data-bs-theme: dark делает строку тёмной. А открытую страницу выделяет слово active.', 'data-bs-theme gives the color: dark makes the bar dark. And the word active marks the open page.') },
      { k: 'c', text: L3("md:navbar-expand havolalarni keng ekranda qatorga tizadi, telefonda esa ular ☰ tugmasi ortiga yashirinadi.", 'md:navbar-expand ставит ссылки в ряд на широком экране, а на телефоне они прячутся за кнопку ☰.', 'md:navbar-expand lines the links up on a wide screen, and on a phone they hide behind the ☰ button.') },
      { k: 'd', text: L3("Tugma qutini topishi uchun data-bs-target ichida panjara va qutining id nomi turadi. navbar-expand-lg esa eski misollardagi nom.", 'Чтобы кнопка нашла ящик, в data-bs-target стоят решётка и id ящика. А navbar-expand-lg — имя из старых примеров.', 'For the button to find the drawer, data-bs-target holds a hash and the drawer’s id. And navbar-expand-lg is a name from old examples.') },
      { k: null, text: L3("Barakalla! Menyu tayyor, lekin yangiliklar ko'payib ketsa-chi? Ularni sahifalarga qanday bo'lamiz? Buni keyingi darsda sahifa raqamlari bilan hal qilamiz. Qani, davom etamiz!", 'Молодец! Меню готово, а если новостей станет много? Как разбить их на страницы? Это решим на следующем уроке номерами страниц. Идём дальше!', 'Well done! The menu is ready, but what if there are lots of news posts? How do we split them into pages? We’ll solve that in the next lesson with page numbers. Let’s go on!') }
    ],
    roles: {
      a: L3("navbar · navbar-brand · nav-link", 'navbar · navbar-brand · nav-link', 'navbar · navbar-brand · nav-link'),
      b: L3("dark · active", 'dark · active', 'dark · active'),
      c: L3("md:navbar-expand", 'md:navbar-expand', 'md:navbar-expand'),
      d: L3("data-bs-target: panjara va id", 'data-bs-target: решётка и id', 'data-bs-target: hash and id')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — Navbar ученика из т4; плашки загораются за речью.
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
