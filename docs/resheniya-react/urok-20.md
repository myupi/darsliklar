Методист + редактор узбекского + программист · **Урок 20 «Формы в React»** (`lessons/react/19-formy.jsx`, n: 19), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-20/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - управляемое поле (Урок 18);
  - функция в props (Урок 19);
  - `map` с компонентами (Урок 17);
  - из JS: `submit`, `event.preventDefault()`, проверка пустого поля, `push` (JS, темы 18, 30, 31).
- **Новое:**
  - `onSubmit` у формы;
  - несколько полей — несколько state;
  - добавление в массив-state: `setHeroes([...heroes, newHero])` — три точки, «копия старого + новое»;
  - очистка полей.
- **Цели:**
  1. Форма шлёт `onSubmit`, первая строка — `event.preventDefault()`.
  2. Данные — из state полей, а не из DOM.
  3. Массив в state не меняют `push`, а дают новый: `[...heroes, newHero]`.
  4. После добавления поля чистятся. Пустое — не добавляется.
- **Загадка:** «`push` добавил героя — список на странице вырастет сам». Разгадка — S3.
- **Дуга (10 экранов):** S1 крючок → S2 показ `onSubmit` → S3 показ «новый массив» → S4 поле → S5 поле `setHeroes` → S6 предсказание → S7 показ «очистка и проверка» → S8 найди и почини → S9 своя форма → E1.

