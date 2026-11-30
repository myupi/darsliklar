// Практика 4 «Hammasi qatorda», ЧАСТЬ 1: d-flex, justify-content и align-items (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 1 урока 4: ряд d-flex, главная ось justify-content-*, поперечная ось align-items-*, пример Justify content с
// сайта. Хук — свой: шапка и новость в ряд (без gap — он в части 2); после «Yangilash» у div нет class — всё столбиком.
// Задания: т1 justify-content-start → between (прежнее); т2 НОВОЕ — рамка: align-items-start → center (заголовок новости по
// центру высоты картинки); т3 пример Justify content с сайта (прежнее); т4 НОВОЕ — афиша: пустой class — робот в самом центре
// (d-flex justify-content-center align-items-center). gap и flex-wrap — часть 2. Вывод E1 — афиша ученика (т4) и умения.

Object.assign(P4, {
  newsT: L3("Yangilik", 'Новость', 'News'),
  newsH: L3("Yangi robotimiz keldi!", 'К нам приехал новый робот!', 'Our new robot has arrived!'),
  posterT: L3("Afisha", 'Афиша', 'Poster'),
  posterH: L3("Shanba kuni ko'rgazma!", 'В субботу выставка!', 'Exhibition on Saturday!')
});

// Четыре страницы части 1: шапка (прежняя), новость (новая), меню (прежняя), афиша (новая).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P4.headT, file: 'shapka.html' },
  { ico: 'heart', c: '#0FA38E', name: P4.newsT, file: 'yangilik.html' },
  { ico: 'book', c: '#7C5CFA', name: P4.menuT, file: 'menyu.html' },
  { ico: 'rocket', c: '#F59E0B', name: P4.posterT, file: 'afisha.html' }
);
// Новость: картинка и заголовок рядом; заголовок с отступом p-3, чтобы не прилипал к картинке.
const p4News = (pk) => ['<img src="r2.png" alt="Robot">', '<h4 class="p-3">' + pk(P4.newsH) + '</h4>'];
// Хук части 1: шапка и новость в ряд — только слова части 1 (без gap).
PR.hook = {
  vw: 540,
  doc: (pk, on) => p4Pre.concat([p4Wrap(on ? 'd-flex justify-content-between align-items-center' : '', p4Head(pk)),
    p4Wrap(on ? 'd-flex align-items-center mt-5' : 'mt-5', p4News(pk)), '</body>']).join('\n').replace(/ class=""/g, '')
};
// Афиша: высокий жёлтый блок, в нём робот; class пустой — робот в левом верхнем углу.
const p4Poster = (cls) => '  <div class="' + cls + '" style="height: 220px; background-color: #FDE68A">\n    <img src="r3.png" alt="Robot">\n  </div>';
const p4PosterDoc = (pk, code) => p4Pre.concat(['  <h4>' + pk(P4.posterH) + '</h4>', String(code).replace(/\s+$/, ''), '</body>']).join('\n');
const P4_AI = ['align-items-start', 'align-items-center', 'align-items-end'];
const P4_DOCS_AI = { page: L3("Utilities · Align items", 'Utilities · Align items', 'Utilities · Align items'), items: [
  { k: 'ai', title: 'Align items', chips: P4_AI, copy: false }
] };
const P4_DOCS_AXES = { page: L3("Utilities · Justify content · Align items", 'Utilities · Justify content · Align items', 'Utilities · Justify content · Align items'), items: [
  { k: 'f', title: 'Flex', chips: ['d-flex'], copy: false },
  { k: 'jc', title: 'Justify content', chips: P4_JC, copy: false },
  { k: 'ai', title: 'Align items', chips: P4_AI, copy: false }
] };

