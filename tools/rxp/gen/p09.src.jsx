// =============================================================================
// КУРС «React» · Практика 9 к теме «React Icons и npm» (облик «Редактор»). Дети 11–14, проходят сами, курс — под ноутбук.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + практика.
// Сборка: node tools/rxp/build.mjs 09 → lessons/react/08p-react-icons-npm.jsx (данные — tools/rxp/p09.jsx)
// =============================================================================
/*@CANON@*/
/*@FILE:../rp-base.jsx@*/

/*@FILE:../p09.jsx@*/

/*@L2_HELPERS@*/

// Ключи реплик практики — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { broke: 1, why: 1, ok: 1, no: 1, drillNo: 1 });
Object.assign(NOT_SPOKEN_IN, { roles: { a: 1, b: 1, c: 1, d: 1 } });

/*@FILE:b16-chrome.jsx@*/

/*@FILE:p17-skin.jsx@*/

/*@FILE:kollazh-paper-data.jsx@*/

/*@FILE:kollazh-paper.jsx@*/

/*@FILE:kollazh-kit.jsx@*/

/*@FILE:kollazh-trans.jsx@*/

/*@FILE:../../jsengine/jsengine-core.jsx@*/

/*@FILE:../../rxengine/rx-engine.jsx@*/
/*@FILE:../../react9/r9-icons.part.jsx@*/
rxAddPkg('react-icons', { subs: { fa: { FaStar: R9_ICONS.FaStar, FaCoins: R9_ICONS.FaCoins, FaRegStar: R9_ICONS.FaRegStar }, gi: { GiBroadsword: R9_ICONS.GiBroadsword, GiCheckedShield: R9_ICONS.GiCheckedShield } }, root: ['IconContext', 'IconBase', 'GenIcon', 'DefaultContext', 'IconsManifest'] });

/*@FILE:../rp-kit.jsx@*/
/*@FILE:../../jsp/jp-max.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:kollazh.css@*/
/*@FILE:b16.css@*/
/*@FILE:p17.css@*/
/*@FILE:r28.css@*/
/*@FILE:../../cssp/cp.css@*/
/*@FILE:../../jsp/jp.css@*/
/*@FILE:../../rxengine/rx.css@*/
/*@FILE:../rp.css@*/
`;
