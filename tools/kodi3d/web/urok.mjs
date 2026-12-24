// Урок с живым 3D-Коди (24.12.2026): берёт собранный урок HTML 02q1 «Заголовки и абзацы» и кладёт рядом тестовую
// копию lessons/test/93-kodi3d-zagolovki.jsx — Коди на первом экране и в итоге. Сам урок не меняется.
//   node tools/kodi3d/web/urok.mjs && node tools/zip2/build.mjs test/93-kodi3d-zagolovki
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '../../..'), NAME = '93-kodi3d-zagolovki';
let s = readFileSync(join(root, 'lessons/html/02q1-zagolovki-i-tekst.jsx'), 'utf8');
const rep = (a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error('найдено ' + n + ' раз: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
const kodi = readFileSync(join(here, 'Kodi3D-mini.jsx'), 'utf8').replace(/^import .*react';\n/m, '').replace('export default function Kodi3D', 'function Kodi3D');

const slot = `
// =============================================================================
// ЖИВОЙ 3D-КОДИ (tools/kodi3d/web) — рисует WebGL браузера, без библиотек и загрузок
// =============================================================================
const Kodi3D = (() => {
${kodi}
return Kodi3D;
})();
let _k3Can = null;
const k3Can = () => { // умеет ли браузер WebGL; нет — остаётся прежний рисунок и голова в кружке
  if (_k3Can === null) { try { const g = document.createElement('canvas').getContext('webgl'); _k3Can = !!g; const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { _k3Can = false; } }
  return _k3Can;
};
// Коди говорит вместе с голосом, сначала машет (или радуется), потом спокойно стоит; нажатие — повторить реплику.
function K3({ end, cheer, turn, style }) {
  const audio = useAudio();
  const talk = !!(audio && audio.playing);
  const [m, setM] = useState(0);
  const [act, setAct] = useState(true);
  const glad = !!(end || cheer);
  useEffect(() => { setAct(true); const t = setTimeout(() => setAct(false), glad ? 4800 : 8000); return () => clearTimeout(t); }, [glad]);
  useEffect(() => { if (!talk) return undefined; const t = setInterval(() => setM((x) => x + 1), 190); return () => clearInterval(t); }, [talk]);
  const face = talk ? ['Talk', 'Smile', 'Talk2', 'Smile'][m % 4] : glad ? 'Joy' : 'Smile';
  const again = (e) => { const st = e.currentTarget.closest('.stage'); const b = st && st.querySelector('.speaker-av'); if (b) b.click(); };
  return <div className="k3d" style={style} onClick={again} aria-hidden="true"><Kodi3D face={face} move={act ? (glad ? 'joy' : 'wave') : 'idle'} turn={turn} height="100%" /></div>;
}
// Место для Коди: top — стоит на окне браузера (телефон), below — под списком итога. Тесно — не показывается.
function K3Slot({ at, end, cheer }) {
  const box = useRef(null);
  const [h, setH] = useState(0);
  useLayoutEffect(() => {
    const el = box.current; if (!el || !k3Can()) return undefined;
    const fit = () => {
      const st = el.closest('.stage-content'); if (!st) return;
      const S = st.getBoundingClientRect(), P = el.parentElement.getBoundingClientRect(), ask = st.querySelector('.kz-ask');
      const free = at === 'top' ? P.top - (ask ? ask.getBoundingClientRect().bottom : S.top) - 8 : S.bottom - el.getBoundingClientRect().top - 14;
      const no = at === 'top' && window.innerWidth >= 760, v = no || free < 88 ? 0 : Math.round(Math.min(at === 'top' ? 165 : 300, free));
      setH((o) => (Math.abs(o - v) < 5 ? o : v));
    };
    fit(); const ts = [60, 300, 800, 1600].map((t) => setTimeout(fit, t)); const ro = new ResizeObserver(fit); ro.observe(el.parentElement); ro.observe(el.closest('.stage-content') || el.parentElement);
    return () => { ts.forEach(clearTimeout); ro.disconnect(); };
  }, [at]);
  const wide = typeof window !== 'undefined' && window.innerWidth >= 760;
  return <div ref={box} className={'k3-slot is-' + at}>{h ? <K3 end={end} cheer={cheer} turn={at === 'top' ? 0 : wide ? -20 : -12} style={{ width: Math.round(h * 1.1), height: h }} /> : null}</div>;
}
const K3_CSS = \`
.k3d { cursor: pointer; -webkit-tap-highlight-color: transparent; animation: k3In .45s cubic-bezier(.34,1.4,.64,1) both; }
@keyframes k3In { from { opacity: 0; transform: translateY(14px) scale(.9); } }
.k3-slot { position: absolute; left: 50%; width: 0; height: 0; z-index: 5; }
.k3-slot .k3d { position: absolute; left: 0; transform-origin: 50% 100%; margin-left: calc(var(--k3w, 0px) / -2); }
.k3-slot.is-top { top: 0; } .k3-slot.is-top .k3d { bottom: 0; translate: -50% 7.5%; }
.k3-slot.is-below { position: relative; left: 0; width: 100%; margin-top: -12px; } .k3-slot.is-below .k3d { left: 50%; top: 8px; translate: -50% 0; }
.z2-s1-page, .kz-s15-side { position: relative; }
.k3-man { position: absolute; left: 50%; top: 50%; height: min(100%, 47dvh); aspect-ratio: 1.1; translate: -50% -50%; }
.stage:has(.k3d) .ctl-voice, .stage:has(.k3d) .speaker-av { visibility: hidden; }
@media (prefers-reduced-motion: reduce) { .k3d { animation: none; } }
\`;

`;
rep('// S1. ', '// S1 (с 3D-Коди). ');
{ const i = s.indexOf('function S1({ p }) {'); s = s.slice(0, i) + slot + s.slice(i); }
rep("<PaperMan anim={!solved} wave={phase === 'page'} />", "{k3Can() && window.innerWidth >= 760 ? <K3 cheer={phase === 'page' && !solvedAt.current} turn={18} style={undefined} /> : <PaperMan anim={!solved} wave={phase === 'page'} />}");
rep('<div className="kz-stagebox z2-s1-man"><div className="kz-manbox kz-manbox-free">', '<div className="kz-stagebox z2-s1-man"><div className="kz-manbox kz-manbox-free k3-holder">');
rep("  const [phase, setPhase] = useState(solved ? 'page' : 'wall');   // wall · fly · page", "  const solvedAt = useRef(solved);   // экран открыли уже решённым — Коди не радуется заново\n  const [phase, setPhase] = useState(solved ? 'page' : 'wall');   // wall · fly · page");
rep('          <div className="kz-col z2-s1-page">\n', '          <div className="kz-col z2-s1-page">\n            <K3Slot at="top" cheer={phase === \'page\' && !solvedAt.current} />\n');
{ const i = s.indexOf('function E1({ p }) {'), a = '<div className="kz-next"><Icon name="doc" size={18} /><span><b>{pick(c.next)}</b></span></div>\n', j = s.indexOf(a, i); if (i < 0 || j < 0) throw new Error('E1'); s = s.slice(0, j + a.length) + '            <K3Slot at="below" end />\n' + s.slice(j + a.length); }
rep('.k3-man { position: absolute;', '.k3-holder > .k3d { position: absolute;');
rep('css={LESSON_CSS + CANON_UI_CSS}', 'css={LESSON_CSS + CANON_UI_CSS + K3_CSS}');
s = s.replace(/lessonId:\s*'[^']+'/, "lessonId: 'test-93-kodi3d-zagolovki'");
writeFileSync(join(root, 'lessons/test', NAME + '.jsx'), s);
const from = join(root, 'lessons/html/assets/02q1-zagolovki-i-tekst'), to = join(root, 'lessons/test/assets', NAME); mkdirSync(to, { recursive: true }); readdirSync(from).forEach((f) => copyFileSync(join(from, f), join(to, f)));
console.log('lessons/test/' + NAME + '.jsx', (s.length / 1024).toFixed(0) + ' КБ');
