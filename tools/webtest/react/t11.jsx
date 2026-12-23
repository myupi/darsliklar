// ТЕСТЫ К ТЕМЕ 11 «Styled Components» (урок 10 курса React, 19.12.2026) — 5 вопросов.
// Тема: const Title = styled.h2`…` — компонент со своим стилем (на странице тег h2); без import styled — белый экран;
// в шаблоне пишут обычный CSS (background-color, а не backgroundColor); & — сам компонент (&:hover); styled(ShopButton)
// берёт стиль базы и добавляет свой. Верные ответы: B, C, D, A, C. Проверка — движок курса (reactcheck.mjs 11).
const SLUG = 'styled-components';
const IMP = 'import styled from "styled-components";';
const APP = (top, defs, tags) => top + '\n\n' + defs + '\n\nfunction App() {\n  return (\n' + (tags.length > 1 ? '    <div>\n' + tags.map((t) => '      ' + t).join('\n') + '\n    </div>' : '    ' + tags[0]) + '\n  );\n}\n\nexport default App;';
const TITLE = 'const Title = styled.h2`\n  color: green;\n`;';
const BTN = (prop) => 'const ShopButton = styled.button`\n  ' + prop + ': gold;\n  &:hover {\n    transform: scale(1.1);\n  }\n`;';
const PK = ['styled-components'];
const QS = [
  { id: 'react-10t1', target: 'react-10', ptype: 'React', tag: 'tag', correct: 1, mono: true, pkgs: PK,
    code: APP(IMP, TITLE, ['<Title>Kodi Run</Title>']), hl: ['styled.h2'], page: 'real',
    chk: { mode: 'map', map: ['n:h1=1', 'n:h2=1', 'n:div=1', 'n:p=1'] },
    opts: ['h1', 'h2', 'div', 'p'],
    uz: { ctx: "Kodi yashil sarlavha uchun Title komponentini yasadi.", q: "<Title> sahifada qaysi HTML tegi bo'lib chiqadi?",
      ok: "To'g'ri! styled'dan keyingi nuqta teg nomini beradi: styled.h2 sahifada h2 bo'ladi, faqat o'z stili bilan.", hint: "styled'dan keyin nuqta va qaysi so'z yozilgan? Shu so'z teg nomi.", alt: "styled bilan yasalgan Title" },
    ru: { ctx: 'Коди сделал компонент Title для зелёного заголовка.', q: 'Каким тегом HTML станет <Title> на странице?',
      ok: 'Верно! Слово после точки у styled — имя тега: styled.h2 на странице будет h2, только со своим стилем.', hint: 'Какое слово стоит после styled и точки? Это и есть имя тега.', alt: 'Title, сделанный через styled' },
    en: { ctx: 'Kodi made a Title component for a green heading.', q: 'Which HTML tag does <Title> become on the page?',
      ok: 'Right! The word after styled and the dot names the tag: styled.h2 becomes an h2 on the page, just with its own style.', hint: 'Which word comes after styled and the dot? That word is the tag name.', alt: 'Title made with styled' } },
  { id: 'react-10t2', target: 'react-10', ptype: 'React', tag: 'import', correct: 2, mono: true, pkgs: PK,
    code: APP('___', TITLE, ['<Title>Kodi Run</Title>']), hl: ['___'], page: 'none',
    chk: { mode: 'fill', want: 'n:h2=1 & noerr' },
    opts: ['import styled from "styled";', 'import "styled-components";', 'import styled from "styled-components";', 'import { Title } from "styled-components";'],
    uz: { ctx: "Fayl tepasida styled'ni olib keladigan qator yo'q: sahifa oppoq.", q: "styled ishlashi uchun birinchi qatorga qaysi import yoziladi?",
      ok: "Ha! styled paketdan nomi bilan olinadi: import styled from \"styled-components\". Paket nomi to'liq yoziladi.", hint: "Paket qanday nomlangan? styled so'zi import va from orasida turishi kerakmi?", alt: "Birinchi qatori bo'sh fayl" },
    ru: { ctx: 'Сверху в файле нет строки, которая приносит styled: страница белая.', q: 'Какой import написать в первой строке, чтобы styled заработал?',
      ok: 'Да! styled берут из пакета по имени: import styled from "styled-components". Имя пакета пишется полностью.', hint: 'Как называется пакет? Должно ли слово styled стоять между import и from?', alt: 'Файл с пустой первой строкой' },
    en: { ctx: 'There is no line at the top that brings in styled: the page is white.', q: 'Which import goes on the first line so styled works?',
      ok: 'Yes! styled is taken from the package by name: import styled from "styled-components". The package name is written in full.', hint: 'What is the package called? Should the word styled stand between import and from?', alt: 'A file with an empty first line' } },
  { id: 'react-10t3', target: 'react-10', ptype: 'React', tag: 'ampersand', correct: 3, pkgs: PK,
    code: APP(IMP, BTN('background-color'), ['<ShopButton>Sotib olish</ShopButton>']), hl: ['&:hover'], page: 'real',
    chk: { mode: 'is', want: 'noerr & n:button=1' },
    uz: { ctx: "Sichqoncha tugma ustiga kelganda u kattalashadi.", q: "&:hover ichidagi & belgisi nimani bildiradi?",
      opts: ['Ota komponentni', 'Sahifadagi hamma tugmalarni', 'body tegini', "Shu komponentning o'zini"],
      ok: "Topdingiz! & bu shu komponentning o'zi, ya'ni ShopButton. &:hover esa «sichqoncha ShopButton ustida» degani.", hint: "Stil qaysi komponent ichida yozilgan? & o'sha narsaning o'rnida turadi.", alt: "&:hover yozilgan ShopButton" },
    ru: { ctx: 'Когда мышь наводится на кнопку, она увеличивается.', q: 'Что значит знак & в &:hover?',
      opts: ['Родительский компонент', 'Все кнопки на странице', 'Тег body', 'Сам этот компонент'],
      ok: 'Точно! & — это сам компонент, то есть ShopButton. А &:hover значит «мышь над ShopButton».', hint: 'Внутри какого компонента написан стиль? & стоит на его месте.', alt: 'ShopButton с &:hover' },
    en: { ctx: 'When the mouse moves onto the button, it grows.', q: 'What does the & sign in &:hover mean?',
      opts: ['The parent component', 'All buttons on the page', 'The body tag', 'This very component'],
      ok: 'Exactly! & is the component itself, that is, ShopButton. &:hover means “the mouse is over ShopButton”.', hint: 'Inside which component is the style written? & stands in its place.', alt: 'ShopButton with &:hover' } },
  { id: 'react-10t4', target: 'react-10', ptype: 'React', tag: 'css-names', correct: 0, mono: true, pkgs: PK,
    code: APP(IMP, BTN('___'), ['<ShopButton>Sotib olish</ShopButton>']), hl: ['___'], page: 'none',
    chk: { mode: 'fill', want: 's~background-color:gold' },
    opts: ['background-color', 'backgroundColor', 'background_color', 'BackgroundColor'],
    uz: { ctx: "Shablon ichidagi rang tugmaga tushmayapti.", q: "styled shabloni ichida fon rangi qaysi nom bilan yoziladi?",
      ok: 'Aynan! styled shablonida oddiy CSS: background-color, chiziqcha bilan. camelCase faqat style={{ }} ichida.', hint: "Shablon ichida CSS faylidagi kabi yozamizmi yoki style obyektidagi kabimi?", alt: "Rang xususiyati bo'sh ShopButton" },
    ru: { ctx: 'Цвет из шаблона не попадает на кнопку.', q: 'Каким именем пишут цвет фона внутри шаблона styled?',
      ok: 'Именно! В шаблоне styled — обычный CSS: background-color с дефисом. camelCase — только в style={{ }}.', hint: 'Внутри шаблона пишем как в CSS-файле или как в объекте style?', alt: 'ShopButton с пустым свойством цвета' },
    en: { ctx: 'The colour from the template doesn’t reach the button.', q: 'Which name is used for the background colour inside a styled template?',
      ok: 'That’s it! A styled template is plain CSS: background-color with a hyphen. camelCase is only for style={{ }}.', hint: 'Inside the template, do we write as in a CSS file or as in a style object?', alt: 'ShopButton with an empty colour property' } },
  { id: 'react-10t5', target: 'react-10', ptype: 'React', tag: 'extend', correct: 2, pkgs: PK,
    code: APP(IMP, BTN('background-color') + '\n\nconst BigButton = styled(ShopButton)`\n  font-size: 24px;\n`;', ['<ShopButton>Sotib olish</ShopButton>', '<BigButton>Boshlash</BigButton>']), hl: ['styled(ShopButton)'], page: 'real',
    chk: { mode: 'is', want: 'noerr & n:button=2 & s~background-color:gold & s~font-size:24px' },
    uz: { ctx: "BigButton ShopButton asosida yasalgan va faqat shrift o'lchamini qo'shadi.", q: "BigButton'ning fon rangi qanday bo'ladi?",
      opts: ["Rangsiz: o'zida rang yozilmagan", 'Yashil', "ShopButton'dagi kabi oltin", 'Oq ekran chiqadi'],
      ok: "Qoyil! styled(ShopButton) asosning hamma stilini oladi va o'zinikini qo'shadi: oltin fon va 24px shrift.", hint: "styled(ShopButton) ShopButton'dan nimani oladi? O'zi faqat nimani qo'shadi?", alt: "ShopButton asosidagi BigButton" },
    ru: { ctx: 'BigButton сделана на основе ShopButton и добавляет только размер шрифта.', q: 'Какого цвета будет фон у BigButton?',
      opts: ['Без цвета: в ней цвет не записан', 'Зелёный', 'Золотой, как у ShopButton', 'Будет белый экран'],
      ok: 'Здорово! styled(ShopButton) берёт весь стиль основы и добавляет свой: золотой фон и шрифт 24px.', hint: 'Что styled(ShopButton) берёт у ShopButton? Что добавляет сама?', alt: 'BigButton на основе ShopButton' },
    en: { ctx: 'BigButton is built on ShopButton and only adds a font size.', q: 'What background colour will BigButton have?',
      opts: ['None: no colour is written in it', 'Green', 'Gold, like ShopButton', 'A white screen shows'],
      ok: 'Great! styled(ShopButton) takes all the base style and adds its own: a gold background and a 24px font.', hint: 'What does styled(ShopButton) take from ShopButton? What does it add itself?', alt: 'BigButton built on ShopButton' } }
];
