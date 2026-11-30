// Практика 4 «Hammasi qatorda», ЧАСТЬ 2: gap и flex-wrap (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 2 урока 4: промежуток gap-* (номер из таблицы, не пиксели), перенос flex-wrap; опора — часть 1 (d-flex,
// justify-content, align-items). Хук — новый, на телефоне: шапка в порядке, а роботы после «Yangilash» слиплись и третий вылез
// за экран (gap и flex-wrap стёрлись, d-flex остался). Задания: т1 — прежнее т2 (d-flex gap-5 в пустой class); т2 НОВОЕ —
// рамка: flex-nowrap → flex-wrap на телефоне; т3 — прежнее т4 (justify-content-space-between и gap-16); т4 — прежнее т5
// (своя страница). Вывод Fin — прежний, с четырьмя вкладками.

Object.assign(P4, {
  phoneT: L3("Telefon", 'Телефон', 'Phone')
});

// Четыре страницы части 2: роботы (прежняя), телефон (новая), контакты и своя (прежние).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'heart', c: '#0FA38E', name: P4.rowT, file: 'robotlar.html' },
  { ico: 'pin', c: '#FA4F28', name: P4.phoneT, file: 'telefon.html' },
  { ico: 'mail', c: '#F59E0B', name: P4.fixT, file: 'aloqa.html' },
  { ico: 'rocket', c: '#E44D8A', name: P4.mine, file: 'my.html' }
);
// Хук части 2 на телефоне: шапка (часть 1) на месте; у роботов после сбоя остаётся только d-flex — слиплись и вылезли за край.
PR.hook = {
  vw: 360,
  doc: (pk, on) => p4Pre.concat([p4Wrap('d-flex justify-content-between align-items-center', ['<img src="logo.png" alt="Logo">', '<h4>' + pk(P4.club) + '</h4>']),
    p4Wrap(on ? 'd-flex flex-wrap gap-5 mt-5' : 'd-flex mt-5', P4_ROBOTS), '</body>']).join('\n')
};
const P4_DOCS_WRAP = { page: L3("Utilities · Flex · Wrap", 'Utilities · Flex · Wrap', 'Utilities · Flex · Wrap'), items: [
  { k: 'wrap', title: 'Wrap', chips: ['flex-nowrap', 'flex-wrap'], copy: false },
  { k: 'gap', title: 'Gap: 0 … 12', chips: ['gap-1', 'gap-5', 'gap-9'], copy: false }
] };
const p4GapN = (e) => { const c = e ? Array.from(e.classList).find((x) => /^gap-\d+$/.test(x)) : ''; return c ? +c.slice(4) : 0; };

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · пустой class: роботы в ряд с промежутком (d-flex gap-5).
  (pk) => bpTask(1, {
    kind: 'write-class', vw: 600, pre: p4Pre.concat(['  <h4>' + pk(P4.rowT) + '</h4>']), post: P4_POST,
    code0: p4Wrap('', P4_ROBOTS), answer: p4Wrap('d-flex gap-5', P4_ROBOTS),
    goal: (D) => { const e = p4Row(D); if (!D.has(e, 'd-flex')) return C.t1.noFlex; return p4Gap(e) ? null : C.t1.noGap; },
    sample: ['<div class="d-flex gap-9">'],
    drill: { code0: p4Wrap('', ['<div class="p-3 bg-warning">' + pk(P4.ali) + '</div>', '<div class="p-3 bg-warning">' + pk(P4.vali) + '</div>', '<div class="p-3 bg-warning">' + pk(P4.lola) + '</div>']),
      answer: p4Wrap('d-flex gap-3', ['<div class="p-3 bg-warning">' + pk(P4.ali) + '</div>', '<div class="p-3 bg-warning">' + pk(P4.vali) + '</div>', '<div class="p-3 bg-warning">' + pk(P4.lola) + '</div>']),
      goal: (D) => { const e = p4Row(D); return D.has(e, 'd-flex') && p4Gap(e) ? null : C.t1.drillNo; } }
  }),
  // Т2 · НОВОЕ: рамка на телефоне — flex-nowrap держит роботов в одном ряду, третий вылез; нужен flex-wrap.
  (pk) => bpTask(2, {
    kind: 'change-word', vw: 360, pre: p4Pre.concat(['  <h4>' + pk(P4.rowT) + '</h4>']), post: P4_POST, docs: () => P4_DOCS_WRAP,
    code0: p4Wrap('d-flex flex-nowrap gap-5', P4_ROBOTS), answer: p4Wrap('d-flex flex-wrap gap-5', P4_ROBOTS),
    goal: (D) => {
      const e = p4Row(D);
      if (D.has(e, 'flex-wrap') && D.qa('img').every((i) => D.fits(i))) return null;
      return D.has(e, 'flex-nowrap') ? C.t2.nowrap : C.t2.no;
    },
    sample: ['<div class="d-flex flex-wrap gap-9">'],
    drill: { code0: p4Wrap('d-flex flex-wrap gap-1', P4_ROBOTS), answer: p4Wrap('d-flex flex-wrap gap-9', P4_ROBOTS),
      goal: (D) => (p4GapN(p4Row(D)) >= 7 && D.qa('img').every((i) => D.fits(i)) ? null : C.t2.drillNo) }
  }),
  // Т3 · две ошибки урока: justify-content-space-between (значение CSS) и gap-16 (пиксели вместо номера).
  (pk) => bpTask(3, {
    kind: 'fix', vw: 540, pre: p4Pre, post: P4_POST, docs: () => P4_DOCS_FIX,
    code0: [p4Wrap('d-flex justify-content-space-between align-items-center', p4Head(pk)), p4Wrap('d-flex gap-16 mt-5', P4_ROBOTS)].join('\n'),
    answer: [p4Wrap('d-flex justify-content-between align-items-center', p4Head(pk)), p4Wrap('d-flex gap-5 mt-5', P4_ROBOTS)].join('\n'),
    goal: (D) => {
      const r = p4Rows(D);
      if (!D.has(r[0], 'justify-content-between')) return C.t3.head;
      return D.has(r[1], 'd-flex') && p4Gap(r[1]) ? null : C.t3.gap;
    },
    sample: ['<div class="d-flex justify-content-between">', '<div class="d-flex gap-9">'],
    drill: { code0: p4Wrap('d-flex justify-content-between align-items-middle', p4Head(pk)), answer: p4Wrap('d-flex justify-content-between align-items-center', p4Head(pk)),
      goal: (D) => (D.has(p4Row(D), 'align-items-center') ? null : C.t3.drillNo) }
  }),
  // Т4 · своя страница на телефоне: шапка в ряд (по краям, по центру высоты), роботы в ряд с промежутком и переносом.
  (pk, store) => bpTask(4, {
    kind: 'own-page', big: true, vw: 360, pre: p4Pre, post: P4_POST, docs: () => P4_DOCS_OWN,
    code0: [p4Wrap('', ['<img src="logo.png" alt="Logo">', '<h4>' + pk(P4.myTeam) + '</h4>']), p4Wrap('mt-5', P4_ROBOTS)].join('\n'),
    answer: [p4Wrap('d-flex justify-content-between align-items-center', ['<img src="logo.png" alt="Logo">', '<h4>' + pk(P4.myTeam) + '</h4>']),
      p4Wrap('d-flex flex-wrap gap-5 mt-5', P4_ROBOTS)].join('\n'),
    list: [
      { t: L3("shapka: d-flex va between", 'шапка: d-flex и between', 'header: d-flex and between'), ok: (D) => D.has(p4Rows(D)[0], 'd-flex') && D.has(p4Rows(D)[0], 'justify-content-between') },
      { t: L3("shapka: align-items-center", 'шапка: align-items-center', 'header: align-items-center'), ok: (D) => D.has(p4Rows(D)[0], 'align-items-center') },
      { t: L3("robotlar: d-flex va gap", 'роботы: d-flex и gap', 'robots: d-flex and gap'), ok: (D) => D.has(p4Rows(D)[1], 'd-flex') && p4Gap(p4Rows(D)[1]) },
      { t: L3("robotlar sig'adi: flex-wrap", 'роботы помещаются: flex-wrap', 'robots fit: flex-wrap'), ok: (D) => D.has(p4Rows(D)[1], 'd-flex') && D.qa('img').every((i) => D.fits(i)) }
    ],
    goal: (D) => {
      const r = p4Rows(D);
      if (r.length < 2) return C.t4.blocks;
      if (!D.has(r[0], 'd-flex')) return C.t4.headFlex;
      if (!D.has(r[0], 'justify-content-between')) return C.t4.headBetween;
      if (!D.has(r[0], 'align-items-center')) return C.t4.headAlign;
      if (!D.has(r[1], 'd-flex')) return C.t4.rowFlex;
      if (!p4Gap(r[1])) return C.t4.rowGap;
      if (!D.qa('img').every((i) => D.fits(i))) return C.t4.wrap;
      return null;
    },
    sample: ['<div class="d-flex justify-content-between align-items-center">', '  …', '</div>', '<div class="d-flex flex-wrap gap-9">', '  …', '</div>'],
    onSolved: (st) => store.set('myDoc', p4Pre.concat([st.code.replace(/\s+$/, ''), '</body>']).join('\n'))
  })
);

