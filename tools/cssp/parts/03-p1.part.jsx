// Практика 3 «Космос Коди», ЧАСТЬ 1: названия цветов и hex-коды (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 3 «Цвета»: цвет по названию (dark и light перед названием) и hex-код из палитры («#» и шесть
// знаков). rgb — это часть 2, поэтому в хуке и заданиях его нет. Хук — прежняя история (сайт про космос теряет CSS),
// тексты — на четыре страницы: ночное небо, Марс, Луна, Юпитер. Задания: т1 заменить название на тёмное (прежнее),
// т2 вписать свойство и hex-код в пустое правило (прежнее), т3 НОВОЕ — правило целиком с названием light…
// (фон Луны), т4 НОВОЕ — два правила с двумя hex-кодами из строки задания (заголовок и фон Юпитера).
// Вывод E1 — страница Юпитера с правилами ученика и умения; дальше — часть 2.

Object.assign(P3, {
  moon: L3("Oy", 'Луна', 'The Moon'),
  moon1: L3("Yerning yo'ldoshi", 'Спутник Земли', 'Earth’s satellite'),
  moon2: L3("Uning yuzida kraterlar ko'p", 'На ней много кратеров', 'It’s covered in craters'),
  jup: L3("Yupiter", 'Юпитер', 'Jupiter'),
  jup1: L3("Eng katta sayyora", 'Самая большая планета', 'The biggest planet'),
  jup2: L3("Uni yo'l-yo'l bulutlar o'rab olgan", 'Её окутывают полосатые облака', 'Striped clouds wrap around it')
});

// Четыре страницы части 1: ночное небо, Марс (прежние), Луна и Юпитер (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#7C5CFA', name: P3.night, file: 'tun.html' },
  { ico: 'rocket', c: '#E2553F', name: P3.mars, file: 'mars.html' },
  { ico: 'ball', c: '#8E9AAF', name: P3.moon, file: 'oy.html' },
  { ico: 'palette', c: '#C97B2A', name: P3.jup, file: 'yupiter.html' }
);
// Хук открыт на первой вкладке части 1 — «Ночное небо»; цвета записаны только названием и hex (rgb — в части 2).
PR.hook = {
  page: p3Page(P3.night, P3.night1, P3.night2),
  css: ['  body { background-color: #0B1D51; }', '  h1 { color: gold; }', '  p { color: white; }']
};
// «Своя» страница части 1 — Юпитер: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p3Page(P3.jup, P3.jup1, P3.jup2);
PR.ownDefault = 'h1 { color: #B5651D; }\nbody { background-color: #F3E1C0; }';

// Фон, который видно у всей страницы: свой фон body, а если его нет (прозрачный) — фон html.
const p3PageBg = (D) => { const b = D.cs('body', 'background-color'); return /^(transparent|rgba\(0, 0, 0, 0\))$/.test(b) ? D.cs('html', 'background-color') : b; };

