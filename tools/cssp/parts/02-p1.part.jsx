// Практика 2 «Кинотеатр Коди», ЧАСТЬ 1: выбираем по class и id (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 2: селектор тега, class (точка), id (решётка). Хук — прежний (сайт обновили, стили стёрлись),
// тексты — на четыре страницы. Задания: т1 заменить селектор p на класс, т2 вписать свойство и значение в правило по id,
// т3 правило целиком по классу (все прежние), т4 НОВОЕ — «буфет»: готовое правило для p, два своих правила — по id
// и по class (все три селектора на одной странице, как на странице новостей из урока). Вывод E1 — страница буфета ученика.
// Поломки и своя страница (class или id, тот же знак, имя буква в букву) — это часть 2.

const OLD = Object.assign({}, C);

Object.assign(P2, {
  buffet: L3("Bufet", 'Буфет', 'Snack bar'),
  popcorn: L3("Popkorn: 8 000 so'm", 'Попкорн: 8 000 сумов', 'Popcorn: 8,000 sum'),
  lemonade: L3("Limonad: bugun aksiya!", 'Лимонад: сегодня акция!', 'Lemonade: on sale today!'),
  icecream: L3("Muzqaymoq: bugun aksiya!", 'Мороженое: сегодня акция!', 'Ice cream: on sale today!')
});
// Страница буфета: у заголовка id, у двух абзацев акции класс, у третьего абзаца имён нет (он остаётся серым).
const P2_BUFET = p2Make([['h1', 'id="bufet"', P2.buffet], ['p', '', P2.popcorn], ['p', 'class="aksiya"', P2.lemonade],
  ['p', 'class="aksiya"', P2.icecream]]);

// Четыре страницы части 1: афиша, хит недели, сеансы (прежние) и буфет (новая).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'film', c: '#FA4F28', name: P2.afisha, file: 'afisha.html' },
  { ico: 'star', c: '#F59E0B', name: L3("Hafta xiti", 'Хит недели', 'Hit of the week'), file: 'hit.html' },
  { ico: 'sun', c: '#0FA38E', name: P2.seans, file: 'seanslar.html' },
  { ico: 'cup', c: '#7C5CFA', name: P2.buffet, file: 'bufet.html' }
);
// «Своя» страница части 1 — буфет: код из т4 (вместе с готовым правилом для p) попадает в вывод и в артефакт.
PR.ownPage = P2_BUFET.page;
PR.ownDefault = 'p { color: gray; }\n#bufet { color: purple; }\n.aksiya { color: green; }';

