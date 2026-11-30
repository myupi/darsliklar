// Курс «Bootstrap» — план уроков (заказчик, 19.11.2026: «теперь делаем следующий модуль bootstrap»; темы — его список).
// Модуль идёт после «ИИ» (дорожная карта заказчика 17.11.2026: HTML → CSS → ИИ → Bootstrap → …).
// Файл урока: lessons/bootstrap/<NN>-<slug>.jsx, где NN — номер урока (01, 02 …).
// Урок находится по номеру: как только файл появится, он станет «готов» в каталоге.
// Решения заказчика 19.11.2026: только Bootstrap 6 (источник — getbootstrap.com/docs/6.0; где имя поменялось, старое из
// версии 5 можно назвать одной фразой); подключение — ссылкой CDN с сайта, целиком (с integrity и crossorigin); главное умение —
// найти нужное на сайте Bootstrap, скопировать и настроить под себя. Состав — как в HTML и CSS (облик «Редактор»), но
// задания компилятора и тренажёр — позже, по слову заказчика.
// Практики (заказчик, 21.11.2026: «сегодня должны создать практики для бутстрапа… вот эти jsx») — каркас tools/bsp
// (поверх каркаса практик CSS), файлы lessons/bootstrap/NNp-<slug>.jsx, сборка node tools/bsp/build.mjs NN; финальному уроку 11 — нет.
// Тесты (заказчик, 20.11.2026: «делай тесты для уроков бутстрапа») — как у HTML и CSS: после урока «Тест 1/5…5/5»,
// файлы lessons/bootstrap/NNtK-<slug>.jsx, сборка node tools/webtest/build.mjs bootstrap; финальному уроку 11 — нет.

