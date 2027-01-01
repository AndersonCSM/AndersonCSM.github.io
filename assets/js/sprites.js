/* ==========================================================================
   Monochrome Phosphor SVG Sprites & HUD Icons — AndersonCSM.github.io v3.0
   Todas as ilustracoes usam currentColor para sincronizar com o tema ativo.
   ========================================================================== */

const PROFILE_EMBLEM_SVG = `
<svg class="svg-sprite svg-sprite--emblem" viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="6" y="6" width="84" height="84" rx="10" stroke-opacity="0.35" stroke-dasharray="6 4"/>
  <path class="svg-anim-scan" d="M12 24H84" stroke-opacity="0.45" stroke-width="1.4"/>
  <circle cx="48" cy="48" r="32" stroke-opacity="0.28"/>
  <path d="M29 44C29 31.5 37.5 23 48 23C58.5 23 67 31.5 67 44"/>
  <rect x="24" y="40" width="6" height="15" rx="2.5"/>
  <rect x="66" y="40" width="6" height="15" rx="2.5"/>
  <path d="M68 53C68 61 62 64 55 64"/>
  <circle cx="53" cy="64" r="2.2" fill="currentColor"/>
  <circle cx="48" cy="43" r="14.5"/>
  <path d="M36 39H60" stroke-width="2"/>
  <rect x="38.5" y="39" width="8.5" height="6" rx="1.5"/>
  <rect x="49" y="39" width="8.5" height="6" rx="1.5"/>
  <path d="M47 42H49"/>
  <path class="svg-anim-pulse" d="M43 50.5C45 52.8 51 52.8 53 50.5"/>
  <path d="M30 78C31.5 68 38.5 64 48 64C57.5 64 64.5 68 66 78"/>
  <path d="M42 66L48 73L54 66"/>
  <line x1="48" y1="73" x2="48" y2="79"/>
  <circle class="svg-anim-blink" cx="76" cy="20" r="2.6" fill="currentColor" stroke="none"/>
</svg>`;

const ATTRIBUTE_SVGS = {
  "ai-data": `
<svg class="svg-sprite svg-sprite--attr" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle class="svg-anim-node" cx="14" cy="18" r="4"/>
  <circle class="svg-anim-node" cx="14" cy="32" r="4"/>
  <circle class="svg-anim-node" cx="14" cy="46" r="4"/>
  <circle class="svg-anim-node svg-anim-delay-1" cx="32" cy="14" r="4"/>
  <circle class="svg-anim-node svg-anim-delay-1" cx="32" cy="32" r="4.5"/>
  <circle class="svg-anim-node svg-anim-delay-1" cx="32" cy="50" r="4"/>
  <circle class="svg-anim-node svg-anim-delay-2" cx="50" cy="24" r="4"/>
  <circle class="svg-anim-node svg-anim-delay-2" cx="50" cy="40" r="4"/>
  <path d="M18 18L28 14M18 18L28 32M18 32L28 14M18 32L28 32M18 32L28 50M18 46L28 32M18 46L28 50" stroke-opacity="0.72"/>
  <path d="M36 14L46 24M36 32L46 24M36 32L46 40M36 50L46 40" stroke-opacity="0.72"/>
  <path class="svg-anim-pulse" d="M29 32H35M32 29V35" stroke-width="1.6"/>
</svg>`,
  cloud: `
<svg class="svg-sprite svg-sprite--attr" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M18 34C12.8 34 9 30.2 9 25.5C9 21 12.4 17.5 16.8 17.2C18.6 11.8 23.6 8 29.5 8C36.6 8 42.4 13.5 42.9 20.5C47.5 21 51 24.8 51 29.5C51 32 50 34 48 34"/>
  <rect class="svg-anim-float" x="14" y="38" width="36" height="8" rx="1.5"/>
  <rect x="14" y="49" width="36" height="8" rx="1.5"/>
  <circle class="svg-anim-blink" cx="20" cy="42" r="1.4" fill="currentColor" stroke="none"/>
  <circle class="svg-anim-blink svg-anim-delay-1" cx="20" cy="53" r="1.4" fill="currentColor" stroke="none"/>
  <path d="M28 42H44M28 53H44"/>
  <path class="svg-anim-scan" d="M32 26V36M28 30L32 26L36 30"/>
</svg>`,
  edge: `
<svg class="svg-sprite svg-sprite--attr" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="18" y="18" width="28" height="28" rx="2.5"/>
  <rect x="24" y="24" width="16" height="16" rx="1.5" stroke-opacity="0.7"/>
  <path d="M24 18V10M32 18V10M40 18V10M24 46V54M32 46V54M40 46V54"/>
  <path d="M18 24H10M18 32H10M18 40H10M46 24H54M46 32H54M46 40H54"/>
  <path class="svg-anim-pulse" d="M26 32H29L31 27L34 37L36 32H39" stroke-width="1.8"/>
</svg>`,
  silicon: `
<svg class="svg-sprite svg-sprite--attr" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="10" y="12" width="44" height="40" rx="3" stroke-opacity="0.45"/>
  <path class="svg-anim-scan" d="M14 26H22V18H30V26H38V18H46V26H50"/>
  <path d="M14 38H24V44H34V38H44V44H50" stroke-opacity="0.85"/>
  <path d="M22 26V38M38 26V38" stroke-dasharray="2.5 2.5" stroke-opacity="0.7"/>
  <circle class="svg-anim-blink" cx="32" cy="32" r="2.2" fill="currentColor" stroke="none"/>
</svg>`
};

