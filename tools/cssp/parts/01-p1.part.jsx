// Практика 1 «Кафе Коди», ЧАСТЬ 1: первые правила (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 1: селектор, свойство color, значение-цвет, `;`. Хук — прежний (сайт обновили, стили стёрлись),
// тексты — на четыре страницы. Задания: т1 заменить цвет в готовом правиле, т2 вписать свойство и значение в пустое
// правило (оба — прежние), т3 НОВОЕ — правило для h1 целиком, т4 НОВОЕ — два правила (h1 и p). Свойство
// background-color и «поломки» — это часть 2. Вывод E1 — страница ученика (салаты) и умения; дальше — часть 2.

Object.assign(P1, {
  brk: L3("Nonushta", 'Завтраки', 'Breakfast'),
  porridge: L3("Qaymoqli bo'tqa — 12 000 so'm", 'Каша со сливками — 12 000 сумов', 'Creamy porridge — 12,000 sum'),
  sandwich: L3("Tuxumli buterbrod — 10 000 so'm", 'Бутерброд с яйцом — 10 000 сумов', 'Egg sandwich — 10,000 sum'),
  salads: L3("Salatlar", 'Салаты', 'Salads'),
  achichuk: L3("Achichuk — 9 000 so'm", 'Ачичук — 9 000 сумов', 'Achichuk — 9,000 sum'),
  vitamin: L3("Vitaminli salat — 14 000 so'm", 'Витаминный салат — 14 000 сумов', 'Vitamin salad — 14,000 sum')
});

// Четыре страницы части 1: меню, напитки (прежние), завтраки и салаты (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'cup', c: '#FA4F28', name: P1.menu, file: 'menu.html' },
  { ico: 'leaf', c: '#0FA38E', name: P1.drinks, file: 'drinks.html' },
  { ico: 'sun', c: '#F59E0B', name: P1.brk, file: 'breakfast.html' },
  { ico: 'heart', c: '#E44D8A', name: P1.salads, file: 'salads.html' }
);
// «Своя» страница части 1 — салаты: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p1Page(P1.salads, P1.achichuk, P1.vitamin);
PR.ownDefault = 'h1 { color: green; }\np { color: brown; }';

