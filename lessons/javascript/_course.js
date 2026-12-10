// Курс «JavaScript» — план уроков (заказчик, 26.11.2026: «это темы JS», затем таблица тем для 11–14 лет «без localStorage
// и с новыми темами»: 25 уроков и финальный проект).
// Место в дорожной карте заказчика (17.11.2026): HTML → CSS → ИИ → Bootstrap → Tilda → Blockly → JavaScript → Git/GitHub → React.
//
// Деление на темы (заказчик, 02.12.2026: «17 слайдов много» — как в HTML, CSS и Bootstrap): 43 темы по 8–10 экранов.
// Урок с двумя идеями — две части (parts): файлы lessons/javascript/<NN>q1-<slug>.jsx и <NN>q2-<slug>.jsx;
// урок с одной идеей — один короткий урок <NN>-<slug>.jsx; финальный проект не делится.
// Сквозной номер темы (1–43) считает каталог сам (seq). Прежние уроки 16 «События — действия пользователя» и 17 «Работа
// с input» сведены в урок 16 «Ввод и выбор» (части: .value и input | change), номера следующих уроков сдвинуты на один.
// Готовые уроки 1–5 (по 17–18 экранов) разрезаны сборщиком частей: node tools/qism/build.mjs <NN>|all javascript.
// Практики — по темам (09.12.2026, план docs/plan-praktik-js.md): каркас tools/jsp, файлы <NN>p<K>-<slug>.jsx,
// practiceParts в строке урока; готовы темы 1–42 (уроки 1–24; финальному 25 практики нет). Тесты (10.12.2026) — 5 на тему, как в HTML/CSS: tools/webtest/javascript/tNN.jsx, сборка node tools/webtest/build.mjs javascript, проверка запуском node tools/webtest/jscheck.mjs.

