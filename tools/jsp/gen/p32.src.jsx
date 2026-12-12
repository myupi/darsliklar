// =============================================================================
// КУРС «JavaScript» · Практика 32 к теме «Создаём элементы: createElement и append» (облик «Редактор»). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + практика.
// Сборка: node tools/jsp/build.mjs 32 → lessons/javascript/18p1-sozdanie-elementov.jsx (данные — tools/jsp/p32.jsx)
// =============================================================================
/*@CANON@*/
/*@FILE:../jp-base.jsx@*/

/*@FILE:../p32.jsx@*/

/*@L2_HELPERS@*/

// Ключи реплик практики — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { broke: 1, why: 1, ok: 1, no: 1, drillNo: 1, msgs: 1 });
Object.assign(NOT_SPOKEN_IN, { roles: { a: 1, b: 1, c: 1, d: 1 } });

/*@FILE:b16-chrome.jsx@*/

/*@FILE:p17-skin.jsx@*/

/*@FILE:kollazh-paper-data.jsx@*/

/*@FILE:kollazh-paper.jsx@*/

/*@FILE:kollazh-kit.jsx@*/

/*@FILE:kollazh-trans.jsx@*/

/*@FILE:../../jsengine/jsengine.jsx@*/
/*@FILE:../../jsengine/dom.part.jsx@*/
/*@FILE:../../jsengine/dom2.part.jsx@*/
/*@FILE:../../jsengine/dom3.part.jsx@*/
/*@FILE:../../jsengine/dom4.part.jsx@*/
/*@FILE:../../jsengine/dom5.part.jsx@*/
/*@FILE:../../jsengine/dom6.part.jsx@*/
/*@FILE:../../jsengine/dom7.part.jsx@*/
/*@FILE:../../jsengine/dom8.part.jsx@*/
/*@FILE:../../jsengine/dom9.part.jsx@*/
/*@FILE:../../jsengine/dom10.part.jsx@*/

/*@FILE:../jp-kit.jsx@*/
/*@FILE:../jp-max.jsx@*/
/*@FILE:../jp-dom.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:kollazh.css@*/
/*@FILE:b16.css@*/
/*@FILE:p17.css@*/
/*@FILE:r28.css@*/
/*@FILE:../../cssp/cp.css@*/
/*@FILE:../../js1/j1.css@*/
/*@FILE:../../js2/j2.css@*/
/*@FILE:../../js3/j3.css@*/
/*@FILE:../../jsengine/jsengine.css@*/
/*@FILE:../../jsengine/dom.css@*/
/*@FILE:../../jsengine/dom2.css@*/
/*@FILE:../../jsengine/dom3.css@*/
/*@FILE:../../jsengine/dom4.css@*/
/*@FILE:../../jsengine/dom5.css@*/
/*@FILE:../../jsengine/dom6.css@*/
/*@FILE:../../jsengine/dom7.css@*/
/*@FILE:../../jsengine/dom8.css@*/
/*@FILE:../jp.css@*/
`;