PR.tasks.splice(2, 3,
  // Т3 · правило целиком для заголовка: красный h1 (тег — из HTML под браузером).
  (pk) => cpTask(3, {
    kind: 'write-rule', code0: '', answer: 'h1 {\n  color: red;\n}',
    page: p1Page(P1.brk, P1.porridge, P1.sandwich),
    htmlAid: (pk2) => ['<h1>' + pk2(P1.brk) + '</h1>', '<p>' + pk2(P1.porridge) + '</p>', '<p>' + pk2(P1.sandwich) + '</p>'],
    // Аудит 30.11.2026: «body { color: red }» красит заголовок через наследование — нужно правило именно для h1 (как в т4).
    goal: (D) => {
      const red = D.same(D.cs('h1', 'color'), 'red');
      if (red && D.val('h1', 'color')) return null;
      return red ? C.t3.notH1 : C.t3.no;
    },
    sample: ['p {', '  color: blue;', '}'],
    drill: { code0: '', answer: 'p { color: gray; }', goal: (D) => (D.val('p', 'color') && D.same(D.cs('p', 'color'), 'gray') ? null : C.t3.drillNo) }
  }),
  // Т4 · два правила: заголовок и абзацы разного цвета — у каждого правила свой селектор.
  (pk, store) => cpTask(4, {
    kind: 'write-rules', code0: '', answer: 'h1 {\n  color: green;\n}\np {\n  color: brown;\n}',
    page: p1Page(P1.salads, P1.achichuk, P1.vitamin),
    goal: (D) => {
      if (!D.val('h1', 'color')) return C.t4.needH1;
      if (!D.val('p', 'color')) return C.t4.needP;
      return D.same(D.cs('h1', 'color'), 'green') && D.same(D.cs('p', 'color'), 'brown') ? null : C.t4.no;
    },
    sample: ['h1 { color: blue; }', 'p { color: red; }'],
    drill: { code0: '', answer: 'h1 { color: pink; }', goal: (D) => (D.same(D.cs('h1', 'color'), 'pink') ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: selektor va buzilgan qoidalar", 'Следующий урок: селектор и поломки', 'Next lesson: the selector and broken rules')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining kafesi", 'Кафе Коди', 'Kodi’s café'),
    say: L3("Salom! Mana, kafemning sayti. Qarang-chi: fon iliq och sariq, sarlavha to'q sariq, yozuvlar esa jigarrang. Bularning hammasini CSS kodi bo'yab turibdi. Tepadagi to'rtta varaq esa kafening to'rtta sahifasi. Hozir hammasini bir yangilab qo'yaman, nima bo'larkin! Qani, «Yangilash»ni bosing-chi!",
      'Привет! Это сайт моего кафе. Смотри: тёплый фон, оранжевый заголовок, коричневый текст. Всё это сделал CSS. Четыре вкладки сверху — четыре страницы кафе. Сейчас я обновлю сайт. Нажми «Обновить».',
      'Hi! This is my café’s website. Look: a warm background, an orange heading and brown text. CSS did all of that. The four tabs at the top are four pages of the café. I’m about to update the site. Tap “Refresh”.'),
    broke: L3("Ana xolos! Yangilayman deb, CSS kodini o'chirib yuboribman. Sahifa oq-qora bo'lib qoldi, tepadagi varaqlar ham xiralashib ketdi.", 'Ой! CSS-код стёрся. Страница стала чёрно-белой, а вкладки погасли.', 'Oh no! The CSS code got erased. The page went black and white, and the tabs went dark.'),
    done: L3("Xayriyat, HTML joyida: menyu ham, narxlar ham turibdi, faqat bezagi yo'qolibdi. Darsda CSS qoidasini yozishni o'rgandingiz-ku: selektor, xususiyat va qiymat. Shu qoida bilan to'rtta sahifani bittalab bo'yab chiqamiz. Kodni siz yozasiz.",
      'HTML на месте, тексты тоже, пропало только оформление. На уроке ты учился писать правило CSS: селектор, свойство и значение. С этим правилом раскрасим четыре страницы по одной, а код будешь писать ты.',
      'The HTML is fine and the texts are there, only the styling is gone. In the lesson you learned to write a CSS rule: selector, property and value. With that rule we’ll color four pages one by one, and you’ll write the code.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("To'rtta sahifani bezaymiz — kodni siz yozasiz", 'Оформим четыре страницы — код пишешь ты', 'Let’s style four pages — you write the code')
  },
  t3: {
    eyebrow: L3("Nonushta", 'Завтраки', 'Breakfast'),
    say: L3("Ikkita sahifa jonlandi! Endi nonushta sahifasiga o'tamiz, bu yerda esa kodning o'zi yo'q: na qoida, na qavs. Sarlavhani qizil qilamiz, qoidani esa boshidan oxirigacha o'zingiz yozasiz. Pastda sahifaning HTML kodi turibdi, u kerak bo'ladi.",
      'Две страницы ожили! Теперь страница завтраков, и кода здесь нет совсем: ни правила, ни скобок. Заголовок сделаем красным, а правило ты напишешь целиком сам. Внизу HTML страницы, он пригодится.',
      'Two pages are back! Now the breakfast page, and there’s no code here at all: no rule, no braces. Let’s make the heading red, and you’ll write the whole rule yourself. The page’s HTML is below, you’ll need it.'),
    ask: L3("Sarlavhani qizil qiling: qoidani o'zingiz yozing", 'Сделай заголовок красным: пиши правило сам', 'Make the heading red: write the rule yourself'),
    ok: L3("Qoyil! Qoidani boshidan oxirigacha o'zingiz yozdingiz, sarlavha esa qizarib ketdi.", 'Браво! Правило написано целиком твоими руками, и заголовок покраснел.', 'Respect! The whole rule is yours, and the heading turned red.'),
    hints: [
      L3("Pastdagi HTML qatoriga qarang-chi: sarlavha qaysi tegning ichida turibdi? Qoida aynan o'sha tegdan boshlanadi.", 'Посмотри на HTML внизу: в какой тег завёрнут заголовок? Правило начинается именно с него.', 'Look at the HTML below: which tag is the heading wrapped in? The rule starts with exactly that tag.'),
      L3("Sarlavha h1 tegiga o'ralgan, demak, qoida h1 bilan boshlanadi. Matn rangini color o'zgartiradi, qizil rang esa red deyiladi. Jingalak qavslarni ochib, ichiga yozing: color, ikki nuqta, red va nuqtali vergul.", 'Заголовок завёрнут в h1, значит, правило начинается с h1. Цвет текста меняет color, а красный по-английски — red. Открой фигурные скобки и впиши внутрь: color, двоеточие, red и точка с запятой.', 'The heading is wrapped in h1, so the rule starts with h1. color changes the text color, and red is red. Open the curly braces and write inside: color, a colon, red and a semicolon.'),
      L3("Namunada abzaslar ko'k tusga kirgan. Sarlavhaga ham xuddi shunday yozing, faqat p o'rniga h1, blue o'rniga red qo'ying.", 'В образце абзацы стали синими. Напиши так же для заголовка: h1 вместо p и red вместо blue.', 'In the example the paragraphs turned blue. Write it the same way for the heading: h1 instead of p and red instead of blue.')
    ],
    no: L3("Hechqisi yo'q! Sarlavha hali qizil emas. Uni h1 tanlaydi, qizil rang esa red deyiladi.", 'Заголовок пока не красный. Его выбирает h1, а красный — это red.', 'The heading isn’t red yet. h1 picks it, and red is red.'),
    notH1: L3("Sarlavha qizardi-yu, lekin u bilan birga butun matn ham qizarib ketdi. Qoidani sarlavhaning o'ziga yozing: u h1 bilan boshlanadi.",
      'Заголовок покраснел, но вместе с ним покраснел весь текст. Напиши правило для самого заголовка: оно начинается с h1.',
      'The heading turned red, but all the text turned red along with it. Write the rule for the heading itself: it starts with h1.'),
    drill: L3("endi abzaslarni kulrang qiling, qoidani o'zingiz yozing", 'теперь сделай абзацы серыми, правило пиши сам', 'now make the paragraphs gray, write the rule yourself'),
    drillNo: L3("Abzaslar hali kulrang bo'lmadi. Qoidani p bilan boshlang, rang uchun esa gray yozing.", 'Абзацы пока не серые. Их выбирает p, а серый — это gray.', 'The paragraphs aren’t gray yet. p picks them, and gray is gray.')
  },
  t4: {
    eyebrow: L3("Salatlar", 'Салаты', 'Salads'),
    say: L3("Uchta sahifa tayyor, to'rtinchisi qoldi: salatlar! Bu safar sarlavha bilan abzaslar har xil rangda bo'lsin: sarlavha yashil, abzaslar esa jigarrang. Bitta qoida o'zi tanlagan hamma narsani bir xil rangga bo'yaydi, shuning uchun ikkita qoida kerak: biri sarlavha uchun, ikkinchisi abzaslar uchun.",
      'Три страницы готовы, осталась четвёртая: салаты! На этот раз у заголовка и абзацев разные цвета: заголовок зелёный, абзацы коричневые. Одно правило красит всё, что выбрал, одним цветом, поэтому нужны два правила: одно для заголовка, другое для абзацев.',
      'Three pages are done, the fourth is left: salads! This time the heading and the paragraphs get different colors: a green heading and brown paragraphs. One rule gives everything it picks the same color, so you need two rules: one for the heading and one for the paragraphs.'),
    ask: L3("Ikkita qoida yozing: sarlavha va abzaslar uchun", 'Напиши два правила: для заголовка и для абзацев', 'Write two rules: one for the heading, one for the paragraphs'),
    ok: L3("To'ppa-to'g'ri! Sarlavha yashil, abzaslar jigarrang: har bir qoida o'z tegini bo'yadi.", 'В точку! Заголовок зелёный, абзацы коричневые: каждое правило покрасило свой тег.', 'Spot on! A green heading and brown paragraphs: each rule colored its own tag.'),
    hints: [
      L3("Hammasini birdan yozish shart emas. Oldin sarlavha uchun qoida yozing, ikkinchisini esa uning ostidan, yangi qatordan boshlaysiz.", 'Не обязательно писать всё сразу. Сначала напиши правило для заголовка, а второе начни ниже, с новой строки.', 'You don’t have to write it all at once. First write the rule for the heading, then start the second one below, on a new line.'),
      L3("Qoidalar ikkita: h1 uchun color va green, p uchun esa color va brown. Har birining o'z jingalak qavslari bo'ladi.", 'Нужны два правила: h1 с color и green, p с color и brown. У каждого свои фигурные скобки.', 'You need two rules: h1 with color and green, p with color and brown. Each has its own curly braces.'),
      L3("Namunada ham ikkita qoida turibdi, faqat ranglari boshqa. Xuddi shunday yozing, faqat blue o'rniga green, red o'rniga brown qo'ying.", 'В образце тоже два правила, но другие цвета. Напиши так же, только вместо blue поставь green, а вместо red — brown.', 'The example has two rules too, in other colors. Write them the same way, only put green instead of blue and brown instead of red.')
    ],
    needH1: L3("Sarlavha uchun qoida hali yo'q ekan: h1 yozing-da, qavslar ichiga color va green qo'ying.", 'Нет правила для заголовка: дай h1 свойство color со значением green.', 'There’s no rule for the heading: give h1 color with green.'),
    needP: L3("Endi abzaslar navbati: p uchun ham qoida yozing, ichida color va brown bo'lsin.", 'Теперь абзацы: дай p свойство color со значением brown.', 'Now the paragraphs: give p color with brown.'),
    no: L3("Ikkala qoida joyida! Faqat ranglar boshqacha chiqdi: sarlavha green, abzaslar esa brown bo'lishi kerak.", 'Оба правила на месте! Только цвета другие: заголовок — green, абзацы — brown.', 'Both rules are in place! Only the colors differ: the heading is green and the paragraphs are brown.'),
    drill: L3("endi sarlavhani pushti qiling, qoidani o'zingiz yozing", 'теперь сделай заголовок розовым, правило пиши сам', 'now make the heading pink, write the rule yourself'),
    drillNo: L3("Sarlavha hali pushti rangga kirmadi. Qoida h1 bilan boshlanadi, pushti rang esa pink bo'ladi.", 'Заголовок пока не розовый. Его выбирает h1, а розовый — это pink.', 'The heading isn’t pink yet. h1 picks it, and pink is pink.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, kafemning to'rtta sahifasi ham yana rangga kirdi! Buni sizning qoidalaringiz qildi, rahmat! Faqat orqa fon hali oq.", 'Все четыре страницы моего кафе снова в цвете! Это сделали твои правила, спасибо! Только фон пока белый.', 'All four pages of my café are colorful again! Your rules did it, thank you! Only the background is still white.') },
      { k: 'a', text: L3("Esingizdami, to'rttala sahifada qoida bir xil yozildi: oldin selektor, keyin jingalak qavslar, ularning ichida xususiyat, ikki nuqta, qiymat va nuqtali vergul.", 'Помнишь, на всех четырёх страницах правило писалось одинаково: сначала селектор, потом фигурные скобки, а в них свойство, двоеточие, значение и точка с запятой.', 'Remember, on all four pages the rule was written the same way: first a selector, then curly braces, and inside them a property, a colon, a value and a semicolon.') },
      { k: 'b', text: L3("Nimani bo'yash kerakligini selektor aytadi: sarlavha uchun h1, abzaslar uchun esa p bo'ladi.", 'Что красить, говорит селектор: заголовок — h1, абзацы — p.', 'The selector picks what to color: h1 for the heading, p for the paragraphs.') },
      { k: 'c', text: L3("Matn rangini color xususiyati o'zgartiradi. Rangning o'zi-chi? U qiymat bo'ladi: orange, green, red.", 'Цвет текста меняет свойство color. А сам цвет? Это значение: orange, green, red.', 'The color property changes the text color. And the color itself? That’s the value: orange, green, red.') },
      { k: 'd', text: L3("Sarlavhaga bir rang, abzaslarga boshqasi kerak bo'lsa, ikkita qoida yozasiz, chunki har birining o'z selektori bo'ladi.", 'Если у заголовка и абзацев разные цвета, пишешь два правила, потому что у каждого свой селектор.', 'If the heading and the paragraphs need different colors, you write two rules, because each has its own selector.') },
      { k: null, text: L3("Barakalla! Endi qoidani boshidan oxirigacha o'zingiz yoza olasiz. Keyingi darsda sahifaning orqa fonini bo'yaymiz, selektorni birga tanlaymiz, buzilgan qoidalarni ham tuzatamiz. Qani, davom etamiz!", 'Молодец! Теперь ты сам можешь написать правило от начала до конца. На следующем уроке красим фон всей страницы, выбираем селектор вместе и чиним сломанные правила. Идём дальше!', 'Well done! Now you can write a rule from start to finish yourself. In the next lesson we’ll color the whole page background, pick the selector together and fix broken rules. Let’s go on!') }
    ],
    roles: {
      a: L3("qoida: selektor { xususiyat: qiymat; }", 'правило: селектор { свойство: значение; }', 'rule: selector { property: value; }'),
      b: L3("selektor: h1 va p", 'селектор: h1 и p', 'selector: h1 and p'),
      c: L3("color va qiymat", 'color и значение', 'color and a value'),
      d: L3("ikkita qoida", 'два правила', 'two rules')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
// Прежние т1 и т2 — те же задания; связка т2 и ступень 3 переписаны под часть 1 (целая практика не меняется).
C.t1.hints = [C.t1.hints[0], C.t1.hints[1],
  L3("Kod ostida namuna paydo bo'ldi: u abzaslarni ko'k qilyapti. Sarlavha uchun ham qoida xuddi shunday yoziladi, faqat blue o'rniga orange turadi. Keyin «Tekshirish»ni bosing.", 'Образец под кодом красит абзацы в синий. Так же напиши orange для заголовка и нажми «Проверить».', 'The example under the code makes paragraphs blue. Write orange for the heading the same way and tap Check.')];
Object.assign(C.t2, {
  say: L3("Endi ichimliklar sahifasiga o'tamiz! Menyuda faqat rangni almashtirgan edingiz, bu yerda esa qoidaning ichini o'zingiz yozasiz: qoida bor-u, lekin ichi bo'm-bo'sh, jingalak qavslar o'rtasida hech narsa yo'q. Choy bilan sharbat yozilgan abzaslar yashil bo'lsin: qavslar ichiga xususiyat va qiymatni yozing.",
    'Переходим к странице напитков! В меню ты только менял цвет, а здесь содержимое правила пишешь сам: правило есть, но оно пустое, между фигурными скобками ничего нет. Пусть абзацы станут зелёными: впиши в скобки свойство и значение.',
    'On to the drinks page! In the menu you only swapped a color, and here you write the inside of the rule yourself: the rule is there, but it’s empty, with nothing between the curly braces. Let’s make the paragraphs green: write a property and a value inside the braces.')
});
C.t2.hints = [C.t2.hints[0], C.t2.hints[1],
  L3("Pastdagi namunaga qarang: undagi qoida sarlavhani ko'k qilyapti. Qavslar ichiga xuddi shunday yozing, faqat blue o'rniga green qo'ying.", 'Образец под кодом красит заголовок в синий. Для абзацев напиши так же, только с green.', 'The example under the code makes the heading blue. Write the same for the paragraphs, only with green.')];
C.t1.no = L3("Sarlavha bo'yaldi, qoida ishlayapti! Faqat rang to'q sariq emas. To'q sariqning inglizcha nomi orange bo'ladi.", C.t1.no.ru, C.t1.no.en);
C.t2.no = L3("Qarang-chi: choy bilan sharbat hali yashil emas. Qavslar ichida color va green turishi kerak.", C.t2.no.ru, C.t2.no.en);
delete C.t5;
delete C.fin;

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — салаты ученика и его два правила; плашки загораются за речью.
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
