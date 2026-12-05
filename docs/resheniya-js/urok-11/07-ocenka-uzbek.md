**Оценка узбекского, «Урок 11. else if: много веток» (`/Users/mac/Projects/darsliklar/tools/js6/j6.src.jsx`): 85%** по мерке «урок 1 HTML = 90%».

Прочитаны META, UI, OUT и весь C (s1–s8, e1). Тон тот же, что в j5: «Voy», «-chi», «-arkin», «-ibdi», «Qani», «Endi navbat sizga!». Загадка с ошибкой Коди и разгадка «Adashibman!» на месте, похвалы разные, апостроф везде ASCII. Смысл uz/ru/en совпадает, расхождений нет. Оценку снижают три вещи:
- в озвучке тексты сообщений звучат как команды ученику («Yana urinib ko'ring», «Ehtiyot bo'ling»);
- несколько калек;
- оборот «birinchi true javobida» повторяется 6 раз.

**Правки (только uz):**

1. **C.s2.steps[4]**
   было: «Savollar tugadi, shuning uchun else ishladi: Yana urinib ko'ring.»
   стало: «Savollar tugadi, shuning uchun else ishladi va «Yana urinib ko'ring» degan xabar chiqdi.»
   Причина: на слух это команда ученику.

2. **C.s4.ok**
   было: «o'ttizga Yana urinib ko'ring. Har safar bitta xabar chiqdi.»
   стало: «o'ttizga esa «Yana urinib ko'ring» xabari chiqdi. Har safar faqat bitta xabar chiqdi.»
   Причина: та же.

3. **C.s8.msgs.order**
   было: «bitta jonda ham Oldinga chiqdi, Ehtiyot bo'ling esa umuman chiqmadi. Birinchi savolga jon bo'lsa bas, true chiqyapti, ikkinchisiga navbat kelmayapti.»
   стало: «bitta jonda ham «Oldinga!» chiqdi, «Ehtiyot bo'ling!» xabari esa umuman chiqmadi. Birinchi savol bitta jonda ham true beryapti, ikkinchi savolga navbat kelmayapti.»
   Причина: команда на слух и сбитая фраза.

4. **C.s8.lit.mid**
   было: «Ehtiyot bo'ling! Birinchi savol false, ikkinchisi true.»
   стало: «Ehtiyot bo'ling, degan xabar chiqdi: birinchi savol false, ikkinchisi true.»

5. **C.s1.riddle**
   было: «Eshitishimcha, buning uchun else if degan so'z bor. … Men haqmanmi?»
   стало: «Eshitdim, buning uchun else if degan so'z bor ekan. … Nima deysiz, to'g'ri aytyapmanmi?»
   Причина: книжно, калька с «Прав ли я?».

6. **C.s4.say**
   было: «U yerga shunday so'zlar yozingki, yangi savol faqat tepadagi javob false bo'lganda berilsin.»
   стало: «Qaysi ikki so'z yangi savolni faqat tepadagi javob false bo'lganda beradi? Shularni yozing-da, ishga tushiring.» Затем убрать прежнее «Keyin ishga tushiring.».
   Причина: калька «впиши такие, чтобы».

7. **C.e1.say[2] (first) и C.s2.help[1]**
   было: «Birinchi true javobida yo'l tanlanadi» / «Birinchi true javobida JavaScript to'xtaydi.»
   стало: «Javob birinchi marta true bo'lganda yo'l tanlanadi» / «Javob birinchi marta true bo'lganda JavaScript to'xtaydi.»
   Причина: оборот повторяется 6 раз и звучит как калька. Аффикс остаётся при узбекском слове. В коротком ярлыке s2.askDone можно оставить как есть.

8. **C.s3.rounds[0].why**
   было: «to'rtinchi qatordagi savol so'ralmadi ham.»
   стало: «to'rtinchi qatordagi savol umuman berilmadi.»
   Причина: «so'ralmadi ham» звучит неловко. Во всём уроке лучше одно сочетание «savol beradi / berilmadi» вместо смеси «savol so'raladi» и «savol beradi».

9. **C.s7.below**
   было: «Bu qator ishga ham tushmadi: … JavaScript birorta qatorni bajarmaydi.»
   стало: «Bu qator umuman ishga tushmadi: … JavaScript birorta qatorni ham bajarmaydi.»

10. **C.s7.rounds[1].wrongLine**
    было: «oltin medal haqli chiqdi.»
    стало: «oltin medal to'g'ri chiqdi.»

11. **C.s6.msgs.assign**
    было: «Qoidada ko'p so'zi bor: bu yerda katta belgisi kerak.»
    стало: «Qoidada «ko'p» degan so'z bor, demak bu yerda katta belgisi kerak.»
    Причина: на слух «ko'p so'zi» сливается.

12. **C.e1.say[3] (order)**
    было: «Aks holda kichik son hammani o'zi olib ketadi, xuddi oddiy sandiq kabi.»
    стало: «Bo'lmasa kichik son hammasini o'ziga olib ketadi: oddiy sandiq bilan ham shunday bo'lgan edi.»
    Причина: «aks holda» в этом уроке — перевод else, путает. «xuddi … kabi» — двойное сравнение.

**Мелочи, не в счёт 12:**
- **C.s7.rounds[0].why**: «else if ikki so'z» без сказуемого, лучше «else if ikki so'zdan iborat».
- **C.s3.say**: «Kod o'sha, faqat ochko boshqa» → «Kod o'sha-o'sha, faqat ochko boshqacha» (так в j5).
- **C.s3.ok**: «Siz … JavaScript kabi o'qiysiz» повторяет формулы j5 («xuddi JavaScript kabi o'qiyapsiz / bajaryapsiz»).
- «Oz qoldi!» стоит в пяти разборах ошибок, можно разбавить через «Yo'q, … -ku!».
- **UI.next**: «VA hamda YOKI: && va ||» — неуклюже, лучше «&& va ||: VA hamda YOKI».

**Риски длины на телефоне:** не выявлены, узбекский по длине близок к ru/en.

**Не проверено:** живое звучание голоса (нужен прогон с сервисом озвучки) и вывод `tekshir.mjs`. Файл не менял.