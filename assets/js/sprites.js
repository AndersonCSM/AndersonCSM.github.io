/* ==========================================================================
   Monochrome Phosphor SVG Sprites & HUD Icons — AndersonCSM.github.io v0.7
   Todas as ilustracoes incluem xmlns SVG e usam currentColor do tema ativo.
   ========================================================================== */

const SVG_NS = "http://www.w3.org/2000/svg";

const PROFILE_EMBLEM_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--emblem" viewBox="0 0 96 96" fill="none" aria-hidden="true">
  <text x="48" y="51" text-anchor="middle" dominant-baseline="central" font-family="'Chakra Petch', 'Segoe UI', system-ui, sans-serif" font-size="46" font-weight="700" letter-spacing="2" fill="currentColor">AC</text>
</svg>`;

const ATTRIBUTE_SVGS = {
  "ai-data": `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--attr" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--attr" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M18 34C12.8 34 9 30.2 9 25.5C9 21 12.4 17.5 16.8 17.2C18.6 11.8 23.6 8 29.5 8C36.6 8 42.4 13.5 42.9 20.5C47.5 21 51 24.8 51 29.5C51 32 50 34 48 34"/>
  <rect class="svg-anim-float" x="14" y="38" width="36" height="8" rx="1.5"/>
  <rect x="14" y="49" width="36" height="8" rx="1.5"/>
  <circle class="svg-anim-blink" cx="20" cy="42" r="1.4" fill="currentColor" stroke="none"/>
  <circle class="svg-anim-blink svg-anim-delay-1" cx="20" cy="53" r="1.4" fill="currentColor" stroke="none"/>
  <path d="M28 42H44M28 53H44"/>
  <path class="svg-anim-scan" d="M32 26V36M28 30L32 26L36 30"/>
</svg>`,
  edge: `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--attr" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="18" y="18" width="28" height="28" rx="2.5"/>
  <rect x="24" y="24" width="16" height="16" rx="1.5" stroke-opacity="0.7"/>
  <path d="M24 18V10M32 18V10M40 18V10M24 46V54M32 46V54M40 46V54"/>
  <path d="M18 24H10M18 32H10M18 40H10M46 24H54M46 32H54M46 40H54"/>
  <path class="svg-anim-pulse" d="M26 32H29L31 27L34 37L36 32H39" stroke-width="1.8"/>
</svg>`,
  silicon: `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--attr" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="10" y="12" width="44" height="40" rx="3" stroke-opacity="0.45"/>
  <path class="svg-anim-scan" d="M14 26H22V18H30V26H38V18H46V26H50"/>
  <path d="M14 38H24V44H34V38H44V44H50" stroke-opacity="0.85"/>
  <path d="M22 26V38M38 26V38" stroke-dasharray="2.5 2.5" stroke-opacity="0.7"/>
  <circle class="svg-anim-blink" cx="32" cy="32" r="2.2" fill="currentColor" stroke="none"/>
</svg>`
};

const PERK_SVGS = {
  modular: `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--perk" viewBox="0 0 72 72" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <g>
    <path d="M10 18H23L28 23V48H10V18Z" fill="currentColor" fill-opacity="0.08"/>
    <path d="M23 18V23H28"/>
    <line x1="14" y1="29" x2="24" y2="29"/>
    <line x1="14" y1="35" x2="24" y2="35"/>
    <line x1="14" y1="41" x2="21" y2="41"/>
  </g>
  <g class="svg-anim-pulse">
    <line x1="30" y1="35" x2="42" y2="35" stroke-width="2.2"/>
    <polyline points="38,30.5 42.5,35 38,39.5" stroke-width="2.2"/>
  </g>
  <rect x="44" y="21" width="19" height="31" rx="1.5" stroke-dasharray="3 2.5" stroke-opacity="0.45"/>
  <g class="svg-anim-bob">
    <path d="M44 22H57L62 27V52H44V22Z" fill="currentColor" fill-opacity="0.14"/>
    <path d="M57 22V27H62"/>
    <line x1="48" y1="33" x2="58" y2="33"/>
    <line x1="48" y1="39" x2="58" y2="39"/>
    <line x1="48" y1="45" x2="55" y2="45"/>
  </g>
  <circle class="svg-anim-blink" cx="62" cy="16" r="1.9" fill="currentColor" stroke="none"/>
  <line x1="10" y1="59" x2="62" y2="59" stroke-opacity="0.38" stroke-dasharray="3 3"/>