PR.tasks.splice(3, 2,
  // Т4 · три селектора на одной странице: правило для p готово (серые абзацы), нужны id для заголовка и class для акции.
  (pk, store) => cpTask(4, {
    kind: 'write-rules', given: ['p { color: gray; }'], code0: '',
    answer: '#bufet {\n  color: purple;\n}\n.aksiya {\n  color: green;\n}',
    page: P2_BUFET.page, htmlAid: P2_BUFET.aid, syms: ['{', '}', ':', ';', '.', '#'],
    goal: (D) => {
      if (!p2Has(D, '#bufet', 'color')) return C.t4.needId;
      if (!p2Has(D, '.aksiya', 'color')) return C.t4.needCls;
      return p2All(D, '#bufet', 'purple') && p2All(D, '.aksiya', 'green') && p2None(D, 'p:not(.aksiya)', 'green') ? null : C.t4.no;
    },
    sample: ['#logo { color: blue; }', '.sport { color: red; }'],
    drill: { code0: '', answer: '.aksiya { color: red; }', goal: (D) => (p2All(D, '.aksiya', 'red') ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myCss', 'p { color: gray; }\n' + st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: class yoki id, tuzatish va o'z filmingiz", 'Следующий урок: class или id, починка и свой фильм', 'Next lesson: class or id, fixing and your own film')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining kinoteatri", 'Кинотеатр Коди', 'Kodi’s cinema'),
    say: L3("Kinoteatrim ochilishiga bir hafta qoldi, saytini esa hozirgina bezab bo'ldim. Qarang-chi: nomi to'q sariq tusda turibdi, yangi filmlar esa qip-qizil. Bu ranglarni CSS bergan: bitta qoida nomni id orqali topadi, boshqasi yangi filmlarni class orqali tanlaydi. Tepadagi to'rtta varaqda saytning to'rtta sahifasi turibdi. Endi saytni yangilaymiz: «Yangilash»ni bosing-chi.",
      'До открытия моего кинотеатра неделя, а сайт я только что оформил. Смотри: название оранжевое, новинки красные. Это сделал CSS: одно правило находит название по id, другое выбирает новинки по классу. Четыре вкладки сверху — четыре страницы сайта. Сейчас мы его обновим: нажми «Обновить».',
      'My cinema opens in a week, and I’ve just finished styling the site. Look: the name is orange and the new films are red. CSS did that: one rule finds the name by its id, another picks the new films by their class. The four tabs at the top are the site’s four pages. Now we’ll update it: tap “Refresh”.'),
    broke: OLD.s1.broke,
    done: L3("Yaxshiyamki, HTML joyida: class ham, id ham yo'qolmabdi, faqat CSS ketibdi. Esingizdami? class nomining oldiga nuqta qo'yamiz, id nomining oldiga esa panjara belgisi. Shu bilan to'rtta sahifani bittalab qaytaramiz: afisha, hafta xiti, seanslar va bufet. Kerakli nomlar sahifaning HTML kodida yozilgan, uni oyna ostidan topasiz.",
      'HTML на месте: ни классы, ни id не пропали, исчез только CSS. Помнишь? Перед именем класса ставят точку, а перед именем id — решётку. С этим вернём четыре страницы по одной: афиша, хит недели, сеансы и буфет. Нужные имена написаны в HTML страницы под окном.',
      'The HTML is fine: neither the classes nor the ids are gone, only the CSS. Remember? A class name gets a dot, and an id name gets a hash sign. With that we’ll bring the four pages back one by one: the listings, the hit of the week, the showtimes and the snack bar. The names you need are in the page’s HTML under the window.'),
    ask: OLD.s1.ask,
    askDone: L3("To'rtta sahifani bezaymiz: kodni siz yozasiz", 'Оформим четыре страницы: код пишешь ты', 'Let’s style four pages: you write the code')
  },
  t1: {
    eyebrow: OLD.t1.eyebrow,
    say: OLD.t1.say,
    ask: OLD.t1.ask,
    ok: OLD.t1.ok,
    hints: [OLD.t1.hints[0], OLD.t1.hints[1],
      L3("Pastda namuna paydo bo'ldi. U boshqa class uchun yozilgan: nuqta bilan nom yonma-yon turibdi, o'rtasida bo'sh joy yo'q. Ramkaga xuddi shunday, nuqta bilan yangi so'zini yozing-da, «Tekshirish»ni bosing.",
        'Под кодом появился образец. Он записан для другого класса: точка и имя стоят рядом, без пробела. Впиши в рамку точку и слово yangi и нажми «Проверить».',
        'An example appeared under the code. It’s written for another class: the dot and the name stand side by side, with no space. Type a dot and the word yangi into the box and tap Check.')],
    no: L3("Qarang-chi, yangi filmlardan boshqa abzaslar ham qizarib ketdi. Selektor faqat class nomi yangi bo'lganlarni tanlasin.", OLD.t1.no.ru, OLD.t1.no.en),
    noRed: L3("Yangi filmlar hali qizil bo'lmadi: qoida boshqa abzaslarni bo'yayapti. Rangga tegmang, faqat selektorni almashtiring.", OLD.t1.noRed.ru, OLD.t1.noRed.en),
    drill: OLD.t1.drill,
    drillNo: OLD.t1.drillNo
  },
  t2: {
    eyebrow: OLD.t2.eyebrow,
    say: L3("Endi hafta xitiga o'tamiz. Bu yerda qoida id bo'yicha yozilgan: panjara belgisi va hit so'zi turibdi. Lekin qavslarning ichi bo'm-bo'sh. Hafta xiti boshqa filmlardan ajralib tursin, shuning uchun uni to'q sariq qiling: qavslar ichiga xususiyat va qiymatni yozing.",
      'Теперь страница хита недели. Здесь правило записано по id: решётка и hit. Но внутри скобок пусто. Пусть хит недели выделяется среди других фильмов, сделай его оранжевым: впиши в скобки свойство и значение.',
      'Now the hit-of-the-week page. The rule here is written by id: a hash sign and hit. But the braces are empty. Let the hit stand out from the other films, make it orange: write a property and a value inside the braces.'),
    ask: OLD.t2.ask,
    ok: OLD.t2.ok,
    hints: [OLD.t2.hints[0], OLD.t2.hints[1],
      L3("Namunada ham qoida id bo'yicha yozilgan, faqat ichi to'ldirilgan: qavslar o'rtasida bitta qator turibdi, unda xususiyat, ikki nuqta, qiymat va nuqtali vergul bor. Sizga ham xuddi shunday qator kerak, rangi esa to'q sariq bo'ladi.",
        'В образце правило тоже по id, но уже заполнено: между скобками одна строка. В ней свойство, двоеточие, значение и точка с запятой. Тебе нужна такая же строка, только цвет оранжевый.',
        'The example’s rule is also by id, but it’s filled in: there’s one line between the braces. It has a property, a colon, a value and a semicolon. You need the same line, only with the color orange.')],
    no: L3("Hechqisi yo'q, hafta xiti hali to'q sariq tusga kirmadi. Qavslar ichida color ham, orange ham turishi kerak.", OLD.t2.no.ru, OLD.t2.no.en),
    drill: OLD.t2.drill,
    drillNo: L3("Sarlavha binafsha tusga kirishi kerak. Brauzer bu rangni purple so'zi bilan taniydi.", OLD.t2.drillNo.ru, OLD.t2.drillNo.en)
  },
  t3: {
    eyebrow: OLD.t3.eyebrow,
    say: L3("Seanslar sahifasida kodning o'zi yo'q: na qoida bor, na qavs. Kechki seanslar kechki osmondek ko'k bo'lsin, qoidani esa boshidan o'zingiz yozasiz. HTML kodiga ko'z tashlang: kechki seanslarning class nomi kech ekan.",
      'На странице сеансов кода совсем нет: ни правила, ни скобок. Пусть вечерние сеансы станут синими, как вечернее небо, а правило ты напишешь с самого начала. Посмотри в HTML: у вечерних сеансов класс kech.',
      'There’s no code at all on the showtimes page: no rule and no braces. Let the evening shows turn blue, like the evening sky, and you’ll write the rule from the very start. Look at the HTML: the evening shows have the class kech.'),
    ask: OLD.t3.ask,
    ok: OLD.t3.ok,
    hints: [OLD.t3.hints[0], OLD.t3.hints[1],
      L3("Pastdagi namuna boshqa class uchun yozilgan va yashil rang beryapti. Uni qoidaning qolipi deb o'ylang: nomi bilan rangidan boshqa hamma narsa o'zgarmaydi. O'zingizniki uchun nom kech, rang esa blue bo'ladi.",
        'Образец под кодом записан для другого класса и даёт зелёный. Считай его заготовкой правила: меняются только имя и цвет. У тебя имя kech, а цвет blue.',
        'The example under the code is written for another class and gives green. Think of it as a template for the rule: only the name and the color change. Yours has the name kech and the color blue.')],
    no: L3("Kechki seanslar hali ko'k tusga kirmadi, demak, qoidada bir narsa yetishmayapti. Selektor nuqta bilan kech bo'lsin, rang esa blue.",
      'Вечерние сеансы пока не синие, значит, в правиле чего-то не хватает. Селектор — точка и kech, а цвет — blue.',
      'The evening shows aren’t blue yet, so something is missing in the rule. The selector is a dot and kech, and the color is blue.'),
    tooMany: OLD.t3.tooMany,
    drill: OLD.t3.drill,
    drillNo: L3("Ertalabki seanslar yashil bo'lmay qoldi. Ularning class nomini HTML kodidan toping-da, oldiga nuqta qo'ying.",
      'Утренние сеансы не стали зелёными. Найди их имя класса в HTML и поставь перед ним точку.',
      'The morning shows didn’t turn green. Find their class name in the HTML and put a dot before it.')
  },
  t4: {
    eyebrow: L3("Bufet", 'Буфет', 'Snack bar'),
    say: L3("Eng oxirgi sahifa bufetniki, bu yerda uchala selektor bir joyda ishlaydi. Abzaslarni men kulrang qilib qo'ydim: p uchun qoida tayyor, uni kodning tepasida ko'rasiz. Siz esa ikkita qoida yozing: sarlavha id orqali binafsha, aksiyadagi mahsulotlar class orqali yashil bo'lsin. Nomlarni sahifaning HTML kodidan oling.",
      'Последняя страница — буфет, здесь все три селектора работают вместе. Абзацы я уже сделал серыми: правило для p готово, оно в коде сверху. А ты напиши два правила: заголовок по id станет фиолетовым, а товары по акции по классу — зелёными. Имена возьми из HTML страницы.',
      'The last page is the snack bar, where all three selectors work together. I’ve already made the paragraphs gray: the rule for p is ready, it’s at the top of the code. You write two rules: the heading by id becomes purple, and the sale items by class become green. Take the names from the page’s HTML.'),
    ask: L3("Ikkita qoida yozing: sarlavha id bilan, aksiya class bilan", 'Напиши два правила: заголовок по id, акция по классу', 'Write two rules: the heading by id, the sale by class'),
    ok: L3("Mana bu ish! Bitta sahifada uchala selektor ishlab turibdi. Aksiyadagi abzaslar ham p edi-ku, lekin class ularni kulrangdan ajratib oldi.",
      'Вот это работа! Все три селектора работают на одной странице. Абзацы акции тоже были p, но класс выделил их из серых.',
      'Now that’s work! All three selectors are working on one page. The sale paragraphs were p too, but the class set them apart from the gray ones.'),
    hints: [
      L3("Oldin HTML kodiga qarang-chi: sarlavhada class bor yoki id? Aksiya yozilgan abzaslarda-chi?",
        'Сначала посмотри в HTML: у заголовка class или id? А у абзацев с акцией?',
        'First look at the HTML: does the heading have a class or an id? And the sale paragraphs?'),
      L3("Sarlavha id orqali olinadi, shuning uchun nomining oldiga panjara belgisi qo'yiladi. Aksiyadagi abzaslar class orqali olinadi, ularning nomi oldiga nuqta qo'yiladi. Ikkala qoida ham color xususiyatini o'zgartiradi: birida purple, ikkinchisida green.",
        'Заголовок берут по id, поэтому перед именем стоит решётка. Абзацы с акцией берут по классу, перед их именем ставят точку. Оба правила меняют свойство color: в одном purple, в другом green.',
        'The heading is picked by id, so a hash sign goes before its name. The sale paragraphs are picked by class, so a dot goes before their name. Both rules change the color property: purple in one, green in the other.'),
      L3("Namunada ham ikkita qoida bor: biri panjara belgisi bilan, biri nuqta bilan boshlanadi. Siz ham shu ikkitasini yozing, nomlari va ranglari esa bufetniki bo'lsin.",
        'В образце тоже два правила: одно начинается с решётки, другое с точки. Напиши такие же два, а имена и цвета пусть будут буфетовские.',
        'The example has two rules as well: one starts with a hash sign, the other with a dot. Write the same two, with the snack bar’s names and colors.')
    ],
    needId: L3("Sarlavha hali id orqali tanlanmagan. Panjara belgisi bilan bufet yozing, qavslar ichiga esa color qo'ying.",
      'Заголовок ещё не выбран по id. Напиши решётку и bufet, а внутри — color.',
      'The heading isn’t picked by id yet. Write a hash sign and bufet, with color inside.'),
    needCls: L3("Endi aksiyadagi abzaslarga navbat keldi. Ularni class orqali tanlang: nuqta bilan aksiya yozing, ichida esa color tursin.",
      'Теперь абзацы с акцией. Выбери их по классу: точка и aksiya, а внутри — color.',
      'Now the sale paragraphs. Pick them by class: a dot and aksiya, with color inside.'),
    no: L3("Selektorlar ishlayapti, brauzer ikkalasini ham topdi. Endi ranglarga qarang: sarlavha purple, aksiyadagilar green bo'lsin.",
      'Селекторы работают, браузер нашёл оба элемента. Теперь цвета: заголовок purple, акция green.',
      'The selectors work, and the browser found both elements. Now the colors: the heading is purple, the sale items are green.'),
    drill: L3("aksiyadagilarni qizil qilib ko'ring, bitta qoida yetadi", 'теперь сделай акцию красной, хватит одного правила', 'now make the sale items red, one rule is enough'),
    drillNo: L3("Qizil rang aksiyadagi abzaslarga yetib bormadi. Ularni class tanlaydi, qizilni esa red deyishadi.",
      'Красный не дошёл до абзацев с акцией. Их выбирает класс, а красный — это red.',
      'The red didn’t reach the sale paragraphs. The class picks them, and red is red.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, ekran yana yondi: kinoteatrimning to'rtta sahifasi qaytadan rangga kirdi! Buni sizning qoidalaringiz qildi, rahmat! Oldin hammasi qop-qora edi, endi esa sarlavha ham, yangi filmlar ham, aksiyalar ham o'z rangida turibdi.",
        'Экран снова загорелся: все четыре страницы кинотеатра опять в цвете! Это сделали твои правила, спасибо! Раньше всё было чёрным, а теперь и заголовок, и новинки, и акции в своих цветах.',
        'The screen is lit again: all four cinema pages are colorful once more! Your rules did it, thank you! Everything was black before, and now the heading, the new films and the deals all have their own colors.') },
      { k: 'a', text: L3("Kulrang abzaslarni p qoidasi bo'yadi: u sahifadagi hamma abzasga tegadi.",
        'Серые абзацы покрасило правило для p: оно касается всех абзацев на странице.',
        'The gray paragraphs were colored by the rule for p: it touches every paragraph on the page.') },
      { k: 'b', text: L3("Aksiyadagilarni class ajratib oldi. class nomining oldiga nuqta qo'yamiz, shunda shu nomli hamma abzas bitta qoidaga bo'ysunadi.",
        'Акцию выделил класс. Перед именем класса ставим точку, и тогда все абзацы с этим именем подчиняются одному правилу.',
        'The class set the sale items apart. A dot goes before a class name, and then every paragraph with that name follows one rule.') },
      { k: 'c', text: L3("Sarlavhani esa id topdi. id nomining oldida panjara belgisi turadi, id sahifada faqat bitta elementga beriladi.",
        'А заголовок нашёл id. Перед именем id стоит решётка, и id на странице дают только одному элементу.',
        'And the heading was found by its id. A hash sign stands before an id name, and an id goes to just one element on the page.') },
      { k: 'd', text: L3("Ko'rdingizmi? Uchalasini bir sahifada birga ishlata olasiz, har biri o'z elementini topadi.",
        'Видишь? Все три можно использовать на одной странице, и каждый найдёт свой элемент.',
        'See? You can use all three on one page, and each finds its own element.') },
      { k: null, text: L3("Barakalla! Keyingi darsda class bilan id o'rtasida tanlaymiz, buzilgan selektorlarni tuzatamiz va o'zingizning filmingizni bezaymiz. Qani, davom etamiz!",
        'Молодец! На следующем уроке выбираем между class и id, чиним сломанные селекторы и оформляем твой собственный фильм. Идём дальше!',
        'Well done! In the next lesson we’ll choose between class and id, fix broken selectors and style your own film. Let’s go on!') }
    ],
    roles: {
      a: L3("p — hamma abzas", 'p — все абзацы', 'p — every paragraph'),
      b: L3(".class — guruh", '.class — группа', '.class — a group'),
      c: L3("#id — bitta element", '#id — один элемент', '#id — one element'),
      d: L3("uchalasi bir sahifada", 'все три на одной странице', 'all three on one page')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — буфет ученика и его два правила (вместе с готовым правилом для p);
// плашки загораются за речью.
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
  const own = store.get('myCss') || PR.ownDefault;
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finishP1} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className="cp-work">
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><CpPage html={PR.ownPage(pick)} css={own} base={PR.base} vw={PR.ownVw} /></CpBrowser>
            <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
          </div>
          <div className="cp-main">
            <CpCode lines={['<style>'].concat(String(own).split('\n'), ['</style>'])} />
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
