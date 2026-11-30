// =============================================================================
// ТЕСТЫ К УРОКУ 17 «div и span: block, inline и none» (часть 1 урока 9 курса CSS «Как элементы ведут себя на странице», 29.11.2026) — 5 вопросов.
// Тема части: теги div и span, block и inline, display: block / inline / none (экраны s1–s7 и вывод E1; inline-block — только в крючке, его проверяет часть 2).
// Вопросы 1 (div и span рядом) и 4 (display: none) — прежние из l09.jsx (№ 1 и № 4); 2 (узкий div всё равно на своей строке),
// 3 (какой тег inline) и 5 (display: inline у div) — новые. Верные ответы: B, D, C, A, C.
// Апостроф — только ASCII «'». Картинка — WqVis (код и/или честная страница).
// =============================================================================
const SLUG = 'display';
const BOX17 = 'body{margin:0;padding:10px;font:700 16px Arial}div{background:#FED7AA;margin:4px 0;padding:4px 6px}span{background:#CCFBF1;padding:2px 4px}';
const QS = [
  { id: 'css-09q1t1', target: 'css-09q1', ptype: 'CSS', tag: 'block-inline', correct: 1,
    vis: (L) => { const T = aqL(L); const a = T('Olma', 'Яблоко', 'Apple'); const b = T('Nok', 'Груша', 'Pear'); return <WqVis
      code={`<div>${a}</div>\n<div>${b}</div>\n<span>${a}</span>\n<span>${b}</span>`}
      html={`<div>${a}</div><div>${b}</div><span>${a}</span> <span>${b}</span>`} css={BOX17} />; },
    uz: { ctx: "Brauzer to'rtta tegni qanday terib qo'ydi?", q: "Qaysi teglar yonma-yon turibdi?", opts: ['div teglari', 'span teglari', 'Ikkalasi ham', 'Hech biri'],
      ok: "To'ppa-to'g'ri! span inline element bo'ladi: u matn ichida, so'zlardek yonma-yon turadi. div esa block: u butun qatorni egallaydi.", hint: "Qaysi teglarning har biri o'z qatorida turibdi, qaysilari esa bitta qatorda yonma-yon?", alt: "Ikkita div va ikkita span" },
    ru: { ctx: 'Как браузер расставил четыре тега?', q: 'Какие теги стоят рядом?', opts: ['Теги div', 'Теги span', 'И те, и другие', 'Никакие'],
      ok: 'Верно! span — inline: стоит в тексте, рядом. А div — block: занимает всю строку.', hint: 'Какие теги каждый на своей строке, а какие — на одной?', alt: 'Два div и два span' },
    en: { ctx: 'How did the browser place the four tags?', q: 'Which tags sit side by side?', opts: ['The div tags', 'The span tags', 'Both', 'Neither'],
      ok: 'Right! span is inline: it sits in the text, side by side. div is block: it takes the whole line.', hint: 'Which tags are each on their own line, and which share one line?', alt: 'Two divs and two spans' } },
  { id: 'css-09q1t2', target: 'css-09q1', ptype: 'CSS', tag: 'block-width', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`div {\n  width: 150px;\n}`} mark={[2]}
      html={`<div>${T('Birinchi quti', 'Первая коробка', 'First box')}</div><div>${T('Ikkinchi quti', 'Вторая коробка', 'Second box')}</div>`} css={BOX17 + 'div{width:150px}'} />; },
    uz: { ctx: "Ikkala div torayib qoldi, yonida joy bor.", q: "Ikkinchi div yoniga o'tadimi?",
      opts: ["O'tadi: yonida joy bor", "O'tadi: width uni inline qiladi", "O'tmaydi: width div uchun ishlamaydi", "O'tmaydi: block yangi qatordan boshlanadi"],
      ok: "Qoyil! Block element tor bo'lsa ham yangi qatordan boshlanadi: ikkinchi div shuning uchun pastda.", hint: "Sahifaga qarang: yonida joy bor, ammo ikkinchi div pastda. Darsda div bilan span qanday turardi?", alt: "Torayib qolgan ikkita div" },
    ru: { ctx: 'Оба div стали уже, а рядом есть свободное место.', q: 'Второй div встанет рядом?',
      opts: ['Встанет: рядом есть место', 'Встанет: width делает div строчным', 'Не встанет: width тут не работает', 'Не встанет: block — с новой строки'],
      ok: 'Здорово! Блочный элемент, даже узкий, начинается с новой строки, поэтому второй div ниже.', hint: 'Посмотри на страницу: рядом есть место, а второй div ниже. Помнишь, как стояли div и span?', alt: 'Два суженных div' },
    en: { ctx: 'Both divs got narrower, and there is free space next to them.', q: 'Do you think the second div will move next to the first?',
      opts: ['Yes, there is room next to it', 'Yes, width makes a div inline', 'No, width doesn’t work on a div at all', 'No, block always starts a new line'],
      ok: 'Nice work! A block element starts on a new line even when it’s narrow, so the second div drops below.', hint: 'Look at the page: there is room next to it, yet the second div is below. Remember how div and span stood in the lesson?', alt: 'Two narrowed divs' } },
  { id: 'css-09q1t3', target: 'css-09q1', ptype: 'CSS', tag: 'inline-tag', correct: 2, mono: true,
    vis: (L) => <AqMsg who={L === 'ru' ? 'Коди' : 'Kodi'} text={L === 'ru' ? '«На странице четыре тега: h1, p, div и a. Три из них занимают всю строку, а один стоит внутри текста, как слово».' : L === 'en' ? '“My page has four tags: h1, p, div and a. Three of them take the whole line, and one sits inside the text like a word.”' : "«Sahifamda to'rtta teg bor: h1, p, div va a. Ularning uchtasi butun qatorni egallaydi, bittasi esa gap ichida so'zdek turadi»."} />,
    uz: { ctx: "Kodi sahifasida to'rtta teg bor.", q: "Qaysi teg inline element?", opts: ['h1', 'p', 'a', 'div'],
      ok: "Topdingiz! Havola gap ichida so'zdek turadi, shuning uchun u inline element bo'ladi.", hint: "Abzas bilan sarlavha butun qatorni egallaydi, esingizdami? Qolgan ikkitasidan qaysi biri so'zlardek yonma-yon turadi?", alt: "Kodining xabari" },
    ru: { ctx: 'У Коди на странице четыре тега.', q: 'Какой тег — inline?', opts: ['h1', 'p', 'a', 'div'],
      ok: 'Точно! Ссылка стоит в тексте, как слово, поэтому она inline.', hint: 'Помнишь, абзац и заголовок занимают всю строку? Какой из двух оставшихся тегов стоит рядом, как слово?', alt: 'Сообщение Коди' },
    en: { ctx: 'Kodi’s page has four tags.', q: 'Which tag is an inline element?', opts: ['h1', 'p', 'a', 'div'],
      ok: 'Exactly! A link sits in the text like a word, so it’s inline.', hint: 'Remember, a paragraph and a heading take the whole line? Which of the two remaining tags sits side by side like a word?', alt: 'A message from Kodi' } },
  { id: 'css-09q1t4', target: 'css-09q1', ptype: 'CSS', tag: 'none', correct: 0,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<style>\n  .reklama { display: none; }\n</style>\n<p>${T('Yangiliklar', 'Новости', 'News')}</p>\n<p class="reklama">${T('Reklama', 'Реклама', 'Advert')}</p>\n<p>${T('Ob-havo', 'Погода', 'Weather')}</p>`} mark={[2]} />; },
    uz: { ctx: "Sahifada uchta abzas bor, ikkinchisiga display: none berilgan.", q: "Qani, brauzer ikkinchi abzas bilan nima qiladi?", opts: ['Butunlay yashiradi', "Shaffof qiladi, joyi bo'sh qoladi", "Chapga surib qo'yadi", "Yangi qatorga o'tkazadi"],
      ok: "Juda zo'r! display: none elementni butunlay yashiradi: qo'shnilar uning joyini egallaydi.", hint: "none inglizchada «hech narsa» degani. Element ko'rinadimi, joyi qoladimi?", alt: "Uchta abzasli kod" },
    ru: { ctx: 'На странице три абзаца, второму дали display: none.', q: 'Ну-ка, что браузер сделает со вторым абзацем?', opts: ['Спрячет целиком', 'Сделает прозрачным, место останется', 'Сдвинет влево', 'Перенесёт на новую строку'],
      ok: 'Отлично! display: none прячет элемент целиком: соседи занимают его место.', hint: 'По-английски none значит «ничего». Виден ли элемент, остаётся ли его место?', alt: 'Код с тремя абзацами' },
    en: { ctx: 'The page has three paragraphs; the second has display: none.', q: 'Come on, what will the browser do with the second paragraph?', opts: ['Hide it completely', 'Make it see-through, its space stays', 'Move it to the left', 'Move it to a new line'],
      ok: 'Great! display: none hides the element completely: its neighbours take its place.', hint: 'In English, none means “nothing”. Is the element visible? Does its space remain?', alt: 'Code with three paragraphs' } },
  { id: 'css-09q1t5', target: 'css-09q1', ptype: 'CSS', tag: 'inline', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`div {\n  display: ___;\n}`} mark={[2]}
      html={`<div>${T('Birinchi quti', 'Первая коробка', 'First box')}</div> <div>${T('Ikkinchi quti', 'Вторая коробка', 'Second box')}</div>`} css={BOX17 + 'div{display:inline}'} />; },
    uz: { ctx: "Kodi ikkita div tegini so'zlardek yonma-yon qo'ymoqchi.", q: "Bo'sh joyga qaysi qiymat yoziladi?", opts: ['block', 'none', 'inline', 'hidden'],
      ok: "Mana, shunday! inline bo'lsa, div teglari matndagi so'zlardek yonma-yon turadi.", hint: "Qutilar so'zlardek yonma-yon turibdi. Bunday elementlarni nima deb atagan edik?", alt: "Div qoidasi va yonma-yon turgan qutilar" },
    ru: { ctx: 'Коди хочет поставить два div рядом, как слова.', q: 'Какое значение на пустом месте?', opts: ['block', 'none', 'inline', 'hidden'],
      ok: 'Вот так! С inline теги div стоят рядом, как слова в тексте.', hint: 'Коробки стоят рядом, как слова. Как мы называли такие элементы?', alt: 'Правило div и коробки рядом' },
    en: { ctx: 'Kodi wants to put two divs side by side, like words.', q: 'Which value is in the empty spot?', opts: ['block', 'none', 'inline', 'hidden'],
      ok: 'There you go! With inline, the div tags sit side by side like words in text.', hint: 'The boxes sit side by side like words. What did we call such elements?', alt: 'A div rule and boxes side by side' } }
];
