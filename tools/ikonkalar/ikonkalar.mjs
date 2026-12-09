// Рисунки вместо эмодзи (заказчик, 01.12.2026: «везде убираем эмодзи, нарисуй всё с svg; если нужно прям картинку
// поставить, то пусть ставит картинку, которую мы дали»). Плоские значки 64 × 64, одна палитра.
// Источник для практик CSS (tools/cssp/cp-base.jsx — CP_ICONS, вставляет node tools/ikonkalar/build.mjs) и для файлов
// заданий компилятора (public/kompilyator/<модуль>/<NN>/<имя>.svg).
const S = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${body}</svg>`;

export const ICONS = {
  // ── Космос ──
  raketa: S('<path d="M32 4c9 7 13 17 13 28v14H19V32C19 21 23 11 32 4z" fill="#ECEFF4"/><path d="M32 4c4 3 7 7 9 12H23c2-5 5-9 9-12z" fill="#FA4F28"/>' +
    '<circle cx="32" cy="27" r="6" fill="#38BDF8" stroke="#1E3A5F" stroke-width="2.5"/><path d="M19 34l-8 10v6l8-4zM45 34l8 10v6l-8-4z" fill="#FA4F28"/>' +
    '<rect x="26" y="46" width="12" height="4" rx="1" fill="#94A3B8"/><path d="M27 50h10l-2 8c-1 3-5 3-6 0z" fill="#FBBF24"/><path d="M30 50h4l-1 6c0 1-2 1-2 0z" fill="#FA4F28"/>'),
  yer: S('<circle cx="32" cy="32" r="26" fill="#3B82F6"/><path d="M18 16c6 2 7 8 3 11s-1 9 5 10 4 9-2 12c-6-3-12-10-12-17 0-6 2-11 6-16z" fill="#22C55E"/>' +
    '<path d="M38 9c7 2 13 8 15 15-4 1-7-2-9 1s1 7-3 9-6-3-5-7-4-6-1-10 1-6 3-8z" fill="#22C55E"/><path d="M40 44c4-2 9 0 9 3-2 4-6 7-10 8-2-3-2-9 1-11z" fill="#22C55E"/>'),
  oy: S('<path d="M40 6a26 26 0 1 0 18 40A22 22 0 0 1 40 6z" fill="#FDE68A"/><circle cx="26" cy="24" r="3.5" fill="#FCD34D"/><circle cx="20" cy="40" r="5" fill="#FCD34D"/><circle cx="33" cy="49" r="3" fill="#FCD34D"/>'),
  yulduz: S('<path d="M32 4l8 17 18 2-13 13 4 19-17-9-17 9 4-19L6 23l18-2z" fill="#FBBF24" stroke="#F59E0B" stroke-width="2" stroke-linejoin="round"/>'),
  sayyora: S('<ellipse cx="32" cy="34" rx="29" ry="9" fill="none" stroke="#FDBA74" stroke-width="4" transform="rotate(-18 32 34)"/>' +
    '<circle cx="32" cy="32" r="17" fill="#A78BFA"/><path d="M17 28c8 2 22 2 30-2M16 36c9 2 23 2 31-2" stroke="#8B5CF6" stroke-width="3" fill="none"/>' +
    '<path d="M5 41c8 6 40-3 54-18" fill="none" stroke="#FDBA74" stroke-width="4" stroke-linecap="round" transform="rotate(-6 32 34)"/>'),
  antenna: S('<path d="M12 40a26 26 0 0 0 30-30z" fill="#E2E8F0" stroke="#64748B" stroke-width="2.5" stroke-linejoin="round"/><path d="M26 26l10-10" stroke="#64748B" stroke-width="3"/>' +
    '<circle cx="38" cy="14" r="4" fill="#FA4F28"/><path d="M24 34l-6 22h20l-6-22" fill="#94A3B8"/><path d="M46 8a12 12 0 0 1 10 10M46 2a18 18 0 0 1 16 16" fill="none" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>'),
  yoldosh: S('<rect x="24" y="24" width="16" height="16" rx="3" fill="#CBD5E1" stroke="#475569" stroke-width="2.5"/><rect x="4" y="27" width="16" height="10" fill="#3B82F6" stroke="#1E40AF" stroke-width="2"/>' +
    '<rect x="44" y="27" width="16" height="10" fill="#3B82F6" stroke="#1E40AF" stroke-width="2"/><path d="M20 32h4M40 32h4M12 27v10M52 27v10" stroke="#1E40AF" stroke-width="2"/><circle cx="32" cy="18" r="3" fill="#FA4F28"/><path d="M32 21v3" stroke="#475569" stroke-width="2.5"/>'),
  nlo: S('<ellipse cx="32" cy="27" rx="12" ry="11" fill="#7DD3FC" stroke="#0369A1" stroke-width="2.5"/><ellipse cx="32" cy="36" rx="27" ry="9" fill="#94A3B8" stroke="#475569" stroke-width="2.5"/>' +
    '<circle cx="18" cy="37" r="2.5" fill="#FBBF24"/><circle cx="32" cy="39" r="2.5" fill="#FBBF24"/><circle cx="46" cy="37" r="2.5" fill="#FBBF24"/><path d="M22 46l-4 12h28l-4-12z" fill="#FDE68A" opacity=".7"/>'),
  kometa: S('<path d="M8 8l30 18-8 8z" fill="#7DD3FC" opacity=".6"/><path d="M4 20l32 12-6 6z" fill="#38BDF8" opacity=".5"/><path d="M20 4l20 24-8 4z" fill="#BAE6FD" opacity=".6"/>' +
    '<circle cx="42" cy="40" r="14" fill="#FDE68A" stroke="#F59E0B" stroke-width="2.5"/><circle cx="38" cy="36" r="3" fill="#FCD34D"/>'),
  kosmonavt: S('<rect x="18" y="34" width="28" height="24" rx="8" fill="#F1F5F9" stroke="#64748B" stroke-width="2.5"/><circle cx="32" cy="24" r="17" fill="#F1F5F9" stroke="#64748B" stroke-width="2.5"/>' +
    '<rect x="21" y="16" width="22" height="16" rx="8" fill="#1E3A5F"/><path d="M25 21c2-2 5-2 7-1" stroke="#7DD3FC" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="27" y="42" width="10" height="7" rx="1.5" fill="#FA4F28"/>'),
  // ── Музыка ──
  gitara: S('<path d="M44 6l8 8-14 14" stroke="#7C2D12" stroke-width="5" stroke-linecap="round"/><rect x="47" y="3" width="10" height="7" rx="2" transform="rotate(45 52 6)" fill="#451A03"/>' +
    '<path d="M30 24c5-5 12-3 12 4 0 4-3 6-6 7 2 4 1 10-4 15-7 7-19 7-23 3s-4-16 3-23c5-5 11-6 15-4 1-3 1-1 3-2z" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>' +
    '<circle cx="25" cy="39" r="5" fill="#78350F"/><path d="M20 44l20-20" stroke="#FEF3C7" stroke-width="1.5"/>'),
  pianino: S('<rect x="6" y="14" width="52" height="38" rx="4" fill="#F8FAFC" stroke="#334155" stroke-width="2.5"/><path d="M19 14v38M32 14v38M45 14v38" stroke="#334155" stroke-width="2"/>' +
    '<rect x="15" y="14" width="7" height="22" fill="#1E293B"/><rect x="28" y="14" width="7" height="22" fill="#1E293B"/><rect x="41" y="14" width="7" height="22" fill="#1E293B"/>'),
  baraban: S('<ellipse cx="32" cy="24" rx="24" ry="8" fill="#FDE68A" stroke="#B45309" stroke-width="2.5"/><path d="M8 24v18c0 5 11 9 24 9s24-4 24-9V24" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>' +
    '<path d="M14 30l8 18M26 32l6 18M38 32l-6 18M50 30l-8 18" stroke="#FEF3C7" stroke-width="2"/><path d="M20 4l10 16M46 4L36 20" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>'),
  quloqchin: S('<path d="M12 38V32a20 20 0 0 1 40 0v6" fill="none" stroke="#334155" stroke-width="5" stroke-linecap="round"/><rect x="6" y="34" width="13" height="20" rx="5" fill="#FA4F28"/>' +
    '<rect x="45" y="34" width="13" height="20" rx="5" fill="#FA4F28"/><rect x="11" y="38" width="4" height="12" rx="2" fill="#FFF" opacity=".5"/>'),
  mikrofon: S('<rect x="22" y="4" width="20" height="32" rx="10" fill="#94A3B8" stroke="#334155" stroke-width="2.5"/><path d="M22 16h20M22 24h20" stroke="#334155" stroke-width="2"/>' +
    '<path d="M14 30a18 18 0 0 0 36 0" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/><path d="M32 48v10M22 60h20" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>'),
  truba: S('<path d="M6 26h30l18-12v36L36 38H6z" fill="#FBBF24" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/><rect x="14" y="16" width="5" height="10" fill="#B45309"/>' +
    '<rect x="22" y="16" width="5" height="10" fill="#B45309"/><rect x="30" y="16" width="5" height="10" fill="#B45309"/><path d="M10 38v8h22" fill="none" stroke="#B45309" stroke-width="2.5"/>'),
  // ── Кино, еда ──
  popkorn: S('<path d="M14 26h36l-5 32H19z" fill="#FFF" stroke="#DC2626" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 26l2 32M32 26v32M42 26l-2 32" stroke="#DC2626" stroke-width="4"/>' +
    '<circle cx="18" cy="22" r="7" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/><circle cx="28" cy="16" r="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>' +
    '<circle cx="39" cy="17" r="7.5" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/><circle cx="47" cy="23" r="6" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/><circle cx="33" cy="24" r="6" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>'),
  // ── Погода и прочее ──
  quyosh: S('<g stroke="#F59E0B" stroke-width="4" stroke-linecap="round"><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6"/></g>' +
    '<circle cx="32" cy="32" r="13" fill="#FBBF24" stroke="#F59E0B" stroke-width="2.5"/>'),
  qongiroq: S('<path d="M32 6c-11 0-17 9-17 20v12l-6 8h46l-6-8V26c0-11-6-20-17-20z" fill="#FBBF24" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<circle cx="32" cy="52" r="6" fill="#B45309"/><path d="M22 20c2-5 5-7 9-8" stroke="#FEF3C7" stroke-width="3" fill="none" stroke-linecap="round"/>'),
  layk: S('<path d="M8 28h10v28H8z" fill="#3B82F6"/><path d="M18 30l10-18c2-4 9-3 9 3l-2 11h15c4 0 7 4 6 8l-4 17c-1 3-3 5-6 5H18z" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round"/>'),
  kulgi: S('<circle cx="32" cy="32" r="27" fill="#FBBF24" stroke="#D97706" stroke-width="2.5"/><path d="M17 24c3-4 8-4 10 0M37 24c3-4 8-4 10 0" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M15 34h34c0 10-8 17-17 17s-17-7-17-17z" fill="#78350F"/><path d="M21 43c3 4 7 6 11 6s8-2 11-6c-3-2-7-3-11-3s-8 1-11 3z" fill="#F87171"/>' +
    '<path d="M12 30c-3 4-4 8-2 11 3 1 5-2 6-6M52 30c3 4 4 8 2 11-3 1-5-2-6-6" fill="#38BDF8"/>'),
  yurak: S('<path d="M32 56S6 40 6 22C6 13 13 8 20 8c6 0 10 4 12 8 2-4 6-8 12-8 7 0 14 5 14 14 0 18-26 34-26 34z" fill="#EF4444" stroke="#B91C1C" stroke-width="2.5" stroke-linejoin="round"/>'),
  savat: S('<path d="M4 10h9l7 32h30l6-22H17" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 20h38l-6 20H22z" fill="#93C5FD"/>' +
    '<circle cx="24" cy="52" r="5" fill="#334155"/><circle cx="46" cy="52" r="5" fill="#334155"/>'),
  krossovka: S('<path d="M6 40c0-6 2-14 6-18l8 2c4 6 10 8 18 8l14 4c6 2 10 5 10 10v2H6z" fill="#FA4F28" stroke="#9A3412" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M4 46h58v6c0 2-2 4-4 4H8c-2 0-4-2-4-4z" fill="#F8FAFC" stroke="#64748B" stroke-width="2.5"/><path d="M22 28l6 6M28 26l6 6M34 26l4 4" stroke="#FFF" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M12 24l8 2" stroke="#9A3412" stroke-width="3"/>'),
  avatar: S('<circle cx="32" cy="32" r="30" fill="#FFCC80"/><path d="M12 54c3-10 11-15 20-15s17 5 20 15a30 30 0 0 1-40 0z" fill="#FA4F28"/>' +
    '<circle cx="32" cy="27" r="12" fill="#FDE3C8"/><path d="M20 25c0-8 6-13 12-13s12 5 12 13c-3-4-8-6-12-6s-9 2-12 6z" fill="#5B3A1E"/>' +
    '<circle cx="27.5" cy="28" r="1.8" fill="#3F2A16"/><circle cx="36.5" cy="28" r="1.8" fill="#3F2A16"/><path d="M28 33c2 2 6 2 8 0" stroke="#3F2A16" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  // ── Картинки тренажёра (sher.png, mushuk.png … — 01.12.2026) ──
  sher: S('<circle cx="32" cy="32" r="27" fill="#D97706"/><circle cx="32" cy="34" r="18" fill="#FBBF24"/><circle cx="18" cy="20" r="5" fill="#FBBF24"/><circle cx="46" cy="20" r="5" fill="#FBBF24"/>' +
    '<circle cx="25" cy="31" r="2.5" fill="#3F2A16"/><circle cx="39" cy="31" r="2.5" fill="#3F2A16"/><path d="M29 38h6l-3 3z" fill="#7C2D12"/><path d="M27 43c2 2 8 2 10 0" stroke="#7C2D12" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  mushuk: S('<path d="M12 10l12 12h16l12-12v26c0 12-9 20-20 20S12 48 12 36z" fill="#F9A8D4" stroke="#BE185D" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<ellipse cx="24" cy="34" rx="3" ry="4" fill="#3F2A16"/><ellipse cx="40" cy="34" rx="3" ry="4" fill="#3F2A16"/><path d="M30 41h4l-2 2z" fill="#BE185D"/>' +
    '<path d="M8 40h12M8 45h12M44 40h12M44 45h12" stroke="#BE185D" stroke-width="1.8" stroke-linecap="round"/>'),
  it: S('<ellipse cx="14" cy="28" rx="7" ry="14" fill="#92400E"/><ellipse cx="50" cy="28" rx="7" ry="14" fill="#92400E"/><circle cx="32" cy="32" r="20" fill="#FDE68A"/>' +
    '<circle cx="25" cy="29" r="2.8" fill="#3F2A16"/><circle cx="39" cy="29" r="2.8" fill="#3F2A16"/><ellipse cx="32" cy="38" rx="5" ry="3.5" fill="#3F2A16"/><path d="M32 41v4M28 46c2 2 6 2 8 0" stroke="#3F2A16" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  pingvin: S('<ellipse cx="32" cy="36" rx="20" ry="24" fill="#1E293B"/><ellipse cx="32" cy="40" rx="13" ry="18" fill="#F8FAFC"/><circle cx="26" cy="24" r="2.8" fill="#FFF"/><circle cx="38" cy="24" r="2.8" fill="#FFF"/>' +
    '<circle cx="26" cy="24" r="1.4" fill="#1E293B"/><circle cx="38" cy="24" r="1.4" fill="#1E293B"/><path d="M28 30h8l-4 5z" fill="#F59E0B"/><ellipse cx="24" cy="60" rx="6" ry="3" fill="#F59E0B"/><ellipse cx="40" cy="60" rx="6" ry="3" fill="#F59E0B"/>'),
  robot: S('<path d="M32 6v8" stroke="#475569" stroke-width="3"/><circle cx="32" cy="6" r="3.5" fill="#FA4F28"/><rect x="12" y="14" width="40" height="30" rx="8" fill="#CBD5E1" stroke="#475569" stroke-width="2.5"/>' +
    '<circle cx="24" cy="28" r="5" fill="#38BDF8"/><circle cx="40" cy="28" r="5" fill="#38BDF8"/><rect x="24" y="36" width="16" height="3" rx="1.5" fill="#475569"/><rect x="18" y="46" width="28" height="14" rx="4" fill="#94A3B8"/>'),
  pitsa: S('<path d="M32 58L6 12c16-8 36-8 52 0z" fill="#FBBF24" stroke="#D97706" stroke-width="2.5" stroke-linejoin="round"/><path d="M8 14c15-7 33-7 48 0" stroke="#B45309" stroke-width="5" fill="none"/>' +
    '<circle cx="24" cy="24" r="4.5" fill="#DC2626"/><circle cx="38" cy="26" r="4.5" fill="#DC2626"/><circle cx="31" cy="38" r="4" fill="#DC2626"/><circle cx="32" cy="22" r="1.8" fill="#15803D"/><circle cx="27" cy="32" r="1.8" fill="#15803D"/>'),
  tort: S('<rect x="10" y="30" width="44" height="24" rx="4" fill="#F9A8D4" stroke="#BE185D" stroke-width="2.5"/><path d="M10 38c6 4 10-4 15 0s10-4 15 0 10-4 14 0" stroke="#FFF" stroke-width="3" fill="none"/>' +
    '<rect x="22" y="18" width="4" height="12" fill="#60A5FA"/><rect x="38" y="18" width="4" height="12" fill="#60A5FA"/><path d="M24 10c2 3 2 5 0 7-2-2-2-4 0-7zM40 10c2 3 2 5 0 7-2-2-2-4 0-7z" fill="#F59E0B"/><rect x="6" y="54" width="52" height="4" rx="2" fill="#CBD5E1"/>'),
  top: S('<circle cx="32" cy="32" r="26" fill="#FFF" stroke="#111827" stroke-width="2.5"/><path d="M32 22l9.5 7-3.6 11.2H26.1L22.5 29z" fill="#111827"/>' +
    '<path d="M32 22v-8M41.5 29l7.6-2.5M37.9 40.2l4.7 6.5M26.1 40.2l-4.7 6.5M22.5 29l-7.6-2.5" stroke="#111827" stroke-width="2"/>' +
    '<path d="M26 7.5l6 6.5 6-6.5a26 26 0 0 0-12 0zM49.1 26.5l8.3 3.6a26 26 0 0 0-3.7-11.4zM42.6 46.7l.4 9a26 26 0 0 0 9.7-7.2zM21.4 46.7l-10.1 1.8a26 26 0 0 0 9.7 7.2zM14.9 26.5L10.3 18.7a26 26 0 0 0-3.7 11.4z" fill="#111827"/>'),
  chodir: S('<path d="M6 54L32 10l26 44z" fill="#FA4F28" stroke="#9A3412" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 10v44M24 54l8-16 8 16z" fill="#7C2D12"/>' +
    '<path d="M2 56h60" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>'),
  tog: S('<path d="M2 54l20-32 10 14 8-10 22 28z" fill="#64748B"/><path d="M22 22l6 9-4-2-4 3-3-3z M40 26l5 7-3-1-3 2-2-2z" fill="#FFF"/><circle cx="50" cy="14" r="6" fill="#FBBF24"/>' +
    '<path d="M2 54h60v6H2z" fill="#22C55E"/>'),
  stadion: S('<ellipse cx="32" cy="40" rx="30" ry="14" fill="#64748B"/><ellipse cx="32" cy="40" rx="22" ry="9" fill="#22C55E"/><path d="M32 31v18M10 40h44" stroke="#FFF" stroke-width="1.5"/>' +
    '<circle cx="32" cy="40" r="3" fill="none" stroke="#FFF" stroke-width="1.5"/><path d="M8 26l4-14M56 26l-4-14" stroke="#475569" stroke-width="2.5"/><circle cx="12" cy="10" r="3" fill="#FDE68A"/><circle cx="52" cy="10" r="3" fill="#FDE68A"/>'),
  // ── Картинки тестов (web-kit: fon.png, robot2.jpg … — 01.12.2026) ──
  barg: S('<path d="M10 54C8 30 22 10 54 8c2 30-14 46-40 46z" fill="#22C55E" stroke="#15803D" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 52C24 40 34 28 46 16" stroke="#15803D" stroke-width="2.5" fill="none" stroke-linecap="round"/>'),
  qol: S('<rect x="6" y="44" width="22" height="12" rx="3" fill="#64748B"/><path d="M17 44V30l16-14" stroke="#94A3B8" stroke-width="8" stroke-linecap="round" fill="none"/>' +
    '<circle cx="17" cy="30" r="5" fill="#475569"/><circle cx="33" cy="16" r="5" fill="#475569"/><path d="M38 12l10-6M38 20l12 2" stroke="#FA4F28" stroke-width="4" stroke-linecap="round"/>'),
  asbob: S('<path d="M14 50L38 26" stroke="#64748B" stroke-width="7" stroke-linecap="round"/><path d="M36 14a10 10 0 0 0 14 14l-6-6 0-8z" fill="#94A3B8" stroke="#475569" stroke-width="2"/>' +
    '<path d="M48 50L24 26" stroke="#FA4F28" stroke-width="6" stroke-linecap="round"/><path d="M14 14l8 2 4 8-6 2-8-4z" fill="#475569"/>'),
  kubok: S('<path d="M20 10h24v14c0 9-5 16-12 16s-12-7-12-16z" fill="#FBBF24" stroke="#B45309" stroke-width="2.5"/><path d="M20 16h-8c0 8 4 12 9 13M44 16h8c0 8-4 12-9 13" fill="none" stroke="#B45309" stroke-width="2.5"/>' +
    '<rect x="28" y="40" width="8" height="8" fill="#D97706"/><rect x="18" y="48" width="28" height="8" rx="2" fill="#92400E"/><path d="M32 16l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z" fill="#FFF"/>'),
  murabbiy: S('<rect x="34" y="8" width="26" height="18" rx="2" fill="#15803D" stroke="#14532D" stroke-width="2"/><path d="M39 14h12M39 19h8" stroke="#DCFCE7" stroke-width="2"/>' +
    '<circle cx="22" cy="22" r="10" fill="#FDE3C8"/><path d="M12 20c0-7 5-10 10-10s10 3 10 10c-3-3-6-4-10-4s-7 1-10 4z" fill="#3F2A16"/>' +
    '<path d="M6 58c0-12 7-20 16-20s16 8 16 20z" fill="#3B82F6"/><path d="M30 44l10-12" stroke="#FDE3C8" stroke-width="4" stroke-linecap="round"/>'),
  play: S('<circle cx="32" cy="32" r="28" fill="#FA4F28"/><path d="M26 19l18 13-18 13z" fill="#FFF"/>'),
  yangilash: S('<path d="M50 22A21 21 0 1 0 53 36" fill="none" stroke="#0EA5E9" stroke-width="6" stroke-linecap="round"/><path d="M38 20h14V6" fill="none" stroke="#0EA5E9" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'),
};

// ── Значки сайтов модуля «ИИ» (09.12.2026: «давай уберем в целом и это и эмодзи») — вместо эмодзи на сайтах, которые
// «собирает ИИ» (уроки, тесты, тренажёр). Какой эмодзи каким рисунком — EMO_MAP ниже.
Object.assign(ICONS, {
  belgi: S('<circle cx="32" cy="32" r="27" fill="#22C55E"/><path d="M19 33l9 9 18-19" fill="none" stroke="#FFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'),
  telefon: S('<path d="M17 6c4-1 7 2 9 8l2 6c1 3-1 5-4 7 2 6 7 11 13 13 2-3 4-5 7-4l6 2c6 2 9 5 8 9-1 6-6 10-12 10C29 57 7 35 7 18 7 12 11 7 17 6z" fill="#22C55E" stroke="#15803D" stroke-width="2.5" stroke-linejoin="round"/>'),
  joy: S('<path d="M32 60C20 45 12 34 12 24a20 20 0 0 1 40 0c0 10-8 21-20 36z" fill="#EF4444" stroke="#B91C1C" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="24" r="8" fill="#FFF"/>'),
  soat: S('<circle cx="32" cy="32" r="26" fill="#FFF" stroke="#2563EB" stroke-width="5"/><path d="M32 16v16l11 7" fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="32" r="3" fill="#FA4F28"/>'),
  kalendar: S('<rect x="8" y="12" width="48" height="44" rx="6" fill="#FFF" stroke="#475569" stroke-width="2.5"/><path d="M8 18a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v8H8z" fill="#EF4444"/>' +
    '<path d="M20 6v12M44 6v12" stroke="#475569" stroke-width="4" stroke-linecap="round"/><g fill="#94A3B8"><rect x="16" y="32" width="7" height="6" rx="1"/><rect x="29" y="32" width="7" height="6" rx="1"/><rect x="42" y="32" width="7" height="6" rx="1"/><rect x="16" y="43" width="7" height="6" rx="1"/><rect x="29" y="43" width="7" height="6" rx="1"/></g><rect x="42" y="43" width="7" height="6" rx="1" fill="#FA4F28"/>'),
  rasm: S('<rect x="6" y="10" width="52" height="44" rx="5" fill="#E0F2FE" stroke="#475569" stroke-width="2.5"/><circle cx="44" cy="23" r="5" fill="#FBBF24"/>' +
    '<path d="M8 50l16-20 12 13 7-7 13 14v1a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z" fill="#22C55E"/>'),
  olov: S('<path d="M32 4c4 10 16 16 16 32a16 16 0 0 1-32 0c0-8 4-12 7-16 0 6 3 9 6 9-3-9 0-18 3-25z" fill="#F97316"/><path d="M32 30c3 6 8 8 8 16a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 2 4 3 4-1-4 0-8 1-12z" fill="#FDE047"/>'),
  savol: S('<circle cx="32" cy="32" r="27" fill="#8B5CF6"/><path d="M23 24a9 9 0 1 1 13 8c-3 2-4 3-4 7" fill="none" stroke="#FFF" stroke-width="6" stroke-linecap="round"/><circle cx="32" cy="48" r="3.8" fill="#FFF"/>'),
  sovga: S('<rect x="9" y="26" width="46" height="30" rx="3" fill="#EF4444"/><rect x="6" y="18" width="52" height="11" rx="3" fill="#F87171"/><rect x="28" y="18" width="8" height="38" fill="#FBBF24"/>' +
    '<path d="M32 18c-4-9-14-11-14-5s10 5 14 5zM32 18c4-9 14-11 14-5s-10 5-14 5z" fill="none" stroke="#FBBF24" stroke-width="4" stroke-linejoin="round"/>'),
  qalqon: S('<path d="M32 4l22 8v16c0 14-9 25-22 32C19 53 10 42 10 28V12z" fill="#2563EB" stroke="#1E3A8A" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 31l7 7 13-14" fill="none" stroke="#FFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
  kitob: S('<path d="M8 12c8-3 17-3 24 3v41c-7-6-16-6-24-3z" fill="#3B82F6"/><path d="M56 12c-8-3-17-3-24 3v41c7-6 16-6 24-3z" fill="#60A5FA"/>' +
    '<path d="M14 22c5-1 9-1 13 1M14 30c5-1 9-1 13 1M37 23c4-2 8-2 13-1M37 31c4-2 8-2 13-1" stroke="#DBEAFE" stroke-width="2.5" stroke-linecap="round"/>'),
  oyin: S('<path d="M18 18h28c8 0 13 8 14 20 1 9-3 14-8 14-4 0-6-4-9-8H21c-3 4-5 8-9 8-5 0-9-5-8-14 1-12 6-20 14-20z" fill="#334155"/>' +
    '<path d="M19 27v12M13 33h12" stroke="#FFF" stroke-width="4" stroke-linecap="round"/><circle cx="43" cy="29" r="3.5" fill="#22C55E"/><circle cx="49" cy="35" r="3.5" fill="#EF4444"/>'),
  mold: S('<path d="M32 6C17 6 6 17 6 30c0 12 9 19 17 17 5-1 5 4 3 7-2 4 2 6 7 6 15 0 25-13 25-28C58 18 47 6 32 6z" fill="#FDE68A" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<circle cx="20" cy="26" r="5" fill="#EF4444"/><circle cx="31" cy="17" r="5" fill="#3B82F6"/><circle cx="44" cy="22" r="5" fill="#22C55E"/><circle cx="46" cy="37" r="5" fill="#A855F7"/>'),
  karta: S('<rect x="5" y="14" width="54" height="36" rx="6" fill="#6366F1"/><rect x="5" y="22" width="54" height="7" fill="#1E1B4B"/><rect x="11" y="36" width="12" height="8" rx="2" fill="#FBBF24"/><path d="M30 40h20" stroke="#C7D2FE" stroke-width="3" stroke-linecap="round"/>'),
  pul: S('<rect x="4" y="16" width="56" height="32" rx="4" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/><circle cx="32" cy="32" r="9" fill="#BBF7D0"/><path d="M32 26v12M29 29h5a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h5" fill="none" stroke="#15803D" stroke-width="2.5" stroke-linecap="round"/>' +
    '<circle cx="13" cy="32" r="3" fill="#BBF7D0"/><circle cx="51" cy="32" r="3" fill="#BBF7D0"/>'),
  suv: S('<path d="M4 26c7-7 14-7 21 0s14 7 21 0 11-7 14-4v10c-3-3-7-3-14 4s-14 7-21 0-14-7-21 0z" fill="#38BDF8"/><path d="M4 42c7-7 14-7 21 0s14 7 21 0 11-7 14-4v14H4z" fill="#0284C7"/>'),
  shar: S('<ellipse cx="32" cy="24" rx="17" ry="20" fill="#EF4444"/><path d="M29 44h6l-3 4z" fill="#B91C1C"/><path d="M32 48c-4 4 4 7 0 12" fill="none" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="25" cy="16" rx="4" ry="6" fill="#FCA5A5"/>'),
  shaxmat: S('<circle cx="32" cy="14" r="8" fill="#1E293B"/><path d="M26 22h12l3 20H23z" fill="#1E293B"/><rect x="16" y="44" width="32" height="10" rx="3" fill="#334155"/><path d="M21 42h22" stroke="#475569" stroke-width="4" stroke-linecap="round"/>'),
  shirinlik: S('<path d="M14 34h36l-5 22H19z" fill="#F472B6"/><path d="M20 34l3 22M28 34l1 22M36 34l-1 22M44 34l-3 22" stroke="#DB2777" stroke-width="2"/>' +
    '<path d="M12 34c0-8 6-12 10-12 2-7 7-10 10-10s8 3 10 10c4 0 10 4 10 12z" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="10" r="4" fill="#EF4444"/>'),
  meva: S('<path d="M32 18c-6-4-22-3-22 15s11 25 17 25c2 0 3-1 5-1s3 1 5 1c6 0 17-7 17-25S38 14 32 18z" fill="#EF4444"/><path d="M32 18c0-6 2-10 6-12" stroke="#7C2D12" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M36 12c4-5 11-5 13-2-3 4-9 5-13 2z" fill="#22C55E"/><ellipse cx="21" cy="30" rx="3" ry="6" fill="#FCA5A5"/>'),
  ovqat: S('<path d="M6 30h52c0 14-11 24-26 24S6 44 6 30z" fill="#FB923C" stroke="#C2410C" stroke-width="2.5" stroke-linejoin="round"/><path d="M8 30h48" stroke="#FDE68A" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M22 22c-3-4 3-6 0-11M32 22c-3-4 3-6 0-11M42 22c-3-4 3-6 0-11" fill="none" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>'),
  ichimlik: S('<path d="M12 24h34v14c0 10-7 16-17 16s-17-6-17-16z" fill="#FFF" stroke="#7C2D12" stroke-width="3"/><path d="M46 28h4a7 7 0 0 1 0 14h-5" fill="none" stroke="#7C2D12" stroke-width="3"/>' +
    '<path d="M16 28h26v8c0 7-5 12-13 12s-13-5-13-12z" fill="#92400E"/><path d="M22 18c-2-3 2-5 0-9M32 18c-2-3 2-5 0-9" fill="none" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>'),
  uchqun: S('<path d="M26 6l5 16 16 5-16 5-5 16-5-16-16-5 16-5z" fill="#FBBF24"/><path d="M48 34l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#FDE047"/><path d="M50 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#FCD34D"/>'),
  lampa: S('<path d="M32 4a18 18 0 0 0-10 33c2 2 3 4 3 7h14c0-3 1-5 3-7A18 18 0 0 0 32 4z" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<rect x="24" y="46" width="16" height="6" rx="2" fill="#94A3B8"/><rect x="26" y="54" width="12" height="5" rx="2" fill="#64748B"/><path d="M28 30l4 6 4-6" fill="none" stroke="#CA8A04" stroke-width="2.5"/>'),
  samolyot: S('<path d="M56 8c-3-3-8-1-11 2L35 20 12 14l-5 5 19 11-9 10-7-1-4 4 10 5 5 10 4-4-1-7 10-9 11 19 5-5-6-23 10-10c3-3 5-8 2-11z" fill="#0EA5E9" stroke="#0369A1" stroke-width="2.5" stroke-linejoin="round"/>'),
  mashina: S('<path d="M8 40v-8l6-12c1-3 4-4 7-4h22c3 0 6 1 7 4l6 12v8z" fill="#EF4444" stroke="#991B1B" stroke-width="2.5" stroke-linejoin="round"/><path d="M17 30l4-9h22l4 9z" fill="#BAE6FD"/>' +
    '<rect x="6" y="38" width="52" height="8" rx="3" fill="#B91C1C"/><circle cx="18" cy="48" r="7" fill="#1E293B"/><circle cx="46" cy="48" r="7" fill="#1E293B"/><circle cx="18" cy="48" r="3" fill="#CBD5E1"/><circle cx="46" cy="48" r="3" fill="#CBD5E1"/>'),
  gul: S('<path d="M32 36v24" stroke="#16A34A" stroke-width="4" stroke-linecap="round"/><path d="M32 50c-8-1-12-6-12-11 6 0 11 4 12 11zM32 46c7-1 11-6 11-10-5 0-10 4-11 10z" fill="#22C55E"/>' +
    '<g fill="#F472B6"><circle cx="32" cy="12" r="8"/><circle cx="43" cy="20" r="8"/><circle cx="39" cy="32" r="8"/><circle cx="25" cy="32" r="8"/><circle cx="21" cy="20" r="8"/></g><circle cx="32" cy="23" r="6" fill="#FBBF24"/>'),
  kompyuter: S('<rect x="10" y="10" width="44" height="30" rx="3" fill="#1E293B"/><rect x="14" y="14" width="36" height="22" fill="#38BDF8"/><path d="M4 46h56l-4 8H8z" fill="#94A3B8"/><path d="M26 50h12" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>'),
  maska: S('<path d="M8 12c10 4 24 4 34 0v18c0 12-8 20-17 20S8 42 8 30z" fill="#FBBF24" stroke="#B45309" stroke-width="2.5"/><path d="M15 24c2-2 5-2 7 0M28 24c2-2 5-2 7 0" fill="none" stroke="#7C2D12" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M16 35c4 5 13 5 18 0" fill="none" stroke="#7C2D12" stroke-width="3" stroke-linecap="round"/><path d="M44 22c6 0 12-2 14-4v16c0 9-6 15-13 16" fill="#A78BFA" stroke="#5B21B6" stroke-width="2.5"/>'),
  dino: S('<path d="M10 50c0-12 8-20 20-20h6l4-14c1-5 5-8 10-8s8 4 8 8-3 6-7 6l-3 12c4 4 6 10 6 16z" fill="#22C55E" stroke="#15803D" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M18 50v8M40 50v8" stroke="#15803D" stroke-width="5" stroke-linecap="round"/><circle cx="51" cy="13" r="2.5" fill="#14532D"/><path d="M22 34l3-5 3 4 3-5 3 4" fill="none" stroke="#86EFAC" stroke-width="2.5"/>'),
  shifo: S('<rect x="8" y="16" width="48" height="38" rx="6" fill="#FFF" stroke="#475569" stroke-width="2.5"/><path d="M24 16v-5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5" fill="none" stroke="#475569" stroke-width="2.5"/>' +
    '<path d="M28 25h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#EF4444"/>'),
  nota: S('<path d="M24 46V12l28-6v32" fill="none" stroke="#7C3AED" stroke-width="5" stroke-linejoin="round"/><ellipse cx="17" cy="47" rx="9" ry="7" fill="#7C3AED"/><ellipse cx="45" cy="40" rx="9" ry="7" fill="#7C3AED"/><path d="M24 20l28-6" stroke="#7C3AED" stroke-width="5"/>'),
  xat: S('<rect x="6" y="14" width="52" height="36" rx="5" fill="#FFF" stroke="#475569" stroke-width="2.5"/><path d="M8 17l24 19 24-19" fill="none" stroke="#FA4F28" stroke-width="3.5" stroke-linejoin="round"/>'),
  chat: S('<path d="M10 10h44a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H28l-12 10v-10h-6a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z" fill="#FA4F28"/><g fill="#FFF"><circle cx="21" cy="27" r="3.5"/><circle cx="32" cy="27" r="3.5"/><circle cx="43" cy="27" r="3.5"/></g>')
});

// Эмодзи → рисунок (сайты модуля «ИИ», тесты, тренажёр; 09.12.2026). Незнакомое эмодзи рисунком не заменяется — убирается.
export const EMO_MAP = {
  '✅': 'belgi', '✔': 'belgi', '📞': 'telefon', '📱': 'telefon', '📍': 'joy', '🗺': 'joy', '🕘': 'soat', '🕒': 'soat', '⏰': 'soat',
  '🗓': 'kalendar', '📅': 'kalendar', '🖼': 'rasm', '📸': 'rasm', '🎬': 'rasm', '🏺': 'rasm', '🔥': 'olov', '❓': 'savol',
  '🎁': 'sovga', '🧸': 'sovga', '🛡': 'qalqon', '📚': 'kitob', '📖': 'kitob', '📘': 'kitob', '📗': 'kitob', '📜': 'kitob', '📋': 'kitob', '📊': 'kitob',
  '🎮': 'oyin', '🕹': 'oyin', '👾': 'oyin', '🎨': 'mold', '🖌': 'mold', '✏': 'mold', '💳': 'karta', '🎟': 'karta', '💸': 'pul',
  '🏊': 'suv', '🌊': 'suv', '🏖': 'suv', '🎈': 'shar', '♟': 'shaxmat', '🧁': 'shirinlik', '🍪': 'shirinlik', '🍦': 'shirinlik', '🍫': 'shirinlik',
  '🎂': 'tort', '🍰': 'tort', '🍓': 'meva', '🍎': 'meva', '🍜': 'ovqat', '🍲': 'ovqat', '🍚': 'ovqat', '🍛': 'ovqat', '🥞': 'ovqat', '🥐': 'ovqat', '🍔': 'ovqat',
  '☕': 'ichimlik', '🥤': 'ichimlik', '🍵': 'ichimlik', '✨': 'uchqun', '⚡': 'uchqun', '💥': 'uchqun', '⭐': 'yulduz', '💡': 'lampa', '✈': 'samolyot',
  '🏎': 'mashina', '🛵': 'mashina', '🚚': 'mashina', '🌷': 'gul', '🌸': 'gul', '💐': 'gul', '🌳': 'barg', '💻': 'kompyuter', '📺': 'kompyuter',
  '🎭': 'maska', '🎪': 'maska', '🦖': 'dino', '🦕': 'dino', '💊': 'shifo', '🦷': 'shifo', '🧑‍⚕': 'shifo', '🎵': 'nota', '💃': 'nota', '🕺': 'nota',
  '✉': 'xat', '💬': 'chat', '⚽': 'top', '🏀': 'top', '🎾': 'top', '🛝': 'top', '🤖': 'robot', '🏆': 'kubok', '🏅': 'kubok', '🍕': 'pitsa',
  '⛺': 'chodir', '🐾': 'it', '🦁': 'sher', '🎤': 'mikrofon', '🎹': 'pianino', '🎸': 'gitara', '👟': 'krossovka', '🏃': 'krossovka',
  '🛒': 'savat', '🛍': 'savat', '🔧': 'asbob', '📐': 'asbob', '🧱': 'asbob', '🔭': 'antenna', '🪐': 'sayyora', '🌌': 'yulduz', '🚀': 'raketa',
  '👩‍🏫': 'murabbiy', '🧑‍🏫': 'murabbiy', '👨‍🏫': 'murabbiy', '🧑‍🍳': 'avatar', '👩‍🍳': 'avatar', '👧': 'avatar', '👥': 'avatar', '🦸': 'avatar',
  '🤝': 'qol', '♥': 'yurak', '❤': 'yurak', '👉': null
};

// data:-адрес картинки — для страниц в iframe (srcdoc), где свой файл не загрузить.
export const iconUri = (name) => 'data:image/svg+xml,' + encodeURIComponent(ICONS[name]);
