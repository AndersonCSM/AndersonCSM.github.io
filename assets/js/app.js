/* ==========================================================================
   Pip-Boy & Cyberdeck Controller — AndersonCSM.github.io v3.0
   ========================================================================== */

import {
  PROFILE,
  THEMES,
  TABS,
  UI,
  PILLARS,
  PERKS,
  FEATURED_PROJECTS,
  REPO_INDEX,
  STACK_GROUPS,
  CAREER_SUMMARY,
  EXPERIENCE,
  EDUCATION,
  COURSES,
  RESUME_PRINT
} from "./data.js";
import { setSfxEnabled, playSfx, unlockAudioOnFirstGesture } from "./audio.js";
import { createTelemetryScope } from "./telemetry.js";
import {
  parseSvgNode,
  getProfileEmblemSvg,
  getAttributeSvg,
  getPerkSvg,
  getIconSvg
} from "./sprites.js";

const STORAGE_KEYS = {
  lang: "acsm_lang",
  theme: "acsm_theme",
  crt: "acsm_crt",
  booted: "acsm_booted_v3"
};

const REPOS_PER_PAGE = 5;

const state = {
  lang: resolveInitialLang(),
  theme: resolveInitialTheme(),
  crt: resolveInitialCrt(),
  sfx: true,
  activeTab: resolveInitialTab(),
  activeFilter: "all",
  searchQuery: "",
  repoPage: 1,
  signalMode: "rv32i",
  carouselIndex: 0,
  activeProjectId: null,
  activeStackItemId: null
};

let telemetryScope = null;
let bootTimers = [];
let toastTimer = null;
let carouselTimer = null;
let carouselPaused = false;

let modalHistoryPushed = false;
let closingFromPopstate = false;
let ignoreNextPopstate = false;

function resolveInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang === "pt" || urlLang === "en") return urlLang;

  const saved = localStorage.getItem(STORAGE_KEYS.lang);
  if (saved === "pt" || saved === "en") return saved;

  return "en";
}

function resolveInitialTheme() {
  const current = document.documentElement.dataset.theme;
  if (THEMES.some((t) => t.id === current)) return current;
  return Math.random() < 0.5 ? "cyber-vault" : "pip-green";
}

function resolveInitialCrt() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return "off";
  const saved = localStorage.getItem(STORAGE_KEYS.crt);
  return saved === "off" ? "off" : "on";
}

function resolveInitialTab() {
  const hash = window.location.hash.replace("#", "").toLowerCase();
  return TABS.includes(hash) ? hash : "stat";
}

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function setIcon(button, iconName) {
  if (!button) return;
  button.textContent = "";
  button.appendChild(parseSvgNode(getIconSvg(iconName)));
}

function isMobileLayout() {
  return window.matchMedia("(max-width: 820px)").matches;
}

function getCarouselVisibleCount() {
  if (window.matchMedia("(max-width: 820px)").matches) return 1;
  if (window.matchMedia("(max-width: 1024px)").matches) return 2;
  return 3;
}

function showToast(message) {
  const toast = document.getElementById("hud-toast");
  if (!toast) return;

  if (toastTimer) {
    window.clearTimeout(toastTimer);
    toastTimer = null;
  }

  toast.textContent = message;
  toast.classList.add("is-visible");

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    toastTimer = null;
  }, 2800);
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(area);
  return ok;
}

function applyControls() {
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.dataset.crt = state.crt;

  const themeBtn = document.getElementById("theme-toggle");
  const crtBtn = document.getElementById("crt-toggle");
  const sfxBtn = document.getElementById("sfx-toggle");
  const copy = UI[state.lang].controls;
  const activeTheme = THEMES.find((t) => t.id === state.theme) || THEMES[0];

  if (themeBtn) {
    themeBtn.textContent = activeTheme.label;
  }

  if (crtBtn) {
    crtBtn.textContent = state.crt === "on" ? copy.crtOn : copy.crtOff;
    crtBtn.setAttribute("aria-pressed", String(state.crt === "on"));
  }

  if (sfxBtn) {
    sfxBtn.textContent = state.sfx ? copy.sfxOn : copy.sfxOff;
    sfxBtn.setAttribute("aria-pressed", String(state.sfx));
  }

  if (telemetryScope) {
    telemetryScope.refresh();
  }
}

function applyStaticTranslations() {
  const dict = UI[state.lang];
  document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en";
  document.title = dict.metaTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.metaDescription);

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    const value = getNestedValue(dict, key);
    if (typeof value === "string") {
      node.textContent = value;
    }
  });

  const degreeEl = document.getElementById("profile-degree");
  if (degreeEl) degreeEl.textContent = PROFILE.degree[state.lang];

  const internshipEl = document.getElementById("profile-internship");
  if (internshipEl) internshipEl.textContent = PROFILE.internship[state.lang];

  const searchInput = document.getElementById("project-search");
  if (searchInput) searchInput.placeholder = dict.proj.searchPlaceholder;

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.textContent = state.lang === "pt" ? "PT | en" : "pt | EN";
    langBtn.setAttribute("aria-label", `${dict.controls.langLabel}: ${state.lang.toUpperCase()}`);
  }

  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  if (prevBtn) prevBtn.setAttribute("aria-label", dict.stat.carouselPrev);
  if (nextBtn) nextBtn.setAttribute("aria-label", dict.stat.carouselNext);

  const projectClose = document.getElementById("dialog-close");
  const stackClose = document.getElementById("stack-dialog-close");
  if (projectClose) projectClose.setAttribute("aria-label", dict.modal.closeLabel);
  if (stackClose) stackClose.setAttribute("aria-label", dict.modal.closeLabel);

  updateTelemetryCaption();
}

