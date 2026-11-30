// Практика 5 «Карточки роботов», ЧАСТЬ 2: цвет карточки и ряд карточек (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 2 урока 5: card theme-*, card card-subtle theme-*, ряд d-flex gap-* (опора — часть 1: card, card-body, фото).
// Хук — новый: цветные карточки стояли в ряд, после «обновления» пропали слова theme и d-flex — карточки белые и друг
// под другом. Задания: т1 прежнее — theme-primary → theme-success; т2 НОВОЕ — мягкая рамка: card-subtle со страницы
// Theme variants сайта (доп. — то же для theme-warning); т3 прежнее т4 — card-success и файл без окончания; т4 прежнее т5 —
// своя галерея (добавлено условие «цветная карточка»). Вывод Fin — прежний (в «цвете» теперь и card-subtle).

Object.assign(P5, {
  t2p2: L3("Aqlli", 'Умник', 'Brain')
});

// Четыре страницы части 2: Шустрик, Умник, галерея и своя.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'leaf', c: '#0FA38E', name: P5.t1, file: 'chaqqon.html' },
  { ico: 'star', c: '#7C5CFA', name: P5.t2p2, file: 'aqlli.html' },
  { ico: 'heart', c: '#F59E0B', name: P5.t4, file: 'galereya.html' },
  { ico: 'pin', c: '#E44D8A', name: P5.mine, file: 'my.html' }
);
// Хук: три цветные карточки в ряд; после «Yangilash» слов theme и d-flex нет — карточки белые и друг под другом.
PR.hook = {
  vw: 800,
  doc: (pk, on) => P5_PRE.concat([on ? '  <div class="d-flex gap-5">' : '  <div>',
    p5Ind(p5Card(pk, P5.n1, P5.d1, { src: 'robot1.jpg', card: on ? 'card theme-success' : 'card' }), '    '),
    p5Ind(p5Card(pk, P5.n2, P5.d2, { src: 'robot2.jpg', card: on ? 'card card-subtle theme-accent' : 'card' }), '    '),
    p5Ind(p5Card(pk, P5.n3, P5.d3, { src: 'robot3.jpg', card: on ? 'card theme-warning' : 'card' }), '    '),
    '  </div>', '</body>']).join('\n')
};
PR.next = L3("Konteyner, qator va ustunlar", 'Контейнер, ряд и колонки', 'Container, row and columns');
const P5B_DOCS_SUBTLE = { page: L3("Components · Card · Theme variants", 'Components · Card · Theme variants', 'Components · Card · Theme variants'), items: [
  { k: 'th', title: 'Theme variants · .card-subtle', chips: ['card theme-accent', 'card card-subtle theme-accent', 'card card-subtle theme-warning'], copy: false }
] };
const T1_P5 = PR.tasks[0];
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · прежнее: слово цвета карточки — theme-primary → theme-success.
  T1_P5,
  // Т2 · НОВОЕ: рамка слишком яркая — card-subtle со страницы Theme variants (рамка в строке — на слове цвета).
  (pk) => bpTask(2, {
    kind: 'change-word', vw: 600, pre: P5_PRE, post: P5_POST, docs: () => P5B_DOCS_SUBTLE,
    code0: p5Ind(p5Card(pk, P5.n2, P5.d2, { src: 'robot2.jpg', card: 'card theme-accent' }), '  '),
    answer: p5Ind(p5Card(pk, P5.n2, P5.d2, { src: 'robot2.jpg', card: 'card card-subtle theme-accent' }), '  '),
    goal: (D) => { const c = D.q('.card'); if (!D.has(c, 'card-subtle')) return C.t2.no; return D.theme(c) === 'accent' ? null : C.t2.color; },
    sample: ['<section class="card card-subtle theme-info" style="max-width: 240px">'],
    drill: { code0: p5Ind(p5Card(pk, P5.n3, P5.d3, { src: 'robot3.jpg', card: 'card theme-warning' }), '  '),
      answer: p5Ind(p5Card(pk, P5.n3, P5.d3, { src: 'robot3.jpg', card: 'card card-subtle theme-warning' }), '  '),
      goal: (D) => { const c = D.q('.card'); return D.has(c, 'card-subtle') && D.theme(c) === 'warning' ? null : C.t2.drillNo; } }
  }),
  // Т3 · прежнее т4: card-success вместо card theme-success и файл без окончания (robot2).
  (pk) => bpTask(3, {
    kind: 'fix', vw: 800, pre: P5_PRE.concat(['  <div class="d-flex gap-5">']), post: ['  </div>', '</body>'], docs: () => P5_DOCS_FIX,
    code0: [p5Ind(p5Card(pk, P5.n1, P5.d1, { src: 'robot1.jpg', card: 'card card-success' }), '    '), p5Ind(p5Card(pk, P5.n2, P5.d2, { src: 'robot2' }), '    ')].join('\n'),
    answer: [p5Ind(p5Card(pk, P5.n1, P5.d1, { src: 'robot1.jpg', card: 'card theme-success' }), '    '), p5Ind(p5Card(pk, P5.n2, P5.d2, { src: 'robot2.jpg' }), '    ')].join('\n'),
    goal: (D) => {
      const cs = p5Cards(D);
      if (D.theme(cs[0]) !== 'success') return C.t3.color;
      return cs[1] && !p5Broken(cs[1].querySelector('img')) ? null : C.t3.src;
    },
    sample: ['<section class="card theme-danger" style="max-width: 240px">', '  <img src="robot3.jpg" class="card-img-top" alt="Robot">'],
    drill: { code0: p5Ind(p5Card(pk, P5.n3, P5.d3, { src: 'robot3.jpg', card: 'card bg-warning' }), '    '), answer: p5Ind(p5Card(pk, P5.n3, P5.d3, { src: 'robot3.jpg', card: 'card theme-warning' }), '    '),
      goal: (D) => (D.theme('.card') === 'warning' ? null : C.t3.drillNo) }
  }),
  // Т4 · прежнее т5: своя галерея — две карточки в ряд (d-flex gap-*), фото, свой текст; новое условие — одна цветная.
  (pk, store) => bpTask(4, {
    kind: 'own-page', big: true, vw: 800, pre: P5_PRE, post: P5_POST, docs: () => P5_DOCS_OWN,
    code0: ['  <div class="">', '    ', '  </div>'].join('\n'),
    answer: ['  <div class="d-flex gap-5">', p5Ind(p5Card(pk, P5.my1, P5.myd, { src: 'robot1.jpg', card: 'card theme-success' }), '    '),
      p5Ind(p5Card(pk, P5.my2, P5.myd2, { src: 'robot2.jpg' }), '    '), '  </div>'].join('\n'),
    list: [
      { t: L3("2 ta card", '2 карточки card', '2 cards'), ok: (D) => p5Cards(D).length >= 2 },
      { t: L3("rasmlar chiqdi", 'фото на месте', 'photos show'), ok: (D) => p5Cards(D).length >= 2 && p5Cards(D).every((c) => !p5Broken(c.querySelector('img'))) },
      { t: L3("o'z matningiz", 'свой текст', 'your own text'), ok: (D) => p5Cards(D).length >= 2 && p5Cards(D).every((c) => !p5Sample(D, c)) },
      { t: L3("qatorda: d-flex va gap", 'в ряд: d-flex и gap', 'in a row: d-flex and gap'), ok: (D) => { const r = D.q('body > div'); return D.has(r, 'd-flex') && !!r && Array.from(r.classList).some((c) => /^gap-\d+$/.test(c)); } },
      { t: L3("rangli kartochka: theme", 'цветная карточка: theme', 'a colored card: theme'), ok: (D) => p5Cards(D).some((c) => !!D.theme(c)) }
    ],
    goal: (D) => {
      const cs = p5Cards(D);
      if (cs.length < 2) return C.t4.two;
      if (!cs.every((c) => !p5Broken(c.querySelector('img')))) return C.t4.src;
      if (!cs.every((c) => !p5Sample(D, c))) return C.t4.text;
      const r = D.q('body > div');
      if (!D.has(r, 'd-flex')) return C.t4.row;
      if (!Array.from(r.classList).some((c) => /^gap-\d+$/.test(c))) return C.t4.gap;
      if (!cs.some((c) => !!D.theme(c))) return C.t4.color;
      return null;
    },
    sample: ['<div class="d-flex gap-9">', '  <section class="card theme-info" …>', '    <img src="robot3.jpg" class="card-img-top" alt="Robot">', '    …', '  </section>', '  <section class="card" …>…</section>', '</div>'],
    onSolved: (st) => store.set('myDoc', P5_PRE.concat([st.code.replace(/\s+$/, ''), '</body>']).join('\n'))
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, фразы целей, drillNo, fin.say; печатаются: eyebrow, ask, roles, list. ──
const T1_OLD5 = C.t1, T4_OLD5 = C.t4, T5_OLD5 = C.t5, FIN_OLD5 = C.fin;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Robotlarimiz", 'Наши роботы', 'Our robots'),
    say: L3("Yana salom! Qarang, robotlarimiz endi rangli: har birining kartochkasi o'z rangida, uchalasi esa bir qatorda turibdi. Bu safar yangilashdan qo'rqmayman, hammasi joyida qoladi. Sizningcha ham shundaymi? Qani, «Yangilash»ni bosing!",
      'Снова привет! Смотри, наши роботы теперь цветные: у каждого карточка своего цвета, и все три стоят в одном ряду. В этот раз я обновления не боюсь, всё останется на месте. Ты тоже так думаешь? Нажми «Обновить»!',
      'Hi again! Look, our robots are colorful now: each card has its own color, and all three stand in one row. This time I’m not afraid of the update, everything will stay in place. Do you think so too? Tap “Refresh”!'),
    broke: L3("Ana xolos, yana o'sha! Ranglar o'chib, kartochkalar oppoq bo'lib qoldi. Qator ham buzilib, ular ustma-ust tushib ketdi.",
      'Ну вот, опять то же самое! Цвета пропали, карточки стали белыми. И ряд развалился: они встали друг под другом.',
      'Oh no, the same thing again! The colors are gone and the cards turned white. The row fell apart too: they stacked up.'),
    done: L3("Kodga qarang: card so'zlari joyida turibdi, lekin theme so'zlari va qatorni yasaydigan d-flex yo'q. Bu safar kartochkalarni bo'yaymiz va qatorga teramiz, oxirgi sahifa esa sizniki bo'ladi.",
      'Посмотри на код: слова card на месте, но нет слов theme и d-flex, который делал ряд. В этот раз раскрасим карточки и поставим их в ряд, а последняя страница будет твоей.',
      'Look at the code: the card words are in place, but the theme words and the d-flex that made the row are gone. This time we’ll color the cards and line them up, and the last page will be yours.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Kartochkalarni bo'yaymiz va qatorga teramiz", 'Раскрасим карточки и поставим в ряд', 'Let’s color the cards and line them up')
  },
  t1: Object.assign({}, T1_OLD5, {
    say: L3("Birinchi sahifa: Yashil chaqqon. Bu yerda rang so'zi qolibdi, lekin boshqa rang ekan: kartochkaning ramkasi ko'k bo'lib turibdi. Robotning ismi esa Yashil-ku! Kartochkaning rang so'zini almashtiring.",
      'Первая страница: Зелёный шустрик. Здесь слово цвета осталось, но не то: рамка карточки синяя. А робот-то Зелёный! Замени слово цвета у карточки.',
      'The first page is Green Speedy. A color word survived here, but the wrong one: the card’s frame is blue. And the robot is Green! Change the card’s color word.'),
    hints: [T1_OLD5.hints[0], T1_OLD5.hints[1],
      L3("Kod ostidagi namunada kartochka qizil: unda theme-danger turibdi. Siz ham faqat rang so'zini almashtirasiz, card esa joyida qoladi.", 'В образце под кодом карточка красная: в ней стоит theme-danger. Ты тоже меняешь только слово цвета, а card остаётся на месте.', 'In the example under the code the card is red: it has theme-danger. You also change only the color word, and card stays in place.')]
  }),
  t2: {
    eyebrow: L3("Aqlli", 'Умник', 'Brain'),
    say: L3("Ikkinchi sahifa: Binafsha aqlli. Kartochkasi binafsha bo'ldi, lekin ramkasi juda yorqin, ko'zga tashlanib turibdi. Darsda yumshoq rang uchun alohida so'z bor edi. Pastda Bootstrap saytining Theme variants bo'limi turibdi: o'sha so'zni topib, kartochkaning class qiymatiga qo'shing.",
      'Вторая страница: Фиолетовый умник. Карточка стала фиолетовой, но рамка слишком яркая, бросается в глаза. На уроке было отдельное слово для мягкого цвета. Внизу раздел Theme variants сайта Bootstrap: найди это слово и добавь в class карточки.',
      'The second page is Purple Brain. The card turned purple, but the frame is too bright and jumps out at you. In the lesson there was a separate word for a soft color. Below is the Theme variants section of the Bootstrap site: find that word and add it to the card’s class.'),
    ask: L3("Ramka yumshoq binafsha bo'lsin", 'Сделай рамку мягкой фиолетовой', 'Make the frame a soft purple'),
    ok: L3("Ajoyib! Ramka yumshoqroq bo'ldi, kartochka endi ko'zni charchatmaydi.", 'Отлично! Рамка стала мягкой, карточка больше не режет глаз.', 'Great! The frame went soft, and the card is easy on the eyes now.'),
    hints: [
      L3("Saytdagi so'zlarni solishtiring: ba'zilarida card bilan rang o'rtasida yana bitta so'z turibdi.", 'Сравни слова с сайта: в некоторых между card и цветом стоит ещё одно слово.', 'Compare the words from the site: some have one more word between card and the color.'),
      L3("Yumshoq rang so'zi card-subtle bo'ladi. Uni theme-accent oldiga yozing, card esa boshida qolsin.", 'Слово мягкого цвета — card-subtle. Напиши его перед theme-accent, а card пусть останется в начале.', 'The soft color word is card-subtle. Write it before theme-accent, and keep card at the start.'),
      L3("Namunadagi kartochka och havorang: unda card-subtle theme-info bilan yonma-yon turibdi. Sizda ham card-subtle rang so'zining yonida tursin, rang esa binafsha qolsin.", 'Карточка в образце светло-голубая: card-subtle стоит рядом с theme-info. У тебя card-subtle тоже встанет рядом со словом цвета, а цвет останется фиолетовым.', 'The example card is light blue: card-subtle sits next to theme-info. Put card-subtle next to your color word too, and keep the color purple.')
    ],
    no: L3("Ramka hali yorqin. card bilan theme-accent o'rtasiga card-subtle so'zini qo'shing.", 'Рамка ещё яркая. Добавь card-subtle между card и theme-accent.', 'The frame is still bright. Add card-subtle between card and theme-accent.'),
    color: L3("card-subtle joyida turibdi! Faqat rang o'zgarib ketdi: Binafsha aqlli uchun theme-accent qolsin.", 'card-subtle на месте! Только цвет поменялся: для Фиолетового умника оставь theme-accent.', 'card-subtle is in place! Only the color changed: keep theme-accent for Purple Brain.'),
    drill: L3("endi Kuchli kartochkasi ham yumshoq sariq bo'lsin", 'теперь пусть и карточка Силача станет мягкой жёлтой', 'now make Strongman’s card a soft yellow too'),
    drillNo: L3("Kuchli kartochkasida ham theme-warning oldiga card-subtle so'zini qo'shing.", 'У карточки Силача тоже добавь card-subtle перед theme-warning.', 'On Strongman’s card, add card-subtle before theme-warning too.')
  },
  t3: Object.assign({}, T4_OLD5, {
    say: L3("Uchinchi sahifa: galereya. Bu yerga ikkita kartochkani shoshib yozibman. Birinchisi yashil bo'lishi kerak edi, lekin rangi chiqmadi. Ikkinchisida esa rasm yo'q. Ikkalasini tuzating.",
      'Третья страница: галерея. Здесь я в спешке написал две карточки. Первая должна была стать зелёной, но цвета нет. А у второй нет фото. Почини обе.',
      'The third page is the gallery. I wrote two cards here in a hurry. The first should have been green, but there’s no color. And the second has no photo. Fix both.'),
    hints: [T4_OLD5.hints[0], T4_OLD5.hints[1],
      L3("Pastdagi namunaga qarang: rang so'zi card so'zidan alohida, theme bilan boshlanib turibdi, fayl nomi esa to'liq: robot3.jpg. Ikkala joyni ham shunday yozing.", 'Посмотри на образец под кодом: слово цвета стоит отдельно от card и начинается с theme, а имя файла полное: robot3.jpg. Напиши оба места так же.', 'Look at the example under the code: the color word stands apart from card and starts with theme, and the file name is complete: robot3.jpg. Write both spots the same way.')]
  }),
  t4: Object.assign({}, T5_OLD5, {
    ask: L3("Ikki kartochkani yonma-yon qo'ying, bittasini bo'yang", 'Поставь две карточки рядом и раскрась одну', 'Put two cards side by side and color one'),
    say: L3("To'rtinchi sahifa sizniki! Unda ikkita robot kartochkasi yonma-yon tursin, bittasi esa rangli bo'lsin. Kartochkani saytdan ikki marta nusxalang, har biriga rasm faylini va o'z matningizni yozing. Ularni qatorga qo'yishni flex darsidan bilasiz: d-flex va gap.",
      'Четвёртая страница твоя! Пусть на ней рядом стоят две карточки роботов, и одна из них будет цветной. Скопируй карточку с сайта два раза и впиши в каждую файл фото и свой текст. Ставить их в ряд ты умеешь с урока про flex: d-flex и gap.',
      'The fourth page is yours! Put two robot cards side by side on it, and make one of them colored. Copy the card from the site twice and give each one a photo file and your own text. You know how to line them up from the flex lesson: d-flex and gap.'),
    hints: [
      L3("Oynaning ostidagi ro'yxatga qarang: beshta shart bor. Oldin kartochkani nusxalang-da, «Qo'yish»ni ikki marta bosing.", 'Посмотри на список под окном: там пять условий. Сначала скопируй карточку и нажми «Вставить» два раза.', 'Look at the list under the window: there are five conditions. First copy the card and tap Paste twice.'),
      L3("Har bir kartochkada src atributiga fayl nomini yozing, inglizcha matnlarni o'zingiznikiga almashtiring. Bitta section tegiga theme so'zini qo'shing, tashqi div tegiga esa d-flex va raqamli gap yozing.", 'В каждой карточке впиши в src имя файла и замени английские тексты своими. Одному тегу section добавь слово theme, а внешнему div напиши d-flex и gap с номером.', 'In each card, write a file name in src and replace the English texts with your own. Add a theme word to one section tag, and give the outer div d-flex and gap with a number.'),
      L3("Namuna qatorni ko'rsatib turibdi: tashqi div tegida d-flex gap-9 turibdi, ichida ikkita section bor, birinchisi rangli. Kartochkalaringizni xuddi shunday tering.", 'Образец под кодом показывает ряд: у внешнего div d-flex gap-9, внутри две section, первая цветная. Расставь свои карточки так же.', 'The example under the code shows the row: the outer div has d-flex gap-9, with two sections inside, the first one colored. Line up your cards the same way.')
    ],
    color: L3("Ikkala kartochka ham oq qolibdi. Bittasining section tegiga rang so'zini qo'shing, masalan theme-success.", 'Обе карточки белые. Добавь тегу section одной из них слово цвета, например theme-success.', 'Both cards are white. Add a color word to the section tag of one of them, for example theme-success.')
  }),
  fin: Object.assign({}, FIN_OLD5, {
    say: FIN_OLD5.say.map((x) => (x.k === 'c' ? { k: 'c', text: L3("Kartochka rangini theme so'zi beradi. Yumshoq rang kerak bo'lsa, yoniga card-subtle qo'shiladi.", 'Цвет карточки задаёт слово theme. Нужен мягкий цвет — рядом добавляют card-subtle.', 'A card’s color comes from a theme word. For a soft color, add card-subtle next to it.') } : x)),
    roles: Object.assign({}, FIN_OLD5.roles, { c: L3("theme · card-subtle: rang", 'theme · card-subtle: цвет', 'theme · card-subtle: color') })
  })
});