PR.tasks.splice(1, 1,
  // Т2 · НОВОЕ: рамка — заголовок новости посередине высоты картинки (align-items-start → align-items-center).
  (pk) => bpTask(2, {
    kind: 'change-word', vw: 540, pre: p4Pre, post: P4_POST, docs: () => P4_DOCS_AI,
    code0: p4Wrap('d-flex align-items-start', p4News(pk)), answer: p4Wrap('d-flex align-items-center', p4News(pk)),
    goal: (D) => (D.has(p4Row(D), 'align-items-center') ? null : D.has(p4Row(D), 'align-items-end') ? C.t2.end : C.t2.no),
    sample: ['<div class="d-flex align-items-end">'],
    drill: { code0: p4Wrap('d-flex align-items-center', p4News(pk)), answer: p4Wrap('d-flex align-items-end', p4News(pk)),
      goal: (D) => (D.has(p4Row(D), 'align-items-end') ? null : C.t2.drillNo) }
  })
);
PR.tasks.splice(3, 2,
  // Т4 · НОВОЕ: афиша — пустой class, робот в самом центре блока по обеим осям.
  (pk, store) => bpTask(4, {
    kind: 'write-class', vw: 540, pre: p4Pre.concat(['  <h4>' + pk(P4.posterH) + '</h4>']), post: P4_POST, docs: () => P4_DOCS_AXES,
    code0: p4Poster(''), answer: p4Poster('d-flex justify-content-center align-items-center'),
    goal: (D) => {
      const e = p4Row(D);
      if (!D.has(e, 'd-flex')) return C.t4.noFlex;
      if (!D.has(e, 'justify-content-center')) return C.t4.jc;
      return D.has(e, 'align-items-center') ? null : C.t4.ai;
    },
    sample: ['<div class="d-flex justify-content-end align-items-end" style="height: 220px">'],
    drill: { code0: p4Poster(''), answer: p4Poster('d-flex justify-content-end align-items-end'),
      goal: (D) => { const e = p4Row(D); return D.has(e, 'd-flex') && D.has(e, 'justify-content-end') && D.has(e, 'align-items-end') ? null : C.t4.drillNo; } },
    onSolved: (st) => store.set('myDoc', p4PosterDoc(pk, st.code))
  })
);