function renderAvatar() {
  const emblemSlot = document.getElementById("avatar-emblem");
  const img = document.getElementById("profile-avatar");
  if (!emblemSlot || !img) return;

  emblemSlot.textContent = "";
  emblemSlot.appendChild(parseSvgNode(getProfileEmblemSvg()));

  if (PROFILE.avatarUrl && PROFILE.avatarUrl.trim() !== "") {
    img.src = PROFILE.avatarUrl;
    img.classList.remove("is-hidden");
    emblemSlot.classList.add("is-hidden");
  } else {
    img.classList.add("is-hidden");
    emblemSlot.classList.remove("is-hidden");
  }
}

function activateTab(tabId, options = {}) {
  const { updateHash = true, animate = true, sound = false } = options;
  if (!TABS.includes(tabId)) return;

  state.activeTab = tabId;

  document.querySelectorAll(".pip-tab").forEach((btn) => {
    const selected = btn.dataset.tab === tabId;
    btn.setAttribute("aria-selected", String(selected));
    btn.setAttribute("tabindex", selected ? "0" : "-1");
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const isTarget = panel.dataset.panel === tabId;
    panel.classList.toggle("is-active", isTarget);
    panel.classList.remove("is-glitching");

    if (isTarget && animate && !isMobileLayout()) {
      void panel.offsetWidth;
      panel.classList.add("is-glitching");
    }
  });

  if (updateHash && window.location.hash !== `#${tabId}`) {
    window.history.replaceState(null, "", `#${tabId}`);
  }

  if (isMobileLayout()) {
    const targetPanel = document.getElementById(`panel-${tabId}`);
    if (targetPanel && options.scrollMobile) {
      targetPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  if (telemetryScope) {
    if (tabId === "stack" || isMobileLayout()) {
      telemetryScope.start();
    } else {
      telemetryScope.stop();
    }
  }

  if (tabId === "stat" || isMobileLayout()) {
    startCarouselAutoplay();
  } else {
    stopCarouselAutoplay();
  }

  if (sound) {
    playSfx("tab");
  }
}

function runBootSequence() {
  const overlay = document.getElementById("boot-screen");
  const logEl = document.getElementById("boot-log");
  const barEl = document.getElementById("boot-progress-bar");
  const skipBtn = document.getElementById("boot-skip");
  if (!overlay || !logEl || !barEl) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const alreadyBooted = sessionStorage.getItem(STORAGE_KEYS.booted) === "1";

  if (prefersReduced || alreadyBooted) {
    overlay.classList.add("is-hidden");
    return;
  }

  const lines = UI[state.lang].boot.lines;
  logEl.textContent = "";
  barEl.style.width = "0%";
  overlay.classList.remove("is-hidden");

  const finishBoot = () => {
    bootTimers.forEach((id) => window.clearTimeout(id));
    bootTimers = [];
    sessionStorage.setItem(STORAGE_KEYS.booted, "1");
    overlay.classList.add("is-hidden");
    document.removeEventListener("keydown", onBootKey);
  };

  const onBootKey = (event) => {
    if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
      finishBoot();
    }
  };

  document.addEventListener("keydown", onBootKey);
  overlay.addEventListener("click", finishBoot, { once: true });
  if (skipBtn) {
    skipBtn.addEventListener("click", finishBoot, { once: true });
  }

  lines.forEach((line, index) => {
    const tId = window.setTimeout(() => {
      logEl.appendChild(createEl("p", `boot-log__line boot-log__line--${line.type}`, line.text));
      const pct = Math.round(((index + 1) / lines.length) * 100);
      barEl.style.width = `${pct}%`;
    }, index * 220);
    bootTimers.push(tId);
  });

  const endTimer = window.setTimeout(finishBoot, 1150);
  bootTimers.push(endTimer);
}

/* ==========================================================================
   Featured Gigs Carousel on STAT
   ========================================================================== */

function updateCarouselTransform() {
  const track = document.getElementById("stat-carousel-track");
  if (!track) return;

  const visible = getCarouselVisibleCount();
  const maxIndex = Math.max(0, FEATURED_PROJECTS.length - visible);
  state.carouselIndex = Math.min(Math.max(0, state.carouselIndex), maxIndex);

  const firstCard = track.querySelector(".carousel-card");
  if (!firstCard) return;

  const gap = 16;
  const offset = state.carouselIndex * (firstCard.getBoundingClientRect().width + gap);
  track.style.transform = `translateX(-${offset}px)`;

  document.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
    dot.classList.toggle("is-active", idx === state.carouselIndex);
    dot.setAttribute("aria-pressed", String(idx === state.carouselIndex));
  });
}

function renderCarouselDots() {
  const dotsWrap = document.getElementById("carousel-dots");
  if (!dotsWrap) return;

  const visible = getCarouselVisibleCount();
  const maxIndex = Math.max(0, FEATURED_PROJECTS.length - visible);
  dotsWrap.textContent = "";

  for (let i = 0; i <= maxIndex; i += 1) {
    const dot = createEl("button", i === state.carouselIndex ? "carousel-dot is-active" : "carousel-dot");
    dot.type = "button";
    dot.setAttribute("aria-label", `Slide ${i + 1}`);
    dot.setAttribute("aria-pressed", String(i === state.carouselIndex));
    dot.addEventListener("click", () => {
      playSfx("click");
      state.carouselIndex = i;
      updateCarouselTransform();
    });
    dotsWrap.appendChild(dot);
  }
}

function renderCarousel() {
  const track = document.getElementById("stat-carousel-track");
  if (!track) return;

  const copy = UI[state.lang].proj;
  track.textContent = "";

  FEATURED_PROJECTS.forEach((project) => {
    const card = createEl("article", "hud-panel carousel-card");
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `${project.title[state.lang]} — ${copy.cardHint}`);

    const top = createEl("div", "project-card__top");
    top.appendChild(createEl("span", "project-card__id", project.id));
    top.appendChild(createEl("span", "project-status", project.track[state.lang]));
    card.appendChild(top);

    card.appendChild(createEl("h3", "project-card__title", project.title[state.lang]));
    card.appendChild(createEl("p", "carousel-card__desc", project.summary[state.lang]));

    const open = () => openProjectModal(project.id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });

    track.appendChild(card);
  });

  renderCarouselDots();
  window.requestAnimationFrame(updateCarouselTransform);
}

