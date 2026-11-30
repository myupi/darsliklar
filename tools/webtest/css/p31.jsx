// =============================================================================
// ТЕСТЫ К УРОКУ 31 КУРСА CSS «px и % на телефоне, @media» (часть 1 урока 16 «Адаптивность», 29.11.2026) — 5 вопросов.
// Тема части: px всегда одинаковые, % — от родителя (здесь body во всё окно: 100% — вся ширина, 50% — половина); @media (max-width: N) { … } — правила только
// для узких окон, число — граница, у числа нужна единица px, на самой границе правило тоже работает, в широком окне оно «спит».
// Вопросы 1 (100%) и 5 (граница 600px) — прежние из l16.jsx (t1 и t2), 2, 3 и 4 — новые.
// min-width, скобки, порядок правил и display: none — материал части 2, здесь их нет.
// @media честный: ширина страницы vw (360 — телефон, 800 — компьютер). Верные ответы: B, C, D, A, D. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'adaptivnost';
const C16_BASE = '.banner { padding: 12px 14px; box-sizing: border-box; border-radius: 10px; background: #FA4F28; color: #fff; font-weight: bold; } .qator { display: flex; gap: 10px; margin-top: 10px; } .karta { flex: 1; padding: 16px 0; border-radius: 10px; background: #EDE9FE; text-align: center; font-weight: bold; }';
const c16Page = (T) => `<div class="banner">${T("Yangi o'yin chiqdi! Hoziroq yuklab oling va do'stlaringizni chaqiring.", 'Вышла новая игра! Скачай прямо сейчас и позови друзей.', 'A new game is out! Download it now and invite your friends.')}</div><div class="qator"><div class="karta">1</div><div class="karta">2</div><div class="karta">3</div></div>`;
const QS = [
  { id: 'css-16q1t1', target: 'css-16q1', ptype: 'CSS', tag: 'percent', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.banner {\n  width: 700px;\n}`} mark={[2]} vw={360}
      html={c16Page(T)} css={C16_BASE + ' .banner { width: 700px; }'} />; },
    uz: { ctx: "Qarang-chi: telefonda banner oynaga sig'madi.", q: "Banner har qanday ekranda oynaning butun eniga cho'zilishi uchun qaysi qiymat yoziladi?", opts: ['700px', '100%', '360px', '100px'],
      ok: "To'ppa-to'g'ri! «100%» ota qutining butun eni, bu yerda — body tegining eni. body oyna bilan birga o'zgaradi, banner ham hamma joyda sig'adi.", hint: "px har doim bir xil bo'ladi. Qaysi qiymat oynaning eniga qarab o'zgaradi, o'ylab ko'ring-chi?", alt: "Telefonda sig'magan banner" },
    ru: { ctx: 'Смотри: на телефоне баннер не влез в окно.', q: 'Какое значение сделает баннер шириной в окно на любом экране?', opts: ['700px', '100%', '360px', '100px'],
      ok: 'Верно! 100% — вся ширина родителя, здесь это body. А body меняется вместе с окном: баннер влезет и на телефоне, и на компьютере.', hint: 'px всегда одинаковые. Какое значение меняется вместе с шириной окна? Подумай.', alt: 'Баннер, который не влез на телефоне' },
    en: { ctx: 'Look: on the phone, the banner doesn’t fit the window.', q: 'Which value makes the banner window-wide on any screen?', opts: ['700px', '100%', '360px', '100px'],
      ok: 'Right! 100% is the whole width of the parent, here the body. The body changes with the window, so the banner fits on a phone and a computer.', hint: 'px are always the same. Which value changes with the window width? Think about it.', alt: 'A banner that doesn’t fit on a phone' } },
  { id: 'css-16q1t2', target: 'css-16q1', ptype: 'CSS', tag: 'percent-half', correct: 2,
    vis: () => <WqVis file="style.css" code={`.rasm {\n  width: 50%;\n}`} mark={[2]} vw={360}
      html={'<img class="rasm" src="robot.png" alt="Robot">'} css={'.rasm { display: block; width: 50%; border-radius: 10px; }'} />,
    uz: { ctx: "Rasm body tegining ichida turibdi, eniga «50%» yozilgan.", q: "Rasmning eni qancha bo'ladi?", opts: ["Har qanday oynada roppa-rosa 50 piksel", "Oynaning butun eni, chetidan chetigacha", "body tegining yarmi, qanday bo'lsa ham", "Telefonda yarmi, kompyuterda butun eni"],
      ok: "Ana, topdingiz! Foiz ota qutidan hisoblanadi, bu yerda — body tegidan. Oyna toraysa ham, kengaysa ham rasm body enining yarmini oladi.", hint: "Rasm piksel bilan emas, foiz bilan yozilgan. Foiz doim nimaningdir bir qismi bo'ladi: rasm qaysi tegning ichida turibdi?", alt: "Eni 50% bo'lgan rasm" },
    ru: { ctx: 'Картинка лежит в body, в ширине у неё написано 50%.', q: 'Какой ширины будет картинка?', opts: ['Всегда ровно 50 пикселей на любом экране', 'Во всю ширину окна, от края до края', 'Половина body, какой бы он ни был', 'Половина на телефоне, на компьютере вся ширина'],
      ok: 'Точно! Проценты считаются от родителя, здесь это body. Сузится окно или расширится, картинка всё равно займёт половину body.', hint: 'Картинка записана не в пикселях, а в процентах. Проценты — всегда часть чего-то: в каком теге лежит картинка?', alt: 'Картинка шириной 50%' },
    en: { ctx: 'The picture sits in the body, and its width is written as 50%.', q: 'How wide will the picture be?', opts: ['Exactly 50 pixels wide on any screen', 'The whole window width, edge to edge', 'Half of body, whatever its width', 'Half on a phone, the full width on a computer'],
      ok: 'That’s it! Percent is counted from the parent, here the body. Whether the window gets narrower or wider, the picture takes half of the body.', hint: 'The picture is written in percent, not pixels. Percent is always a part of something: which tag is the picture in?', alt: 'A picture that is 50% wide' } },
  { id: 'css-16q1t3', target: 'css-16q1', ptype: 'CSS', tag: 'media-sleep', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.qator { display: flex; }\n@media (max-width: 600px) {\n  .qator {\n    flex-direction: column;\n  }\n}`} mark={[2]} vw={800}
      html={c16Page(T)} css={C16_BASE + ' @media (max-width: 600px) { .qator { flex-direction: column; } }'} />; },
    uz: { ctx: "Kompyuter oynasining eni 800px. Kartochkalar ustma-ust emas, yonma-yon turibdi.", q: "Nimaga kartochkalar yonma-yon turibdi?", opts: ["@media qoidasi buzilgan, hech qachon ishlamaydi", "Kompyuterda flex-direction ishlamaydi", "Brauzer media qoidalarini umuman tanimaydi", "Oyna 600 pikseldan keng, qoida uxlab yotibdi"],
      ok: "Qoyil! Oynaning eni 800px, bu 600 pikseldan keng. Qoida uxlab yotibdi, kartochkalar esa odatdagidek yonma-yon turibdi.", hint: "Oyna enini qavs ichidagi son bilan solishtirib ko'ring-chi: qaysi biri katta?", alt: "Kompyuter oynasida yonma-yon turgan kartochkalar" },
    ru: { ctx: 'Окно компьютера — 800px. Карточки стоят в ряд, а не друг под другом.', q: 'Почему карточки в ряд?', opts: ['Правило media сломано и никогда не работает', 'На компьютере flex-direction не работает', 'Браузер вообще не понимает правила media', 'Окно шире 600px, и правило спит'],
      ok: 'Здорово! Окно 800px, это больше 600px. Правило спит, а карточки стоят как обычно, в ряд.', hint: 'Сравни ширину окна с числом в скобках: что больше?', alt: 'Карточки в ряд в окне компьютера' },
    en: { ctx: 'The computer window is 800px. The cards stand in a row, not in a column.', q: 'Why are the cards in a row?', opts: ['The media rule is broken, so it never works', 'flex-direction doesn’t work on computer screens', 'The browser doesn’t understand media rules at all', 'The window is over 600px, so the rule sleeps'],
      ok: 'Nice work! The window is 800px, which is more than 600px. The rule sleeps, and the cards stay as usual, in a row.', hint: 'Compare the window width with the number in the brackets: which is bigger?', alt: 'Cards in a row in a computer window' } },
  { id: 'css-16q1t4', target: 'css-16q1', ptype: 'CSS', tag: 'media-px', correct: 0, mono: true,
    vis: () => <WqVis file="style.css" code={`@media (max-width: ___) {\n  .qator {\n    flex-direction: column;\n  }\n}`} mark={[1]} />,
    uz: { ctx: "Kartochkalar 480 piksel va undan tor oynalarda ustma-ust turishi kerak.", q: "Qavs ichidagi bo'sh joyga nima yoziladi?", opts: ['480px', '480', '480%', '480 px'],
      ok: "Zo'r! Shartdagi sonning yoniga o'lchov birligi yoziladi: 480px. Birliksiz brauzer shartni tushunmaydi va butun qoidani o'tkazib yuboradi.", hint: "Telefon oynasining eni piksel bilan o'lchanadi. CSS kodida piksel qanday qisqa yoziladi, esingizdami?", alt: "Chegarasi bo'sh qolgan @media sharti" },
    ru: { ctx: 'Карточки должны вставать друг под другом в окнах 480 пикселей и уже.', q: 'Что пишется на пустое место в скобках?', opts: ['480px', '480', '480%', '480 px'],
      ok: 'Отлично! Рядом с числом в условии пишут единицу: 480px. Без px браузер не поймёт условие и выбросит всё правило.', hint: 'Ширина окна измеряется в пикселях. Как в CSS-коде коротко пишется пиксель, помнишь?', alt: 'Условие @media с пустой границей' },
    en: { ctx: 'The cards should stack in windows 480 pixels wide and narrower.', q: 'What goes in the empty spot inside the brackets?', opts: ['480px', '480', '480%', '480 px'],
      ok: 'Great! The condition needs a unit next to the number: 480px. Without px the browser won’t understand the condition and throws the whole rule away.', hint: 'Window width is measured in pixels. How is a pixel written in short in CSS code, remember?', alt: 'An @media condition with an empty breakpoint' } },
  { id: 'css-16q1t5', target: 'css-16q1', ptype: 'CSS', tag: 'max-width', correct: 3,
    vis: () => <WqVis file="style.css" code={`.qator { display: flex; }\n@media (max-width: 600px) {\n  .qator {\n    flex-direction: column;\n  }\n}`} mark={[2]} />,
    uz: { ctx: "Oynaning eni hozir roppa-rosa 600px bo'lib turibdi.", q: "Kartochkalar qanday turadi?", opts: ["Qatorda: qoida 600 dan tor oynalardagina ishlaydi", "Qatorda: qoida 600 dan keng oynalarda ishlaydi", "Hech narsa o'zgarmaydi: media faqat telefonda ishlaydi", "Ustun bo'lib: chegaraning o'zida ham qoida ishlaydi"],
      ok: "Xuddi shunday! max-width oyna shu sondan keng bo'lmaganda ishlaydi, teng bo'lsa ham ishlayveradi.", hint: "max-width: 600px — bu «600 dan keng bo'lmasa» degani. 600 o'zi 600 dan kengmi?", alt: "Sharti max-width: 600px bo'lgan @media" },
    ru: { ctx: 'Ширина окна — ровно 600px.', q: 'Как встанут карточки?', opts: ['В ряд: правило работает только в окнах уже 600', 'В ряд: правило работает в окнах шире 600', 'Ничего не изменится: media работает только на телефонах', 'Столбиком: на самой границе правило тоже работает'],
      ok: 'Именно! max-width работает, когда окно не шире этого числа. Если ровно столько, оно тоже работает.', hint: 'max-width: 600px — это «не шире 600». А 600 шире, чем 600?', alt: '@media с условием max-width: 600px' },
    en: { ctx: 'The window is exactly 600px wide.', q: 'How will the cards line up?', opts: ['In a row: the rule only works in windows narrower than 600', 'In a row: the rule works in windows wider than 600', 'Nothing changes: media only works on phones', 'In a column: the rule also works at the limit'],
      ok: 'Exactly! max-width works when the window is no wider than the number. Equal works too.', hint: 'max-width: 600px means “not wider than 600”. Is 600 wider than 600?', alt: '@media with the condition max-width: 600px' } }
];