</svg>`,
  scifi: `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--perk" viewBox="0 0 72 72" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--perk" viewBox="0 0 72 72" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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

const GIG_SVGS = {
  "neural-networks": `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--gig" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M16 16L32 12M16 16L32 32M16 32L32 12M16 32L32 32M16 32L32 52M16 48L32 32M16 48L32 52" stroke-opacity="0.58"/>
  <path d="M32 12L49 22M32 32L49 22M32 32L49 42M32 52L49 42" stroke-opacity="0.58"/>
  <circle class="svg-anim-node" cx="14" cy="16" r="3.5"/>
  <circle class="svg-anim-node" cx="14" cy="32" r="3.5"/>
  <circle class="svg-anim-node" cx="14" cy="48" r="3.5"/>
  <circle class="svg-anim-node svg-anim-delay-1" cx="32" cy="12" r="3.8"/>
  <circle class="svg-anim-pulse" cx="32" cy="32" r="4.5" fill="currentColor" fill-opacity="0.18"/>
  <circle class="svg-anim-node svg-anim-delay-1" cx="32" cy="52" r="3.8"/>
  <circle class="svg-anim-node svg-anim-delay-2" cx="50" cy="22" r="4"/>
  <circle class="svg-anim-node svg-anim-delay-2" cx="50" cy="42" r="4"/>
</svg>`,
  "distributed-systems": `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--gig" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M32 20L15 41M32 20L49 41M15 41H49" stroke-dasharray="3 2.5" stroke-opacity="0.65"/>
  <rect class="svg-anim-float" x="21" y="9" width="22" height="11" rx="2"/>
  <circle class="svg-anim-blink" cx="27" cy="14.5" r="1.4" fill="currentColor" stroke="none"/>
  <line x1="32" y1="14.5" x2="39" y2="14.5"/>
  <rect x="6" y="41" width="20" height="12" rx="2"/>
  <circle class="svg-anim-blink svg-anim-delay-1" cx="11.5" cy="47" r="1.4" fill="currentColor" stroke="none"/>
  <line x1="16" y1="47" x2="22" y2="47"/>
  <rect x="38" y="41" width="20" height="12" rx="2"/>
  <circle class="svg-anim-blink svg-anim-delay-2" cx="43.5" cy="47" r="1.4" fill="currentColor" stroke="none"/>
  <line x1="48" y1="47" x2="54" y2="47"/>
  <circle class="svg-anim-pulse" cx="32" cy="34" r="3" fill="currentColor" fill-opacity="0.25"/>
</svg>`,
  "data-science": `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--gig" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polyline points="10 12 10 52 54 52" stroke-opacity="0.72"/>
  <rect x="16" y="34" width="7" height="18" fill="currentColor" fill-opacity="0.14"/>
  <rect x="27" y="26" width="7" height="26" fill="currentColor" fill-opacity="0.22"/>
  <rect class="svg-anim-scan" x="38" y="18" width="7" height="34" fill="currentColor" fill-opacity="0.3"/>
  <polyline class="svg-anim-pulse" points="16 28 29 19 41 12 51 16"/>
  <circle class="svg-anim-blink" cx="51" cy="16" r="2.6" fill="currentColor" stroke="none"/>
</svg>`,
  "control-systems": `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--gig" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <line x1="8" y1="49" x2="56" y2="49" stroke-opacity="0.55"/>
  <rect x="20" y="39" width="24" height="10" rx="1.5" fill="currentColor" fill-opacity="0.16"/>
  <circle cx="25" cy="51.5" r="2.8"/>
  <circle cx="39" cy="51.5" r="2.8"/>
  <g class="svg-anim-tilt">
    <line x1="32" y1="39" x2="38" y2="15" stroke-width="2.4"/>
    <circle cx="39" cy="13" r="4.5" fill="currentColor" fill-opacity="0.22"/>
  </g>
  <path class="svg-anim-pulse" d="M12 22L19 22M16 19L19 22L16 25" stroke-width="1.8"/>
  <path class="svg-anim-pulse svg-anim-delay-1" d="M52 22L45 22M48 19L45 22L48 25" stroke-width="1.8"/>
</svg>`,
  "riscv-processor": `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--gig" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="16" y="16" width="32" height="32" rx="2.5"/>
  <rect x="22" y="22" width="9" height="9" fill="currentColor" fill-opacity="0.16"/>
  <rect x="33" y="22" width="9" height="9"/>
  <rect x="22" y="33" width="20" height="9" fill="currentColor" fill-opacity="0.1"/>
  <path d="M22 16V9M32 16V9M42 16V9M22 48V55M32 48V55M42 48V55"/>
  <path d="M16 22H9M16 32H9M16 42H9M48 22H55M48 32H55M48 42H55"/>
  <circle class="svg-anim-blink" cx="37.5" cy="26.5" r="1.6" fill="currentColor" stroke="none"/>
  <line class="svg-anim-scan" x1="25" y1="37.5" x2="39" y2="37.5" stroke-width="1.6"/>
</svg>`,
  "file-compression": `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite svg-sprite--gig" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M32 14L18 28M32 14L46 28M18 28L12 38M18 28L25 38M46 28L39 38M46 28L52 38" stroke-opacity="0.72"/>
  <circle cx="32" cy="12" r="3.5" fill="currentColor" fill-opacity="0.22"/>
  <circle cx="18" cy="28" r="2.6"/>
  <circle cx="46" cy="28" r="2.6"/>
  <circle cx="12" cy="39" r="2"/>
  <circle cx="25" cy="39" r="2"/>
  <circle cx="39" cy="39" r="2"/>
  <circle cx="52" cy="39" r="2"/>
  <path class="svg-anim-pulse" d="M18 46H46L41 55H23L18 46Z" fill="currentColor" fill-opacity="0.16"/>
  <line class="svg-anim-blink" x1="27" y1="50.5" x2="37" y2="50.5"/>
</svg>`
};