export default {
  title: 'Bootstrap',
  subtitle: 'Сайт из готовых классов',
  short: 'BS',
  color: '#7952B3',
  order: 4,
  practice: true,  // после урока — практика (<NN>p-<slug>.jsx), потом тесты
  tests: true,
  lessons: [
    { n: 1, slug: 'vvedenie', testParts: true, practiceParts: [{ k: 1, title: 'Объявления возвращаются: подключаем Bootstrap' }, { k: 2, title: 'Объявления возвращаются: своё объявление и поломки' }], parts: [{ k: 1, title: 'Что такое Bootstrap и как его подключить', topics: ['что такое Bootstrap', 'сайт документации', 'подключение CDN'] }, { k: 2, title: 'Alert: своё объявление и поломки', topics: ['Alert', 'готовые классы', 'поломки'] }], title: 'Введение в Bootstrap', topics: ['что такое Bootstrap', 'сайт документации', 'подключение CDN', 'готовые классы'], practiceTitle: 'Объявления возвращаются' },
    { n: 2, slug: 'cveta-i-knopki', testParts: true, practiceParts: [{ k: 1, title: 'Цвета возвращаются: кнопки' }, { k: 2, title: 'Цвета возвращаются: цвет текста и фона' }], parts: [{ k: 1, title: 'Кнопки: btn-solid, btn-outline и theme-*', topics: ['btn-solid', 'btn-outline', 'theme-*'] }, { k: 2, title: 'Цвет текста и фона: fg-* и bg-*', topics: ['fg-*', 'bg-*'] }], title: 'Цвета и кнопки', topics: ['theme-*', 'text-* и bg-*', 'btn-solid', 'btn-outline'], practiceTitle: 'Цвета возвращаются' },
    { n: 3, slug: 'zagruzka-i-izobrazheniya', testParts: true, practiceParts: [{ k: 1, title: 'Галерея: img-fluid и круглые углы' }, { k: 2, title: 'Галерея: spinner и placeholder' }], parts: [{ k: 1, title: 'Картинки: img-fluid и круглые углы', topics: ['img-fluid', 'rounded'] }, { k: 2, title: 'Spinner и placeholder: сайт загружается', topics: ['spinner', 'placeholder'] }], title: 'Загрузка и изображения', topics: ['spinner', 'placeholder (если хватит места)', 'img-fluid', 'rounded'], practiceTitle: 'Галерея' },
    { n: 4, slug: 'flex', testParts: true, practiceParts: [{ k: 1, title: 'Всё в ряд: d-flex, justify-content и align-items' }, { k: 2, title: 'Всё в ряд: gap и flex-wrap' }], parts: [{ k: 1, title: 'd-flex, justify-content и align-items', topics: ['d-flex', 'justify-content-*', 'align-items-*'] }, { k: 2, title: 'gap и flex-wrap', topics: ['gap-*', 'flex-wrap'] }], title: 'Flex', topics: ['d-flex', 'justify-content-*', 'align-items-*', 'gap-*'], practiceTitle: 'Всё в ряд' },
    { n: 5, slug: 'kartochki', testParts: true, practiceParts: [{ k: 1, title: 'Карточки роботов: card и card-body' }, { k: 2, title: 'Карточки роботов: цвет и ряд' }], parts: [{ k: 1, title: 'Карточка: card и card-body', topics: ['card', 'card-body', 'card-img-top'] }, { k: 2, title: 'Цвет карточки и ряд карточек', topics: ['card theme-*', 'ряд карточек'] }], title: 'Карточки', topics: ['card', 'card-body', 'card-title', 'card-img-top'], practiceTitle: 'Карточки роботов' },
    { n: 6, slug: 'kontejner-i-setka', testParts: true, practiceParts: [{ k: 1, title: 'Сетка страницы: container, row и col' }, { k: 2, title: 'Сетка страницы: адаптивные колонки' }], parts: [{ k: 1, title: 'Контейнер, ряд и колонки: container, row, col', topics: ['container', 'row', 'col'] }, { k: 2, title: 'Адаптивные колонки: md:col-4', topics: ['md:col-4', 'точки перелома'] }], title: 'Контейнер и сетка', topics: ['container', 'row', 'col', 'колонки по ширине экрана'], practiceTitle: 'Сетка страницы' },
    // Урок 7 «Navbar и Pagination» (заказчик, 23.11.2026: «давай после сетки поставим») — прежние 7–10 стали 8–11.
    { n: 7, slug: 'navbar-i-pagination', testParts: true, practiceParts: [{ k: 1, title: 'Навигация сайта: строка меню' }, { k: 2, title: 'Навигация сайта: номера страниц' }], parts: [{ k: 1, title: 'Navbar: строка меню', topics: ['navbar', 'navbar-brand', 'nav-link', 'md:navbar-expand'] }, { k: 2, title: 'Pagination: номера страниц', topics: ['pagination', 'page-item', 'page-link'] }], title: 'Navbar и Pagination', topics: ['navbar', 'navbar-brand', 'nav-link', 'md:navbar-expand', 'pagination'], practiceTitle: 'Навигация сайта' },
    { n: 8, slug: 'formy', testParts: true, practiceParts: [{ k: 1, title: 'Анкета записи: поля и подписи' }, { k: 2, title: 'Анкета записи: галочка, кружок и переключатель' }], parts: [{ k: 1, title: 'form-control и form-label', topics: ['form-control', 'form-label', 'select'] }, { k: 2, title: 'Галочка, кружок и переключатель', topics: ['check', 'radio', 'switch'] }], title: 'Формы', topics: ['form-control', 'form-label', 'form-select', 'form-check'], practiceTitle: 'Анкета записи' },
    { n: 9, slug: 'karusel', testParts: true, practiceParts: [{ k: 1, title: 'Выставка роботов: слайды и кнопки' }, { k: 2, title: 'Выставка роботов: точки, автопрокрутка и плавная смена' }], parts: [{ k: 1, title: 'Карусель: слайды и кнопки', topics: ['carousel', 'carousel-item', 'кнопки'] }, { k: 2, title: 'Точки, автопрокрутка и плавная смена', topics: ['data-bs-slide-to', 'autoplay', 'carousel-fade'] }], title: 'Карусель', topics: ['carousel', 'carousel-item', 'slide'], practiceTitle: 'Выставка роботов' },
    { n: 10, slug: 'menu-i-dialog', testParts: true, practiceParts: [{ k: 1, title: 'Страница турнира: выпадающее меню' }, { k: 2, title: 'Страница турнира: окно на странице' }], parts: [{ k: 1, title: 'Menu: выпадающее меню', topics: ['menu', 'menu-item', 'data-bs-toggle'] }, { k: 2, title: 'Dialog: окно на странице', topics: ['dialog', 'data-bs-target'] }], title: 'Menu и Dialog', topics: ['menu', 'dialog', 'data-bs-toggle'], practiceTitle: 'Страница турнира' },   // в Bootstrap 6 Dropdown → Menu, Modal → Dialog
    { n: 11, slug: 'final-proekt', title: 'Финальный проект', topics: [], final: true },
  ],
};