PR.tasks.splice(2, 3,
  // Т3 · НОВОЕ: правило целиком, цвет — название со словом light (фон всей страницы светло-серый).
  (pk) => cpTask(3, {
    kind: 'write-rule', code0: '', answer: 'body {\n  background-color: lightgray;\n}',
    page: p3Page(P3.moon, P3.moon1, P3.moon2),
    // Аудит 30.11.2026: фон всей страницы виден и от «html { background-color }» (у body фона нет — видно фон html).
    goal: (D) => (D.same(p3PageBg(D), 'lightgray') ? null : C.t3.no),
    sample: ['h1 {', '  color: lightgreen;', '}'],
    drill: { code0: '', answer: 'h1 { color: darkgreen; }', goal: (D) => (D.same(D.cs('h1', 'color'), 'darkgreen') ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: два правила, два hex-кода из строки задания (код — в строке, голос говорит «кодлар вазифа қаторида»).
  // Один код тёмный, другой светлый: заголовок и фон; перепутать их — своя причина.
  (pk, store) => cpTask(4, {
    kind: 'write-rules', code0: '', answer: 'h1 {\n  color: #B5651D;\n}\nbody {\n  background-color: #F3E1C0;\n}', syms: ['{', '}', ':', ';', '#'],
    page: p3Page(P3.jup, P3.jup1, P3.jup2),
    goal: (D) => {
      if (!D.val('h1', 'color')) return C.t4.needH1;
      if (!D.val('body', 'background-color')) return C.t4.needBody;
      const t = D.cs('h1', 'color'), b = D.cs('body', 'background-color');
      if (D.same(t, '#B5651D') && D.same(b, '#F3E1C0')) return null;
      return D.same(t, '#F3E1C0') && D.same(b, '#B5651D') ? C.t4.swap : C.t4.no;
    },
    sample: ['h1 { color: #2E86DE; }', 'body { background-color: #FFF3C4; }'],
    drill: { code0: '', answer: 'p { color: #4A3B2A; }', syms: ['{', '}', ':', ';', '#'], goal: (D) => (D.same(D.cs('p', 'color'), '#4A3B2A') ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: rgb va o'z sayyorangiz", 'Следующий урок: rgb и своя планета', 'Next lesson: rgb and your own planet')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
// Прежние т1 и т2 — те же задания: берём их тексты из целой практики (она не меняется), переписаны третья ступень и причина т1.
const T1_OLD = C.t1;
const T2_OLD = C.t2;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining koinoti", 'Космос Коди', 'Kodi’s space'),
    say: L3("Kecha tunda teleskopdan osmonga tikilib o'tirdim-u, bitta fikr keldi: koinot haqida o'z saytimni yasasam-chi! Mana, to'rtta sahifa tayyor: tun osmoni, Mars, Oy va Yupiter. Fon tun osmonidek to'q ko'k, sarlavha oltin rangda, matn esa oppoq. Fonni hex kod bilan yozganman, qolganini rang nomi bilan. Endi saytga yangi dizayn qo'yaman. «Yangilash»ni bosing, nima bo'larkin?",
      'Вчера ночью я сидел с телескопом и подумал: а что если сделать свой сайт про космос! Вот четыре готовые страницы: ночное небо, Марс, Луна и Юпитер. Фон тёмно-синий, как ночное небо, заголовок золотой, текст белый. Фон я записал hex-кодом, остальное названиями цветов. Сейчас поставлю на сайт новое оформление. Нажми «Обновить»: что будет?',
      'Last night I sat with my telescope and thought: why not make my own website about space! Here are four finished pages: the night sky, Mars, the Moon and Jupiter. The background is dark blue like the night sky, the heading is gold and the text is white. I wrote the background as a hex code and the rest as color names. Now I’ll put a new design on the site. Tap “Refresh”: what will happen?'),
    broke: L3("Mana sizga! Yangi dizayn bilan birga hamma rang ham ketibdi: fon oqarib qoldi, sarlavha bilan matn qop-qora bo'ldi, tepadagi varaqlar ham xira tortdi.",
      'Вот так история! Вместе с новым оформлением ушли все цвета: фон побелел, заголовок и текст стали чёрными, вкладки сверху погасли.',
      'Well, that’s a surprise! All the colors left along with the new design: the background went white, the heading and text turned black, and the tabs at the top went dark.'),
    done: L3("Ranglar ketdi, lekin sahifalar yo'qolgani yo'q: matnlar joyida turibdi. Darsda rang yozishning ikkita usulini o'rgandik: nomi bilan va palitradagi hex kod bilan. Shu ikkalasi bilan sahifalarni navbatma-navbat qaytaramiz. Kodni siz yozasiz, birinchi navbat tun osmoniniki.",
      'Цвета ушли, но страницы не пропали: тексты на месте. На уроке мы разобрали два способа записать цвет: названием и hex-кодом из палитры. Ими и вернём страницы по очереди. Код пишешь ты, первая очередь — ночное небо.',
      'The colors are gone, but the pages aren’t lost: the texts are still there. In the lesson you learned two ways to write a color: by name and with a hex code from the palette. We’ll bring the pages back with those two, one by one. You write the code, and the night sky is first.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("To'rtta sahifani qaytaramiz: kodni siz yozasiz", 'Вернём четыре страницы: код пишешь ты', 'Let’s bring back four pages: you write the code')
  },
  t1: Object.assign({}, T1_OLD, {
    no: L3("Hechqisi yo'q, bu rang hali kerakli to'q ko'k emas. To'q ko'k darkblue deb yoziladi: dark bilan blue yopishib turadi.",
      'Ничего страшного, это пока не тот тёмно-синий. Тёмно-синий пишется darkblue: dark и blue слитно.',
      'No worries, this isn’t the dark blue yet. Dark blue is written darkblue: dark and blue joined together.')
  }),
  t2: Object.assign({}, T2_OLD, {
    hints: [T2_OLD.hints[0], T2_OLD.hints[1],
      L3("Namuna sarlavhani ko'k kod bilan bo'yayapti. Ko'ring-chi, kod qanday tartibda turibdi: xususiyat, ikki nuqta, panjara belgisi, oltita belgi. Siz ham shu tartibda yozing, faqat kodni vazifa qatoridan oling.",
        'Образец красит заголовок синим кодом. Посмотри, в каком порядке стоит запись: свойство, двоеточие, решётка, шесть знаков. Пиши в том же порядке, только код возьми из строки задания.',
        'The example colors the heading with a blue code. Look at the order of the entry: a property, a colon, a hash sign, six symbols. Write it in the same order, only take the code from the task line.')]
  }),
  t3: {
    eyebrow: L3("Oy", 'Луна', 'The Moon'),
    say: L3("Oyning yuzi qanaqa rang ekanini payqaganmisiz? Oppoq ham emas, qop-qora ham emas, och kulrang. Uning sahifasida esa kod umuman yo'q: na qoida bor, na qavs. Butun sahifaning foni Oyning rangiga kirsin: qoidani boshidan oxirigacha o'zingiz yozasiz.",
      'Знаешь, какого цвета Луна? Не белая и не чёрная, а светло-серая. А на её странице кода нет совсем: ни правила, ни скобок. Пусть фон всей страницы станет цвета Луны: правило ты пишешь целиком.',
      'Have you noticed what color the Moon is? Not white and not black, but light gray. And its page has no code at all: no rule, no braces. Let the background of the whole page take the Moon’s color: you write the whole rule yourself.'),
    ask: L3("Sahifa fonini och kulrang qiling", 'Сделай фон страницы светло-серым', 'Make the page background light gray'),
    ok: L3("To'ppa-to'g'ri! Butun sahifa Oyning yuzidek och kulrang bo'ldi.", 'В точку! Вся страница стала светло-серой, как поверхность Луны.', 'Spot on! The whole page turned light gray, like the Moon’s surface.'),
    hints: [
      L3("Bu safar o'zgaradigan narsa matn emas, sahifaning orqa foni. Uning xususiyati qanday atalishini va butun sahifani qaysi selektor tanlashini eslab ko'ring.",
        'На этот раз меняется не текст, а фон страницы. Вспомни, как называется его свойство и какой селектор выбирает всю страницу.',
        'This time it’s not the text that changes, but the page background. Try to recall what its property is called and which selector picks the whole page.'),
      L3("Qoida body bilan boshlanadi, ichida esa background-color turadi. Och rang light so'zi bilan boshlanadi, kulrang esa inglizchada gray deyiladi: ikkalasini bo'sh joysiz yozing.",
        'Правило начинается с body, а внутри стоит background-color. Светлый цвет начинается со слова light, а серый по-английски gray: пиши их слитно.',
        'The rule starts with body, and background-color goes inside. A light color starts with the word light, and gray is gray: write them joined together.'),
      L3("Kod ostida namuna paydo bo'ldi: light so'zi green bilan yopishib turibdi. Bizga ham kulrang bilan shunday kerak. Faqat namunada sarlavha bo'yalyapti, bizda esa butun sahifaning foni.",
        'Под кодом появился образец: light слитно с green. Нам нужно так же, только с серым. Но в образце красится заголовок, а у нас фон всей страницы.',
        'An example appeared under the code: light joined with green. We need the same with gray. Only the example colors a heading, and we color the background of the whole page.')
    ],
    no: L3("Yana bir urinib ko'ring: fon hali och kulrang emas. Bu rangning nomi light va gray so'zlaridan yasaladi.",
      'Попробуй ещё раз: фон пока не светло-серый. Название этого цвета собирается из light и gray.',
      'Try once more: the background isn’t light gray yet. The name of this color is made of light and gray.'),
    drill: L3("endi sarlavhani to'q yashil qiling, qoidani o'zingiz yozing", 'теперь сделай заголовок тёмно-зелёным, правило пиши с нуля', 'now make the heading dark green, write the rule yourself'),
    drillNo: L3("Sarlavha o'rmondek to'q yashil bo'lishi kerak edi, hali shunday emas. Ikki so'zni yopishtirib yozing: dark va green.",
      'Заголовок должен стать тёмно-зелёным, как лес, а пока не стал. Напиши два слова слитно: dark и green.',
      'The heading should become forest dark green, and it isn’t yet. Write two words joined together: dark and green.')
  },
  t4: {
    eyebrow: L3("Yupiter", 'Юпитер', 'Jupiter'),
    say: L3("Uchta sahifa qaytdi, eng kattasi qoldi: Yupiter! Bu safar ikkita narsani bo'yaymiz: sarlavhani va butun sahifaning fonini. Sarlavha bilan sahifa har xil narsa, shuning uchun har biriga o'z qoidasi kerak. Ranglarning nomi yo'q, kodlarini vazifa qatoriga yozib qo'ydim.",
      'Три страницы вернулись, осталась самая большая: Юпитер! На этот раз красим две вещи: заголовок и фон всей страницы. Заголовок и страница — разные вещи, поэтому у каждой нужно своё правило. У этих цветов нет названий, их коды я написал в строке задания.',
      'Three pages are back, the biggest is left: Jupiter! This time we color two things: the heading and the background of the whole page. The heading and the page are different things, so each needs its own rule. These colors have no names, I put their codes in the task line.'),
    ask: L3("Yupiterni bo'yang: sarlavha #B5651D, fon #F3E1C0", 'Раскрась Юпитер: заголовок #B5651D, фон #F3E1C0', 'Color Jupiter: heading #B5651D, background #F3E1C0'),
    ok: L3("Mana bu ish! Ikkita qoida, ikkita kod, Yupiter esa bulutlari bilan tayyor.", 'Вот это работа! Два правила, два кода — и Юпитер с облаками готов.', 'Now that’s work! Two rules, two codes, and Jupiter with its clouds is ready.'),
    hints: [
      L3("Oldin bittasini yozib oling, masalan, sarlavha qoidasini. Fon qoidasini esa uning ostiga, yangi qatordan boshlaysiz.",
        'Сначала напиши одно правило, например для заголовка. А правило для фона начни под ним, с новой строки.',
        'First write one rule, say the one for the heading. Start the rule for the background under it, on a new line.'),
      L3("Sarlavha uchun h1 tegi kerak, ichida color xususiyati bo'ladi. Fon uchun esa body tegi kerak, ichida background-color turadi. Kodlar vazifa qatorida: ularni belgima-belgi ko'chiring, panjara belgisini ham unutmang.",
        'Для заголовка нужен h1 со свойством color, для фона — body со свойством background-color. Коды в строке задания: перепиши их знак в знак, не забудь решётку.',
        'The heading needs h1 with color, the background needs body with background-color. The codes are in the task line: copy them symbol by symbol, and don’t forget the hash sign.'),
      L3("Pastda namuna paydo bo'ldi: tepadagi qoida matnni, pastdagisi fonni bo'yayapti. Qolipi bir xil, kodlari esa boshqa. Sizning kodlaringiz vazifa qatorida turibdi.",
        'Внизу появился образец: верхнее правило красит текст, нижнее — фон. Устроено так же, коды другие. Твои коды стоят в строке задания.',
        'An example appeared below: the top rule colors the text, the bottom one the background. It’s built the same way, with other codes. Yours are in the task line.')
    ],
    needH1: L3("Sarlavha uchun qoida hali yo'q: h1 tegiga color yozing, qiymatiga esa sarlavhaning kodini qo'ying.",
      'Нет правила для заголовка: дай h1 свойство color, а значением поставь код заголовка.',
      'There’s no rule for the heading: give h1 the color property and put the heading’s code as its value.'),
    needBody: L3("Endi fon qoidasi qoldi: body tegiga background-color yozing, qiymatiga esa fonning kodini qo'ying.",
      'Теперь правило для фона: дай body свойство background-color, а значением поставь код фона.',
      'Now the rule for the background: give body the background-color property and put the background’s code as its value.'),
    swap: L3("Ikkala qoida ham joyida, lekin kodlar o'rni almashib qolibdi. Sarlavhaning kodi sarlavhaga, fonning kodi esa body tegiga tushishi kerak.",
      'Оба правила на месте, но коды поменялись местами. Код заголовка должен попасть в правило заголовка, а код фона — в правило body.',
      'Both rules are in place, but the codes have swapped places. The heading’s code goes into the heading rule and the background’s code into the body rule.'),
    no: L3("Ikkala qoida bor, lekin kodlardan birining belgilari vazifa qatoridagiga to'g'ri kelmayapti. Ikkalasini belgima-belgi solishtirib ko'ring-chi.",
      'Оба правила на месте, но знаки одного из кодов не совпадают с кодом в строке задания. Сверь оба знак за знаком.',
      'Both rules are there, but the symbols of one code don’t match the code in the task line. Compare both symbol by symbol.'),
    drill: L3("endi abzaslarni #4A3B2A rangga bo'yang", 'теперь покрась абзацы цветом #4A3B2A', 'now color the paragraphs #4A3B2A'),
    drillNo: L3("Abzaslar hali bu rangga kirmadi. Ularni p selektori tanlaydi, kod esa qo'shimcha vazifa qatorida turibdi.",
      'Абзацы пока не этого цвета. Их выбирает селектор p, а код стоит в строке дополнительной задачи.',
      'The paragraphs aren’t this color yet. The p selector picks them, and the code is in the bonus task line.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, to'rtta sahifa yana ranglarga to'ldi! Mars ham, Oy ham, Yupiter ham o'z rangida turibdi. Yangi dizayn ularni olib ketgan edi, sizning qoidalaringiz esa qaytardi.",
        'Все четыре страницы снова в цвете! И Марс, и Луна, и Юпитер в своих красках. Новое оформление их унесло, а вернули твои правила.',
        'All four pages are colorful again! Mars, the Moon and Jupiter are in their own colors. The new design took them away, and your rules brought them back.') },
      { k: 'a', text: L3("Tun osmonini darkblue bilan bo'yadingiz, Oyni esa lightgray bilan. dark rangni to'qroq, light esa ochroq qiladi.",
        'Ночное небо стало darkblue, а Луна lightgray. dark делает цвет темнее, light — светлее.',
        'The night sky became darkblue and the Moon lightgray. dark makes a color darker and light makes it lighter.') },
      { k: 'b', text: L3("Nomi yo'q rang kerak bo'lsa, uning hex kodini palitradan olasiz: panjara belgisi va oltita belgi. Mars bilan Yupiter shunday bo'yaldi.",
        'Если у цвета нет названия, берёшь его hex-код из палитры: решётка и шесть знаков. Так покрасились Марс и Юпитер.',
        'If a color has no name, you take its hex code from the palette: a hash sign and six symbols. That’s how Mars and Jupiter got their colors.') },
      { k: 'c', text: L3("Matnning rangini color o'zgartiradi, fonning rangini esa background-color. Yupiterda ikkalasi ham ishladi.",
        'Цвет текста меняет color, а цвет фона — background-color. На Юпитере сработали оба.',
        'color changes the text color, and background-color changes the background. On Jupiter both worked.') },
      { k: 'd', text: L3("Sarlavha bilan butun sahifa har xil narsa, shuning uchun ikkita qoida yozdingiz: biri h1 uchun, ikkinchisi body uchun.",
        'Заголовок и вся страница — разные вещи, поэтому правил два: одно для h1, другое для body.',
        'The heading and the whole page are different things, so there are two rules: one for h1, another for body.') },
      { k: null, text: L3("Endi qo'lingizda ikkita yo'l bor: rang nomi va hex kod. Keyingi darsda uchinchisi qo'shiladi: rgb. U rangni uchta nurdan yig'adi.",
        'Теперь у тебя два способа: название цвета и hex-код. На следующем уроке добавится третий: rgb. Он собирает цвет из трёх лучей.',
        'Now you have two ways: a color name and a hex code. The next lesson adds a third one: rgb. It builds a color from three lights.') }
    ],
    roles: {
      a: L3("nom: dark va light", 'название: dark и light', 'name: dark and light'),
      b: L3("hex: # va 6 belgi", 'hex: # и 6 знаков', 'hex: # and 6 symbols'),
      c: L3("color va background-color", 'color и background-color', 'color and background-color'),
      d: L3("ikkita qoida", 'два правила', 'two rules')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — Юпитер ученика и его два правила; плашки загораются за речью.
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