const PERK_SVGS = {
  modular: `
<svg class="svg-sprite svg-sprite--perk" viewBox="0 0 72 72" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <g class="svg-anim-bob">
    <circle cx="36" cy="18" r="7.5"/>
    <path d="M32 16.5H33M39 16.5H40"/>
    <path d="M33 20.5C34.5 22 37.5 22 39 20.5"/>
    <path d="M26 39V30C26 27.5 28.5 26 36 26C43.5 26 46 27.5 46 30V39"/>
    <path d="M29 39V52M43 39V52M36 42V52"/>
  </g>
  <rect x="10" y="28" width="12" height="10" rx="1.5"/>
  <rect class="svg-anim-pulse" x="50" y="20" width="12" height="10" rx="1.5"/>
  <rect x="50" y="34" width="12" height="10" rx="1.5"/>
  <path d="M22 33H26M46 30L50 25M46 36L50 39" stroke-dasharray="2 2"/>
  <line x1="16" y1="56" x2="56" y2="56" stroke-opacity="0.5"/>
</svg>`,
  scifi: `
<svg class="svg-sprite svg-sprite--perk" viewBox="0 0 72 72" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <ellipse class="svg-anim-tilt" cx="36" cy="36" rx="26" ry="9.5" transform="rotate(-18 36 36)" stroke-opacity="0.65"/>
  <g class="svg-anim-bob">
    <path d="M36 12C43 20 45 31 44 43H28C27 31 29 20 36 12Z"/>
    <circle cx="36" cy="29" r="4.2"/>
    <path d="M28 36L21 44H28M44 36L51 44H44"/>
    <path class="svg-anim-pulse" d="M31 44L36 55L41 44"/>
  </g>
  <circle class="svg-anim-blink" cx="15" cy="18" r="1.8" fill="currentColor" stroke="none"/>
  <circle class="svg-anim-blink svg-anim-delay-1" cx="58" cy="22" r="1.6" fill="currentColor" stroke="none"/>
  <circle class="svg-anim-blink svg-anim-delay-2" cx="56" cy="54" r="1.5" fill="currentColor" stroke="none"/>
</svg>`,
  strategy: `
<svg class="svg-sprite svg-sprite--perk" viewBox="0 0 72 72" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12 50L36 38L60 50L36 62Z" stroke-opacity="0.55"/>
  <path d="M24 44L48 56M48 44L24 56" stroke-opacity="0.35"/>
  <g class="svg-anim-bob">
    <path d="M25 36V19L29 19V24H33V19H39V24H43V19H47V36"/>
    <path d="M29 36V44H43V36"/>
    <rect x="33.5" y="34" width="5" height="9" rx="1"/>
  </g>
  <line x1="36" y1="19" x2="36" y2="10"/>
  <path class="svg-anim-wave" d="M36 10L47 13.5L36 17"/>
</svg>`
};

const UI_ICONS = {
  close: `
<svg class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <line x1="5" y1="5" x2="19" y2="19"/>
  <line x1="19" y1="5" x2="5" y2="19"/>
</svg>`,
  copy: `
<svg class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="9" y="9" width="11" height="11" rx="1.5"/>
  <path d="M5 15H4.5C3.7 15 3 14.3 3 13.5V4.5C3 3.7 3.7 3 4.5 3H13.5C14.3 3 15 3.7 15 4.5V5"/>
</svg>`,
  external: `
<svg class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M14 4H20V10"/>
  <line x1="10" y1="14" x2="20" y2="4"/>
  <path d="M18 14V19C18 19.6 17.6 20 17 20H5C4.4 20 4 19.6 4 19V7C4 6.4 4.4 6 5 6H10"/>
</svg>`,
  "chevron-left": `
<svg class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polyline points="15 5 8 12 15 19"/>
</svg>`,
  "chevron-right": `
<svg class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polyline points="9 5 16 12 9 19"/>
</svg>`
};

export function parseSvgNode(markup) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(markup.trim(), "image/svg+xml");
  const svg = doc.documentElement;
  return document.importNode(svg, true);
}

export function getProfileEmblemSvg() {
  return PROFILE_EMBLEM_SVG;
}

export function getAttributeSvg(key) {
  return ATTRIBUTE_SVGS[key] || ATTRIBUTE_SVGS["ai-data"];
}

export function getPerkSvg(key) {
  return PERK_SVGS[key] || PERK_SVGS.modular;
}

export function getIconSvg(name) {
  return UI_ICONS[name] || UI_ICONS.external;
}