function stepCarousel(delta) {
  const visible = getCarouselVisibleCount();
  const maxIndex = Math.max(0, FEATURED_PROJECTS.length - visible);
  if (maxIndex === 0) return;

  state.carouselIndex += delta;
  if (state.carouselIndex > maxIndex) state.carouselIndex = 0;
  if (state.carouselIndex < 0) state.carouselIndex = maxIndex;
  updateCarouselTransform();
}

function startCarouselAutoplay() {
  stopCarouselAutoplay();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || document.hidden) return;

  carouselTimer = window.setInterval(() => {
    if (!carouselPaused && !getOpenDialog()) {
      stepCarousel(1);
    }
  }, 4200);
}

function stopCarouselAutoplay() {
  if (carouselTimer !== null) {
    window.clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

/* ==========================================================================
   Compact Terminal
   ========================================================================== */

function renderConsoleBoot() {
  const output = document.getElementById("console-output");
  const commandsWrap = document.getElementById("console-commands");
  if (!output || !commandsWrap) return;

  const consoleCopy = UI[state.lang].console;
  output.textContent = "";

  consoleCopy.bootLines.forEach((line) => {
    output.appendChild(createEl("p", `console-line console-line--${line.type}`, line.text));
  });

  commandsWrap.textContent = "";
  consoleCopy.commands.forEach((cmd) => {
    const btn = createEl("button", "console-cmd-btn", `$ ${cmd.label}`);
    btn.type = "button";
    btn.addEventListener("click", () => {
      playSfx("click");
      runConsoleCommand(cmd.id);
    });
    commandsWrap.appendChild(btn);
  });
}

function runConsoleCommand(cmdId) {
  const output = document.getElementById("console-output");
  if (!output) return;

  if (cmdId === "clear") {
    renderConsoleBoot();
    return;
  }

  const lines = UI[state.lang].console.responses[cmdId];
  if (!lines) return;

  lines.forEach((line, index) => {
    const cls = index === 0 ? "console-line console-line--cmd" : "console-line";
    output.appendChild(createEl("p", cls, line));
  });

  output.scrollTop = output.scrollHeight;
}

/* ==========================================================================
   Attributes & PERKS with Phosphor SVG Sprites
   ========================================================================== */

function renderPillars() {
  const grid = document.getElementById("pillars-grid");
  if (!grid) return;

  grid.textContent = "";
  PILLARS.forEach((pillar) => {
    const card = createEl("article", "hud-panel pillar-card");

    const head = createEl("div", "pillar-card__head");
    head.appendChild(createEl("span", "pillar-card__code", pillar.code));
    head.appendChild(parseSvgNode(getAttributeSvg(pillar.iconKey)));
    card.appendChild(head);

    card.appendChild(createEl("h3", "pillar-card__title", pillar.title[state.lang]));
    card.appendChild(createEl("p", "pillar-card__desc", pillar.description[state.lang]));
    grid.appendChild(card);
  });
}

function renderPerks() {
  const grid = document.getElementById("perks-grid");
  if (!grid) return;

  grid.textContent = "";
  PERKS.forEach((perk) => {
    const card = createEl("article", "hud-panel perk-card");

    const art = createEl("div", "perk-card__art");
    art.appendChild(parseSvgNode(getPerkSvg(perk.iconKey)));
    card.appendChild(art);

    const body = createEl("div", "perk-card__body");
    body.appendChild(createEl("span", "perk-card__tag", perk.tag));
    body.appendChild(createEl("h3", "perk-card__title", perk.title[state.lang]));
    body.appendChild(createEl("p", "perk-card__desc", perk.description[state.lang]));
    card.appendChild(body);

    grid.appendChild(card);
  });
}

/* ==========================================================================
   GIGS Panel — Clickable Project Cards & Paginated Repo List (5 per page)
   ========================================================================== */

function matchesSearch(textParts) {
  const q = state.searchQuery.trim().toLowerCase();
  if (!q) return true;
  return textParts.join(" ").toLowerCase().includes(q);
}

function renderProjectFilters() {
  const bar = document.getElementById("project-filters");
  if (!bar) return;

  const filters = UI[state.lang].proj.filters;
  bar.textContent = "";

  filters.forEach((filter) => {
    const countFeatured = filter.id === "all"
      ? FEATURED_PROJECTS.length
      : FEATURED_PROJECTS.filter((p) => p.category === filter.id).length;
    const countCatalog = filter.id === "all"
      ? REPO_INDEX.length
      : REPO_INDEX.filter((r) => r.category === filter.id).length;
    const total = countFeatured + countCatalog;

    const btn = createEl(
      "button",
      filter.id === state.activeFilter ? "filter-btn is-active" : "filter-btn",
      `${filter.label} [${total}]`
    );
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(filter.id === state.activeFilter));
    btn.addEventListener("click", () => {
      playSfx("click");
      state.activeFilter = filter.id;
      state.repoPage = 1;
      renderProjectFilters();
      renderProjects();
      renderRepoIndex();
    });
    bar.appendChild(btn);
  });
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const copy = UI[state.lang].proj;
  const filtered = FEATURED_PROJECTS.filter((project) => {
    const catOk = state.activeFilter === "all" || project.category === state.activeFilter;
    const searchOk = matchesSearch([
      project.title[state.lang],
      project.summary[state.lang],
      project.track[state.lang],
      ...project.tags
    ]);
    return catOk && searchOk;
  });

  grid.textContent = "";

  if (filtered.length === 0) {
    grid.appendChild(createEl("p", "empty-state", copy.emptyFeatured));
    return;
  }

  filtered.forEach((project) => {
    const card = createEl("article", "hud-panel project-card project-card--clickable");
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `${project.title[state.lang]} — ${copy.cardHint}`);

    const open = () => openProjectModal(project.id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });

    const top = createEl("div", "project-card__top");
    top.appendChild(createEl("span", "project-card__id", project.id));
    top.appendChild(createEl("span", "project-status", copy.statusLive));
    card.appendChild(top);

    card.appendChild(createEl("h3", "project-card__title", project.title[state.lang]));
    card.appendChild(createEl("p", "project-card__desc", project.summary[state.lang]));

    const tags = createEl("ul", "tag-list");
    project.tags.forEach((tag) => {
      tags.appendChild(createEl("li", "tag", tag));
    });
    card.appendChild(tags);

    const footer = createEl("div", "project-card__footer");
    footer.appendChild(createEl("span", "project-card__track", project.track[state.lang]));

    const actions = createEl("div", "project-card__actions");
    const repoLink = createEl("a", "repo-ext-link");
    repoLink.href = project.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.appendChild(createEl("span", "", copy.source));
    repoLink.appendChild(parseSvgNode(getIconSvg("external")));
    repoLink.addEventListener("click", (event) => {
      event.stopPropagation();
      playSfx("click");
    });
    repoLink.addEventListener("keydown", (event) => {
      event.stopPropagation();
    });
    actions.appendChild(repoLink);

    footer.appendChild(actions);
    card.appendChild(footer);
    grid.appendChild(card);
  });
}

