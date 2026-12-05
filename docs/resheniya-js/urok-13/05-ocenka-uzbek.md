**Оценка узбекского, «Урок 13. Функции: создание и вызов» (`/Users/mac/Projects/darsliklar/tools/js7/j7.src.jsx`): 87%** по мерке «урок 1 HTML = 90%».

Прочитаны META, UI, OUT и весь C (s1–s9, e1). По особым пунктам:
- **Термины** соблюдены по решению: «funksiya» / «function so'zi», «yaratish / chaqirish», «sarlavha», «blok», «nuqtali vergul». «chaqiruv» и «e'lon» нет нигде.
- **Регистр в речи** сказан словами («Katta B harfi bilan Bonus…»).
- **Аффиксы при именах** верные: «bonus funksiyasi», «chest funksiyasi». При числах тоже: «{n} marta».
- **Сообщения программы** в речи не звучат как команды.

Живые формы на месте: «-chi», «-arkin», «-ibdi», «-ku». Сравнения хорошие (рецепт, naqarot), «sakra» и «sandiq» объяснены. Апостроф везде ASCII.

**Правки:**

1. **C.s9.say (uz/ru/en)**
   было: «Namuna yo'q, funksiya sizniki!» / «Образца нет, функция твоя!» / «No example this time: the function is yours!»
   стало: «Funksiya sizniki: nomini o'zingiz o'ylab toping!» / «Функция твоя: имя придумай сам!» / «The function is yours: make up its name!»
   Причина: у экрана есть `example`, и `hints[2]` отсылает к образцу wave. Та же ошибка была в уроке 12, `C.s8.say`.

2. **C.s6.ok**
   было: «Barakalla! Nusxalar o'rniga endi bitta blok bor…»
   стало: «Mana, funksiya tayyor! Nusxalar o'rniga endi bitta blok bor…»
   Причина: повтор заголовка панели.

3. **C.e1.say[6]**
   было: «Barakalla! … Keyingi darsda bilib olamiz!»
   стало: «Qoyil! … Buni keyingi darsda ko'ramiz!»
   Причина: так заканчиваются уже три урока подряд (11, 12, 13).

4. **C.s8.ok**
   было: «Mana, tuzaldi!»
   стало: «Hammasi joyiga tushdi!»
   Причина: дословно как в уроке 11 `s5.ok` и уроке 12 `s7.ok`.

5. **C.s5.rounds[1].why**
   было: «oltinchisi yana «Salom!»ni.»
   стало: «oltinchisi yana «Salom!» xabarini chiqardi.»
   Причина: аффикс прямо при кавычках, на слух «Salom-ni». Сказуемое тоже нужно.

6. **C.s5.rounds[0].why**
   было: «Oldin birinchi daraja, keyin chaqirish va «Daraja tugadi!», oxirida ikkinchi daraja.»
   стало: «Oldin «1-daraja» chiqdi, keyin chaqirish «Daraja tugadi!» xabarini chiqardi, oxirida «2-daraja» chiqdi.»
   Причина: во фразе нет сказуемых.

7. **C.s5.rounds[2].why**
   было: «Faqat birinchi daraja chiqdi: qavssiz nom chaqirish emas.»
   стало: «Faqat «1-daraja» xabari chiqdi: qavssiz nom funksiyani chaqirmaydi.»
   Причина: «birinchi daraja chiqdi» на слух значит «вышел первый уровень».

8. **C.s8.rounds[1].why**
   было: «…kichik b harfi bilan bonus ikki xil nom.»
   стало: «…kichik b harfi bilan bonus ikki xil nom bo'ladi.»
   Причина: нет сказуемого.

9. **C.s2.help[1]**
   было: «Funksiya nomi bor blok bo'ladi.»
   стало: «Funksiya aslida nom berilgan blok bo'ladi.»
   Причина: читается двояко, как «у функции есть имя, это блок».

10. **C.s8.fnOk**
    было: «Muammo uni chaqiradigan joyda.»
    стало: «Muammo uni chaqiradigan joyda ekan.»
    Причина: нет сказуемого; «ekan» — открытие.

11. **C.s2.steps[1]**
    было: «xuddi do'stingizni ismi bilan chaqirgandek.»
    стало: «xuddi do'stingizni ismini aytib chaqirgandek.»

12. **C.s8.say**
    было: «Lekin qizil xabar ham yo'q.»
    стало: «Qizil xabar esa yo'q.»
    Причина: «lekin … ham» звучит тяжело.

**Мелочи, не в счёт 12:**
- **C.s4.say**: «Strelkalarga» — русизм, можно «Ko'rsatkichlarga».
- Списки `right` в s5 и s8 дословно повторяют урок 11.

**Расхождения смысла между языками:** только правка 1.

**Риски длины на телефоне:** не выявлены.

**Не проверено:** живое звучание голоса и `tekshir.mjs`. Файлы не менял.