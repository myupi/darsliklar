Редактор узбекского · **Урок 1 React «Что такое React»**, к черновику методиста v1 (`01-metodist.md`)
14.12.2026 · файлы не менял.

**Прочитано:**
- `01-metodist.md` — целиком;
- `00-obshchee.md` — словарь курса;
- для сверки с прошлыми курсами:
  - как пишут окончания к «JavaScript» в текстах JS (`tools/js1`, `js2`, `js13`): «JavaScript'ni» — 4 раза, слитно «JavaScriptning» — 1;
  - как произносят имена файлов: «style.css fayli», «style.css faylida» — без «nuqta»;
  - «Layk» в узбекских текстах «ИИ»;
  - «shapka» для верха сайта (Bootstrap, решение 29.11.2026).

**Итог:** 8 правок текста + 1 замечание на весь курс. Скрипт `tekshir.mjs` из них поймал 0: слитный аффикс к «JavaScript» он не видит, смысловые ошибки — тоже.

## Правки

**Р1. Слитный аффикс к «JavaScript»** — три места, правило курса «имя + апостроф + аффикс».
- s1.say[3]: «HTML va JavaScriptni unutish kerak» → «HTML va JavaScript'ni unutish kerak».
- s7.say[1]: «function bu JavaScriptdagi funksiya» → «function bu JavaScript'dagi funksiya».
- e1.say[0]: «HTML va JavaScriptni unutamiz» → «HTML va JavaScript'ni unutamiz».

**Р2. s2.say[1] — определение компонента развалено.**
- Было: «Bu komponent deyiladi, ya'ni saytning o'z nomi bor, qayta-qayta ishlatiladigan bo'lagi degani.»
- Что не так: «o'z nomi bor … bo'lagi» не связано, в одном предложении два определения.
- Стало: «Bunday bo'lakni komponent deyishadi, ya'ni nomi bor va qayta-qayta ishlatiladigan bo'lak degani.»

**Р3. UI.stars «Yulduzcha: 4 tadan {n}»** — без «-tasi» читается «по четыре».
- Стало: «Yulduzcha: 4 tadan {n} tasi».

**Р4. «like» в узбекской речи** — s5.say[2] «Like» bosildi», s5.help[2] «like bosganda».
- Голос uz прочтёт английское слово по-узбекски.
- В уроках «ИИ» — «Layk». Стало: «layk» в речи; на картинке кнопка остаётся «Like» — это английский сайт.

**Р5. s5.say[2] ««react» javob bermoq degani».**
- Что не так: «javob bermoq» — «отвечать на вопрос». О реакции говорят «javob qaytarmoq» или «ta'sirlanmoq».
- Стало: ««react» inglizcha ta'sirlanmoq, javob qaytarmoq degani.»

**Р6. s6.no.notCard «Header esa saytning tepasi».**
- Верх сайта в курсе называется «shapka».
- Стало: «Header esa saytning shapkasi, u App ichida turadi.»

**Р7. s8.why[3] «React ham sahifani CSS bilan bezaydi»** — по смыслу неверно: красит CSS, а не React.
- Стало: «CSS joyida turibdi: React saytida ham sahifa CSS bilan bezatiladi.»

**Р8. s2.say[3] «Xuddi LEGO g'ishtchalari kabi».** Двойное сравнение «xuddi … kabi» — разговорно терпимо, но лучше одно.
- Стало: «Xuddi LEGO g'ishtchalaridek.»

## Замечание на весь курс

**Р9. Одинаковые зачины.**
- Все 30 `s1.say[0]` начинаются с «Salom!».
- Загадка почти везде открывается «Men shunday o'ylayman:».
- «Bir do'stim aytdi» — здесь и в Уроке 16.

В Уроке 1 «Salom!» к месту — первая встреча. Предлагаю в 00-obshchee правило чередовать зачины, а править — в раундах остальных уроков.

## Проверено, править не нужно
- «App.jsx fayli» — как «style.css fayli» в JS, имя файла не расшифровываем.
- «Siz» и вежливые формы — везде.
- Длина речи: самый длинный экран S2 — ~85 слов, норма.
- Тире, кириллицы, «avval» нет.

**Дописано в общей проверке курса (14.12.2026, после раундов Уроков 2–30).** s6.say[0] «Eng kattasi App, ya'ni butun sayt.» — пояснение через «ya'ni» в курсе кончается на «degani» (`tekshir.mjs`).
→ «Eng kattasi App, ya'ni butun sayt degani.» Внесено в `urok-01.md`.
