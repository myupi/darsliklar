// Курс «React» — план уроков (заказчик, 14.12.2026: список из 27 тем и «это реакт»).
// Место в дорожной карте заказчика (17.11.2026): HTML → CSS → ИИ → Bootstrap → Tilda → Blockly → JavaScript → Git/GitHub → React.
// Файл урока: lessons/react/<NN>-<slug>.jsx, где NN — номер урока (01, 02 …). Как только файл появится, урок «готов» в каталоге.
// Темы — по списку заказчика (+ уроки 18 и 28, см. ниже), по уроку на тему (тема — 8–10 экранов, как в JS и Git).
// Урок 1 — двумя частями (файлы 01q1-…, 01q2-…; сквозные номера тем 1–30 считает каталог): что такое React | первый проект.
//
// Опора на прошлые курсы: JSX — HTML-теги и class → className; CSS в React — CSS 1–16; события и useState — JS 27–31
// (addEventListener, .value, submit, preventDefault); map — JS 37, filter — JS 36, шаблонные строки — JS 38; import/export,
// npm и node_modules — новое (.gitignore с node_modules перенесён сюда из курса Git); сайт в интернет — Vercel из Git 14.
//
// Решения заказчика 14.12.2026 по разбору списка:
//  - проект React создаётся в уроке 1 (Node.js, npm create vite — шаблон React на JavaScript, npm run dev, localhost:5173);
//    в уроке 8 — только установка библиотек (npm install, package.json, node_modules);
//  - Styled Components остаётся (хоть библиотека с 2025 года только поддерживается);
//  - добавлена тема «данные от ребёнка к родителю» (функция в props, состояние у родителя) — урок 18, после Input и useState:
//    на ней держатся формы, поиск и финальный проект; темы после неё сдвинулись на один, всего 28 уроков;
//  - i18n — библиотекой react-i18next;
//  - запросы к серверу — только Axios, fetch не проходим;
//  - среда в уроках — как в Git: симулятор VS Code, терминала с npm, браузера с localhost:5173 и учебного сервера API;
//    страница при этом — настоящий React.
// Ещё решения 14.12.2026 (не забыть, когда дойдём до урока):
//  - урок 1: в npm create vite выбрать React и JavaScript (не TypeScript) — показать «как на видео»;
//  - уроки 21–22: ставим новое имя react-router (npm install react-router, import из "react-router"); react-router-dom —
//    старое имя одной фразой, как имена версии 5 в Bootstrap; название уроков — как в списке заказчика;
//  - урок 24: при npm run dev console.log внутри useEffect пишет дважды (StrictMode) — объяснить одной фразой, что код не сломан;
//  - уроки 25–27: дома и в задачах — настоящий JSONPlaceholder (jsonplaceholder.typicode.com), в уроке — его копия в симуляторе;
//  - урок 28 «Сайт в интернете» — отдельный урок, не часть финала (заказчик, 14.12.2026: финал не делится, иначе он не
//    финальный): сайт в интернет — .gitignore с node_modules, push на GitHub, Vercel (как Git, урок 14); файл vercel.json
//    с переадресацией на index.html дать готовым — без него /about при обновлении на Vercel даёт 404;
//  - перед уроками методист и редактор узбекского пишут общее решение по каждой теме (как в Git) — позже, не сейчас.
// Тесты (19.12.2026): 5 к каждой теме 1–29 (tools/webtest/react/tNN.jsx, проверка — tools/webtest/reactcheck.mjs); финалу — нет.
// Практики (21.12.2026): к каждой теме 1–29, 6 слайдов (крючок, 4 задания, вывод) — tools/rxp/pNN.jsx, проверка запуском
// node tools/rxp/check.mjs NN, сборка node tools/rxp/build.mjs NN|all. Не решено: задания компилятора.

