// Практика 6 «Сетка страницы», ЧАСТЬ 2: адаптивные колонки md:col-4 (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 2 урока 6: md:col-4 и точки перелома (sm 576, md 768, lg 1024), имена версии 5 (col-md-4) и md-col-4;
// опора — часть 1 (container, row, col-N). Окно — телефон 360 и планшет 768.
// Хук — новый: на телефоне разделы стояли столбиком (md:col-4); после «обновления» пропали md: — колонки col-4 сжались.
// Задания: т1 НОВОЕ — у второй колонки нет md: (на телефоне узкая) — col-4 → md:col-4, рядом раздел Breakpoints сайта
// (доп. — lg:col-6 на планшете); т2 прежнее т3 — пример Grid с сайта на телефоне с md:col-4; т3 прежнее т4 — rows и
// col-md-6; т4 прежнее т5 — своя страница. Вывод Fin — прежний.

Object.assign(P6, {
  newsT: L3("Yangiliklar", 'Новости', 'News')
});

// Четыре страницы части 2: новости (новая), телефон, починка и своя (прежние).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'book', c: '#FA4F28', name: P6.newsT, file: 'yangiliklar.html' },
  { ico: 'pin', c: '#7C5CFA', name: P6.phoneT, file: 'telefon.html' },
  { ico: 'rocket', c: '#F59E0B', name: P6.fixT, file: 'tuzatish.html' },
  { ico: 'heart', c: '#E44D8A', name: P6.mine, file: 'my.html' }
);
// Хук: телефон 360 — md:col-4, разделы друг под другом; после «Yangilash» md: пропали — три узкие колонки col-4.
PR.hook = {
  vw: 360,
  doc: (pk, on) => P6_PRE.concat([p6Grid({}, [[on ? 'md:col-4' : 'col-4', pk(P6.robots)], [on ? 'md:col-4' : 'col-4', pk(P6.plan)], [on ? 'md:col-4' : 'col-4', pk(P6.contact)]]), '</body>']).join('\n')
};
PR.next = L3("Navbar: menyu satri", 'Navbar: строка меню', 'Navbar: the menu bar');
const P6B_DOCS_BP = { page: L3("Layout · Breakpoints", 'Layout · Breakpoints', 'Layout · Breakpoints'), items: [
  { k: 'bp', title: 'Breakpoints: sm 576 · md 768 · lg 1024', chips: ['sm:col-4', 'md:col-4', 'lg:col-4'], copy: false }
] };
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: у второй колонки нет md: — на телефоне она узкая под новостями. col-4 → md:col-4.
  (pk) => bpTask(1, {
    kind: 'change-word', vw: 360, pre: P6_PRE, post: P6_POST, docs: () => P6B_DOCS_BP,
    code0: p6Grid({}, [['md:col-8', pk(P6.news)], ['col-4', pk(P6.plan)]]), answer: p6Grid({}, [['md:col-8', pk(P6.news)], ['md:col-4', pk(P6.plan)]]),
    goal: (D) => {
      const c = p6Cols(D)[1];
      if (D.has(c, 'md:col-4')) return null;
      return c && /^(sm|lg|xl):col-4$/.test(c.className.trim()) ? C.t1.same : C.t1.no;
    },
    sample: ['<div class="md:col-6">…</div>'],
    drill: { vw: 768, code0: p6Grid({}, [['lg:col-6', pk(P6.team)], ['md:col-6', pk(P6.cup)]]), answer: p6Grid({}, [['lg:col-6', pk(P6.team)], ['lg:col-6', pk(P6.cup)]]),
      goal: (D) => (D.has(p6Cols(D)[1], 'lg:col-6') ? null : C.t1.drillNo) }
  }),
  // Т2 · прежнее т3: пример Grid с сайта на телефоне — свои разделы и md:col-4.
  (pk) => bpTask(2, {
    kind: 'copy-adapt', vw: 360, pre: P6_PRE, post: P6_POST, docs: () => P6_DOCS_GRID,
    code0: '', answer: ['<div class="container text-center">', '  <div class="row">', '    <div class="md:col-4">' + pk(P6.robots) + '</div>', '    <div class="md:col-4">' + pk(P6.plan) + '</div>',
      '    <div class="md:col-4">' + pk(P6.contact) + '</div>', '  </div>', '</div>'].join('\n'),
    goal: (D) => {
      const c = p6Cols(D);
      if (c.length < 3) return D.q('.row') ? C.t2.three : C.t2.noGrid;
      if (c.some((x) => x.textContent.trim() === 'Column')) return C.t2.sample;
      return c.every((x) => D.has(x, 'md:col-4')) && !p6Side(D) ? null : C.t2.md;
    },
    sample: ['<div class="row">', '  <div class="md:col-6">…</div>', '  <div class="md:col-6">…</div>', '</div>'],
    drill: { code0: '', answer: ['<div class="container">', '  <div class="row">', '    <div class="md:col-6">' + pk(P6.team) + '</div>', '    <div class="md:col-6">' + pk(P6.cup) + '</div>', '  </div>', '</div>'].join('\n'),
      goal: (D) => { const c = p6Cols(D); return c.length >= 2 && c.every((x) => D.has(x, 'md:col-6')) && !c.some((x) => x.textContent.trim() === 'Column') ? null : C.t2.drillNo; } }
  }),
  // Т3 · прежнее т4: rows вместо row, col-md-6 (имя версии 5) вместо md:col-6; доп. — md-col-4.
  (pk) => bpTask(3, {
    kind: 'fix', vw: 768, pre: P6_PRE, post: P6_POST, docs: () => P6_DOCS_FIX,
    code0: p6Grid({ row: 'rows' }, [['col-md-6', pk(P6.news)], ['col-md-6', pk(P6.cup)]]), answer: p6Grid({}, [['md:col-6', pk(P6.news)], ['md:col-6', pk(P6.cup)]]),
    goal: (D) => {
      if (!D.q('.container > .row')) return C.t3.row;
      return p6Cols(D).length === 2 && p6Cols(D).every((x) => D.has(x, 'md:col-6')) && p6Side(D) ? null : C.t3.cols;
    },
    sample: ['<div class="row">', '  <div class="md:col-4">…</div>', '</div>'],
    drill: { code0: p6Grid({}, [['md-col-4', pk(P6.robots)], ['md:col-4', pk(P6.plan)], ['md:col-4', pk(P6.contact)]]),
      answer: p6Grid({}, [['md:col-4', pk(P6.robots)], ['md:col-4', pk(P6.plan)], ['md:col-4', pk(P6.contact)]]),
      goal: (D) => (p6Cols(D).every((x) => D.has(x, 'md:col-4')) ? null : C.t3.drillNo) }
  }),
  // Т4 · прежнее т5: своя страница — container, row, три колонки md:col-4.
  (pk, store) => bpTask(4, {
    kind: 'own-page', big: true, vw: 768, pre: P6_PRE, post: P6_POST, docs: () => P6_DOCS_OWN,
    code0: p6Grid({ cont: '', row: '' }, [['', pk(P6.my1)], ['', pk(P6.my2)], ['', pk(P6.my3)]]),
    answer: p6Grid({}, [['md:col-4', pk(P6.my1)], ['md:col-4', pk(P6.my2)], ['md:col-4', pk(P6.my3)]]),
    list: [
      { t: L3("container", 'container', 'container'), ok: (D) => !!D.q('body > .container') },
      { t: L3("row", 'row', 'row'), ok: (D) => !!D.q('.container > .row') },
      { t: L3("3 ta ustun yonma-yon", '3 колонки в ряд', '3 columns in a row'), ok: (D) => p6Cols(D).length === 3 && p6Side(D) },
      { t: L3("md: telefonda ustma-ust", 'md: на телефоне столбиком', 'md: stacked on a phone'), ok: (D) => p6Cols(D).length === 3 && p6Cols(D).every((x) => /^(sm|md|lg):col/.test(x.className.trim())) }
    ],
    goal: (D) => {
      if (!D.q('body > .container')) return C.t4.cont;
      if (!D.q('.container > .row')) return C.t4.row;
      const c = p6Cols(D);
      if (c.length !== 3 || !p6Side(D)) return C.t4.cols;
      if (!c.every((x) => /^(sm|md|lg):col/.test(x.className.trim()))) return C.t4.md;
      return null;
    },
    sample: ['<div class="container">', '  <div class="row">', '    <div class="md:col-6">…</div>', '    <div class="md:col-6">…</div>', '  </div>', '</div>'],
    onSolved: (st) => store.set('myDoc', P6_PRE.concat([st.code.replace(/\s+$/, ''), '</body>']).join('\n'))
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, фразы целей, drillNo, fin.say; печатаются: eyebrow, ask, roles, list. ──
const T3_OLD6 = C.t3, T4_OLD6 = C.t4, T5_OLD6 = C.t5, FIN_OLD6 = C.fin;
const S1_P6 = {
  eyebrow: L3("Sahifa to'ri", 'Сетка страницы', 'The page grid'),
  say: L3("Yana salom! Endi saytimizni telefonda ochdim. Qarang: bo'limlar ustma-ust turibdi, har biri butun kenglikda, o'qish oson. Kompyuterda esa ular yonma-yon turadi. Bu safar yangilash hech narsani buzmaydi, ishonavering! «Yangilash»ni bosing-chi.",
    'Снова привет! Теперь я открыл наш сайт на телефоне. Смотри: разделы друг под другом, каждый во всю ширину, читать удобно. А на компьютере они стоят рядом. В этот раз обновление ничего не сломает, поверь! Нажми «Обновить».',
    'Hi again! Now I’ve opened our site on a phone. Look: the sections are stacked, each one full width, easy to read. On a computer they stand side by side. This time the update won’t break anything, trust me! Tap “Refresh”.'),
  broke: L3("Voy, yana o'sha ahvol! Ustunlar telefonda ham yonma-yon turib oldi, juda siqilib qoldi, varaqlar ham o'chib qoldi.",
    'Ну вот, опять сломалось! Колонки и на телефоне встали рядом и сильно сжались, а вкладки погасли.',
    'Oh no, it broke again! The columns lined up side by side on the phone too and got badly squeezed, and the tabs went dark.'),
  done: L3("Kodga qarang: col-4 so'zlari joyida turibdi, lekin ularning oldidagi md qismi o'chib ketibdi. Aynan shu md ustunlarni telefonda ustma-ust qo'yardi. Bu safar to'rni ekranga moslaymiz, oxirgi sahifa esa sizniki bo'ladi.",
    'Посмотри на код: слова col-4 на месте, но перед ними пропала часть md. Именно md ставил колонки на телефоне друг под другом. В этот раз подстроим сетку под экран, а последняя страница будет твоей.',
    'Look at the code: the col-4 words are in place, but the md part in front of them is gone. That md is what stacked the columns on a phone. This time we’ll fit the grid to the screen, and the last page will be yours.'),
  ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
  askDone: L3("To'rni telefon va kompyuterga moslaymiz", 'Подстроим сетку под телефон и компьютер', 'Let’s fit the grid to a phone and a computer')
};
const T1_P6N = {
  eyebrow: L3("Yangiliklar", 'Новости', 'News'),
  say: L3("Birinchi sahifa: yangiliklar. Kompyuterda yangiliklar keng ustunda, jadval esa yonida tor ustunda turadi. Telefonda yangiliklar to'g'ri ochildi, butun kenglikda. Jadval-chi? U pastda kichkina bo'lib qolibdi. Ikkala ustunning class qiymatini solishtiring: farq bitta joyda.",
    'Первая страница: новости. На компьютере новости в широкой колонке, а расписание рядом в узкой. На телефоне новости открылись правильно, во всю ширину. А расписание? Оно внизу и совсем маленькое. Сравни class обеих колонок: разница в одном месте.',
    'The first page is the news. On a computer the news sits in a wide column with the schedule in a narrow one beside it. On a phone the news opened correctly, full width. And the schedule? It’s down below and tiny. Compare the class of both columns: the difference is in one spot.'),
  ask: L3("Telefonda jadval ham butun kenglikda tursin", 'Пусть на телефоне расписание тоже будет во всю ширину', 'Make the schedule full width on a phone too'),
  ok: L3("Zo'r! Endi telefonda ikkala bo'lim ham keng, kompyuterda esa yonma-yon turadi.", 'Здорово! Теперь на телефоне оба раздела широкие, а на компьютере стоят рядом.', 'Great! Now both sections are wide on a phone and side by side on a computer.'),
  hints: [
    L3("Birinchi ustunning class qiymatida ekran o'lchami bor, ikkinchisida esa yo'q. Pastdagi Breakpoints bo'limiga qarang.", 'У первой колонки в class есть размер экрана, а у второй нет. Посмотри на раздел Breakpoints внизу.', 'The first column’s class has a screen size, but the second one doesn’t. Look at the Breakpoints section below.'),
    L3("md bilan yozilgan so'z faqat planshet va kompyuterda ishlaydi, telefonda esa ustun butun kenglikni oladi. Ikkinchi ustunga md:col-4 yozing.", 'Слово с md работает только на планшете и компьютере, а на телефоне колонка берёт всю ширину. Напиши второй колонке md:col-4.', 'A word with md works only on a tablet and a computer, and on a phone the column takes the full width. Give the second column md:col-4.'),
    L3("Kod ostidagi namunada md:col-6 yozilgan: oldin o'lcham, keyin ikki nuqta, keyin col. Sizda ham col-4 oldiga xuddi shunday md qo'shing.", 'В образце под кодом написано md:col-6: сначала размер, потом двоеточие, потом col. Добавь так же md перед своим col-4.', 'The example under the code says md:col-6: first the size, then a colon, then col. Add md in front of your col-4 the same way.')
  ],
  no: L3("Jadval hali telefonda tor bo'lib turibdi. col-4 oldiga md va ikki nuqta qo'shing: md:col-4.", 'Расписание на телефоне ещё узкое. Добавь перед col-4 md и двоеточие: md:col-4.', 'The schedule is still narrow on a phone. Add md and a colon in front of col-4: md:col-4.'),
  same: L3("Bu boshqa o'lcham. Birinchi ustun md bilan yozilgan, ikkinchisi ham md bilan bo'lsin.", 'Это другой размер. Первая колонка написана с md, пусть и вторая будет с md.', 'That’s a different size. The first column uses md, so make the second one use md too.'),
  drill: L3("endi planshetda ham ustma-ust tursin, yonma-yon esa faqat noutbukda", 'теперь пусть и на планшете будут друг под другом, а рядом — только на ноутбуке', 'now stack them on a tablet too, side by side only on a laptop'),
  drillNo: L3("Noutbuk o'lchami lg bo'ladi. Ikkinchi ustunga ham birinchisidagidek lg:col-6 yozing.", 'Размер ноутбука — lg. Напиши второй колонке lg:col-6, как у первой.', 'The laptop size is lg. Give the second column lg:col-6, like the first one.')
};
const T2_P6N = Object.assign({}, T3_OLD6, {
  say: L3("Ikkinchi sahifa ham telefonda ochildi, lekin bu yerda to'r umuman yo'q. Bootstrap saytining Grid sahifasidan misolni nusxalang va qo'ying. Keyin moslang: Column o'rniga bizning bo'limlar tursin, ustunlar esa telefonda ustma-ust, kompyuterda yonma-yon bo'lsin.",
    'Вторая страница тоже открылась на телефоне, но сетки здесь нет совсем. Скопируй пример со страницы Grid сайта Bootstrap и вставь. Потом настрой: вместо Column — наши разделы, а колонки на телефоне друг под другом, на компьютере рядом.',
    'The second page opened on a phone too, but there’s no grid here at all. Copy the example from the Grid page of the Bootstrap site and paste it. Then adjust it: our sections instead of Column, and the columns stacked on a phone but side by side on a computer.'),
  hints: [T3_OLD6.hints[0], T3_OLD6.hints[1],
    L3("Namunada ikkita ustun md:col-6 bilan yozilgan, chunki ikkitasi qatorni teng bo'ladi. Sizda uchta ustun bor, shuning uchun har biriga md:col-4 kerak.", 'В образце две колонки с md:col-6, потому что две делят ряд поровну. У тебя колонок три, поэтому каждой нужен md:col-4.', 'In the example two columns use md:col-6, because two share the row evenly. You have three columns, so each needs md:col-4.')]
});
const T3_P6N = Object.assign({}, T4_OLD6, {
  say: L3("Uchinchi sahifa: buni eski misoldan ko'chirib yozibman. Planshetda ikki bo'lim yonma-yon turishi kerak edi, lekin ular ustma-ust tushib qolibdi. Kodda ikkita so'z buzilibdi: biri qatorda, ikkinchisi ustunlarda.",
    'Третья страница: её я переписал из старого примера. На планшете два раздела должны стоять рядом, а они друг под другом. В коде сломались два слова: одно у ряда, другое у колонок.',
    'The third page: I copied it from an old example. On a tablet two sections should sit side by side, but they’re stacked. Two words in the code are broken: one on the row, the other on the columns.'),
  hints: [T4_OLD6.hints[0], T4_OLD6.hints[1],
    L3("Namunadagi ikkala so'zga qarang: row oxirida s harfi yo'q, ustunda esa oldin md, keyin ikki nuqta va col keladi. O'zingiznikini ham shunday tuzating.", 'Посмотри на два слова в образце: у row нет буквы s на конце, а у колонки сначала md, потом двоеточие и col. Почини свои так же.', 'Look at the two words in the example: row has no s at the end, and the column has md first, then a colon and col. Fix yours the same way.')]
});
const T4_P6N = Object.assign({}, T5_OLD6, {
  say: L3("To'rtinchi sahifa sizniki! Unda uchta bo'lim bor, lekin class qiymatlari bo'sh. To'rni o'zingiz quring: tashqi div sahifani o'rtaga yig'sin, keyingisi qator bo'lsin, uchta ustun esa planshet va kompyuterda yonma-yon, telefonda ustma-ust tursin.",
    'Четвёртая страница твоя! В ней три раздела, но class пустые. Построй сетку сам: внешний div собирает страницу посередине, следующий — ряд, а три колонки на планшете и компьютере стоят рядом, а на телефоне — друг под другом.',
    'The fourth page is yours! It has three sections, but the classes are empty. Build the grid yourself: the outer div centers the page, the next one is a row, and the three columns sit side by side on a tablet and computer but stack on a phone.'),
  hints: [T5_OLD6.hints[0], T5_OLD6.hints[1],
    L3("Pastdagi namuna ham shunday qurilgan: container, row va md bilan yozilgan ustunlar turibdi, faqat ustunlar ikkita. Sizda uchta bo'ladi, har biri md:col-4.", 'В образце под кодом тоже container, row и колонки с md, только колонок две. У тебя их три, каждая — md:col-4.', 'The example under the code also has container, row and columns with md, only two columns. You’ll have three, each md:col-4.')]
});
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, { s1: S1_P6, t1: T1_P6N, t2: T2_P6N, t3: T3_P6N, t4: T4_P6N, fin: FIN_OLD6 });