Object.assign(UI, {
  nextPart: L3("Keyingi dars: gap va flex-wrap", 'Следующий урок: gap и flex-wrap', 'Next lesson: gap and flex-wrap')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, фразы целей, drillNo; печатаются: eyebrow, ask, roles. ──
Object.assign(C.s1, {
  say: L3("Salom! Bu robot to'garagi saytining boshi. Qarang: logotip, nom va tugma bir qatorda turibdi, pastda esa yangilik sarlavhasi rasmi bilan yonma-yon turibdi. Buni Bootstrapning flex so'zlari qildi. Saytda to'rtta sahifa bor. Hozir saytni yangilayman, «Yangilash» tugmasini bosing.",
    'Привет! Это верх сайта кружка роботов. Смотри: логотип, название и кнопка в одном ряду, а ниже новость стоит рядом с картинкой. Это сделали слова flex из Bootstrap. На сайте четыре страницы. Сейчас я обновлю сайт, нажми «Обновить».',
    'Hi! This is the top of the robot club website. Look: the logo, the name and the button sit in one row, and below the news stands next to its picture. Bootstrap’s flex words did that. The site has four pages. I’m about to update it, tap “Refresh”.'),
  done: L3("Kodga qarang: div teglarida class yo'q. Flex bo'lmasa, bloklar o'z-o'zidan ustma-ust turadi. To'rtta sahifadagi qatorlarni birma-bir tiklaymiz.",
    'Посмотри на код: у тегов div нет class. Без flex блоки сами встают друг под другом. Вернём ряды на четырёх страницах по одной.',
    'Look at the code: the div tags have no class. Without flex, blocks stack on their own. Let’s bring the rows back on four pages one by one.'),
  askDone: L3("To'rtta sahifadagi qatorlarni tiklaymiz", 'Вернём ряды на четырёх страницах', 'Let’s bring back the rows on four pages')
});
C.t3.hints = [C.t3.hints[0], C.t3.hints[1],
  L3("Kod ostida menyu o'ng chetga yig'ilibdi. Sizning menyungiz esa o'rtada tursin: joylash so'zini shunga qarab tanlang, bandlarni o'zingiz yozing.", 'В образце внизу меню собрано у правого края. А твоё меню пусть стоит по центру: выбери слово расстановки по этому образцу, пункты напиши сам.', 'In the example below the menu is gathered at the right edge. Yours should be centered: pick the placement word with that in mind, and write the items yourself.')];
Object.assign(C, {
  t2: {
    eyebrow: L3("Yangilik", 'Новость', 'News'),
    say: L3("Ikkinchi sahifa: yangilik. Rasm bilan sarlavha yonma-yon turibdi, lekin sarlavha tepaga yopishib qolgan, uning pastida bo'm-bo'sh joy qolibdi. Sarlavha rasm bo'yining qoq o'rtasida tursin. Tepadan pastga joylaydigan so'zni almashtiring.",
      'Вторая страница: новость. Картинка и заголовок стоят рядом, но заголовок прилип к верху, а под ним пусто. Пусть заголовок встанет ровно посередине высоты картинки. Замени слово, которое расставляет сверху вниз.',
      'The second page is the news. The picture and the heading stand side by side, but the heading is stuck to the top with empty space below it. Let the heading sit right in the middle of the picture’s height. Change the word that places things top to bottom.'),
    ask: L3("Sarlavha rasmning bo'yiga o'rtada tursin", 'Поставь заголовок посередине высоты картинки', 'Center the heading on the picture’s height'),
    ok: L3("Ajoyib! Sarlavha rasmning qoq o'rtasida, xuddi jurnaldagidek!", 'Отлично! Заголовок ровно посередине картинки, как в журнале!', 'Great! The heading is right in the middle of the picture, like in a magazine!'),
    hints: [
      L3("class ichida align-items-start turibdi. align-items narsalarni tepadan pastga joylaydi, start esa boshiga, ya'ni tepaga degani.", 'В class стоит align-items-start. align-items расставляет сверху вниз, а start — это начало, то есть верх.', 'class has align-items-start. align-items places things top to bottom, and start means the beginning, the top.'),
      L3("O'rtaga qo'yadigan so'z center bo'ladi. align-items-start o'rniga align-items-center yozing.", 'Слово «по центру» — center. Вместо align-items-start напиши align-items-center.', 'The word for the middle is center. Write align-items-center instead of align-items-start.'),
      L3("Pastdagi namunada sarlavha rasmning pastki chetiga tushib turibdi. Siz ham xuddi shu joydagi so'zni almashtirasiz, faqat end emas, o'rtani tanlang.", 'В образце внизу заголовок опустился к нижнему краю картинки. Ты меняешь слово на том же месте, только выбери не end, а середину.', 'In the example below the heading dropped to the picture’s bottom edge. You change the word in the same spot, only pick the middle instead of end.')
    ],
    no: L3("Sarlavha hali o'rtada emas. Bo'yiga o'rtaga align-items-center qo'yadi.", 'Заголовок ещё не посередине. По центру сверху вниз ставит align-items-center.', 'The heading isn’t in the middle yet. align-items-center centers things top to bottom.'),
    end: L3("Endi sarlavha pastga tushib qoldi: end oxiri degani. Bizga esa o'rta kerak: align-items-center.", 'Теперь заголовок опустился вниз: end — это конец. А нам нужна середина: align-items-center.', 'Now the heading dropped down: end means the end. We need the middle: align-items-center.'),
    drill: L3("endi sarlavha rasmning pastki chetida tursin", 'теперь пусть заголовок стоит у нижнего края картинки', 'now put the heading at the picture’s bottom edge'),
    drillNo: L3("Sarlavha hali pastda emas. end oxiri degani: pastga align-items-end qo'yadi.", 'Заголовок ещё не внизу. Вниз, то есть в конец, ставит align-items-end.', 'The heading isn’t at the bottom yet. align-items-end puts it at the end, the bottom.')
  },
  t4: {
    eyebrow: L3("Afisha", 'Афиша', 'Poster'),
    say: L3("To'rtinchi sahifa: afisha. Shanba kuni ko'rgazma bo'ladi, sariq afishada esa robot burchakka tiqilib qolgan. U afishaning qoq markazida tursin: chapdan o'ngga ham, tepadan pastga ham. Bo'sh class qiymatiga uchta so'z kerak: biri qator yasaydi, qolgan ikkitasi ikki o'q bo'yicha o'rtaga qo'yadi. Endi navbat sizga!",
      'Четвёртая страница: афиша. В субботу выставка, а на жёлтой афише робот забился в угол. Пусть он стоит в самом центре: и слева направо, и сверху вниз. В пустой class нужны три слова: одно делает ряд, а два других ставят по центру по двум осям. Теперь твоя очередь!',
      'The fourth page is the poster. The exhibition is on Saturday, but on the yellow poster the robot is stuck in a corner. Let it stand right in the center: both left to right and top to bottom. The empty class needs three words: one makes the row, and the other two center it on both axes. Your turn now!'),
    ask: L3("Robot afishaning qoq markazida tursin", 'Поставь робота в самый центр афиши', 'Put the robot right in the center of the poster'),
    ok: L3("Qoyil! Robot afishaning qoq markazida: ikkala o'q ham sizga bo'ysundi!", 'Вот это да! Робот в самом центре афиши: обе оси тебя послушались!', 'Wow! The robot is right in the center of the poster: both axes obeyed you!'),
    hints: [
      L3("Darsdagi ikki o'q esingizdami? Biri chapdan o'ngga, ikkinchisi tepadan pastga joylaydi. Lekin oldin qator yasash kerak.", 'Помнишь две оси из урока? Одна расставляет слева направо, другая сверху вниз. Но сначала нужен ряд.', 'Remember the two axes from the lesson? One places things left to right, the other top to bottom. But first you need a row.'),
      L3("Uchta so'z bo'sh joy bilan yoziladi: d-flex, justify-content-center va align-items-center.", 'Три слова через пробел: d-flex, justify-content-center и align-items-center.', 'Three words with spaces: d-flex, justify-content-center and align-items-center.'),
      L3("Namunadagi afishada robot o'ng pastki burchakka borib qolgan: u yerda ikkala so'z end bilan tugaydi. Sizda esa ikkalasi center bilan tugasin.", 'На афише из образца робот уехал в правый нижний угол: там оба слова кончаются на end. А у тебя пусть оба кончаются на center.', 'On the example poster the robot went to the bottom right corner: both words there end in end. Yours should both end in center.')
    ],
    noFlex: L3("Robot hali joyidan qimirlamadi: d-flex so'zi bo'lmasa, ikki o'q ham ishlamaydi.", 'Робот пока не сдвинулся: без слова d-flex обе оси не работают.', 'The robot hasn’t moved yet: without the word d-flex, neither axis works.'),
    jc: L3("Robot hali chap chetda turibdi. Eniga o'rtaga justify-content-center qo'yadi.", 'Робот ещё у левого края. По центру слева направо ставит justify-content-center.', 'The robot is still at the left edge. justify-content-center centers it left to right.'),
    ai: L3("Robot eniga o'rtada, lekin hali tepada turibdi. Bo'yiga o'rtaga align-items-center qo'yadi.", 'Робот по центру слева направо, но ещё наверху. По центру сверху вниз ставит align-items-center.', 'The robot is centered left to right, but it’s still at the top. align-items-center centers it top to bottom.'),
    drill: L3("endi robot afishaning o'ng pastki burchagida tursin", 'теперь пусть робот стоит в правом нижнем углу афиши', 'now put the robot in the bottom right corner of the poster'),
    drillNo: L3("Ikkala o'q ham oxiriga qarasin: d-flex yoniga justify-content-end va align-items-end yozing.", 'Пусть обе оси смотрят в конец: рядом с d-flex напиши justify-content-end и align-items-end.', 'Let both axes point to the end: next to d-flex write justify-content-end and align-items-end.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, to'rtta sahifada ham qatorlar joyida! Afishadagi robot esa qoq markazda turibdi.", 'На всех четырёх страницах снова ряды! А робот на афише стоит в самом центре.', 'The rows are back on all four pages! And the robot on the poster stands right in the center.') },
      { k: 'a', text: L3("d-flex bolalarni bir qatorga tizadi. Usiz qolgan so'zlar ishlamaydi.", 'd-flex выстраивает детей в один ряд. Без него остальные слова не работают.', 'd-flex lines the children up in one row. Without it the other words don’t work.') },
      { k: 'b', text: L3("justify-content narsalarni chapdan o'ngga joylaydi: chetlarga, o'rtaga yoki oxiriga.", 'justify-content расставляет слева направо: по краям, по центру или в конец.', 'justify-content places things left to right: to the edges, the middle or the end.') },
      { k: 'c', text: L3("align-items esa tepadan pastga joylaydi. Ikkalasi ham center bo'lsa, narsa qoq markazda turadi.", 'А align-items расставляет сверху вниз. Если оба center, вещь стоит ровно в центре.', 'And align-items places things top to bottom. When both are center, the thing sits right in the center.') },
      { k: 'd', text: L3("Menyuni saytdagi misoldan oldingiz va o'zingizga moslab oldingiz.", 'Меню ты взял из примера на сайте и настроил под себя.', 'You took the menu from the site’s example and made it yours.') },
      { k: null, text: L3("Barakalla! Keyingi darsda robotlarning o'rtasiga joy qo'yamiz, telefonga sig'maganini esa pastga tushiramiz. Qani, davom etamiz!", 'Молодец! На следующем уроке добавим место между роботами, а тех, кто не влез в телефон, перенесём вниз. Идём дальше!', 'Well done! In the next lesson we’ll add space between the robots and move the ones that don’t fit the phone down. Let’s go on!') }
    ],
    roles: {
      a: L3("d-flex: qator", 'd-flex: ряд', 'd-flex: a row'),
      b: L3("justify-content: chapdan o'ngga", 'justify-content: слева направо', 'justify-content: left to right'),
      c: L3("align-items: tepadan pastga", 'align-items: сверху вниз', 'align-items: top to bottom'),
      d: L3("Misol saytdan", 'Пример с сайта', 'Example from the site')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
delete C.t5;
delete C.fin;

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, открыта афиша ученика (т4); плашки загораются за речью.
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
  const own = store.get('myDoc') || p4PosterDoc(pick, p4Poster('d-flex justify-content-center align-items-center'));
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className="cp-work has-phone">
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><BpPage full={own} vw={540} /></CpBrowser>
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