export default {
  title: 'React',
  subtitle: 'Сайт из компонентов',
  short: 'React',
  color: '#149ECA',
  order: 9,
  tests: true,      // 19.12.2026: 5 тестов к каждой теме; у урока 1 с частями — testParts
  practice: true,   // 21.12.2026: практика к каждой теме 1–29 (tools/rxp); у урока 1 — practiceParts, финалу — нет
  lessons: [
    { n: 1, slug: 'chto-takoe-react', title: 'Что такое React', topics: ['зачем React', 'компоненты вместо одной страницы', 'Node.js', 'npm create vite: React и JavaScript', 'npm run dev'],
      parts: [
        { k: 1, title: 'Что такое React', topics: ['зачем React', 'сайт из компонентов вместо одной страницы', 'готовый проект React'] },
        { k: 2, title: 'Первый проект React', topics: ['Node.js', 'npm create vite: React и JavaScript', 'npm run dev', 'папки проекта: src, App.jsx, main.jsx', 'первая правка'] },
      ],
      practiceParts: [{ k: 1, title: 'Карточки Kodi Run' }, { k: 2, title: 'Первый проект' }],
      testParts: true },
    { n: 2, slug: 'jsx', title: 'JSX', topics: ['HTML внутри JavaScript', 'className', 'закрытые теги', 'один родитель'], practiceTitle: 'Страница Kodi Run' },
    { n: 3, slug: 'dannye-v-jsx', title: 'Данные в JSX', topics: ['фигурные скобки', 'переменные и выражения в JSX', 'атрибуты из данных'], practiceTitle: 'Данные героя' },
    { n: 4, slug: 'komponenty', title: 'Компоненты', topics: ['функция-компонент', 'имя с большой буквы', 'компонент внутри компонента'], practiceTitle: 'Мастерская компонентов' },
    { n: 5, slug: 'import-export', title: 'Import и export', topics: ['компонент в своём файле', 'export default', 'import'], practiceTitle: 'Папка с файлами' },
    { n: 6, slug: 'props-osnovy', title: 'Props: основы', topics: ['props', 'передать данные компоненту', 'прочитать props'], practiceTitle: 'Почта props' },
    { n: 7, slug: 'props-povtornoe-ispolzovanie', title: 'Props и повторное использование', topics: ['один компонент — много карточек', 'разные props', 'children'], practiceTitle: 'Рамки' },
    { n: 8, slug: 'react-icons-npm', title: 'React Icons и npm', topics: ['npm install', 'package.json', 'node_modules', 'иконки из react-icons'], practiceTitle: 'Лавка иконок' },
    { n: 9, slug: 'css-v-react', title: 'CSS в React', topics: ['import файла CSS', 'className', 'style как объект'], practiceTitle: 'Наряд лавки' },
    { n: 10, slug: 'styled-components', title: 'Styled Components', topics: ['стили внутри компонента', 'styled.button', '&:hover', 'styled(Komponent)'], practiceTitle: 'Мастерская стилей' },
    { n: 11, slug: 'sobytiya', title: 'События', topics: ['onClick', 'функция-обработчик', 'без скобок при передаче'], practiceTitle: 'Живые кнопки' },
    { n: 12, slug: 'usestate-1', title: 'useState — часть 1', topics: ['состояние', 'useState', 'set-функция', 'перерисовка'], practiceTitle: 'Счёт монет' },
    { n: 13, slug: 'usestate-2', title: 'useState — часть 2', topics: ['несколько состояний', 'текст и true/false в состоянии', 'новое значение из старого'], practiceTitle: 'Профиль героя' },
    { n: 14, slug: 'uslovnyj-rendering', title: 'Условный рендеринг', topics: ['if в компоненте', 'тернарный оператор', '&&'], practiceTitle: 'Страница с условиями' },
    { n: 15, slug: 'massivy-i-map', title: 'Массивы и map()', topics: ['список из массива', 'map в JSX', 'key'], practiceTitle: 'Список сумки' },
    { n: 16, slug: 'komponenty-props-map', title: 'Компоненты, props и map', topics: ['map с компонентом', 'props из объекта', 'карточки из данных', 'стиль от props в styled'], practiceTitle: 'Команда героев' },
    { n: 17, slug: 'input-i-usestate', title: 'Input и useState', topics: ['value и onChange', 'управляемое поле', 'текст на экране сразу'], practiceTitle: 'Поле имени' },
    { n: 18, slug: 'dannye-ot-rebyonka', title: 'Данные от ребёнка к родителю', topics: ['функция в props', 'ребёнок вызывает функцию родителя', 'состояние у родителя'], practiceTitle: 'Общий кошелёк' },
    { n: 19, slug: 'formy', title: 'Формы в React', topics: ['onSubmit', 'preventDefault', 'данные формы в состоянии', 'добавить в список'], practiceTitle: 'Добавить в сумку' },
    { n: 20, slug: 'poisk-i-filtraciya', title: 'Поиск и фильтрация', topics: ['поле поиска', 'filter по тексту', 'ничего не найдено'], practiceTitle: 'Поиск героя' },
    { n: 21, slug: 'router-1', title: 'React Router — часть 1', topics: ['npm install react-router', 'страницы сайта', 'BrowserRouter', 'Routes и Route', 'Link'], practiceTitle: 'Страницы сайта' },
    { n: 22, slug: 'router-2', title: 'React Router — часть 2', topics: ['параметр в адресе', 'useParams', 'страница 404', 'NavLink'], practiceTitle: 'Страницы героев' },
    { n: 23, slug: 'i18n', title: 'Сайт на нескольких языках', topics: ['react-i18next', 'словари языков', 'useTranslation и t()', 'переключатель языка'], practiceTitle: 'Сайт на трёх языках' },
    { n: 24, slug: 'useeffect', title: 'useEffect: основы', topics: ['действие после показа', 'массив зависимостей', 'один раз при открытии', 'почему console.log дважды'], practiceTitle: 'Эффекты' },
    { n: 25, slug: 'chto-takoe-api', title: 'Что такое API', topics: ['сервер и запрос', 'адрес API', 'JSON', 'JSONPlaceholder'], practiceTitle: 'Разговор с сервером' },
    { n: 26, slug: 'axios', title: 'Axios', topics: ['npm install axios', 'axios.get', 'данные с сервера в состоянии', 'список из ответа'], practiceTitle: 'Книга гостей' },
    { n: 27, slug: 'zagruzka-i-oshibki', title: 'Загрузка и ошибки', topics: ['состояние загрузки', 'ошибка запроса', 'что видит пользователь'], practiceTitle: 'Три состояния' },
    { n: 28, slug: 'sajt-v-internete', title: 'Сайт в интернете: GitHub и Vercel', topics: ['.gitignore и node_modules', 'push на GitHub', 'Vercel', 'vercel.json и страницы Router'], practiceTitle: 'Сайт выходит в интернет' },
    { n: 29, slug: 'final-proekt', title: 'Финальный проект', topics: ['свой сайт на React', 'всё изученное вместе', 'свой сайт в интернете'], final: true },
  ],
};
