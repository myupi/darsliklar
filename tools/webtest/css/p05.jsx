// =============================================================================
// ТЕСТЫ К УРОКУ 5 «Цвет текста: названия и hex» (часть 1 урока CSS 3 «Цвета», 29.11.2026) — 5 вопросов.
// Тема части: color названием (red, blue, light…, dark…), точный цвет — hex-код из палитры (# и шесть знаков, цифры и A–F),
// сломанный hex (нет «#», пять знаков), большие и маленькие буквы в hex значат одно и то же. rgb и опечатки в названиях — часть 2.
// Вопросы 1 (darkblue) и 3 (какая строка с hex работает) — прежние из l03.jsx (№1 и №2), 2, 4 и 5 — новые.
// Верные ответы: B, D, C, A, B. Апостроф — только ASCII «'»; английские слова при аффиксах — «h1 sarlavhasi», «hex kod».
// =============================================================================
const SLUG = 'cveta';
// Короткая страница: style и теги — CSS в вопросах показан так же, как в уроках: внутри <style> (отдельного style.css ученик не видел).
const c3Mini = (css, body) => `<style>\n${css.split('\n').map((l) => '  ' + l).join('\n')}\n</style>\n${body}`;
const QS = [
  { id: 'css-03q1t1', target: 'css-03q1', ptype: 'CSS', tag: 'nom', correct: 1, mono: true,
    vis: () => <WqVis code={c3Mini('h1 {\n  color: ___;\n}', '')} mark={[3]} />,
    uz: { ctx: "Sarlavha oddiy ko'kdan to'qroq bo'lishi kerak.", q: "Bo'sh joyga qaysi rang nomi yoziladi?", opts: ['lightblue', 'darkblue', 'blue-dark', 'blue'],
      ok: "To'ppa-to'g'ri! dark so'zi rangni to'qroq qiladi, light esa ochroq. Ikkalasi ham nom oldidan, chiziqchasiz yoziladi.", hint: "Ochroq rang uchun light qo'shiladi. To'qroq uchun qaysi so'z qo'shiladi va u qayerda turadi?", alt: "Rangi bo'sh qolgan h1 qoidasi" },
    ru: { ctx: 'Заголовок должен быть темнее обычного синего.', q: 'Какое название цвета пишется на пустое место?', opts: ['lightblue', 'darkblue', 'blue-dark', 'blue'],
      ok: 'Верно! Слово dark делает цвет темнее, а light — светлее. Оба пишутся перед названием, без дефиса.', hint: 'Для светлого добавляют light. А какое слово для тёмного и где оно стоит?', alt: 'Правило h1 с пустым цветом' },
    en: { ctx: 'The heading should be darker than plain blue.', q: 'Which color name goes in the empty spot?', opts: ['lightblue', 'darkblue', 'blue-dark', 'blue'],
      ok: 'Right! The word dark makes a color darker, light makes it lighter. Both go before the name, with no dash.', hint: 'For lighter you add light. Which word is for darker, and where does it go?', alt: 'An h1 rule with an empty color' } },
  { id: 'css-03q1t2', target: 'css-03q1', ptype: 'CSS', tag: 'hex-kerak', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis code={c3Mini('h1 { color: orange; }', '')} mark={[2]}
      html={`<div class="top"><div class="logo"></div><h1>${T('Kodi klubi', 'Клуб Коди', 'Kodi club')}</h1></div>`}
      css={`.top{display:flex;align-items:center;gap:12px}.logo{flex:none;width:44px;height:44px;border-radius:10px;background:#FA4F28}h1{margin:0;color:orange}`} />; },
    uz: { ctx: "Logotipning rangi #FA4F28, sarlavhaniki esa orange.", q: "Sarlavha logotip bilan aynan bir xil bo'lishi uchun nima qilamiz?",
      opts: ["Yaqinroq nom topamiz, masalan, tomato", "orange oldiga dark so'zini qo'shamiz", "ORANGE deb katta harflarda yozamiz", "Palitradan logotipning hex kodini olamiz"],
      ok: "Topdingiz! Nomlar rangga faqat yaqinlashadi, aniq rang esa kodda turadi: logotipniki #FA4F28.", hint: "Palitradagi kvadratchalar ostida nima yozib qo'yilgan edi? Esingizdami?", alt: "Logotip va orange rangli sarlavha yonma-yon" },
    ru: { ctx: 'Логотип — #FA4F28, заголовок — orange.', q: 'Как сделать заголовок точно такого же цвета, как логотип?',
      opts: ['Найти ближе название: tomato', 'Добавить к orange слово dark', 'Написать большими буквами ORANGE', 'Взять hex-код логотипа из палитры'],
      ok: 'Точно! Названия лишь приближаются к цвету, а точный цвет записан кодом: у логотипа это #FA4F28.', hint: 'Вспомни палитру: что подписано под каждым квадратиком?', alt: 'Логотип и заголовок цвета orange рядом' },
    en: { ctx: 'The logo is #FA4F28, the heading is orange.', q: 'What do we do to make the heading exactly the logo’s color?',
      opts: ['Find a closer name, such as tomato', 'Add dark in front: darkorange', 'Write it in capitals: ORANGE', 'Take the logo’s hex from the palette'],
      ok: 'Exactly! Names only come close to a color, but an exact color is written as a code: the logo’s is #FA4F28.', hint: 'Remember the palette: what is written under each square?', alt: 'A logo and an orange heading side by side' } },
  { id: 'css-03q1t3', target: 'css-03q1', ptype: 'CSS', tag: 'hex', correct: 2,
    vis: () => <WqVis code={`h1 { color: FA4F28; }\nh2 { color: #FA4F2; }\nh3 { color: #FA4F28; }\np { color: #FA-4F-28; }`} file="style.css" />,
    uz: { ctx: "Palitradan logotip rangini to'rt xil qilib ko'chirishibdi.", q: "Qaysi qatordagi rang ishlaydi?", opts: ['1-qatordagi', '2-qatordagi', '3-qatordagi', '4-qatordagi'],
      ok: "Qoyil! hex kod panjara belgisidan boshlanadi, undan keyin oltita belgi keladi, o'rtasida esa chiziqcha bo'lmaydi.", hint: "Har bir qatorni sanab chiqing: boshida panjara belgisi bormi? Belgilar nechta? Ortiqcha belgi yo'qmi?", alt: "To'rt xil yozilgan hex kod" },
    ru: { ctx: 'Цвет логотипа из палитры переписали четырьмя способами.', q: 'В какой строке цвет работает?', opts: ['В строке 1', 'В строке 2', 'В строке 3', 'В строке 4'],
      ok: 'Здорово! Hex-код — это решётка и шесть знаков, без дефисов между ними.', hint: 'Проверь каждую строку: есть ли в начале решётка? Сколько знаков? Нет ли лишнего?', alt: 'Hex-код, записанный четырьмя способами' },
    en: { ctx: 'The logo color from the palette was copied four ways.', q: 'On which line does the color work?', opts: ['Line 1', 'Line 2', 'Line 3', 'Line 4'],
      ok: 'Nice work! A hex code is a hash sign and six symbols, with no dashes in between.', hint: 'Check each line: is there a hash sign at the start? How many symbols? Anything extra?', alt: 'A hex code written four ways' } },
  { id: 'css-03q1t4', target: 'css-03q1', ptype: 'CSS', tag: 'hex-belgilar', correct: 0,
    vis: () => <WqVis code={c3Mini('h1 { color: #8E44AD; }\nh2 { color: #2ECC71; }\np { color: #FA4F28; }', '')} />,
    uz: { ctx: "Palitradan uchta rangning kodini ko'chirib oldik.", q: "hex kodda qanday belgilar bo'ladi?",
      opts: ["Raqamlar va A dan F gacha harflar", "Raqamlar va A dan Z gacha harflar", "Faqat 0 dan 9 gacha bo'lgan raqamlar", "Faqat A dan F gacha bo'lgan harflar"],
      ok: "Juda zo'r! hex kodda raqamlar ham, A dan F gacha harflar ham uchraydi, boshqa belgilar bo'lmaydi.", hint: "Uchala koddagi belgilarni birma-bir qarab chiqing: ularda qanday harflar uchrayapti?", alt: "Uchta hex kodli qoida" },
    ru: { ctx: 'Мы переписали из палитры коды трёх цветов.', q: 'Какие знаки бывают в hex-коде?',
      opts: ['Цифры и буквы от A до F', 'Цифры и буквы от A до Z', 'Только цифры, и только от 0 до 9', 'Только буквы, и только от A до F'],
      ok: 'Отлично! В hex-коде бывают цифры и буквы от A до F, других знаков в нём нет.', hint: 'Просмотри знаки во всех трёх кодах по одному: какие буквы в них встречаются?', alt: 'Три правила с hex-кодами' },
    en: { ctx: 'We copied the codes of three colors from the palette.', q: 'Which symbols can a hex code contain?',
      opts: ['Digits and letters from A to F', 'Digits and letters from A to Z', 'Only digits, and only from 0 to 9', 'Only letters, and only from A to F'],
      ok: 'Great! A hex code has digits and letters from A to F, and no other symbols.', hint: 'Go through the symbols of all three codes one by one: which letters show up?', alt: 'Three rules with hex codes' } },
  { id: 'css-03q1t5', target: 'css-03q1', ptype: 'CSS', tag: 'hex-harf', correct: 1,
    vis: () => <WqVis code={c3Mini('h1 { color: #FA4F28; }\nh2 { color: #fa4f28; }', '')} mark={[2, 3]} />,
    uz: { ctx: "Bitta kod: h1 tegida katta harflar, h2 tegida kichik harflar bor.", q: "h1 va h2 qanday rangda bo'ladi?",
      opts: ["h2 xiraroq chiqadi: harflari kichik", "Ikkalasi ham bir xil rangda chiqadi", "h2 qora qoladi: kichik harf tanilmaydi", "h1 yorqinroq chiqadi: harflari katta"],
      ok: "Xuddi shunday! hex kodda harflar katta bo'ladimi, kichikmi, brauzer uchun farqi yo'q: rang bir xil chiqadi.", hint: "Ikkala koddagi belgilarni birma-bir solishtiring. Ular bir-biridan nimasi bilan farq qiladi?", alt: "Katta va kichik harfli ikkita hex kod" },
    ru: { ctx: 'Один код: в h1 большие буквы, в h2 — маленькие.', q: 'Какого цвета будут h1 и h2?',
      opts: ['h2 будет бледнее: буквы маленькие', 'Оба получатся ровно одного цвета', 'h2 останется чёрным: не читается', 'h1 будет ярче: буквы большие'],
      ok: 'Именно! В hex-коде большие и маленькие буквы значат одно и то же, цвет получится одинаковым.', hint: 'Сравни два кода знак за знаком. Чем именно они отличаются?', alt: 'Два hex-кода с большими и маленькими буквами' },
    en: { ctx: 'One code: capitals in h1, small letters in h2.', q: 'What colors will h1 and h2 be?',
      opts: ['h2 will be paler: letters are small', 'Both will be exactly the same color', 'h2 stays black: small letters fail', 'h1 will be brighter: capital letters'],
      ok: 'Spot on! In a hex code, capital and small letters mean the same thing, so the color comes out identical.', hint: 'Compare the two codes symbol by symbol. What exactly is different?', alt: 'Two hex codes, one in capitals and one in small letters' } }
];
