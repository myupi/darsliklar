// =============================================================================
// ТЕСТЫ К УРОКУ 22 «gap, flex-wrap и поломки» (часть 2 урока CSS 11 «Flexbox: выравнивание», 29.11.2026) — 5 вопросов.
// Тема части: gap (промежутки, px), flex-wrap: wrap (перенос), поломки (centre, middle, в column justify-content идёт сверху вниз),
// правило nav целиком (display: flex и justify-content: space-between).
// Прежние из l11.jsx: 1 (gap: 20 без px) — №4, 2 (flex-wrap: wrap) — №5.
// Новые: 3 (найти строку: align-items: middle), 4 (в column justify-content: center — сверху вниз), 5 (nav без display: flex).
// Верные ответы: B, C, D, A, B. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'flexbox-vyravnivanie';
const SHELF11 = 'body{margin:0;padding:10px}.javon{display:flex;background:#FFF1EC;border:2px dashed #FDBA74;padding:6px;min-height:40px}.karta{background:#FA4F28;color:#fff;font:700 18px Arial;padding:8px 14px;border-radius:8px}';
const CARDS11 = (n) => '<div class="javon">' + Array.from({ length: n }, (_, i) => `<div class="karta">${i + 1}</div>`).join('') + '</div>';
const QS = [
  { id: 'css-11q2t1', target: 'css-11q2', ptype: 'CSS', tag: 'gap', correct: 1,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  gap: 20;\n}`} mark={[3]} html={CARDS11(3)} css={SHELF11 + '.javon{gap:20}'} />,
    uz: { ctx: "Kartochkalar o'rtasida joy paydo bo'lmadi, ular yopishib turibdi.", q: "Nimaga gap ishlamadi?", opts: ['gap faqat ustunda ishlaydi', "20 sonidan keyin px yo'q", 'gap kartochkalarga yoziladi', 'justify-content yozilmagan'],
      ok: "To'ppa-to'g'ri! Faqat son bilan brauzer qoidani tashlab ketadi: gap: 20px kerak.", hint: "Qiymatga qarang: son bor. Darsda uning yonida yana nima turgan edi?", alt: "Yopishgan kartochkalar va kod" },
    ru: { ctx: 'Между карточками не появилось места, они слиплись.', q: 'Почему gap не сработал?', opts: ['gap работает только в столбике', 'После 20 нет px', 'gap пишут карточкам', 'Не написан justify-content'],
      ok: 'Верно! С одним числом браузер пропускает правило: нужно gap: 20px.', hint: 'Посмотри на значение: число есть. Что ещё стояло рядом с ним на уроке?', alt: 'Слипшиеся карточки и код' },
    en: { ctx: 'No space appeared between the cards; they’re stuck together.', q: 'Why didn’t gap work?', opts: ['gap only works in a column', 'There’s no px after 20', 'gap goes on the cards', 'justify-content is missing'],
      ok: 'Right! With a bare number the browser skips the rule: you need gap: 20px.', hint: 'Look at the value: there’s a number. What else stood next to it in the lesson?', alt: 'Cards stuck together and code' } },
  { id: 'css-11q2t2', target: 'css-11q2', ptype: 'CSS', tag: 'wrap', correct: 2, mono: true,
    vis: () => <WqVis file="style.css" code={`.javon { display: flex; }\n.karta { width: 90px; }`} html={CARDS11(6)} css={SHELF11 + '.karta{width:90px}'} />,
    uz: { ctx: "Oltita kartochka javonga sig'madi va siqilib qoldi.", q: "Sig'magan kartochkalarni keyingi qatorga qanday o'tkazamiz?", opts: ['gap: 20px;', 'flex-direction: column;', 'flex-wrap: wrap;', 'justify-content: center;'],
      ok: "Qoyil! flex-wrap: wrap sig'maganlarni yangi qatorga o'tkazadi, har bir kartochka esa yana o'zining 90px kengligiga qaytadi.", hint: "Kartochkalarni kichraytirish emas, sig'maganini keyingi qatorga o'tkazish kerak. Qaysi xususiyat shunday qiladi?", alt: "Siqilib qolgan oltita kartochka" },
    ru: { ctx: 'Шесть карточек не поместились на полку и сжались.', q: 'Как перенести не поместившиеся карточки на следующую строку?', opts: ['gap: 20px;', 'flex-direction: column;', 'flex-wrap: wrap;', 'justify-content: center;'],
      ok: 'Здорово! flex-wrap: wrap переносит то, что не поместилось, на новую строку, и каждая карточка снова шириной 90px, как в коде.', hint: 'Карточки нужно не уменьшить, а перенести лишние на следующую строку. Какое свойство это делает?', alt: 'Шесть сжатых карточек' },
    en: { ctx: 'Six cards didn’t fit on the shelf and got squeezed.', q: 'How do we move the cards that don’t fit onto the next line?', opts: ['gap: 20px;', 'flex-direction: column;', 'flex-wrap: wrap;', 'justify-content: center;'],
      ok: 'Nice work! flex-wrap: wrap moves what doesn’t fit to a new line, and each card gets its own 90px width back.', hint: 'Don’t shrink the cards: move the extra ones to the next line. Which property does that?', alt: 'Six squeezed cards' } },
  { id: 'css-11q2t3', target: 'css-11q2', ptype: 'CSS', tag: 'debug', correct: 3, mono: true,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  justify-content: center;\n  gap: 20px;\n  align-items: middle;\n}`} html={CARDS11(3)} css={SHELF11 + '.javon{height:100px;justify-content:center;gap:20px;align-items:middle}'} />,
    uz: { ctx: "Kartochkalar eniga o'rtada, oralarida joy bor, ammo bo'yiga cho'zilgan.", q: "Qaysi qator ishlamayapti?", opts: ['display: flex;', 'justify-content: center;', 'gap: 20px;', 'align-items: middle;'],
      ok: "Ana shu qator! align-items uchun middle yozilgan: CSS bunday qiymatni bilmaydi, qatorni o'tkazib yuboradi.", hint: "Har bir qatorni sahifa bilan solishtiring: qaysi biri aytganini qilmayapti?", alt: "Cho'zilib turgan kartochkalar va javon kodi" },
    ru: { ctx: 'Карточки по центру по ширине, промежутки есть, а по высоте растянуты.', q: 'Какая строка не работает?', opts: ['display: flex;', 'justify-content: center;', 'gap: 20px;', 'align-items: middle;'],
      ok: 'Вот она! Для align-items написано middle — такого значения в CSS нет, строка пропускается.', hint: 'Сравни каждую строку со страницей: какая не делает того, что написано?', alt: 'Растянутые карточки и код полки' },
    en: { ctx: 'The cards are centered left to right with gaps, but stretched top to bottom.', q: 'Which line doesn’t work?', opts: ['display: flex;', 'justify-content: center;', 'gap: 20px;', 'align-items: middle;'],
      ok: 'That’s the one! align-items is middle, but CSS has no such value, so the line is skipped.', hint: 'Compare each line with the page: which one doesn’t do what it says?', alt: 'Stretched cards and the shelf code' } },
  { id: 'css-11q2t4', target: 'css-11q2', ptype: 'CSS', tag: 'column', correct: 0,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  flex-direction: column;\n  height: 200px;\n  justify-content: center;\n}`} mark={[5]} />,
    uz: { ctx: "Javon ustunga aylandi: kartochkalar bir-birining tagida turibdi.", q: "justify-content: center kartochkalarni qayerga qo'yadi?", opts: ["Tepadan pastga qarab qoq o'rtaga", "Chapdan o'ngga qarab qoq o'rtaga", "Javonning tepa chetiga", "Hech qayerga, qoida ishlamaydi"],
      ok: "Xuddi shunday! flex-direction: column o'qlarni almashtirdi, endi asosiy o'q pastga qaraydi, justify-content esa doim asosiy o'q bo'ylab ishlaydi.", hint: "Ustunda asosiy o'q qayoqqa qaraydi? Esingizdami, justify-content doim shu o'q bo'ylab tekislaydi.", alt: "Ustunli javon kodi" },
    ru: { ctx: 'Полка стала столбиком: карточки стоят одна под другой.', q: 'Куда justify-content: center поставит карточки?', opts: ['По центру по высоте', 'По центру по ширине', 'К верхнему краю полки', 'Никуда, правило не работает'],
      ok: 'Точно! flex-direction: column поменял оси местами: главная ось смотрит вниз, а justify-content всегда работает по главной оси.', hint: 'Куда смотрит главная ось в столбике? Помнишь, justify-content всегда выравнивает по ней.', alt: 'Код полки-столбика' },
    en: { ctx: 'The shelf became a column: the cards stand one under another.', q: 'Where will justify-content: center put the cards?', opts: ['In the middle top to bottom', 'In the middle left to right', 'At the top edge of the shelf', 'Nowhere, the rule doesn’t work'],
      ok: 'Exactly! flex-direction: column swapped the axes: the main axis points down, and justify-content always works along the main axis.', hint: 'Where does the main axis point in a column? Remember, justify-content always aligns along it.', alt: 'Code of a column shelf' } },
  { id: 'css-11q2t5', target: 'css-11q2', ptype: 'CSS', tag: 'nav', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`nav {\n  ___\n  justify-content: space-between;\n}`} mark={[2]}
      html={`<nav><a>${T('Bosh sahifa', 'Главная', 'Home')}</a><a>${T("O'yinlar", 'Игры', 'Games')}</a><a>${T('Aloqa', 'Контакты', 'Contact')}</a></nav>`}
      css={'body{margin:0;padding:10px}nav{background:#FFF1EC;border:2px dashed #FDBA74;padding:8px;justify-content:space-between}nav a{color:#FA4F28;font:700 16px Arial;margin-right:14px}'} />; },
    uz: { ctx: "Menyu havolalari chapga yopishib turibdi, chetlarga tarqalmadi.", q: "Bo'sh qatorga nima yoziladi?", opts: ['flex-direction: row;', 'display: flex;', 'gap: 12px;', 'align-items: center;'],
      ok: "Juda zo'r! justify-content faqat flex qutida ishlaydi, nav esa hali oddiy quti edi. display: flex uni flex qilib qo'yadi.", hint: "Havolalar chetlarga tarqalmayapti: demak, qoida hali ishlamayapti. Oldin nav qanday quti bo'lishi kerak edi?", alt: "Chapga yopishgan menyu va nav qoidasi" },
    ru: { ctx: 'Ссылки меню прижались к левому краю и не разошлись.', q: 'Что написать в пустую строку?', opts: ['flex-direction: row;', 'display: flex;', 'gap: 12px;', 'align-items: center;'],
      ok: 'Отлично! justify-content работает только во flex-коробке, а nav пока обычная коробка. display: flex делает её flex.', hint: 'Правило не срабатывает: ссылки не разошлись по краям. Какой коробкой должен стать nav сначала?', alt: 'Меню, прижатое влево, и правило nav' },
    en: { ctx: 'The menu links are squeezed to the left and haven’t spread out.', q: 'What goes on the empty line?', opts: ['flex-direction: row;', 'display: flex;', 'gap: 12px;', 'align-items: center;'],
      ok: 'Great! justify-content only works in a flex box, and nav is still a normal box. display: flex makes it flex.', hint: 'The rule isn’t working: the links didn’t spread to the edges. What kind of box does nav have to become first?', alt: 'A menu squeezed to the left and the nav rule' } }
];