function renderRepoPagination(totalPages) {
  const nav = document.getElementById("repo-pagination");
  if (!nav) return;

  const copy = UI[state.lang].proj;
  nav.textContent = "";
  if (totalPages <= 1) return;

  const prevBtn = createEl("button", "filter-btn", copy.pagePrev);
  prevBtn.type = "button";
  prevBtn.disabled = state.repoPage <= 1;
  prevBtn.addEventListener("click", () => {
    if (state.repoPage <= 1) return;
    playSfx("click");
    state.repoPage -= 1;
    renderRepoIndex();
  });
  nav.appendChild(prevBtn);

  for (let p = 1; p <= totalPages; p += 1) {
    const pageBtn = createEl("button", p === state.repoPage ? "filter-btn is-active" : "filter-btn", String(p));
    pageBtn.type = "button";
    pageBtn.setAttribute("aria-current", p === state.repoPage ? "page" : "false");
    pageBtn.addEventListener("click", () => {
      if (state.repoPage === p) return;
      playSfx("click");
      state.repoPage = p;
      renderRepoIndex();
    });
    nav.appendChild(pageBtn);
  }

  const nextBtn = createEl("button", "filter-btn", copy.pageNext);
  nextBtn.type = "button";
  nextBtn.disabled = state.repoPage >= totalPages;
  nextBtn.addEventListener("click", () => {
    if (state.repoPage >= totalPages) return;
    playSfx("click");
    state.repoPage += 1;
    renderRepoIndex();
  });
  nav.appendChild(nextBtn);

  const statusText = copy.pageStatus
    .replace("{current}", String(state.repoPage))
    .replace("{total}", String(totalPages));
  nav.appendChild(createEl("span", "pagination-status", statusText));
}