const UI_ICONS = {
  download: `
<svg xmlns="http://www.w3.org/2000/svg" class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12 4V15"/>
  <polyline points="7 10 12 15 17 10"/>
  <path d="M5 19H19"/>
</svg>`,
  close: `
<svg xmlns="http://www.w3.org/2000/svg" class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <line x1="5" y1="5" x2="19" y2="19"/>
  <line x1="19" y1="5" x2="5" y2="19"/>
</svg>`,
  copy: `
<svg xmlns="http://www.w3.org/2000/svg" class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="9" y="9" width="11" height="11" rx="1.5"/>
  <path d="M5 15H4.5C3.7 15 3 14.3 3 13.5V4.5C3 3.7 3.7 3 4.5 3H13.5C14.3 3 15 3.7 15 4.5V5"/>
</svg>`,
  external: `
<svg xmlns="http://www.w3.org/2000/svg" class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M14 4H20V10"/>
  <line x1="10" y1="14" x2="20" y2="4"/>
  <path d="M18 14V19C18 19.6 17.6 20 17 20H5C4.4 20 4 19.6 4 19V7C4 6.4 4.4 6 5 6H10"/>
</svg>`,
  "chevron-left": `
<svg xmlns="http://www.w3.org/2000/svg" class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polyline points="15 5 8 12 15 19"/>
</svg>`,
  "chevron-right": `
<svg xmlns="http://www.w3.org/2000/svg" class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polyline points="9 5 16 12 9 19"/>
</svg>`,
  "chevron-down": `
<svg xmlns="http://www.w3.org/2000/svg" class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polyline points="6 9 12 15 18 9"/>
</svg>`
};

export function parseSvgNode(markup) {
  let safeMarkup = String(markup || "").trim();
  if (!/\sxmlns=/.test(safeMarkup)) {
    safeMarkup = safeMarkup.replace(/^<svg\b/, `<svg xmlns="${SVG_NS}"`);
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(safeMarkup, "image/svg+xml");
  const parseError = doc.querySelector("parsererror");
  const svg = doc.documentElement;

  if (parseError || !svg || svg.namespaceURI !== SVG_NS) {
    throw new Error("Invalid SVG markup or namespace in sprites.js");
  }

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

export function getGigSvg(key) {
  return GIG_SVGS[key] || GIG_SVGS["neural-networks"];
}

export function getIconSvg(name) {
  return UI_ICONS[name] || UI_ICONS.external;
}
