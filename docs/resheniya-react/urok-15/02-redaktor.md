Редактор узбекского · **Урок 15 React «Условный рендеринг»**, к черновику v1
14.12.2026 · файлы не менял. Сверено с уроками JS про условия (`tools/js5`, `js6`, `js6b`): «true bo'lsa» — 12, «false bo'lsa» — 25, «rost bo'lsa» и «yolg'on bo'lsa» — ни разу.

**Итог:** 3 правки + зачины по правилу 00 (приветствие «Salom!», загадка «Ishonchim komil:»).

**Р1. «rost / yolg'on» → «true / false»**, как в JS (и «boolean» — решение раунда Урока 14).

| Место | Было | Стало |
|---|---|---|
| s3.help[1] | «Shart rost bo'lsa birinchi, yolg'on bo'lsa…» | «Shart true bo'lsa birinchi, false bo'lsa…» |
| s4.no.byHand | «Har doim rost bo'lib qoldi.» | «Shart doim true bo'lib qoldi.» |
| s5.say[0] | «Shart rost bo'lsa teg chiqadi, yolg'on bo'lsa…» | «Shart true bo'lsa teg chiqadi, false bo'lsa…» |
| s5.help[1] | «Chap tomon rost bo'lsa» | «Chap tomon true bo'lsa» |
| s6.no | «rost-yolg'onmi yoki sonmi?» | «boolean qiymatmi yoki sonmi?» |

**Р2. s5.say[1] «Tanga ellikdan oshganda… paydo bo'ladi»** — условие `>= 50`, кнопка есть и при ровно 50. «oshganda» — «больше пятидесяти».
→ «Tanga ellikka yetganda qilich tugmasi paydo bo'ladi, kamaysa yo'qoladi.»

**Р3. s9.say[0] «Tanga ikki yuzdan oshsa»** — карточка и чек-лист: «от 200» (≥ 200).
→ «Tanga ikki yuzga yetsa, «Boy!» belgisi ko'rinsin.»

**Проверено:**
- «ikkita va belgisi», «savol belgisi va ikki nuqta» — по решению;
- «Yomg'ir yog'sa soyabon…» — понятный образ.

Попутно: в Уроке 28 «rost hisoblanadi» про `truthy` — в JS это «true kabi». Править в раунде Урока 28.
