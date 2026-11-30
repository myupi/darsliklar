// Практика 6 «Сетка страницы», ЧАСТЬ 1: container, row, col (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 1 урока 6 (tools/qism/conf-bootstrap/06.mjs): container, row, col, col-1…12 (ряд — 12 частей), пример Grid с
// сайта. Адаптивные колонки (md:col-4, sm:, lg:, col-md-4) — часть 2. Окно страницы — ноутбук 1024 и планшет 768.
// Хук — прежний, но колонки col (без md:). Задания: т1 прежнее — col-4 → col-8; т2 прежнее — row в пустой class (доп. —
// container); т3 НОВОЕ — пример Grid с сайта: свои разделы вместо Column (доп. — средняя колонка col-6); т4 НОВОЕ — две
// поломки: container и row стоят наоборот, сумма колонок 16 (третья падает вниз). Вывод E1 — страница т4.

Object.assign(P6, {
  site: L3("Bo'limlar", 'Разделы', 'Sections'), order: L3("Tartib", 'Порядок', 'Order')
});

// Четыре страницы части 1: колонки, ряд (прежние), разделы и порядок (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'book', c: '#FA4F28', name: P6.colT, file: 'ustunlar.html' },
  { ico: 'star', c: '#0FA38E', name: P6.rowT, file: 'qator.html' },
  { ico: 'palette', c: '#7C5CFA', name: P6.site, file: 'bolimlar.html' },
  { ico: 'rocket', c: '#F59E0B', name: P6.order, file: 'tartib.html' }
);
// Хук: на ноутбуке три равные колонки col (md: — это часть 2); после «Yangilash» слов сетки нет.
PR.hook = {
  vw: 1024,
  doc: (pk, on) => P6_PRE.concat([p6Grid(on ? {} : { cont: '', row: '' }, [[on ? 'col' : null, pk(P6.robots)], [on ? 'col' : null, pk(P6.plan)], [on ? 'col' : null, pk(P6.contact)]]), '</body>']).join('\n').replace(/ class=""/g, '')
};
// Страница вывода части 1 — разделы из т4 на ноутбуке.
PR.ownVw = 1024;
PR.ownDefault = (pk) => P6_PRE.concat([p6Grid({}, [['col-4', pk(P6.news)], ['col-4', pk(P6.team)], ['col-4', pk(P6.cup)]]), '</body>']).join('\n');
const P6A_SITE3 = (pk, mid) => ['<div class="container text-center">', '  <div class="row">', '    <div class="col">' + pk(P6.robots) + '</div>', '    <div class="' + (mid || 'col') + '">' + pk(P6.plan) + '</div>',
  '    <div class="col">' + pk(P6.contact) + '</div>', '  </div>', '</div>'].join('\n');