function renderRepoIndex() {
  const list = document.getElementById("repo-index-grid");
  const countEl = document.getElementById("repo-count");
  if (!list) return;

  const copy = UI[state.lang].proj;
  const filtered = REPO_INDEX.filter((repo) => {
    const catOk = state.activeFilter === "all" || repo.category === state.activeFilter;
    const searchOk = matchesSearch([repo.name, repo.lang, repo.desc[state.lang]]);
    return catOk && searchOk;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} / ${REPO_INDEX.length}`;
  }

  list.textContent = "";

  if (filtered.length === 0) {
    list.appendChild(createEl("p", "empty-state", copy.emptyCatalog));
    renderRepoPagination(0);
    return;
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / REPOS_PER_PAGE));
  state.repoPage = Math.min(Math.max(1, state.repoPage), totalPages);

  const start = (state.repoPage - 1) * REPOS_PER_PAGE;
  const slice = filtered.slice(start, start + REPOS_PER_PAGE);

  slice.forEach((repo) => {
    const card = createEl("a", "repo-item");
    card.href = repo.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.addEventListener("click", () => playSfx("click"));

    const head = createEl("div", "repo-item__head");
    head.appendChild(createEl("span", "repo-item__name", repo.name));
    head.appendChild(createEl("span", "repo-item__lang", repo.lang));
    card.appendChild(head);

    card.appendChild(createEl("p", "repo-item__desc", repo.desc[state.lang]));
    list.appendChild(card);
  });

  renderRepoPagination(totalPages);
}

/* ==========================================================================
   STACK Panel — Interactive Usage Cards & Signal Monitor Modes
   ========================================================================== */

function findStackItemById(itemId) {
  for (const group of STACK_GROUPS) {
    const found = group.items.find((item) => item.id === itemId);
    if (found) return { group, item: found };
  }
  return null;
}

function renderStack() {
  const grid = document.getElementById("stack-grid");
  if (!grid) return;

  const inspectHint = UI[state.lang].stack.inspectHint;
  grid.textContent = "";

  STACK_GROUPS.forEach((group) => {
    const card = createEl("article", "hud-panel stack-group");

    const head = createEl("div", "stack-group__head");
    head.appendChild(createEl("h3", "stack-group__title", group.title[state.lang]));
    head.appendChild(createEl("span", "stack-group__code", group.code));
    card.appendChild(head);

    const list = createEl("ul", "stack-items");
    group.items.forEach((item) => {
      const li = createEl("li", "");
      const btn = createEl("button", "stack-row-btn");
      btn.type = "button";
      btn.setAttribute("aria-label", `${item.name} — ${inspectHint}`);
      btn.appendChild(createEl("span", "stack-row__name", item.name));

      const meta = createEl("span", "stack-row__meta");
      meta.appendChild(createEl("span", "stack-row__level", item.level[state.lang]));
      meta.appendChild(createEl("span", "stack-row__arrow", ">"));
      btn.appendChild(meta);

      btn.addEventListener("click", () => openStackModal(item.id));
      li.appendChild(btn);
      list.appendChild(li);
    });

    card.appendChild(list);
    grid.appendChild(card);
  });
}

function updateTelemetryCaption() {
  const captionEl = document.getElementById("telemetry-caption");
  const modeInfo = UI[state.lang].stack.monitorModes[state.signalMode];
  if (captionEl && modeInfo) {
    captionEl.textContent = modeInfo.caption;
  }

  document.querySelectorAll("[data-signal-mode]").forEach((btn) => {
    const mode = btn.getAttribute("data-signal-mode");
    const active = mode === state.signalMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
    const modeCopy = UI[state.lang].stack.monitorModes[mode];
    if (modeCopy) btn.textContent = modeCopy.label;
  });
}

/* ==========================================================================
   MAP Panel — Career Summary, Institutions, Education & Courses
   ========================================================================== */

function renderCareerMap() {
  const summaryBox = document.getElementById("career-summary-box");
  if (summaryBox) {
    summaryBox.textContent = "";
    summaryBox.appendChild(createEl("span", "section-kicker", UI[state.lang].map.summaryTitle));
    summaryBox.appendChild(createEl("p", "career-summary__text", CAREER_SUMMARY[state.lang]));
  }

  const expList = document.getElementById("experience-list");
  if (expList) {
    expList.textContent = "";
    EXPERIENCE.forEach((exp) => {
      const card = createEl("article", "hud-panel timeline-card");

      const head = createEl("div", "timeline-card__head");
      const titleWrap = createEl("div", "");
      titleWrap.appendChild(createEl("h4", "timeline-card__role", exp.role[state.lang]));
      titleWrap.appendChild(createEl("p", "timeline-card__inst", exp.institution[state.lang]));

      const badges = createEl("div", "timeline-card__badges");
      badges.appendChild(createEl("span", "project-status", exp.type[state.lang]));
      badges.appendChild(createEl("span", "timeline-card__period", exp.period[state.lang]));

      head.append(titleWrap, badges);
      card.appendChild(head);
      card.appendChild(createEl("p", "timeline-card__summary", exp.summary[state.lang]));

      const bullets = createEl("ul", "timeline-card__bullets");
      exp.highlights[state.lang].forEach((point) => {
        bullets.appendChild(createEl("li", "", point));
      });
      card.appendChild(bullets);

      expList.appendChild(card);
    });
  }

  const eduGrid = document.getElementById("education-grid");
  if (eduGrid) {
    eduGrid.textContent = "";
    EDUCATION.forEach((edu) => {
      const card = createEl("article", "hud-panel edu-card");
      const head = createEl("div", "edu-card__head");
      head.appendChild(createEl("span", "project-status", edu.status[state.lang]));
      head.appendChild(createEl("span", "timeline-card__period", edu.period[state.lang]));
      card.appendChild(head);
      card.appendChild(createEl("h4", "edu-card__degree", edu.degree[state.lang]));
      card.appendChild(createEl("p", "edu-card__inst", edu.institution[state.lang]));
      eduGrid.appendChild(card);
    });
  }

  const coursesList = document.getElementById("courses-list");
  if (coursesList) {
    coursesList.textContent = "";
    COURSES.forEach((course) => {
      const item = createEl("article", "course-item");
      const meta = createEl("div", "course-item__meta");
      meta.appendChild(createEl("span", "course-item__title", course.title[state.lang]));
      meta.appendChild(createEl("span", "course-item__org", course.org));
      item.append(meta, createEl("span", "course-item__date", course.date));
      coursesList.appendChild(item);
    });
  }
}

/* ==========================================================================
   COMMS Panel — Copyable Contact Cards + Top-Right Toast
   ========================================================================== */

function createChannelCard({ label, displayValue, copyValue, externalUrl }) {
  const copy = UI[state.lang].comms;
  const card = createEl("div", "channel-card");
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-label", `${label}: ${displayValue} — ${copy.copyHint}`);

  const meta = createEl("div", "channel-row__meta");
  meta.appendChild(createEl("span", "channel-row__label", label));
  meta.appendChild(createEl("span", "channel-row__value", displayValue));
  meta.appendChild(createEl("span", "channel-row__hint", copy.copyHint));

  const actions = createEl("div", "channel-card__actions");
  const copyBadge = createEl("span", "channel-card__copy-badge");
  copyBadge.appendChild(parseSvgNode(getIconSvg("copy")));
  actions.appendChild(copyBadge);

  if (externalUrl) {
    const ext = createEl("a", "channel-card__ext-link");
    ext.href = externalUrl;
    ext.target = "_blank";
    ext.rel = "noopener noreferrer";
    ext.setAttribute("aria-label", `${copy.openExternal}: ${label}`);
    ext.appendChild(parseSvgNode(getIconSvg("external")));
    ext.addEventListener("click", (event) => {
      event.stopPropagation();
      playSfx("click");
    });
    ext.addEventListener("keydown", (event) => {
      event.stopPropagation();
    });
    actions.appendChild(ext);
  }

  const doCopy = async () => {
    try {
      await copyTextToClipboard(copyValue);
      playSfx("copy");
      showToast(copy.copiedToast.replace("{label}", label));
    } catch {
      showToast(copyValue);
    }
  };

  card.addEventListener("click", doCopy);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      doCopy();
    }
  });

  card.append(meta, actions);
  return card;
}

function renderContactChannels() {
  const wrap = document.getElementById("contact-channels");
  if (!wrap) return;

  const copy = UI[state.lang].comms;
  wrap.textContent = "";

  wrap.appendChild(
    createChannelCard({
      label: copy.githubLabel,
      displayValue: `github.com/${PROFILE.githubUser}`,
      copyValue: PROFILE.githubUrl,
      externalUrl: PROFILE.githubUrl
    })
  );

  wrap.appendChild(
    createChannelCard({
      label: copy.linkedinLabel,
      displayValue: PROFILE.linkedinUrl.replace(/^https?:\/\//, ""),
      copyValue: PROFILE.linkedinUrl,
      externalUrl: PROFILE.linkedinUrl
    })
  );

  wrap.appendChild(
    createChannelCard({
      label: copy.emailLabel,
      displayValue: PROFILE.email,
      copyValue: PROFILE.email,
      externalUrl: `mailto:${PROFILE.email}`
    })
  );
}

/* ==========================================================================
   Clean Corporate Resume Print Sheet (No Personal Phone Number)
   ========================================================================== */

function renderPrintResume() {
  const sheet = document.getElementById("print-resume-sheet");
  if (!sheet) return;

  const r = RESUME_PRINT[state.lang];
  sheet.textContent = "";

  const article = createEl("article", "resume-sheet");

  // Header
  const header = createEl("header", "resume-header");
  header.appendChild(createEl("h1", "resume-name", PROFILE.name));
  header.appendChild(createEl("p", "resume-subtitle", r.subtitle));

  const contact = createEl("div", "resume-contact");
  contact.appendChild(createEl("span", "", PROFILE.location[state.lang]));
  const emailLink = createEl("a", "", PROFILE.email);
  emailLink.href = `mailto:${PROFILE.email}`;
  contact.appendChild(emailLink);
  const liLink = createEl("a", "", PROFILE.linkedinUrl.replace(/^https?:\/\//, ""));
  liLink.href = PROFILE.linkedinUrl;
  contact.appendChild(liLink);
  const ghLink = createEl("a", "", PROFILE.githubUrl.replace(/^https?:\/\//, ""));
  ghLink.href = PROFILE.githubUrl;
  contact.appendChild(ghLink);
  header.appendChild(contact);
  article.appendChild(header);

  // Summary
  const sumSec = createEl("section", "resume-section");
  sumSec.appendChild(createEl("h2", "resume-section-title", r.summaryHeading));
  sumSec.appendChild(createEl("p", "resume-summary", CAREER_SUMMARY[state.lang]));
  article.appendChild(sumSec);

  // Experience
  const expSec = createEl("section", "resume-section");
  expSec.appendChild(createEl("h2", "resume-section-title", r.experienceHeading));
  EXPERIENCE.forEach((exp) => {
    const entry = createEl("div", "resume-entry");
    const head = createEl("div", "resume-entry-head");
    const left = createEl("div", "");
    left.appendChild(createEl("span", "resume-entry-title", exp.role[state.lang]));
    left.appendChild(createEl("span", "resume-entry-org", ` — ${exp.institution[state.lang]}`));
    head.append(left, createEl("span", "resume-entry-date", exp.period[state.lang]));
    entry.appendChild(head);

    const bullets = createEl("ul", "resume-bullets");
    bullets.appendChild(createEl("li", "", exp.summary[state.lang]));
    exp.highlights[state.lang].forEach((point) => {
      bullets.appendChild(createEl("li", "", point));
    });
    entry.appendChild(bullets);
    expSec.appendChild(entry);
  });
  article.appendChild(expSec);

  // Selected Technical Projects
  const projSec = createEl("section", "resume-section");
  projSec.appendChild(createEl("h2", "resume-section-title", r.projectsHeading));
  FEATURED_PROJECTS.forEach((proj) => {
    const entry = createEl("div", "resume-entry");
    const head = createEl("div", "resume-entry-head");
    const left = createEl("div", "");
    left.appendChild(createEl("span", "resume-entry-title", proj.title[state.lang]));
    left.appendChild(createEl("span", "resume-entry-org", ` | ${proj.tags.join(", ")}`));
    head.append(left, createEl("span", "resume-entry-date", proj.track[state.lang]));
    entry.appendChild(head);

    const bullets = createEl("ul", "resume-bullets");
    bullets.appendChild(createEl("li", "", proj.summary[state.lang]));
    entry.appendChild(bullets);
    projSec.appendChild(entry);
  });
  article.appendChild(projSec);

  // Technical Skills
  const skillsSec = createEl("section", "resume-section");
  skillsSec.appendChild(createEl("h2", "resume-section-title", r.skillsHeading));
  const skillWrap = createEl("div", "resume-skills-list");
  r.skillLines.forEach((line) => {
    const row = createEl("p", "resume-skill-row");
    row.appendChild(createEl("strong", "", `${line.label}: `));
    row.appendChild(document.createTextNode(line.value));
    skillWrap.appendChild(row);
  });
  skillsSec.appendChild(skillWrap);
  article.appendChild(skillsSec);

  // Education
  const eduSec = createEl("section", "resume-section");
  eduSec.appendChild(createEl("h2", "resume-section-title", r.educationHeading));
  EDUCATION.forEach((edu) => {
    const entry = createEl("div", "resume-entry");
    const head = createEl("div", "resume-entry-head");
    const left = createEl("div", "");
    left.appendChild(createEl("span", "resume-entry-title", edu.degree[state.lang]));
    left.appendChild(createEl("span", "resume-entry-org", ` — ${edu.institution[state.lang]}`));
    head.append(left, createEl("span", "resume-entry-date", edu.period[state.lang]));
    entry.appendChild(head);
    eduSec.appendChild(entry);
  });
  article.appendChild(eduSec);

  // Complementary Courses
  const courseSec = createEl("section", "resume-section");
  courseSec.appendChild(createEl("h2", "resume-section-title", r.coursesHeading));
  const courseWrap = createEl("div", "resume-courses-list");
  COURSES.forEach((course) => {
    const row = createEl("div", "resume-course-row");
    row.appendChild(createEl("span", "", `${course.title[state.lang]} — ${course.org}`));
    row.appendChild(createEl("span", "resume-entry-date", course.date));
    courseWrap.appendChild(row);
  });
  courseSec.appendChild(courseWrap);
  article.appendChild(courseSec);

  sheet.appendChild(article);
}

/* ==========================================================================
   Unified Modal Manager with History popstate Support
   ========================================================================== */

function getOpenDialog() {
  const projDialog = document.getElementById("project-dialog");
  if (projDialog && projDialog.open) return projDialog;
  const stackDialog = document.getElementById("stack-dialog");
  if (stackDialog && stackDialog.open) return stackDialog;
  return null;
}

function pushModalHistory(kind, id) {
  if (modalHistoryPushed) return;
  window.history.pushState({ hudModal: kind, id }, "", window.location.href);
  modalHistoryPushed = true;
}

function handleDialogCloseEvent() {
  state.activeProjectId = null;
  state.activeStackItemId = null;

  if (closingFromPopstate) {
    closingFromPopstate = false;
    modalHistoryPushed = false;
    return;
  }

  if (modalHistoryPushed) {
    modalHistoryPushed = false;
    ignoreNextPopstate = true;
    window.history.back();
  }
}

function closeDialogSafely(dialog) {
  if (!dialog || !dialog.open) return;
  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
    handleDialogCloseEvent();
  }
}

function populateProjectModal(project) {
  const copy = UI[state.lang];
  const idEl = document.getElementById("dialog-project-id");
  const titleEl = document.getElementById("dialog-project-title");
  const summaryEl = document.getElementById("dialog-project-summary");
  const highlightsTitleEl = document.getElementById("dialog-highlights-title");
  const highlightsEl = document.getElementById("dialog-project-highlights");
  const tagsEl = document.getElementById("dialog-project-tags");
  const repoSlot = document.getElementById("dialog-repo-slot");

  if (idEl) idEl.textContent = `${project.id} // ${project.track[state.lang]}`;
  if (titleEl) titleEl.textContent = project.title[state.lang];
  if (summaryEl) summaryEl.textContent = project.summary[state.lang];
  if (highlightsTitleEl) highlightsTitleEl.textContent = copy.modal.highlightsTitle;

  if (highlightsEl) {
    highlightsEl.textContent = "";
    project.highlights[state.lang].forEach((point) => {
      highlightsEl.appendChild(createEl("li", "", point));
    });
  }

  if (tagsEl) {
    tagsEl.textContent = "";
    project.tags.forEach((tag) => {
      tagsEl.appendChild(createEl("li", "tag", tag));
    });
  }

  if (repoSlot) {
    repoSlot.textContent = "";
    const link = createEl("a", "btn btn--primary", copy.modal.openRepo);
    link.href = project.repoUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    repoSlot.appendChild(link);
  }
}

function openProjectModal(projectId) {
  const dialog = document.getElementById("project-dialog");
  const project = FEATURED_PROJECTS.find((item) => item.id === projectId);
  if (!dialog || !project) return;

  const other = document.getElementById("stack-dialog");
  if (other && other.open) {
    closingFromPopstate = true;
    other.close();
  }

  state.activeProjectId = projectId;
  populateProjectModal(project);
  playSfx("modal");
  pushModalHistory("project", projectId);

  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function populateStackModal(group, item) {
  const copy = UI[state.lang].stack;
  const codeEl = document.getElementById("stack-dialog-code");
  const levelEl = document.getElementById("stack-dialog-level");
  const titleEl = document.getElementById("stack-dialog-title");
  const whereTitleEl = document.getElementById("stack-dialog-where-title");
  const whereEl = document.getElementById("stack-dialog-where");
  const purposeTitleEl = document.getElementById("stack-dialog-purpose-title");
  const purposeEl = document.getElementById("stack-dialog-purpose");
  const reposTitleEl = document.getElementById("stack-dialog-repos-title");
  const reposEl = document.getElementById("stack-dialog-repos");

  if (codeEl) codeEl.textContent = `${group.code} // ${group.title[state.lang]}`;
  if (levelEl) levelEl.textContent = item.level[state.lang];
  if (titleEl) titleEl.textContent = item.name;
  if (whereTitleEl) whereTitleEl.textContent = copy.modalWhereTitle;
  if (whereEl) whereEl.textContent = item.details.whereUsed[state.lang];
  if (purposeTitleEl) purposeTitleEl.textContent = copy.modalPurposeTitle;
  if (purposeEl) purposeEl.textContent = item.details.purpose[state.lang];
  if (reposTitleEl) reposTitleEl.textContent = copy.modalReposTitle;

  if (reposEl) {
    reposEl.textContent = "";
    item.details.repos.forEach((repo) => {
      const link = createEl("a", "repo-ext-link");
      link.href = repo.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.appendChild(createEl("span", "", repo.name));
      link.appendChild(parseSvgNode(getIconSvg("external")));
      reposEl.appendChild(link);
    });
  }
}

function openStackModal(itemId) {
  const dialog = document.getElementById("stack-dialog");
  const found = findStackItemById(itemId);
  if (!dialog || !found) return;

  const other = document.getElementById("project-dialog");
  if (other && other.open) {
    closingFromPopstate = true;
    other.close();
  }

  state.activeStackItemId = itemId;
  populateStackModal(found.group, found.item);
  playSfx("modal");
  pushModalHistory("stack", itemId);

  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function renderAll() {
  applyControls();
  applyStaticTranslations();
  renderAvatar();
  renderCarousel();
  renderConsoleBoot();
  renderPillars();
  renderPerks();
  renderProjectFilters();
  renderProjects();
  renderRepoIndex();
  renderStack();
  renderCareerMap();
  renderContactChannels();
  renderPrintResume();

  const projDialog = document.getElementById("project-dialog");
  if (projDialog && projDialog.open && state.activeProjectId) {
    const project = FEATURED_PROJECTS.find((item) => item.id === state.activeProjectId);
    if (project) populateProjectModal(project);
  }

  const stackDialog = document.getElementById("stack-dialog");
  if (stackDialog && stackDialog.open && state.activeStackItemId) {
    const found = findStackItemById(state.activeStackItemId);
    if (found) populateStackModal(found.group, found.item);
  }
}

function bindEvents() {
  setIcon(document.getElementById("carousel-prev"), "chevron-left");
  setIcon(document.getElementById("carousel-next"), "chevron-right");
  setIcon(document.getElementById("dialog-close"), "close");
  setIcon(document.getElementById("stack-dialog-close"), "close");

  const avatarImg = document.getElementById("profile-avatar");
  const emblemSlot = document.getElementById("avatar-emblem");
  if (avatarImg && emblemSlot) {
    avatarImg.addEventListener("error", () => {
      avatarImg.classList.add("is-hidden");
      emblemSlot.classList.remove("is-hidden");
    });
  }

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      playSfx("click");
      state.lang = state.lang === "pt" ? "en" : "pt";
      localStorage.setItem(STORAGE_KEYS.lang, state.lang);
      renderAll();
    });
  }

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const idx = THEMES.findIndex((t) => t.id === state.theme);
      state.theme = THEMES[(idx + 1) % THEMES.length].id;
      localStorage.setItem(STORAGE_KEYS.theme, state.theme);
      applyControls();
      playSfx("click");
    });
  }

  const crtBtn = document.getElementById("crt-toggle");
  if (crtBtn) {
    crtBtn.addEventListener("click", () => {
      state.crt = state.crt === "on" ? "off" : "on";
      localStorage.setItem(STORAGE_KEYS.crt, state.crt);
      applyControls();
      playSfx("click");
    });
  }

  const sfxBtn = document.getElementById("sfx-toggle");
  if (sfxBtn) {
    sfxBtn.addEventListener("click", () => {
      state.sfx = !state.sfx;
      setSfxEnabled(state.sfx);
      applyControls();
      if (state.sfx) playSfx("tab");
    });
  }

  document.querySelectorAll(".pip-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activateTab(btn.dataset.tab, { updateHash: true, animate: true, sound: true, scrollMobile: true });
    });
  });

  document.querySelectorAll("[data-tab-jump]").forEach((el) => {
    el.addEventListener("click", (event) => {
      const target = el.getAttribute("data-tab-jump");
      if (!target) return;
      event.preventDefault();
      activateTab(target, { updateHash: true, animate: true, sound: true, scrollMobile: true });
    });
  });

  const tablist = document.getElementById("pip-tablist");
  if (tablist) {
    tablist.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const idx = TABS.indexOf(state.activeTab);
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const next = TABS[(idx + delta + TABS.length) % TABS.length];
      activateTab(next, { updateHash: true, animate: true, sound: true });
      const nextBtn = document.getElementById(`tab-${next}`);
      if (nextBtn) nextBtn.focus();
    });
  }

  // Carousel controls and hover pause
  const carouselWrap = document.getElementById("stat-carousel-wrap");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      playSfx("click");
      stepCarousel(-1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      playSfx("click");
      stepCarousel(1);
    });
  }
  if (carouselWrap) {
    carouselWrap.addEventListener("mouseenter", () => {
      carouselPaused = true;
    });
    carouselWrap.addEventListener("mouseleave", () => {
      carouselPaused = false;
    });
    carouselWrap.addEventListener("focusin", () => {
      carouselPaused = true;
    });
    carouselWrap.addEventListener("focusout", () => {
      carouselPaused = false;
    });
  }

  // Signal Monitor mode selectors
  document.querySelectorAll("[data-signal-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-signal-mode");
      if (!mode) return;
      playSfx("click");
      state.signalMode = mode;
      if (telemetryScope) telemetryScope.setMode(mode);
      updateTelemetryCaption();
    });
  });

  // Keyboard shortcuts 1-5
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (getOpenDialog()) return;

    const num = Number(event.key);
    if (num >= 1 && num <= TABS.length) {
      activateTab(TABS[num - 1], { updateHash: true, animate: true, sound: true });
    }
  });

  window.addEventListener("popstate", () => {
    if (ignoreNextPopstate) {
      ignoreNextPopstate = false;
      return;
    }
    const openDialog = getOpenDialog();
    if (openDialog) {
      closingFromPopstate = true;
      openDialog.close();
    }
  });

  window.addEventListener("hashchange", () => {
    if (getOpenDialog()) return;
    const next = resolveInitialTab();
    if (next !== state.activeTab) {
      activateTab(next, { updateHash: false, animate: true, sound: false });
    }
  });

  window.addEventListener("resize", () => {
    renderCarouselDots();
    updateCarouselTransform();
  });

  const searchInput = document.getElementById("project-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      state.repoPage = 1;
      renderProjects();
      renderRepoIndex();
    });
  }

  const printBtn = document.getElementById("print-resume");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      playSfx("click");
      renderPrintResume();
      window.print();
    });
  }

  const projDialog = document.getElementById("project-dialog");
  const projClose = document.getElementById("dialog-close");
  if (projDialog && projClose) {
    projClose.addEventListener("click", () => closeDialogSafely(projDialog));
    projDialog.addEventListener("click", (event) => {
      if (event.target === projDialog) closeDialogSafely(projDialog);
    });
    projDialog.addEventListener("close", handleDialogCloseEvent);
  }

  const stackDialog = document.getElementById("stack-dialog");
  const stackClose = document.getElementById("stack-dialog-close");
  if (stackDialog && stackClose) {
    stackClose.addEventListener("click", () => closeDialogSafely(stackDialog));
    stackDialog.addEventListener("click", (event) => {
      if (event.target === stackDialog) closeDialogSafely(stackDialog);
    });
    stackDialog.addEventListener("close", handleDialogCloseEvent);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setSfxEnabled(true);
  unlockAudioOnFirstGesture();
  telemetryScope = createTelemetryScope(document.getElementById("telemetry-canvas"), {
    initialMode: state.signalMode
  });
  bindEvents();
  renderAll();
  activateTab(state.activeTab, { updateHash: false, animate: false, sound: false });
  runBootSequence();
});