export default {
  title: 'JavaScript',
  subtitle: 'Сайт оживает',
  short: 'JS',
  color: '#E5B800',
  order: 7,
  practice: true,   // практика к каждой теме (tools/jsp); у готовых — practiceParts
  tests: true,      // 10.12.2026: 5 тестов к каждой теме (tools/webtest/javascript/tNN.jsx); у уроков с частями — testParts
  lessons: [
    { n: 1, slug: 'chto-takoe-js', title: 'Что такое JavaScript', topics: ['зачем нужен JS', 'подключить JS к сайту', 'console.log()'], practiceParts: [{ k: 1, title: 'Оживляем сайт Коди' }, { k: 2, title: 'Что говорит консоль?' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Что такое JavaScript: подключаем к сайту', topics: ['зачем нужен JS', 'script и src'] },
        { k: 2, title: 'console.log и ошибки в консоли', topics: ['console.log()', 'ошибки консоли', 'порядок строк'] },
      ] },
    { n: 2, slug: 'peremennye', title: 'Переменные', topics: ['let', 'const', 'хранение данных', 'изменение значений'], practiceParts: [{ k: 1, title: 'Счёт Kodi Run' }, { k: 2, title: 'Запертая коробка' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Переменные: let', topics: ['let', 'хранение данных', 'изменение значений'] },
        { k: 2, title: 'Константы: const', topics: ['const', 'ошибки переменных'] },
      ] },
    { n: 3, slug: 'tipy-dannyh', title: 'Типы данных', topics: ['string', 'number', 'boolean'], practiceParts: [{ k: 1, title: 'Сохранение игры' }, { k: 2, title: 'Счёт в магазине' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Типы данных: string, number, boolean', topics: ['string', 'number', 'boolean', 'typeof'] },
        { k: 2, title: 'Плюс складывает или склеивает: "10" + 5', topics: ['сложение чисел', 'склейка текста'] },
      ] },
    { n: 4, slug: 'operatory', title: 'Операторы', topics: ['+ - * /', '> <', '==='], practiceParts: [{ k: 1, title: 'Расчёт покупки' }, { k: 2, title: 'Хватит ли монет?' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Арифметика и порядок действий', topics: ['+ - * /', 'порядок действий', 'скобки'] },
        { k: 2, title: 'Сравнения: >, <, ===', topics: ['> <', '===', '= и ==='] },
      ] },
    { n: 5, slug: 'usloviya-1', title: 'Условия — 1 часть', topics: ['if', 'else'], practiceParts: [{ k: 1, title: 'Таинственные двери' }, { k: 2, title: 'Открыто или закрыто' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Условие if', topics: ['if', 'блок в фигурных скобках'] },
        { k: 2, title: 'if и else: одна ветка из двух', topics: ['else', 'одна ветка из двух'] },
      ] },
    { n: 6, slug: 'usloviya-2', title: 'Условия — 2 часть', topics: ['else if', '&&', '||'], practiceParts: [{ k: 1, title: 'Медали' }, { k: 2, title: 'Комната босса' }],
      testParts: true,
      parts: [
        { k: 1, title: 'else if: много веток', topics: ['else if'] },
        { k: 2, title: 'И и ИЛИ: && и ||', topics: ['&&', '||'] },
      ] },
    { n: 7, slug: 'funkcii-1', title: 'Функции: создание и вызов', topics: ['что такое функция', 'зачем она нужна', 'создание и вызов'], practiceTitle: 'Кнопка прыжка' },
    { n: 8, slug: 'funkcii-2', title: 'Функции — 2 часть', topics: ['параметры', 'return'], practiceParts: [{ k: 1, title: 'Подарки' }, { k: 2, title: 'Счёт в лавке' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Параметры функции', topics: ['параметры'] },
        { k: 2, title: 'return: функция отдаёт ответ', topics: ['return'] },
      ] },
    { n: 9, slug: 'massivy', title: 'Массивы — основы', topics: ['несколько значений', 'индексы', 'length', 'получение элемента'], practiceParts: [{ k: 1, title: 'Сумка Коди' }, { k: 2, title: 'Последняя вещь' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Массивы и индексы', topics: ['несколько значений', 'индексы', 'получение элемента'] },
        { k: 2, title: 'length и последний элемент', topics: ['length', 'последний элемент'] },
      ] },
    { n: 10, slug: 'izmenenie-massivov', title: 'Изменение массивов: push и pop', topics: ['push()', 'pop()'], practiceTitle: 'Сумка растёт и худеет' },
    { n: 11, slug: 'cikly', title: 'Циклы', topics: ['for', 'повторение действий', 'перебор массива'], practiceParts: [{ k: 1, title: 'Прыжки' }, { k: 2, title: 'Список вещей' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Цикл for', topics: ['for', 'повторение действий'] },
        { k: 2, title: 'Перебор массива циклом', topics: ['перебор массива'] },
      ] },
    { n: 12, slug: 'obekty', title: 'Объекты', topics: ['связанные данные', 'свойства: имя, цена, уровень, изображение'], practiceParts: [{ k: 1, title: 'Герой Коди' }, { k: 2, title: 'Команда Коди' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Объекты: свойства через точку', topics: ['связанные данные', 'свойства', 'изменение свойства'] },
        { k: 2, title: 'Массив объектов', topics: ['массив объектов', 'перебор циклом'] },
      ] },
    { n: 13, slug: 'dom-1', title: 'DOM — находим элементы', topics: ['связь JS с HTML', 'querySelector()', 'querySelectorAll()'], practiceParts: [{ k: 1, title: 'Меню игры' }, { k: 2, title: 'Список уровней' }],
      testParts: true,
      parts: [
        { k: 1, title: 'DOM: querySelector', topics: ['связь JS с HTML', 'querySelector()'] },
        { k: 2, title: 'DOM: querySelectorAll', topics: ['querySelectorAll()'] },
      ] },
    { n: 14, slug: 'dom-2', title: 'DOM — изменяем страницу', topics: ['текст', 'CSS-классы', 'внешний вид элементов'], practiceParts: [{ k: 1, title: 'Табло лавки' }, { k: 2, title: 'Кнопка загорается' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Меняем текст на странице', topics: ['текст'] },
        { k: 2, title: 'Меняем классы и вид', topics: ['CSS-классы', 'внешний вид элементов'] },
      ] },
    { n: 15, slug: 'sobytiya-1', title: 'Клик: addEventListener', topics: ['click', 'addEventListener()'], practiceTitle: 'Кнопка «Начать»' },
    { n: 16, slug: 'vvod-i-vybor', title: 'Ввод и выбор', topics: ['.value', 'input', 'change', 'данные пользователя'], practiceParts: [{ k: 1, title: 'Поле имени' }, { k: 2, title: 'Настройки игры' }],   // прежние уроки 16 и 17 (02.12.2026)
      testParts: true,
      parts: [
        { k: 1, title: 'Ввод: .value и событие input', topics: ['.value', 'input', 'данные пользователя'] },
        { k: 2, title: 'Выбор: событие change', topics: ['change', 'реакция на выбор'] },
      ] },
    { n: 17, slug: 'formy', title: 'Формы', topics: ['данные формы', 'submit', 'простая проверка'], practiceParts: [{ k: 1, title: 'Анкета турнира' }, { k: 2, title: 'Сторож анкеты' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Формы: submit', topics: ['данные формы', 'submit'] },
        { k: 2, title: 'Простая проверка формы', topics: ['простая проверка'] },
      ] },
    { n: 18, slug: 'sozdanie-elementov', title: 'Создание и удаление элементов', topics: ['createElement()', 'append()', 'remove()'], practiceParts: [{ k: 1, title: 'Чат Коди' }, { k: 2, title: 'Чистим список' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Создаём элементы: createElement и append', topics: ['createElement()', 'append()'] },
        { k: 2, title: 'Удаляем элементы: remove', topics: ['remove()'] },
      ] },
    { n: 19, slug: 'foreach', title: 'forEach', topics: ['одно действие для каждого элемента массива'], practiceTitle: 'Привет каждому' },
    { n: 20, slug: 'poisk-i-filtraciya', title: 'Поиск и фильтрация данных', topics: ['find()', 'filter()'], practiceParts: [{ k: 1, title: 'Поиск в лавке' }, { k: 2, title: 'Список богачей' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Поиск: find', topics: ['find()'] },
        { k: 2, title: 'Фильтрация: filter', topics: ['filter()'] },
      ] },
    { n: 21, slug: 'preobrazovanie-massiva', title: 'Преобразование массива: map', topics: ['map()', 'новые данные из массива'], practiceTitle: 'Новый массив' },
    { n: 22, slug: 'shablonnye-stroki', title: 'Шаблонные строки', topics: ['${}', 'текст с переменными', 'данные объектов в строке'], practiceTitle: 'Карточка героя' },
    { n: 23, slug: 'sluchajnye-znacheniya', title: 'Случайные значения', topics: ['Math.random()', 'Math.floor()', 'случайные числа, цвета, персонажи', 'мини-игры'], practiceParts: [{ k: 1, title: 'Волшебный кубик' }, { k: 2, title: 'Кто начинает?' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Случайные числа: Math.random и Math.floor', topics: ['Math.random()', 'Math.floor()'] },
        { k: 2, title: 'Мини-игры со случайностью', topics: ['случайные цвета и персонажи', 'мини-игры'] },
      ] },
    { n: 24, slug: 'tajmery', title: 'Таймеры', topics: ['setTimeout()', 'setInterval()', 'обратный отсчёт'], practiceParts: [{ k: 1, title: 'Тайный сундук' }, { k: 2, title: 'Старт ракеты' }],
      testParts: true,
      parts: [
        { k: 1, title: 'Таймер setTimeout', topics: ['setTimeout()'] },
        { k: 2, title: 'setInterval и обратный отсчёт', topics: ['setInterval()', 'обратный отсчёт'] },
      ] },
    { n: 25, slug: 'final-proekt', title: 'Финальный проект', topics: ['переменные, условия, функции, массивы, DOM, события в одном интерактивном проекте'], final: true },
  ],
};
