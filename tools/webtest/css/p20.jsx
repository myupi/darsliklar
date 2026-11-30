// =============================================================================
// ТЕСТЫ К УРОКУ 20 «Главная и поперечная оси» (часть 2 урока 10 курса CSS «Flexbox: расположение элементов», 29.11.2026) — 5 вопросов.
// Тема части: главная ось идёт по flex-direction, поперечная — поперёк; дети тянутся по поперечной оси; с column оси меняются местами;
// поломки: flexbox вместо flex, направление без display: flex. Вопросы 1 (главная ось у row-reverse), 3 (растяжение по поперечной оси) и 5 (flexbox вместо flex) —
// прежние из l10.jsx (№ 3, 5 и 4); 2 (оси при column) и 4 (направление без display: flex) — новые. Варианты прежних вопросов перемешаны и слегка переписаны,
// чтобы верный не был самым длинным. Верные ответы: D, B, A, C, B. Апостроф — только ASCII «'». Картинка — WqVis (код и/или честная страница).
// =============================================================================
const SLUG = 'flexbox-osi';
const SHELF20 = 'body{margin:0;padding:10px}.javon{background:#FFF1EC;border:2px dashed #FDBA74;padding:6px;gap:6px}.karta{background:#FA4F28;color:#fff;font:700 18px Arial;padding:8px 14px;border-radius:8px;margin:3px}';
const CARDS20 = '<div class="javon"><div class="karta">1</div><div class="karta">2</div><div class="karta">3</div></div>';
const QS = [
  { id: 'css-10q2t1', target: 'css-10q2', ptype: 'CSS', tag: 'axis', correct: 3,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  flex-direction: row-reverse;\n}`} mark={[3]} />,
    uz: { ctx: "Asosiy o'q kartochkalarning tizilish yo'nalishini ko'rsatadi.", q: "Bu yerda asosiy o'q qayoqqa qaraydi?", opts: ["Chapdan o'ngga →", 'Tepadan pastga ↓', 'Pastdan tepaga ↑', "O'ngdan chapga ←"],
      ok: "Xuddi shunday! row qator bo'ladi, reverse esa uni teskari qiladi: asosiy o'q o'ngdan chapga ketadi, birinchi kartochka eng o'ngda turadi.", hint: "row qaysi tomonga ketadi? reverse esa uni nima qiladi?", alt: "row-reverse kodi" },
    ru: { ctx: 'Главная ось показывает, куда выстраиваются карточки.', q: 'Куда здесь смотрит главная ось?', opts: ['Слева направо →', 'Сверху вниз ↓', 'Снизу вверх ↑', 'Справа налево ←'],
      ok: 'Именно! row — ряд, reverse — наоборот: главная ось справа налево, первая карточка справа.', hint: 'Куда идёт row? А что с ним делает reverse?', alt: 'Код row-reverse' },
    en: { ctx: 'The main axis shows which way the cards line up.', q: 'Where does the main axis point here?', opts: ['Left to right →', 'Top to bottom ↓', 'Bottom to top ↑', 'Right to left ←'],
      ok: 'Exactly! row is a row, reverse flips it: the main axis runs right to left, the first card is on the right.', hint: 'Which way does row go? And what does reverse do to it?', alt: 'row-reverse code' } },
  { id: 'css-10q2t2', target: 'css-10q2', ptype: 'CSS', tag: 'axes-swap', correct: 1,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  flex-direction: column;\n}`} mark={[3]}
      html={CARDS20} css={SHELF20 + '.javon{display:flex;flex-direction:column}'} />,
    uz: { ctx: "Javonga column berildi, kartochkalar cho'zildi.", q: "Column bilan o'qlarga nima bo'ladi?",
      opts: ["O'qlar joyida: asosiy o'q o'ngga ketadi", "Asosiy o'q pastga, ko'ndalang yonga", "Ikkala o'q ham tepadan pastga", "Ko'ndalang o'q yo'qolib qoladi"],
      ok: "Qoyil! Column bilan o'qlar o'rin almashadi: asosiy o'q pastga, ko'ndalang o'q yonga ketadi.", hint: "Kartochkalar endi qayoqqa tizilgan? Asosiy o'q ham o'sha yoqqa qaraydi. Ko'ndalang o'q-chi?", alt: "Butun eniga cho'zilgan kartochkalar va kod" },
    ru: { ctx: 'Полке дали column, карточки растянулись.', q: 'Что происходит с осями при column?',
      opts: ['Оси те же: главная идёт вправо', 'Главная вниз, поперечная вбок', 'Обе оси идут сверху вниз', 'Поперечная ось исчезает'],
      ok: 'Здорово! С column оси меняются местами: главная идёт вниз, поперечная — вбок.', hint: 'Куда теперь выстроены карточки? Главная ось смотрит туда же. А поперечная — куда?', alt: 'Карточки на всю ширину и код' },
    en: { ctx: 'The shelf got column and the cards stretched.', q: 'What happens to the axes with column?',
      opts: ['The axes stay: main still goes right', 'Main goes down, cross goes sideways', 'Both axes run top to bottom', 'The cross axis disappears'],
      ok: 'Nice work! With column the axes swap: the main one goes down, the cross one goes sideways.', hint: 'Which way are the cards lined up now? The main axis points that way. And the cross axis?', alt: 'Cards stretched across the full width, and code' } },
  { id: 'css-10q2t3', target: 'css-10q2', ptype: 'CSS', tag: 'cross-axis', correct: 0,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  height: 120px;\n}`} html={CARDS20} css={SHELF20 + '.javon{display:flex;height:120px}'} />,
    uz: { ctx: "Javon balandligi 120 piksel, kartochkalar esa tepadan pastgacha cho'zildi.", q: "Kartochkalar nimaga cho'zildi?",
      opts: ["Ular ko'ndalang o'q bo'ylab cho'ziladi", "height kartochkalarning o'ziga yozib qo'yilgan", "Javonda flex-direction: column turibdi", "Kartochkalarning padding qiymati juda katta"],
      ok: "To'ppa-to'g'ri! Qatorda ko'ndalang o'q tepadan pastga ketadi, ichidagi kartochkalar esa shu o'q bo'ylab cho'ziladi.", hint: "height kimga yozilgan: javongami yoki kartochkalargami? Qatorda ko'ndalang o'q qaysi tomonga ketadi?", alt: "Cho'zilgan kartochkalari bor javon" },
    ru: { ctx: 'Высота полки — 120 пикселей, а карточки вытянулись сверху донизу.', q: 'Почему карточки вытянулись?',
      opts: ['Они тянутся по поперечной оси', 'height написан самим карточкам', 'На полке стоит flex-direction: column', 'У карточек слишком большой padding'],
      ok: 'Верно! В ряду поперечная ось идёт сверху вниз, и дети тянутся вдоль неё.', hint: 'Кому написан height: полке или карточкам? Куда в ряду идёт поперечная ось?', alt: 'Полка с вытянутыми карточками' },
    en: { ctx: 'The shelf is 120 pixels tall, and the cards stretched from top to bottom.', q: 'Why did the cards stretch?',
      opts: ['They stretch along the cross axis', 'height is written on the cards themselves', 'The shelf has flex-direction: column', 'The padding of the cards is too big'],
      ok: 'Right! In a row the cross axis runs top to bottom, and the children stretch along it.', hint: 'Who has height: the shelf or the cards? Which way does the cross axis run in a row?', alt: 'A shelf with stretched cards' } },
  { id: 'css-10q2t4', target: 'css-10q2', ptype: 'CSS', tag: 'no-flex', correct: 2,
    vis: () => <WqVis file="style.css" code={`.javon {\n  flex-direction: row-reverse;\n}`} mark={[2]}
      html={CARDS20} css={SHELF20 + '.javon{flex-direction:row-reverse}'} />,
    uz: { ctx: "Kodi javonga flex-direction: row-reverse yozdi, kartochkalar esa oldingidek ustma-ust turibdi.", q: "Nimaga yo'nalish ishlamayapti?",
      opts: ["row-reverse so'zidan bitta harf tushib qolgan", "reverse faqat column bilan ishlaydi", "Javonda display: flex yo'q", "Kartochkalar soni juda kam"],
      ok: "Topdingiz! Yo'nalish faqat flex qutida ishlaydi: display: flex bo'lmasa, flex-direction hech narsani o'zgartirmaydi.", hint: "Esingizdami, kartochkalarni oldin qaysi kod qatori kartochkalarni yonma-yon qilgan edi? Uni shu qoidadan qidiring.", alt: "Ustma-ust turgan kartochkalar va kod" },
    ru: { ctx: 'Коди написал полке flex-direction: row-reverse, а карточки стоят друг под другом, как раньше.', q: 'Почему направление не работает?',
      opts: ['В слове row-reverse потерялась буква', 'reverse работает только с column', 'У полки нет display: flex', 'Карточек слишком мало'],
      ok: 'Точно! Направление работает только во flex-коробке: без display: flex flex-direction ничего не меняет.', hint: 'Вспомни: какой строкой карточки раньше встали в ряд? Поищи её в этом правиле.', alt: 'Карточки друг под другом и код' },
    en: { ctx: 'Kodi wrote flex-direction: row-reverse on the shelf, but the cards are still stacked, as before.', q: 'Why doesn’t the direction work?',
      opts: ['A letter is missing in row-reverse', 'reverse only works with column', 'The shelf has no display: flex', 'There are too few cards'],
      ok: 'Spot on! Direction only works in a flex box: without display: flex, flex-direction changes nothing.', hint: 'Remember: which line put the cards in a row earlier? Look for it in this rule.', alt: 'Stacked cards and code' } },
  { id: 'css-10q2t5', target: 'css-10q2', ptype: 'CSS', tag: 'debug', correct: 1,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flexbox;\n}`} mark={[2]} html={CARDS20} css={SHELF20 + '.javon{display:flexbox}'} />,
    uz: { ctx: "Voy, kartochkalar qatorga tizilmabdi!", q: "Nimaga qoida ishlamadi?",
      opts: ["Javonga flex-direction ham yozish kerak edi", "flexbox degan qiymat yo'q, flex kerak", "Kartochkalarning o'ziga ham flex kerak", "Javon kartochkalar uchun juda tor"],
      ok: "Juda zo'r! flexbox usulning nomi bo'ladi, display qiymati esa shunchaki flex.", hint: "display qiymatiga qarang. Darsda qaysi so'z yozilgan edi: qisqasimi yoki uzunimi?", alt: "Ustunda qolgan kartochkalar va kod" },
    ru: { ctx: 'Ой, карточки не встали в ряд!', q: 'Почему правило не сработало?',
      opts: ['Полке не хватает строки flex-direction', 'Значения flexbox нет, нужен flex', 'Карточкам тоже нужно написать flex', 'Полка слишком узкая для карточек'],
      ok: 'Отлично! flexbox — название способа, а значение display — просто flex.', hint: 'Посмотри на значение display. Какое слово писали на уроке: короткое или длинное?', alt: 'Карточки столбиком и код' },
    en: { ctx: 'Oops, the cards didn’t line up in a row!', q: 'Why didn’t the rule work?',
      opts: ['The shelf is also missing flex-direction', 'There’s no flexbox value, it’s flex', 'The cards themselves need flex too', 'The shelf is too narrow for the cards'],
      ok: 'Great! flexbox is the name of the method; the display value is just flex.', hint: 'Look at the display value. Which word was written in the lesson: the short one or the long one?', alt: 'Cards in a column and code' } }
];