### Карточки
- **S1 · HOOK** (2 стадии).
  1. Форма «Yangi qahramon» (имя, сила, «Qo'shish»), под ней список `heroes` из state. Ученик вводит и отправляет — страница мигает (перезагрузка), всё пропало. Коди вспоминает JS: `preventDefault` — дописывает.
  2. Снова: страница не мигает, в консоли `heroes.length` 5, а на странице 4 карточки. В коде `heroes.push(newHero)`. Загадка. Поля закрыты, пока говорит Коди: буква в поле перерисует `App` и покажет «спрятанного» героя.
- **S2 · SHOW.**
  - `<form onSubmit={handleSubmit}>`, `function handleSubmit(event) { event.preventDefault(); … }`.
  - Поля управляемые: `name`, `power` — свои state. `newHero = { id: heroes.length + 1, name: name, power: power }`.
  - Помощь 1-2-3.
- **S3 · SHOW «Новый массив».**
  - Картинка «коробка-массив»: `push` кладёт в ту же коробку, React сравнивает коробку — «та же, ничего не менялось».
  - `[...heroes, newHero]` — новая коробка: три точки высыпают старых героев, за ними новый. `setHeroes(новая)` — карточка появилась. Разгадка.
- **S4 · GAP** (2 раунда, проверка — отправка курсором).
  - R1 — `<form ¤={handleSubmit}>` → `onSubmit`. Причины:
    - `click` — `onClick` у формы: срабатывает от любого щелчка внутри — щелчок в поле добавляет пустого героя;
    - `lower` — `onsubmit`.
  - R2 — `event.¤();` → `preventDefault`. Причины:
    - `noParens` — без `()` → перезагрузка;
    - `case`;
    - `stop` — `stopPropagation`.
- **S5 · GAP** (1 раунд + скрытый прогон).
  - `setHeroes(¤);` → `[...heroes, newHero]`. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `push` | `heroes.push(newHero)` | в state попало число 5 → ``heroes.map is not a function`` |
    | `nested` | `[heroes, newHero]` | первый «герой» — массив: пустая карточка и предупреждение про `key` |
    | `onlyNew` | `[newHero]` | все старые пропали |
    | `obj` | `newHero` | `map is not a function` |
- **S6 · PREDICT** (3 раунда, близнецы):
  - без `preventDefault` → перезагрузка, список прежний;
  - `[newHero, ...heroes]` → новый **сверху**;
  - отправка пустого без проверки → пустая карточка.
- **S7 · SHOW «Очистка и проверка».**
  - После `setHeroes` — `setName(""); setPower("");` — поля пустые.
  - В начале — `if (name === "") { return; }` (как в JS 31). Пустое имя не добавляется, под полем «Ism yozing».
- **S8 · FIX** (3 раунда):
  - R1 — нет `preventDefault`;
  - R2 — `heroes.push(newHero); setHeroes(heroes);` — нет обновления;
  - R3 — поля не чистятся.
- **S9 · OWN «Новый товар».**
  - Форма лавки: название, цена → список товаров.
  - Ученик пишет `onSubmit`, тело `handleSubmit`: `preventDefault`, проверка пустого, `setItems([...items, …])`, очистка.
  - Проверка серией: два товара, одна пустая отправка. Список сверяется **сразу после каждой отправки**, до следующего ввода — иначе `items.push(x); setItems(items)` «оживёт» от перерисовки при печати.
  - Чек-лист: без перезагрузки · новый в конце · пустое не добавилось · поля чистые.
- **E1** — плашки: onSubmit · preventDefault() · [...eski, yangi] · tozalash. Мост к поиску.

## 2. Программист
- **`rxengine`:** `submit` формы в iframe — через серию `dom8` из JS (нажатие → `submit` → перезагрузка, если не отменена). После перезагрузки state сбрасывается.
- **Сравнение state:** `Object.is` — тот же массив → без перерисовки (как React). Число в state и `map` → ``TypeError: heroes.map is not a function`` — честно.
- **Spread `...`** — в `tools/jsengine` разбора нет (проверено): добавить для массивов и объектов (Урок 26), с тестами.
- **`power`** — текст из поля; арифметики с ним в уроке нет. `type="number"` даёт тоже текст — одной фразой не нужно.
- **`id: heroes.length + 1`** — честно, учебно; при удалении (не проходим) повторится. Без комментария.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("20-dars. React'da formalar", 'Урок 20. Формы в React', 'Lesson 20. Forms in React')
UI.next → L3("Qidiruv va ajratish", 'Поиск и фильтрация', 'Search and filtering')
```
**S1**
- s1.say[0] uz: "Yangi qahramon qo'shish formasini yasadim: ism, kuch va «Qo'shish» tugmasi. Qani, biror qahramon qo'shib ko'ring."
- s1.ask uz: "Ism va kuchni yozing, «Qo'shish»ni bosing"
- s1.say[1] uz: "Sahifa milt etdi va hammasi yo'qoldi! Esingizdami, JavaScript'da forma yuborilganda sahifa qayta ochilardi? Buni preventDefault to'xtatadi. Qo'shib qo'ydim, yana bir bor qo'shib ko'ring."
- s1.say[2] uz: "Sahifa endi milt etmadi. Konsol aytyapti: qahramonlar beshta. Sahifada esa to'rtta! Men push bilan qo'shdim. Menimcha, push ishladi, demak, ro'yxat ham o'sishi kerak edi. Nimaga o'smadi? Bugun bilamiz."
- s1.askDone uz: "Topishmoq: push qo'shsa, sahifadagi ro'yxat o'zi o'sadimi?"

**S2**
- s2.say[0] uz: "Formaga onSubmit hodisasi beriladi, ya'ni yuborilganda degani. Funksiyaning birinchi qatori preventDefault, sahifa qayta ochilmasin."
- s2.say[1] uz: "Ma'lumotni maydonlardan emas, holatlardan olamiz: ism va kuch har biri o'z holatida. Ulardan yangi qahramon obyektini yig'amiz."
- s2.help[0] uz: "form tegidagi onSubmit'ga va funksiyaning birinchi qatoriga qarang."
- s2.help[1] uz: "Forma yuborilganda funksiya ishlaydi, ma'lumot esa holatdan olinadi."
- s2.help[2] uz: "Pochtaga xat topshirgandek: konvertni yopasiz va jo'natasiz."

**S3**
- s3.say[0] uz: "Endi topishmoq. push qahramonni o'sha massiv qutisiga qo'shadi. React esa qutiga qaraydi: quti o'sha-o'sha, demak, hech narsa o'zgarmagan deb o'ylaydi va sahifani chizmaydi."
- s3.say[1] uz: "Shuning uchun yangi massiv beramiz: kvadrat qavs, uchta nuqta va heroes, keyin vergul va yangi qahramon. Uchta nuqta eski hamma qahramonni yangi qutiga to'kadi."
- s3.say[2] uz: "setHeroes'ga yangi qutini beramiz va beshinchi kartochka paydo bo'ldi! Holatdagi massivni o'zgartirmaymiz, yangisini beramiz."
- s3.help[0] uz: "Ikkita qutiga qarang: push eski qutiga qo'shdi, uch nuqta esa yangi quti yasadi."
- s3.help[1] uz: "React yangi massivni ko'rsagina qayta chizadi. Eski qutini o'zgartirsak, React buni keyinroq tasodifan ko'rsatib qo'yishi mumkin, lekin bunga ishonib bo'lmaydi."
- s3.help[2] uz: "Eski daftarga yozib qo'ysangiz, o'qituvchi sezmaydi. Yangi daftar bersangiz, darrov ko'radi."

**S4**
- s4.ask[0] uz: "Formaga yuborish hodisasini bering"
- s4.ask[1] uz: "Sahifa qayta ochilmasin: event nuqtadan keyin kerakli nomni yozing"
- s4.no.click uz: "Oz qoldi! Bu bosish hodisasi. Forma yuborilganda boshqa hodisa ishlaydi."
- s4.no.lower uz: "Hechqisi yo'q! React'da Submit so'zi katta harf bilan."
- s4.no.button uz: "Unday emas: hodisa tugmaga emas, butun formaga beriladi. Shunda Enter bosilsa ham ishlaydi."
- s4.no.noParens uz: "Oz qoldi! Qavssiz u chaqirilmadi, sahifa yana qayta ochildi."
- s4.no.case uz: "Hechqisi yo'q! Nomdagi harflarga qarang: prevent kichik, Default esa katta D bilan."
- s4.no.stop uz: "Unday emas: bu boshqa ish qiladi. Sahifa qayta ochilishini preventDefault to'xtatadi."
- s4.ok uz: "Barakalla! Forma yuborildi, sahifa joyida."

**S5**
- s5.ask uz: "setHeroes'ga yangi massiv bering: eski qahramonlar va yangisi"
- s5.no.push uz: "Oz qoldi! push massivni emas, uning uzunligini qaytaradi. Holatga son tushdi va ro'yxat buzildi."
- s5.no.nested uz: "Hechqisi yo'q! Eski massiv yangisining ichiga butunligicha tushib qoldi. Oldiga uchta nuqta qo'ying."
- s5.no.onlyNew uz: "Unday emas: faqat yangi qahramon qoldi, qolganlari yo'qoldi."
- s5.no.obj uz: "Oz qoldi! Holatga massiv emas, bitta obyekt tushdi. Kvadrat qavslar kerak."
- s5.ok uz: "Barakalla! Ro'yxat har yangi qahramon bilan o'syapti."

**S6**
- s6.ask uz: "Nima bo'ladi? Variantni tanlang"
- s6.right uz: "To'ppa-to'g'ri! Forma va massiv qoidalarini bilasiz."
- s6.no uz: "Oz qoldi! preventDefault bormi? Yangi qahramon massivning qaysi tomonida?"

**S7**
- s7.say[0] uz: "Qo'shgandan keyin maydonlar to'la qolyapti. setName va setPower'ga bo'sh matn beramiz, maydonlar tozalandi."
- s7.say[1] uz: "Bo'sh ism bilan qahramon qo'shilmasin: funksiya boshida tekshiramiz. Ism bo'sh bo'lsa, return bilan chiqib ketamiz. JavaScript darslarida ham shunday qilgandik."
- s7.help[0] uz: "Tozalash qatorlariga va boshidagi tekshiruvga qarang."
- s7.help[1] uz: "Bo'sh ma'lumot qo'shilmaydi, qo'shilgandan keyin esa maydonlar tozalanadi."
- s7.help[2] uz: "Anketa topshirilgach, keyingi odamga toza varaq beriladi."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Forma yana to'g'ri ishlayapti."

**S9**
- s9.say[0] uz: "Endi o'z formangiz! Do'konga yangi narsa qo'shilsin: nomi va narxi. Sahifa qayta ochilmasin, bo'sh nom qo'shilmasin, maydonlar tozalansin."
- s9.ask uz: "onSubmit'ni va handleSubmit ichini yozing"
- s9.no.reload uz: "Oz qoldi! Sahifa qayta ochildi va hammasi yo'qoldi."
- s9.no.noUpdate uz: "Hechqisi yo'q! Narsa qo'shildi, lekin sahifada yo'q. Holatga yangi massiv bering."
- s9.no.empty uz: "Unday emas: bo'sh nom ham qo'shilib qoldi."
- s9.no.dirty uz: "Oz qoldi! Maydonlar tozalanmadi."
- s9.ok uz: "Ajoyib! Do'koningiz yangi narsalar bilan to'lyapti."

**E1**
- e1.say[0] uz: "Esingizdami, push qo'shsa, ro'yxat o'zi o'sadi degandim? Adashibman! push eski qutiga qo'shadi va React buni sezmaydi. Holatga uch nuqta bilan yangi massiv beramiz."
- e1.say[1] uz: "Formaga onSubmit, boshida preventDefault. Ma'lumot holatlardan olinadi, bo'shi qo'shilmaydi, qo'shilgandan keyin maydonlar tozalanadi."
- e1.say[2] uz: "Qahramonlar ko'payib ketdi. Kerakli qahramonni tez qanday topamiz? Keyingi darsda qidiruv va ajratish!"

## 4. Общее решение
1. **«Uch nuqta»** — без термина «spread». Слово вводим только образом «yangi qutiga to'kadi».
2. **S1 из двух стадий** — первая «вспоминаем JS», вторая — загадка. Реплики короткие, чтобы крючок не тянулся.
3. **Мост:** Урок 21 — `SearchBox` из Урока 19 и `heroes` из этого урока.
4. **По итогам раунда (`urok-20/04-metodist-otvet.md`):** проверка S8 R2 и S9 — сразу после отправки (мутация `push` «оживает» при печати); `onClick` у формы — щелчок в поле добавляет пустого героя; без термина «usul»; многоточие в движок добавить.
