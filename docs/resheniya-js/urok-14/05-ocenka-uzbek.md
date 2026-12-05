**Оценка узбекского, «Урок 14. Параметры функции» (`/Users/mac/Projects/darsliklar/tools/js8/j8.src.jsx`): 87%** по мерке «урок 1 HTML = 90%».

Прочитаны META, UI, OUT и весь C (s1–s9, e1). По особым пунктам:
- **Термины** соблюдены по решению: «parametr» (через «ya'ni funksiyaning qutisi degani»), «qiymat», «undefined, ya'ni qiymat yo'q degani», «chaqiradigan qator». «argument» и «chaqiruv» нет нигде.
- **Аффиксы при именах** верные: «amount qutisiga», «gift qutisini», «coins qutisiga», «hearts funksiyasida». Числа звучат словами.
- **Образ и отсылка** хорошие: образ «uchinchi uy, o'ninchi xonadon» и отсылка к `"coins"`.
- **Сказуемые, похвалы и `say`** — замечания ниже.

**Правки:**

1. **C.s9.say (uz/ru/en)**
   было: «Bu safar namuna yo'q, funksiya sizniki.» / «Образца нет, функция твоя.» / «No example this time: the function is yours.»
   стало: «Funksiya sizniki: parametr nomini o'zingiz o'ylab toping.» / «Функция твоя: имя параметра придумай сам.» / «The function is yours: make up the parameter name.»
   Причина: `hints[2]` показывает живой образец hearts. Та же ошибка, что в уроках 12 и 13.

2. **C.s3.ok**
   было: «Barakalla! Bitta funksiya, ikki xil sovrin.»
   стало: «Juda soz! Bitta funksiya ikki xil sovrin berdi.»
   Причина: повтор заголовка панели; заодно появилось сказуемое.

3. **C.s9.ok**
   было: «Barakalla! Funksiyangiz har xil sovrin berdi.»
   стало: «Ana, o'yinda yangi sovrinlar bor! Funksiyangiz har safar boshqa sovrin berdi.»
   Причина: то же — повтор заголовка панели.

4. **C.s8.ok**
   было: «Mana, hammasi tuzaldi!»
   стало: «Uchala kod ham ishladi!»
   Причина: почти дословно «Mana, tuzaldi!» уроков 11–13.

5. **C.e1.say[6]**
   было: «Buni keyingi darsda bilib olamiz!»
   стало: «Buni keyingi darsda ko'ramiz!»
   Причина: формула концовки четвёртый урок подряд.

6. **C.s2.help[0]**
   было: «Chaqiradigan qatordagi Hisobga ham qarang.»
   стало: «Chaqiradigan qatordagi Hisob qatoriga ham qarang.»
   Причина: термин уроков 7–13 — «Hisob qatori».

7. **C.s3.rounds[0].right**
   было: «Zo'r! Qavsda ellik, amount qutisida ham ellik.»
   стало: «Zo'r! Qavsda ellik turibdi, amount qutisiga ham ellik tushdi.»
   Причина: нет сказуемых.

8. **C.s7.steps[0], C.s7.steps[1]**
   было: «Chaqiradigan qatorda ham ikkita qiymat, ular ham vergul bilan.» / «Ellik tanga va besh yulduz, xuddi xohlagandek.»
   стало: «Chaqiradigan qatorda ham ikkita qiymat bor, ular ham vergul bilan ajratilgan.» / «Ellik tanga va besh yulduz chiqdi, xuddi xohlagandek.»
   Причина: нет сказуемых.

9. **C.s4.rounds[1].why**
   было: «Ikkinchi chaqirishda qavs bo'sh, qutida undefined.»
   стало: «Ikkinchi chaqirishda qavs bo'sh edi, qutiga undefined tushdi.»
   Причина: нет сказуемых.

10. **C.s9.hints[1]**
    было: «Parametr sarlavhaning qavsida, blokda o'sha nom qo'shtirnoqsiz. … Ikkala chaqirishning o'rtasida nuqtali vergul.»
    стало: «Parametr sarlavhaning qavsida turadi, blokda esa o'sha nom qo'shtirnoqsiz yoziladi. … Ikkala chaqirishning o'rtasiga nuqtali vergul qo'yiladi.»
    Причина: реплика звучит, а сказуемых нет.

11. **C.s8.rounds[0].fnOk, C.s8.rounds[2].fnOk**
    было: «Muammo uni chaqiradigan joyda.» / «Muammo uni chaqiradigan qatorda.»
    стало: «Muammo uni chaqiradigan joyda ekan.» / «Muammo uni chaqiradigan qatorda ekan.»
    Причина: нет сказуемого.

12. **C.s6.say**
    было: «…matn ham qo'yish mumkin, faqat u qo'shtirnoqda bo'ladi.»
    стало: «…matn ham qo'yish mumkin, lekin u qo'shtirnoq ichida yoziladi.»
    Причина: два «faqat» в одной фразе.

**Мелочи, не в счёт 12:**
- **C.s5.hints[1]**: ««Kerak»dagi kabi» — аффикс при кавычках, лучше ««Kerak» kartochkasidagi kabi».
- **C.s1.riddle**: около 95 слов, выше потолка 60–80. Можно убрать «bonus, qavs ichida yigirma».
- **C.s4.say**: «taxmin qilish navbati sizda» → «Endi navbat sizga: taxmin qiling».

**Расхождения смысла между языками:** только правка 1.

**Риски длины на телефоне:** не выявлены.

**Не проверено:** живое звучание голоса и `tekshir.mjs`. Файлы не менял.