// ── Тексты. Прежние т2, т4, т5 становятся т1, т3, т4; связки и третьи ступени — под часть 2. ──
const P4_T2 = C.t2, P4_T4 = C.t4, P4_T5 = C.t5, P4_FIN = C.fin;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Robot to'garagi", 'Кружок роботов', 'Robot club'),
    say: L3("Yana salom! Bu safar sayt telefonda ochilgan. Shapka joyida, robotlar ham qatorda, oralarida esa chiroyli joy bor. Uchinchi robot ekranga sig'magani uchun pastki qatorga tushib turibdi. Qani, saytni yana yangilab ko'ramiz, «Yangilash»ni bosing.",
      'Снова привет! На этот раз сайт открыт на телефоне. Шапка на месте, роботы в ряд, а между ними красивые промежутки. Третий робот не влез в экран, поэтому перешёл на строку ниже. Давай снова обновим сайт, нажми «Обновить».',
      'Hi again! This time the site is open on a phone. The header is fine, the robots are in a row with nice gaps between them. The third robot didn’t fit the screen, so it moved down a line. Let’s update the site again, tap “Refresh”.'),
    broke: L3("Ana xolos! Robotlar bir-biriga yopishib qoldi, uchinchisi esa telefon ekranidan chiqib ketdi. Shapka-chi? U joyida turibdi.",
      'Ну вот! Роботы слиплись, а третий вылез за экран телефона. А шапка? Она на месте.',
      'Oh no! The robots stuck together, and the third one sticks out of the phone screen. And the header? It’s fine.'),
    done: L3("Kodga qarang: d-flex qolgan, lekin oraliq va pastga tushirish so'zlari o'chib ketibdi. To'rtta sahifada ularni qaytaramiz, oxirgisi esa sizniki bo'ladi.",
      'Посмотри на код: d-flex остался, а слова промежутка и переноса стёрлись. Вернём их на четырёх страницах, а последняя будет твоей.',
      'Look at the code: d-flex is still there, but the gap and wrap words got erased. Let’s bring them back on four pages, and the last one will be yours.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("To'rtta sahifada oraliq va qatorlarni qaytaramiz", 'Вернём промежутки и ряды на четырёх страницах', 'Let’s bring back the gaps and rows on four pages')
  },
  t1: Object.assign({}, P4_T2, {
    say: L3("Birinchi sahifa: robotlar. Uchta robot ustma-ust turibdi, sahifa esa juda uzun bo'lib ketdi. Ular yonma-yon tursin va bir-biriga yopishmasin. div tegining class qiymatiga ikki so'z kerak: biri qator yasaydi, ikkinchisi oraliq beradi.",
      'Первая страница: роботы. Три робота стоят друг под другом, и страница стала очень длинной. Пусть они встанут в ряд и не слипаются. В class тега div нужны два слова: одно делает ряд, второе даёт промежуток.',
      'The first page is the robots. Three robots are stacked, and the page got very long. Let them stand in a row without sticking together. The div’s class needs two words: one makes the row, the other adds the gap.'),
    hints: [P4_T2.hints[0], P4_T2.hints[1],
      L3("Kod ostidagi namunada gap-9 turibdi: u kattaroq oraliq beradi. Siz ham shunday ikki so'z yozing, raqamni esa o'zingiz tanlang.", 'В образце под кодом стоит gap-9: он даёт промежуток побольше. Напиши такие же два слова, а номер выбери сам.', 'The example under the code has gap-9: it gives a bigger gap. Write the same two words, and pick the number yourself.')]
  }),
  t2: {
    eyebrow: L3("Telefon", 'Телефон', 'Phone'),
    say: L3("Ikkinchi sahifa: telefon. Robotlar qatorda, oralari ham bor, lekin uchinchisi ekrandan chiqib ketgan. Kodga qarang: class ichida flex-nowrap turibdi: u «pastga o'tkazma» degani. Saytning Flex bo'limida uning teskarisi bor. Shu so'zni almashtiring.",
      'Вторая страница: телефон. Роботы в ряд и с промежутками, но третий вылез за экран. Посмотри на код: в class стоит flex-nowrap, то есть «не переносить». В разделе Flex на сайте есть слово наоборот. Замени это слово.',
      'The second page is the phone. The robots are in a row with gaps, but the third one sticks out of the screen. Look at the code: class has flex-nowrap, meaning “don’t wrap”. The Flex section of the site has the opposite word. Swap that word.'),
    ask: L3("Sig'magan robot pastga tushsin", 'Пусть робот, который не влез, перейдёт вниз', 'Let the robot that doesn’t fit move down'),
    ok: L3("Zo'r! Uchinchi robot pastki qatorga tushdi, telefonda hammasi ko'rinib turibdi!", 'Здорово! Третий робот перешёл на строку ниже, и на телефоне видно всех!', 'Great! The third robot moved down a line, and everyone is visible on the phone!'),
    hints: [
      L3("flex-nowrap so'zidagi no qismi «yo'q» degani: narsalar sig'masa ham bir qatorda qoladi. Bizga uning teskarisi kerak.", 'Часть no в слове flex-nowrap значит «нет»: вещи остаются в одном ряду, даже если не помещаются. Нам нужно наоборот.', 'The no part in flex-nowrap means “no”: things stay in one row even if they don’t fit. We need the opposite.'),
      L3("Teskarisi flex-wrap, ya'ni «sig'masa, pastga o'tkaz» degani. flex-nowrap o'rniga flex-wrap yozing.", 'Наоборот — flex-wrap, то есть «не помещается — переноси вниз». Вместо flex-nowrap напиши flex-wrap.', 'The opposite is flex-wrap, meaning “move it down if it doesn’t fit”. Write flex-wrap instead of flex-nowrap.'),
      L3("Pastdagi namunada boshqa qator turibdi, unda ham sig'maganlar pastga o'tadi. Uning class ichidagi so'zlardan qaysi biri pastga tushiradi? Shuni o'zingizga yozing.", 'В образце внизу другой ряд, и в нём тоже лишнее переходит вниз. Какое из слов в его class переносит вниз? Его и напиши у себя.', 'The example below is another row where the extras move down too. Which word in its class moves things down? Write that one in yours.')
    ],
    no: L3("Hechqisi yo'q! Robot hali ekrandan chiqib turibdi. Sig'maganini pastga flex-wrap tushiradi.", 'Ничего страшного! Робот ещё вылезает за экран. То, что не влезло, переносит вниз flex-wrap.', 'No worries! The robot still sticks out of the screen. flex-wrap moves what doesn’t fit down.'),
    nowrap: L3("class ichida hali flex-nowrap turibdi: u robotlarni bir qatorda ushlab qoladi. Uning o'rniga flex-wrap yozing.", 'В class всё ещё flex-nowrap: он держит роботов в одном ряду. Напиши вместо него flex-wrap.', 'class still has flex-nowrap: it holds the robots in one row. Write flex-wrap instead.'),
    drill: L3("endi robotlar orasidagi joy kattaroq bo'lsin", 'теперь пусть место между роботами станет больше', 'now make the space between the robots bigger'),
    drillNo: L3("Oraliq hali kichkina. gap so'zidagi raqamni kattaroq qiling, masalan gap-9.", 'Промежуток ещё маленький. Сделай номер в gap побольше, например gap-9.', 'The gap is still small. Make the number in gap bigger, for example gap-9.')
  },
  t3: Object.assign({}, P4_T4, {
    say: L3("Uchinchi sahifa: aloqa. Bu yerni men o'zim CSS qoidalarini eslab yozibman va ikki joyda adashibman. Shapka chetlarga tarqalmadi, robotlar esa bir-biriga yopishib qoldi. Ikkala so'zni ham saytdagidek tuzating.",
      'Третья страница: контакты. Здесь я писал сам, вспоминая CSS, и ошибся в двух местах. Шапка не разошлась по краям, а роботы слиплись. Почини оба слова, как на сайте.',
      'The third page is contacts. I wrote it myself from what I remember of CSS, and slipped up in two places. The header didn’t spread to the edges, and the robots stuck together. Fix both words as on the site.'),
    hints: [P4_T4.hints[0],
      L3("Bootstrap so'zida space qismi yo'q: justify-content-between yoziladi. gap so'zidagi son esa piksel emas, jadvaldagi o'rin bo'ladi: o'n olti piksellik oraliq gap-5 deyiladi.", 'В Bootstrap нет части space: пишут justify-content-between. А число в gap — не пиксели, а место в таблице: промежуток в шестнадцать пикселей — это gap-5.', 'Bootstrap has no space part: you write justify-content-between. And the number in gap isn’t pixels but a place in the table: a sixteen-pixel gap is gap-5.'),
      L3("Pastda ikkita to'g'ri qator chiqdi. Ularni o'zingizning ikkita qatoringiz bilan solishtirib ko'ring: qaysi so'zda ortiqcha qism bor, qaysi raqam juda katta?", 'Внизу появились две правильные строки. Сравни их со своими двумя: в каком слове лишняя часть, а какое число слишком большое?', 'Two correct lines appeared below. Compare them with your two lines: which word has an extra part, and which number is too big?')],
    gap: L3("Robotlar hali bir-biriga yopishgan. gap so'ziga jadvaldagi raqamni bering, masalan gap-5.", 'Между роботами ещё нет промежутка. Дай слову gap номер из таблицы, например gap-5.', 'There’s no gap between the robots yet. Give the word gap a number from the table, for example gap-5.')
  }),
  t4: Object.assign({}, P4_T5, {
    say: L3("To'rtinchi sahifa sizniki, va u telefonda ochiladi! Shapkada logotip va jamoangiz nomi bor, pastda uchta robot. Shapka chetlarga tarqalsin va bo'yiga o'rtada tursin. Robotlar qatorda, oraliq bilan tursin, sig'masa, pastga tushsin.",
      'Четвёртая страница твоя, и она открывается на телефоне! В шапке логотип и название твоей команды, ниже три робота. Шапка пусть разойдётся по краям и встанет по центру по высоте. Роботы — в ряд с промежутками, а если не помещаются, пусть переносятся вниз.',
      'The fourth page is yours, and it opens on a phone! The header has the logo and your team’s name, with three robots below. Spread the header to the edges and center it by height. Put the robots in a row with gaps, and if they don’t fit, let them move down.'),
    hints: [P4_T5.hints[0], P4_T5.hints[1],
      L3("Pastga qarang: u yerda boshqa jamoaning sahifasi turibdi, unda ikkita div bor: birinchisi shapka, ikkinchisi robotlar qatori. Ulardagi so'zlarni o'z sahifangizdagi ikkita div tegiga ko'chiring, gap raqamini esa o'zingiz tanlang.", 'В образце под кодом два div: первый — шапка, второй — ряд роботов. Перенеси их слова в два div своей страницы, а номер gap выбери сам.', 'The example under the code has two divs: the first is the header, the second is the robot row. Copy their words into the two divs of your page, and pick the gap number yourself.')]
  }),
  fin: P4_FIN
});