const P6A_DOCS_GRID = { page: L3("Layout · Grid", 'Layout · Grid', 'Layout · Grid'), items: [
  { k: 'grid', title: 'Grid · HTML', code: P6_SITE }
] };
const P6A_DOCS_ORDER = { page: L3("Layout · Grid", 'Layout · Grid', 'Layout · Grid'), items: [
  { k: 'grid', title: 'Grid · HTML', code: P6_SITE },
  { k: 'g', title: 'Grid · 12', chips: ['col-3', 'col-4', 'col-6', 'col-8'], copy: false }
] };
// Все колонки ряда — на одной высоте (никто не упал вниз).
const p6Line = (D) => { const c = p6Cols(D); return c.length >= 2 && c.every((x) => Math.abs(x.getBoundingClientRect().top - c[0].getBoundingClientRect().top) < 2); };
const T1_P6 = PR.tasks[0], T2_P6 = PR.tasks[1];
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · прежнее: col-4 → col-8 (ряд — 12 частей).
  T1_P6,
  // Т2 · прежнее: row в пустой class; доп. — container.
  T2_P6,
  // Т3 · НОВОЕ: пример Grid с сайта на ноутбуке — свои разделы вместо Column; доп. — средняя колонка на половину ряда.
  (pk) => bpTask(3, {
    kind: 'copy-adapt', vw: 1024, pre: P6_PRE, post: P6_POST, docs: () => P6A_DOCS_GRID,
    code0: '', answer: P6A_SITE3(pk),
    goal: (D) => {
      const c = p6Cols(D);
      if (c.length < 3) return D.q('.row') ? C.t3.three : C.t3.noGrid;
      if (c.some((x) => x.textContent.trim() === 'Column')) return C.t3.sample;
      return p6Line(D) ? null : C.t3.side;
    },
    sample: ['<div class="container">', '  <div class="row">', '    <div class="col">…</div>', '    <div class="col">…</div>', '  </div>', '</div>'],
    drill: { code0: P6A_SITE3(pk), answer: P6A_SITE3(pk, 'col-6'),
      goal: (D) => { const c = p6Cols(D); return c.length === 3 && D.has(c[1], 'col-6') && p6Line(D) ? null : C.t3.drillNo; } }
  }),
  // Т4 · НОВОЕ: container и row наоборот, колонки col-6 + col-6 + col-4 (16 частей) — третья падает вниз.
  (pk, store) => bpTask(4, {
    kind: 'fix', vw: 1024, pre: P6_PRE, post: P6_POST, docs: () => P6A_DOCS_ORDER,
    code0: p6Grid({ cont: 'row', row: 'container' }, [['col-6', pk(P6.news)], ['col-6', pk(P6.team)], ['col-4', pk(P6.cup)]]),
    answer: p6Grid({}, [['col-4', pk(P6.news)], ['col-4', pk(P6.team)], ['col-4', pk(P6.cup)]]),
    goal: (D) => {
      if (!D.q('body > .container > .row')) return C.t4.order;
      if (p6Cols(D).length !== 3) return C.t4.three;
      return p6Line(D) ? null : C.t4.sum;
    },
    sample: ['<div class="container">', '  <div class="row">', '    <div class="col-3">…</div>', '    <div class="col-9">…</div>', '  </div>', '</div>'],
    drill: { code0: p6Grid({}, [['col-4', pk(P6.news)], ['col-4', pk(P6.team)], ['col-4', pk(P6.cup)]]),
      answer: p6Grid({}, [['col-6', pk(P6.news)], ['col-3', pk(P6.team)], ['col-3', pk(P6.cup)]]),
      goal: (D) => { const c = p6Cols(D); return c.length === 3 && D.has(c[0], 'col-6') && p6Line(D) ? null : C.t4.drillNo; } },
    onSolved: (st) => store.set('myDoc', P6_PRE.concat([st.code.replace(/\s+$/, ''), '</body>']).join('\n'))
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: moslashuvchan ustunlar", 'Следующий урок: адаптивные колонки', 'Next lesson: responsive columns')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, фразы целей, drillNo, e1.say; печатаются: eyebrow, ask, roles. ──
Object.assign(C.s1, {
  say: L3("Salom! Mana, bu to'garak saytining kompyuterdagi ko'rinishi. Uchta bo'lim yonma-yon, ustun bo'lib turibdi, butun sahifa esa o'rtaga yig'ilgan. Buni Bootstrap to'ri qilgan: container, row va col. Saytda to'rtta sahifa bor. Hozir saytni yangilayman, «Yangilash»ni bosing-chi.",
    'Привет! Так сайт кружка выглядит на компьютере. Три раздела стоят рядом колонками, а вся страница собрана посередине. Это сделала сетка Bootstrap: container, row и col. На сайте четыре страницы. Сейчас я обновлю сайт, нажми «Обновить».',
    'Hi! This is how the club website looks on a computer. Three sections stand side by side as columns, and the whole page is gathered in the middle. Bootstrap’s grid did that: container, row and col. The site has four pages. I’m about to update it, tap “Refresh”.'),
  done: L3("Kodga qarang: div teglarida class yo'q. To'rni uchta so'z quradi: container sahifani o'rtaga yig'adi, row qator yasaydi, col esa ustunlarni. To'rtta sahifani bittalab tuzatamiz, kodni siz yozasiz.",
    'Посмотри на код: у тегов div нет class. Сетку строят три слова: container собирает страницу посередине, row делает ряд, а col — колонки. Починим четыре страницы по одной, код пишешь ты.',
    'Look at the code: the div tags have no class. Three words build the grid: container gathers the page in the middle, row makes a row, and col makes the columns. Let’s fix four pages one by one, and you write the code.'),
  askDone: L3("To'rtta sahifaning to'rini tiklaymiz", 'Восстановим сетку четырёх страниц', 'Let’s restore the grid on four pages')
});
C.t1.hints = [C.t1.hints[0], C.t1.hints[1],
  L3("Kod ostidagi namunada col-6 turibdi, u qatorning yarmini oladi. Sizda ham shunday raqam turadi, faqat to'rt bilan qo'shilganda o'n ikki chiqadigani kerak.", 'В образце под кодом стоит col-6, это половина ряда. У тебя тоже будет число, только такое, что вместе с четырьмя получится двенадцать.', 'In the example under the code there’s col-6, half the row. You also need a number, only one that makes twelve together with four.')];
C.t2.hints = [C.t2.hints[0], C.t2.hints[1],
  L3("Pastdagi namunada row ustunlarni o'rab turibdi. Sizda ham ustunlarni o'rab turgan div tegiga xuddi shu so'zni yozing-da, «Tekshirish»ni bosing.", 'В образце внизу row обнимает колонки. Впиши то же слово тегу div вокруг твоих колонок и нажми «Проверить».', 'In the example below, row wraps the columns. Write the same word on the div around your columns and tap Check.')];
C.t3 = {
  eyebrow: L3("Bo'limlar", 'Разделы', 'Sections'),
  say: L3("Ikkita sahifa tayyor! Uchinchisida esa to'r umuman yo'q, bo'sh turibdi. Bootstrap saytining Grid sahifasida tayyor misol bor: uni nusxalang va qo'ying. Keyin moslang: Column yozuvlari o'rniga bizning bo'limlar tursin: Robotlar, Jadval va Aloqa.",
    'Две страницы готовы! А третья пустая, сетки там нет совсем. На странице Grid сайта Bootstrap есть готовый пример: скопируй его и вставь. Потом настрой: вместо надписей Column пусть будут наши разделы — Роботы, Расписание и Контакты.',
    'Two pages are done! The third one is empty, with no grid at all. The Grid page of the Bootstrap site has a ready example: copy it and paste it. Then adjust it: instead of the Column labels, put our sections — Robots, Schedule and Contacts.'),
  ask: L3("Saytdan to'r oling va bo'limlarni yozing", 'Возьми сетку с сайта и впиши разделы', 'Take the grid from the site and write the sections'),
  ok: L3("Qoyil! Saytdagi misol bizning bo'limlarga aylandi, uchalasi yonma-yon turibdi.", 'Вот это да! Пример с сайта стал нашими разделами, все три стоят рядом.', 'Wow! The site’s example became our sections, and all three stand side by side.'),
  hints: [
    L3("Oldin pastdagi misolni nusxalang-da, «Qo'yish»ni bosing. Keyin uchta Column yozuvini bittalab almashtirasiz.", 'Сначала скопируй пример внизу и нажми «Вставить». Потом по одной заменишь три надписи Column.', 'First copy the example below and tap Paste. Then replace the three Column labels one by one.'),
    L3("Ustunlarning class qiymatiga tegmang, col qolaversin. Faqat Column so'zlarini o'chirib, o'rniga Robotlar, Jadval va Aloqa deb yozing.", 'class колонок не трогай, пусть остаётся col. Сотри только слова Column и напиши вместо них Роботы, Расписание и Контакты.', 'Don’t touch the columns’ class, keep col. Just erase the Column words and write Robots, Schedule and Contacts instead.'),
    L3("Namunada ham container, row va col turibdi, faqat ustunlar ikkita. Sizda uchta ustun bo'ladi, har birida bitta bo'lim nomi.", 'В образце тоже container, row и col, только колонок две. У тебя их три, в каждой — название раздела.', 'The example also has container, row and col, only with two columns. You’ll have three, each with a section name.')
  ],
  noGrid: L3("Sahifada to'r hali yo'q. Saytdan misolni nusxalang va «Qo'yish»ni bosing.", 'На странице пока нет сетки. Скопируй пример с сайта и нажми «Вставить».', 'There’s no grid on the page yet. Copy the example from the site and tap Paste.'),
  three: L3("Qatorda uchta ustun bo'lishi kerak: Robotlar, Jadval va Aloqa.", 'В ряду должно быть три колонки: Роботы, Расписание и Контакты.', 'The row needs three columns: Robots, Schedule and Contacts.'),
  sample: L3("Ustunlarda hali saytdagi Column yozuvi qolibdi. Bo'limlarimiz nomini yozing.", 'В колонках ещё осталось Column с сайта. Напиши названия наших разделов.', 'The columns still say Column from the site. Write our section names.'),
  side: L3("Bo'limlar hali yonma-yon emas. Har bir ustunda col so'zi turishi kerak.", 'Разделы ещё не рядом. У каждой колонки должно быть слово col.', 'The sections aren’t side by side yet. Each column needs the word col.'),
  drill: L3("endi o'rtadagi Jadval ustuni qatorning yarmini olsin", 'теперь пусть средняя колонка Расписания займёт половину ряда', 'now make the middle Schedule column take half the row'),
  drillNo: L3("Qatorning yarmi o'n ikkining yarmi, ya'ni olti bo'lak degani. O'rtadagi ustunga col-6 yozing.", 'Половина ряда — половина от двенадцати, то есть шесть частей. Средней колонке напиши col-6.', 'Half the row is half of twelve, which means six parts. Give the middle column col-6.')
};
C.t4 = {
  eyebrow: L3("Tartib", 'Порядок', 'Order'),
  say: L3("To'rtinchi sahifa: buni kecha kechqurun shoshib yozgandim. Qarang-chi, uchta bo'lim yonma-yon turishi kerak edi, lekin ustma-ust tushib qolibdi. Kodda ikki xil xato bor: biri teglarning tartibida, ikkinchisi ustunlarning raqamida. Ikkalasini topib, tuzating.",
    'Четвёртая страница: её я писал вчера вечером в спешке. Смотри, три раздела должны стоять рядом, а они встали друг под другом. В коде два вида ошибок: одна в порядке тегов, другая в числах колонок. Найди и почини обе.',
    'The fourth page: I wrote it in a hurry last night. Look, the three sections should stand side by side, but they’ve stacked up. The code has two kinds of mistakes: one in the order of the tags, the other in the column numbers. Find and fix both.'),
  ask: L3("Sahifa o'rtada, uchta bo'lim bir qatorda tursin", 'Страница посередине, три раздела в одном ряду', 'Page in the middle, three sections in one row'),
  ok: L3("Zo'r! Tartib joyiga tushdi, raqamlar ham o'n ikkiga teng: uchta bo'lim bitta qatorga sig'di.", 'Здорово! Порядок на месте, и числа дают ровно двенадцать: три раздела поместились в один ряд.', 'Great! The order is right, and the numbers add up to twelve: three sections fit in one row.'),
  hints: [
    L3("Ikki narsani tekshiring: qaysi div tashqarida turibdi va ustunlarning raqamlarini qo'shsangiz, nechchi chiqadi?", 'Проверь две вещи: какой div стоит снаружи и сколько получится, если сложить числа колонок?', 'Check two things: which div is on the outside, and what do you get if you add up the column numbers?'),
    L3("Tashqarida container, uning ichida row bo'lishi kerak, sizda esa teskari. Raqamlar ham ko'p: olti, olti va to'rt o'n oltiga teng. Uchta teng ustun uchun har biriga col-4 yozing.", 'Снаружи должен быть container, внутри него row, а у тебя наоборот. И чисел много: шесть, шесть и четыре — это шестнадцать. Для трёх равных колонок напиши каждой col-4.', 'container should be outside with row inside it, but yours is the other way round. The numbers are too big too: six, six and four make sixteen. For three equal columns, give each one col-4.'),
    L3("Namunaga qarang: tashqarida container, ichida row turibdi, ustunlar esa uch va to'qqiz: jami o'n ikki. Tartibni siz ham shunday qiling, o'n ikkini esa uchta ustunga teng bo'lib bering.", 'В образце под кодом снаружи container, внутри row, а колонки — три и девять: всего двенадцать. Сделай такой же порядок, а двенадцать раздели поровну на три колонки.', 'In the example under the code, container is outside and row inside, and the columns are three and nine: twelve in all. Use the same order, and split twelve evenly between your three columns.')
  ],
  order: L3("Bo'limlar hali ustma-ust turibdi. Tashqi div tegiga container, uning ichidagisiga esa row kerak.", 'Разделы ещё друг под другом. Внешнему div нужен container, а тому, что внутри, — row.', 'The sections are still stacked. The outer div needs container, and the one inside it needs row.'),
  three: L3("Bo'limlar soni o'zgarib ketibdi: qatorda faqat uchtasi tursin, Yangiliklar, Jamoa va Musobaqa.", 'Число разделов изменилось: в ряду должны остаться три — Новости, Команда и Соревнование.', 'The number of sections changed: keep just three in the row: News, Team and Contest.'),
  sum: L3("Tartib joyida! Faqat uchinchi bo'lim hali pastda turibdi: raqamlar yig'indisi o'n ikkidan oshmasin.", 'Порядок на месте! Только третий раздел ещё внизу: сумма чисел не должна быть больше двенадцати.', 'The order is right! Only the third section is still below: the numbers must add up to no more than twelve.'),
  drill: L3("endi birinchi bo'lim kengroq bo'lsin: qatorning yarmi", 'теперь пусть первый раздел будет шире: половина ряда', 'now make the first section wider: half the row'),
  drillNo: L3("Yarmi olti bo'lak, ya'ni col-6 degani. Qolgan oltitani ikkita ustun teng bo'lishsin: col-3 va col-3.", 'Половина — шесть частей, то есть col-6. Оставшиеся шесть пусть поровну поделят две колонки: col-3 и col-3.', 'Half is six parts, which means col-6. Let the other two columns share the remaining six: col-3 and col-3.')
};
C.e1 = {
  eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
  say: [
    { k: null, text: L3("Mana, to'rtta sahifa ham to'rga qaytdi! Bo'limlar yana yonma-yon turibdi, rahmat!", 'Все четыре страницы снова в сетке! Разделы опять стоят рядом, спасибо!', 'All four pages are back on the grid! The sections stand side by side again, thank you!') },
    { k: 'a', text: L3("container sahifani o'rtaga yig'adi va kengligini cheklaydi.", 'container собирает страницу посередине и ограничивает ширину.', 'container gathers the page in the middle and limits its width.') },
    { k: 'b', text: L3("row qator yasaydi. Ustunlar faqat uning ichida yonma-yon turadi.", 'row делает ряд. Колонки стоят рядом только внутри него.', 'row makes a row. Columns stand side by side only inside it.') },
    { k: 'c', text: L3("Qator o'n ikki bo'lakdan iborat. Ustunlar yig'indisi o'n ikkidan oshsa, oxirgisi pastga tushadi.", 'Ряд — это двенадцать частей. Если сумма колонок больше двенадцати, последняя падает вниз.', 'A row is twelve parts. If the columns add up to more than twelve, the last one drops down.') },
    { k: 'd', text: L3("To'rni saytning Grid sahifasidan nusxalab olasiz, keyin uni o'zingizga moslaysiz.", 'Сетку копируешь со страницы Grid сайта, а потом подгоняешь под себя.', 'You copy the grid from the site’s Grid page, then adapt it to your needs.') },
    { k: null, text: L3("Kompyuterda hammasi zo'r ko'rinyapti. Telefonda-chi? U yerda uchta ustun siqilib qoladi. Buni keyingi darsda tuzatamiz!", 'На компьютере всё отлично. А на телефоне? Там три колонки сожмутся. Это починим на следующем уроке!', 'Everything looks great on a computer. And on a phone? There the three columns get squeezed. We’ll fix that in the next lesson!') }
  ],
  roles: {
    a: L3("container: o'rtada", 'container: посередине', 'container: centered'),
    b: L3("row: qator", 'row: ряд', 'row: a row'),
    c: L3("col-N: 12 bo'lak", 'col-N: 12 частей', 'col-N: 12 parts'),
    d: L3("Grid: saytdan olib, moslash", 'Grid: с сайта, потом подогнать', 'Grid: copy, then adapt')
  },
  ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
};
delete C.t5;
delete C.fin;

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — разделы из т4 на ноутбуке и их код; плашки за речью.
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
