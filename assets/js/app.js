/* ==========================================================================
   Pip-Boy & Cyberdeck Controller — AndersonCSM.github.io v0.7
   ========================================================================== */

import {
  PROFILE,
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
  RESUME_PRINT,
  getContactEmail
} from "./data.js?v=0.7";
import { setSfxEnabled, playSfx, unlockAudioOnFirstGesture } from "./audio.js?v=0.7";
import { createTelemetryManager } from "./telemetry.js?v=0.7";
import { createEl, createHudCard, createReelController, renderPaginationBar } from "./components.js?v=0.7";
import {
  parseSvgNode,
  getProfileEmblemSvg,
  getAttributeSvg,
  getPerkSvg,
  getGigSvg,
  getIconSvg
} from "./sprites.js?v=0.7";

const STORAGE_KEYS = {
  lang: "acsm_lang",
  crt: "acsm_crt",
  booted: "acsm_booted_v0_7"
};

const FEATURED_PER_PAGE = 6;
const REPOS_PER_PAGE = 5;
const STACKS_PER_PAGE = 5;
const COURSES_PER_PAGE = 5;

const state = {
  lang: resolveInitialLang(),
  crt: resolveInitialCrt(),
  sfx: true,
  activeTab: resolveInitialTab(),
  reelMode: "experience",
  activeFilter: "all",
  searchQuery: "",
  featuredPage: 1,
  repoPage: 1,
  stackFilter: "all",
  stackSearch: "",
  stackPage: 1,
  coursePage: 1,
  activeModal: null,
  activeStackItemId: null
};

let telemetryManager = null;
let reelController = null;
let bootTimers = [];
let toastTimer = null;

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

function localize(value, lang = state.lang) {
  if (value && typeof value === "object") {
    return value[lang] || value.en || value.pt || "";
  }
  return value == null ? "" : String(value);
}

function createPipMeter(rating, max = 10) {
  const safeMax = Math.max(1, Number(max) || 10);
  const safeVal = Math.min(safeMax, Math.max(0, Number(rating) || 0));
  const meter = createEl("div", "pip-meter");
  meter.setAttribute("role", "img");
  meter.setAttribute("aria-label", `${safeVal} / ${safeMax}`);

  const track = createEl("div", "pip-meter__track");
  for (let i = 1; i <= safeMax; i += 1) {
    track.appendChild(createEl("span", i <= safeVal ? "pip-meter__seg is-filled" : "pip-meter__seg"));
  }

  meter.append(track, createEl("span", "pip-meter__val", `${String(safeVal).padStart(2, "0")}/${String(safeMax).padStart(2, "0")}`));
  return meter;
}

function triggerPrintResume() {
  playSfx("click");
  renderPrintResume();
  window.print();
}

function setIcon(button, iconName) {
  if (!button) return;
  button.textContent = "";
  button.appendChild(parseSvgNode(getIconSvg(iconName)));
}

function isMobileLayout() {
  return window.matchMedia("(max-width: 820px)").matches;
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
  document.documentElement.dataset.theme = "cyber-vault";
  document.documentElement.dataset.crt = state.crt;

  const crtBtn = document.getElementById("crt-toggle");
  const sfxBtn = document.getElementById("sfx-toggle");
  const copy = UI[state.lang].controls;

  if (crtBtn) {
    crtBtn.textContent = state.crt === "on" ? copy.crtOn : copy.crtOff;
    crtBtn.setAttribute("aria-pressed", String(state.crt === "on"));
  }

  if (sfxBtn) {
    sfxBtn.textContent = state.sfx ? copy.sfxOn : copy.sfxOff;
    sfxBtn.setAttribute("aria-pressed", String(state.sfx));
  }

  if (telemetryManager) {
    telemetryManager.refreshAll();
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

  const stackSearchInput = document.getElementById("stack-search");
  if (stackSearchInput) stackSearchInput.placeholder = dict.stack.searchPlaceholder;

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.textContent = state.lang === "pt" ? "PT | en" : "pt | EN";
    langBtn.setAttribute("aria-label", `${dict.controls.langLabel}: ${state.lang.toUpperCase()}`);
  }

  const reelWrap = document.getElementById("stat-carousel-wrap");
  if (reelWrap) reelWrap.setAttribute("aria-label", dict.stat.reelAriaLabel);

  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  if (prevBtn) prevBtn.setAttribute("aria-label", dict.stat.reelPrev);
  if (nextBtn) nextBtn.setAttribute("aria-label", dict.stat.reelNext);

  const projectClose = document.getElementById("dialog-close");
  const stackClose = document.getElementById("stack-dialog-close");
  if (projectClose) projectClose.setAttribute("aria-label", dict.modal.closeLabel);
  if (stackClose) stackClose.setAttribute("aria-label", dict.modal.closeLabel);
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

    if (isTarget && animate) {
      void panel.offsetWidth;
      panel.classList.add("is-glitching");
    }
  });

  if (updateHash && window.location.hash !== `#${tabId}`) {
    window.history.replaceState(null, "", `#${tabId}`);
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: animate && !prefersReduced && options.scrollMobile ? "smooth" : "auto" });

  if (reelController) {
    if (tabId === "stat") {
      reelController.update();
      reelController.start();
    } else {
      reelController.stop();
    }
  }

  if (telemetryManager) {
    window.requestAnimationFrame(() => telemetryManager.syncVisibility());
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
   Embedded Telemetry Strip Builder (STACK & GIGS)
   ========================================================================== */

function createTelemetryStrip(modes = ["rv32i"], options = {}) {
  const { showCaption = false } = options;
  const signalLabels = UI[state.lang].stack.signalLabels;
  const initialMode = modes[0] || "rv32i";

  const wrap = createEl("div", "card-telemetry");
  const head = createEl("div", "card-telemetry__head");
  const initialInfo = signalLabels[initialMode] || { label: initialMode.toUpperCase(), desc: "" };
  const labelEl = createEl("span", "card-telemetry__label", initialInfo.label);
  head.appendChild(labelEl);

  const canvas = createEl("canvas", "card-telemetry__canvas");
  canvas.width = 360;
  canvas.height = 92;
  canvas.setAttribute("aria-label", initialInfo.desc || initialInfo.label);

  const captionEl = showCaption ? createEl("p", "card-telemetry__caption", initialInfo.desc || initialInfo.label) : null;

  if (modes.length > 1) {
    const modeBar = createEl("div", "card-telemetry__modes");
    modeBar.setAttribute("role", "group");
    modes.forEach((modeKey, idx) => {
      const info = signalLabels[modeKey] || { label: modeKey.toUpperCase(), short: modeKey.toUpperCase(), desc: "" };
      const btn = createEl("button", idx === 0 ? "card-telemetry__btn is-active" : "card-telemetry__btn", info.short);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(idx === 0));
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        playSfx("click");
        modeBar.querySelectorAll(".card-telemetry__btn").forEach((other) => {
          const isActive = other === btn;
          other.classList.toggle("is-active", isActive);
          other.setAttribute("aria-pressed", String(isActive));
        });
        labelEl.textContent = info.label;
        canvas.setAttribute("aria-label", info.desc || info.label);
        if (captionEl) {
          captionEl.textContent = info.desc || info.label;
        }
        if (telemetryManager) {
          telemetryManager.setMode(canvas, modeKey);
        }
      });
      modeBar.appendChild(btn);
    });
    head.appendChild(modeBar);
  }

  wrap.append(head, canvas);
  if (captionEl) {
    wrap.appendChild(captionEl);
  }
  return { wrap, canvas, initialMode };
}

/* ==========================================================================
   Unified Experience & Gigs Reel on STAT
   ========================================================================== */

function updateReelModeButtons() {
  const expBtn = document.getElementById("reel-mode-experience");
  const gigsBtn = document.getElementById("reel-mode-gigs");
  const isExp = state.reelMode === "experience";

  if (expBtn) {
    expBtn.classList.toggle("is-active", isExp);
    expBtn.setAttribute("aria-pressed", String(isExp));
  }
  if (gigsBtn) {
    gigsBtn.classList.toggle("is-active", !isExp);
    gigsBtn.setAttribute("aria-pressed", String(!isExp));
  }
}

function renderReel() {
  const track = document.getElementById("stat-carousel-track");
  if (!track) return;

  updateReelModeButtons();
  track.textContent = "";

  if (state.reelMode === "experience") {
    const expHint = UI[state.lang].stat.expCardHint;
    EXPERIENCE.forEach((exp) => {
      const card = createHudCard({
        variant: "reel",
        expandMode: "modal",
        className: "reel-card",
        code: exp.period[state.lang],
        status: exp.type[state.lang],
        title: exp.role[state.lang],
        subtitle: exp.institution[state.lang],
        description: exp.summary[state.lang],
        ariaLabel: `${exp.role[state.lang]} — ${expHint}`,
        onOpen: () => openExperienceModal(exp.id)
      });
      track.appendChild(card);
    });
    if (reelController) reelController.setItemCount(EXPERIENCE.length);
    return;
  }

  const cardHint = UI[state.lang].proj.cardHint;
  const sortedGigs = getSortedFeaturedProjects();
  sortedGigs.forEach((project) => {
    const card = createHudCard({
      variant: "reel",
      expandMode: "modal",
      className: "reel-card",
      code: project.id,
      status: project.track[state.lang],
      title: project.title[state.lang],
      description: project.summary[state.lang],
      ariaLabel: `${project.title[state.lang]} — ${cardHint}`,
      onOpen: () => openProjectModal(project.id)
    });
    track.appendChild(card);
  });
  if (reelController) reelController.setItemCount(sortedGigs.length);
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

  const contactEmail = getContactEmail();
  lines.forEach((rawLine, index) => {
    const line = String(rawLine).replace("{email}", contactEmail);
    const cls = index === 0 ? "console-line console-line--cmd" : "console-line";
    output.appendChild(createEl("p", cls, line));
  });

  output.scrollTop = output.scrollHeight;
}

/* ==========================================================================
   S.P.E.C.I.A.L. & PERKS — Unified Modal Cards
   ========================================================================== */

function renderPillars() {
  const grid = document.getElementById("pillars-grid");
  if (!grid) return;

  const statCopy = UI[state.lang].stat;
  grid.textContent = "";

  PILLARS.forEach((pillar) => {
    const art = createEl("div", "perk-card__art");
    art.appendChild(parseSvgNode(getAttributeSvg(pillar.iconKey)));

    const card = createHudCard({
      variant: "pillar",
      expandMode: "modal",
      code: pillar.code,
      artNode: art,
      title: pillar.title[state.lang],
      description: pillar.description[state.lang],
      footerNode: createPipMeter(pillar.rating),
      ariaLabel: `${pillar.title[state.lang]} — ${statCopy.expandMore}`,
      onOpen: () => openPillarModal(pillar.code)
    });
    grid.appendChild(card);
  });
}

function renderPerks() {
  const grid = document.getElementById("perks-grid");
  if (!grid) return;

  const statCopy = UI[state.lang].stat;
  grid.textContent = "";

  PERKS.forEach((perk) => {
    const art = createEl("div", "perk-card__art");
    art.appendChild(parseSvgNode(getPerkSvg(perk.iconKey)));

    const card = createHudCard({
      variant: "perk",
      expandMode: "modal",
      code: localize(perk.tag),
      artNode: art,
      title: perk.title[state.lang],
      description: perk.description[state.lang],
      ariaLabel: `${perk.title[state.lang]} — ${statCopy.expandMore}`,
      onOpen: () => openPerkModal(perk.id)
    });
    grid.appendChild(card);
  });
}

/* ==========================================================================
   GIGS Panel — Clickable Cards with Embedded Telemetry & 5-Per-Page Index
   ========================================================================== */

function parseUpdatedAt(dateStr) {
  const parts = String(dateStr || "").split("-");
  if (parts.length !== 2) return 0;
  const year = parseInt(parts[0], 10) || 0;
  const month = parseInt(parts[1], 10) || 0;
  return year * 12 + month;
}

function getSortedFeaturedProjects() {
  return [...FEATURED_PROJECTS].sort((a, b) => {
    const diff = parseUpdatedAt(b.updatedAt) - parseUpdatedAt(a.updatedAt);
    if (diff !== 0) return diff;
    return (a.featuredRank || 999) - (b.featuredRank || 999);
  });
}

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
      state.featuredPage = 1;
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
  const paginationNav = document.getElementById("projects-pagination");
  if (!grid) return;

  if (telemetryManager) {
    telemetryManager.unregisterIn(grid);
  }

  const copy = UI[state.lang].proj;
  const filtered = getSortedFeaturedProjects().filter((project) => {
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
    renderPaginationBar({ navEl: paginationNav, currentPage: 1, totalPages: 0 });
    return;
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / FEATURED_PER_PAGE));
  state.featuredPage = Math.min(Math.max(1, state.featuredPage), totalPages);
  const start = (state.featuredPage - 1) * FEATURED_PER_PAGE;
  const slice = filtered.slice(start, start + FEATURED_PER_PAGE);

  slice.forEach((project) => {
    const { wrap, canvas, initialMode } = createTelemetryStrip([project.signalMode || "systems"]);
    const gigIcon = createEl("div", "gig-card__icon");
    gigIcon.setAttribute("aria-hidden", "true");
    gigIcon.appendChild(parseSvgNode(getGigSvg(project.iconKey)));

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

    const card = createHudCard({
      variant: "project",
      expandMode: "modal",
      code: project.id,
      status: copy.statusLive,
      iconNode: gigIcon,
      title: project.title[state.lang],
      description: project.summary[state.lang],
      tags: project.tags.slice(0, 4),
      telemetrySlot: wrap,
      footerNode: footer,
      ariaLabel: `${project.title[state.lang]} — ${copy.cardHint}`,
      onOpen: () => openProjectModal(project.id)
    });

    grid.appendChild(card);
    if (telemetryManager) {
      telemetryManager.register(canvas, initialMode);
    }
  });

  if (telemetryManager) {
    window.requestAnimationFrame(() => telemetryManager.syncVisibility());
  }

  renderPaginationBar({
    navEl: paginationNav,
    currentPage: state.featuredPage,
    totalPages,
    prevLabel: copy.pagePrev,
    nextLabel: copy.pageNext,
    statusTemplate: copy.pageStatus,
    alwaysShow: true,
    onPageChange: (nextPage) => {
      playSfx("click");
      state.featuredPage = nextPage;
      renderProjects();
    }
  });
}

function renderRepoPagination(totalPages) {
  const nav = document.getElementById("repo-pagination");
  const copy = UI[state.lang].proj;
  renderPaginationBar({
    navEl: nav,
    currentPage: state.repoPage,
    totalPages,
    prevLabel: copy.pagePrev,
    nextLabel: copy.pageNext,
    statusTemplate: copy.pageStatus,
    alwaysShow: false,
    onPageChange: (nextPage) => {
      playSfx("click");
      state.repoPage = nextPage;
      renderRepoIndex();
    }
  });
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
   STACK Panel — Modular Filterable Inventory & Live Telemetry Stage
   ========================================================================== */

function getFlattenedStackItems() {
  const result = [];
  STACK_GROUPS.forEach((group) => {
    group.items.forEach((item) => {
      result.push({ group, item });
    });
  });
  return result;
}

function findStackItemById(itemId) {
  for (const group of STACK_GROUPS) {
    const found = group.items.find((item) => item.id === itemId);
    if (found) return { group, item: found };
  }
  return null;
}

function renderStackFilters() {
  const bar = document.getElementById("stack-filters");
  if (!bar) return;

  const copy = UI[state.lang].stack;
  const allItems = getFlattenedStackItems();
  bar.textContent = "";

  const allBtn = createEl(
    "button",
    state.stackFilter === "all" ? "filter-btn is-active" : "filter-btn",
    `${copy.allLabel} [${allItems.length}]`
  );
  allBtn.type = "button";
  allBtn.setAttribute("aria-pressed", String(state.stackFilter === "all"));
  allBtn.addEventListener("click", () => {
    if (state.stackFilter === "all") return;
    playSfx("click");
    state.stackFilter = "all";
    state.stackPage = 1;
    renderStackFilters();
    renderStackTelemetryStage();
    renderStackGrid();
  });
  bar.appendChild(allBtn);

  STACK_GROUPS.forEach((group) => {
    const isActive = state.stackFilter === group.code;
    const label = group.shortTitle ? group.shortTitle[state.lang] : group.title[state.lang];
    const btn = createEl(
      "button",
      isActive ? "filter-btn is-active" : "filter-btn",
      `${label} [${group.items.length}]`
    );
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(isActive));
    btn.addEventListener("click", () => {
      if (state.stackFilter === group.code) return;
      playSfx("click");
      state.stackFilter = group.code;
      state.stackPage = 1;
      renderStackFilters();
      renderStackTelemetryStage();
      renderStackGrid();
    });
    bar.appendChild(btn);
  });
}

function renderStackTelemetryStage() {
  const stage = document.getElementById("stack-telemetry-stage");
  if (!stage) return;

  if (telemetryManager) {
    telemetryManager.unregisterIn(stage);
  }
  stage.textContent = "";

  const activeGroup = state.stackFilter === "all"
    ? null
    : STACK_GROUPS.find((g) => g.code === state.stackFilter);
  const modes = activeGroup
    ? (activeGroup.signalModes || ["rv32i"])
    : ["rv32i", "pid", "ml", "data", "cloud", "systems"];

  const { wrap, canvas, initialMode } = createTelemetryStrip(modes, { showCaption: true });
  stage.appendChild(wrap);

  if (telemetryManager) {
    telemetryManager.register(canvas, initialMode);
    window.requestAnimationFrame(() => telemetryManager.syncVisibility());
  }
}

function renderStackGrid() {
  const grid = document.getElementById("stack-grid");
  const domainLabelEl = document.getElementById("stack-domain-label");
  const countEl = document.getElementById("stack-count");
  const nav = document.getElementById("stack-pagination");
  if (!grid) return;

  const stackCopy = UI[state.lang].stack;
  const projCopy = UI[state.lang].proj;
  const allItems = getFlattenedStackItems();
  const q = state.stackSearch.trim().toLowerCase();

  const filtered = allItems.filter(({ group, item }) => {
    const domainOk = state.stackFilter === "all" || group.code === state.stackFilter;
    if (!domainOk) return false;
    if (!q) return true;
    const text = [
      localize(item.name),
      item.level[state.lang],
      group.code,
      group.title[state.lang],
      item.details.purpose[state.lang],
      item.details.whereUsed[state.lang]
    ].join(" ").toLowerCase();
    return text.includes(q);
  });

  if (domainLabelEl) {
    if (state.stackFilter === "all") {
      domainLabelEl.textContent = stackCopy.stageAllLabel;
    } else {
      const grp = STACK_GROUPS.find((g) => g.code === state.stackFilter);
      domainLabelEl.textContent = grp ? `${grp.code} // ${grp.title[state.lang]}` : state.stackFilter;
    }
  }

  if (countEl) {
    countEl.textContent = `${filtered.length} / ${allItems.length}`;
  }

  grid.textContent = "";

  if (filtered.length === 0) {
    grid.appendChild(createEl("p", "empty-state", stackCopy.emptyStack));
    renderPaginationBar({ navEl: nav, currentPage: 1, totalPages: 0 });
    return;
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / STACKS_PER_PAGE));
  state.stackPage = Math.min(Math.max(1, state.stackPage), totalPages);
  const start = (state.stackPage - 1) * STACKS_PER_PAGE;
  const slice = filtered.slice(start, start + STACKS_PER_PAGE);

  slice.forEach(({ group, item }) => {
    const itemName = localize(item.name);
    const subtitle = group.shortTitle ? group.shortTitle[state.lang] : group.title[state.lang];
    const row = createEl("button", "repo-item stack-list-item");
    row.type = "button";
    row.setAttribute("aria-label", `${itemName} — ${stackCopy.inspectHint}`);
    row.addEventListener("click", () => openStackModal(item.id));

    const head = createEl("div", "repo-item__head");
    head.appendChild(createEl("span", "repo-item__name", itemName));

    const meta = createEl("span", "stack-list-item__meta");
    meta.appendChild(createEl("span", "repo-item__lang", subtitle));
    meta.appendChild(createEl("span", "project-status", item.level[state.lang]));
    head.appendChild(meta);

    row.append(head, createEl("p", "repo-item__desc", item.details.purpose[state.lang]));
    grid.appendChild(row);
  });

  renderPaginationBar({
    navEl: nav,
    currentPage: state.stackPage,
    totalPages,
    prevLabel: projCopy.pagePrev,
    nextLabel: projCopy.pageNext,
    statusTemplate: projCopy.pageStatus,
    alwaysShow: true,
    onPageChange: (nextPage) => {
      playSfx("click");
      state.stackPage = nextPage;
      renderStackGrid();
    }
  });
}

function renderStack() {
  renderStackFilters();
  renderStackTelemetryStage();
  renderStackGrid();
}

/* ==========================================================================
   MAP Panel — Career Summary, Institutions, Education & Paginated Courses
   ========================================================================== */

function parseCourseDate(dateStr) {
  const parts = String(dateStr || "").split("/");
  if (parts.length !== 2) return 0;
  const month = parseInt(parts[0], 10) || 0;
  const year = parseInt(parts[1], 10) || 0;
  return year * 12 + month;
}

function getSortedCourses() {
  return [...COURSES].sort((a, b) => parseCourseDate(b.date) - parseCourseDate(a.date));
}

function renderCourses() {
  const coursesList = document.getElementById("courses-list");
  const countEl = document.getElementById("courses-count");
  const nav = document.getElementById("courses-pagination");
  if (!coursesList) return;

  const copy = UI[state.lang].proj;
  const sorted = getSortedCourses();
  const totalPages = Math.max(1, Math.ceil(sorted.length / COURSES_PER_PAGE));
  state.coursePage = Math.min(Math.max(1, state.coursePage), totalPages);

  if (countEl) {
    countEl.textContent = `${sorted.length} / ${COURSES.length}`;
  }

  coursesList.textContent = "";
  const start = (state.coursePage - 1) * COURSES_PER_PAGE;
  const slice = sorted.slice(start, start + COURSES_PER_PAGE);

  slice.forEach((course) => {
    const item = createEl("article", "repo-item course-item");
    const head = createEl("div", "repo-item__head");
    head.appendChild(createEl("span", "repo-item__name", course.title[state.lang]));
    head.appendChild(createEl("span", "repo-item__lang", course.date));
    item.append(head, createEl("p", "repo-item__desc", course.org));
    coursesList.appendChild(item);
  });

  renderPaginationBar({
    navEl: nav,
    currentPage: state.coursePage,
    totalPages,
    prevLabel: copy.pagePrev,
    nextLabel: copy.pageNext,
    statusTemplate: copy.pageStatus,
    alwaysShow: true,
    onPageChange: (nextPage) => {
      playSfx("click");
      state.coursePage = nextPage;
      renderCourses();
    }
  });
}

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

  renderCourses();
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

  const contactEmail = getContactEmail();
  wrap.appendChild(
    createChannelCard({
      label: copy.emailLabel,
      displayValue: contactEmail,
      copyValue: contactEmail,
      externalUrl: `mailto:${contactEmail}`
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
  const contactEmail = getContactEmail();
  sheet.textContent = "";

  const article = createEl("article", "resume-sheet");

  const header = createEl("header", "resume-header");
  header.appendChild(createEl("h1", "resume-name", PROFILE.name));
  header.appendChild(createEl("p", "resume-subtitle", r.subtitle));

  const contact = createEl("div", "resume-contact");
  contact.appendChild(createEl("span", "", PROFILE.location[state.lang]));
  const emailLink = createEl("a", "", contactEmail);
  emailLink.href = `mailto:${contactEmail}`;
  contact.appendChild(emailLink);
  const liLink = createEl("a", "", PROFILE.linkedinUrl.replace(/^https?:\/\//, ""));
  liLink.href = PROFILE.linkedinUrl;
  contact.appendChild(liLink);
  const ghLink = createEl("a", "", PROFILE.githubUrl.replace(/^https?:\/\//, ""));
  ghLink.href = PROFILE.githubUrl;
  contact.appendChild(ghLink);
  header.appendChild(contact);
  article.appendChild(header);

  const sumSec = createEl("section", "resume-section");
  sumSec.appendChild(createEl("h2", "resume-section-title", r.summaryHeading));
  sumSec.appendChild(createEl("p", "resume-summary", CAREER_SUMMARY[state.lang]));
  article.appendChild(sumSec);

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

  const courseSec = createEl("section", "resume-section");
  courseSec.appendChild(createEl("h2", "resume-section-title", r.coursesHeading));
  const courseWrap = createEl("div", "resume-courses-list");
  getSortedCourses().forEach((course) => {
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

function clearDialogTelemetry() {
  const slot = document.getElementById("dialog-telemetry-slot");
  if (!slot) return;
  if (telemetryManager) {
    telemetryManager.unregisterIn(slot);
  }
  slot.textContent = "";
  slot.classList.add("is-hidden");
}

function clearDialogArt() {
  const artSlot = document.getElementById("dialog-art-slot");
  if (!artSlot) return;
  artSlot.textContent = "";
  artSlot.classList.add("is-hidden");
}

function clearDialogMeter() {
  const meterSlot = document.getElementById("dialog-meter-slot");
  if (!meterSlot) return;
  meterSlot.textContent = "";
  meterSlot.classList.add("is-hidden");
}

function handleDialogCloseEvent() {
  clearDialogTelemetry();
  clearDialogArt();
  clearDialogMeter();
  state.activeModal = null;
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
  const artSlot = document.getElementById("dialog-art-slot");
  const repoSlot = document.getElementById("dialog-repo-slot");
  const footerEl = document.getElementById("dialog-footer");

  clearDialogMeter();
  if (artSlot) {
    artSlot.textContent = "";
    artSlot.appendChild(parseSvgNode(getGigSvg(project.iconKey)));
    artSlot.classList.remove("is-hidden");
  }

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
    tagsEl.classList.remove("is-hidden");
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
  if (footerEl) footerEl.classList.remove("is-hidden");
}

function mountProjectModalTelemetry(project) {
  clearDialogTelemetry();
  const slot = document.getElementById("dialog-telemetry-slot");
  if (!slot || !project) return null;
  const { wrap, canvas, initialMode } = createTelemetryStrip([project.signalMode || "systems"], { showCaption: true });
  slot.appendChild(wrap);
  slot.classList.remove("is-hidden");
  return { canvas, initialMode };
}

function populateExperienceModal(exp) {
  const copy = UI[state.lang];
  const idEl = document.getElementById("dialog-project-id");
  const titleEl = document.getElementById("dialog-project-title");
  const summaryEl = document.getElementById("dialog-project-summary");
  const highlightsTitleEl = document.getElementById("dialog-highlights-title");
  const highlightsEl = document.getElementById("dialog-project-highlights");
  const tagsEl = document.getElementById("dialog-project-tags");
  const repoSlot = document.getElementById("dialog-repo-slot");
  const footerEl = document.getElementById("dialog-footer");

  clearDialogTelemetry();
  clearDialogArt();
  clearDialogMeter();

  if (idEl) idEl.textContent = `${exp.period[state.lang]} // ${exp.type[state.lang]}`;
  if (titleEl) titleEl.textContent = exp.role[state.lang];
  if (summaryEl) summaryEl.textContent = `${exp.institution[state.lang]} — ${exp.summary[state.lang]}`;
  if (highlightsTitleEl) highlightsTitleEl.textContent = copy.modal.highlightsTitle;

  if (highlightsEl) {
    highlightsEl.textContent = "";
    exp.highlights[state.lang].forEach((point) => {
      highlightsEl.appendChild(createEl("li", "", point));
    });
  }

  if (tagsEl) {
    tagsEl.classList.remove("is-hidden");
    tagsEl.textContent = "";
    tagsEl.appendChild(createEl("li", "tag", exp.institution[state.lang]));
    tagsEl.appendChild(createEl("li", "tag", exp.period[state.lang]));
  }

  if (repoSlot) {
    repoSlot.textContent = "";
    const jumpBtn = createEl("button", "btn btn--primary", copy.modal.openMap);
    jumpBtn.type = "button";
    jumpBtn.addEventListener("click", () => {
      const dialog = document.getElementById("project-dialog");
      if (dialog && dialog.open) {
        closingFromPopstate = true;
        modalHistoryPushed = false;
        dialog.close();
      }
      activateTab("map", { updateHash: true, animate: true, sound: true, scrollMobile: true });
    });
    repoSlot.appendChild(jumpBtn);
  }
  if (footerEl) footerEl.classList.remove("is-hidden");
}

function populatePillarModal(pillar) {
  const copy = UI[state.lang];
  const idEl = document.getElementById("dialog-project-id");
  const artSlot = document.getElementById("dialog-art-slot");
  const titleEl = document.getElementById("dialog-project-title");
  const summaryEl = document.getElementById("dialog-project-summary");
  const highlightsTitleEl = document.getElementById("dialog-highlights-title");
  const highlightsEl = document.getElementById("dialog-project-highlights");
  const tagsEl = document.getElementById("dialog-project-tags");
  const repoSlot = document.getElementById("dialog-repo-slot");
  const footerEl = document.getElementById("dialog-footer");

  clearDialogTelemetry();
  const meterSlot = document.getElementById("dialog-meter-slot");
  if (meterSlot) {
    meterSlot.textContent = "";
    meterSlot.appendChild(createPipMeter(pillar.rating));
    meterSlot.classList.remove("is-hidden");
  }
  if (artSlot) {
    artSlot.textContent = "";
    artSlot.appendChild(parseSvgNode(getAttributeSvg(pillar.iconKey)));
    artSlot.classList.remove("is-hidden");
  }

  if (idEl) idEl.textContent = pillar.code;
  if (titleEl) titleEl.textContent = pillar.title[state.lang];
  if (summaryEl) summaryEl.textContent = pillar.expanded.details[state.lang];
  if (highlightsTitleEl) highlightsTitleEl.textContent = copy.modal.highlightsTitle;

  if (highlightsEl) {
    highlightsEl.textContent = "";
    pillar.expanded.highlights[state.lang].forEach((point) => {
      highlightsEl.appendChild(createEl("li", "", point));
    });
  }

  if (tagsEl) {
    tagsEl.textContent = "";
    tagsEl.classList.add("is-hidden");
  }

  const repos = pillar.expanded.repos || [];
  if (repoSlot) {
    repoSlot.textContent = "";
    repos.forEach((repo) => {
      const link = createEl("a", "repo-ext-link");
      link.href = repo.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.appendChild(createEl("span", "", repo.name));
      link.appendChild(parseSvgNode(getIconSvg("external")));
      repoSlot.appendChild(link);
    });
  }
  if (footerEl) footerEl.classList.toggle("is-hidden", repos.length === 0);
}

function populatePerkModal(perk) {
  const copy = UI[state.lang];
  const idEl = document.getElementById("dialog-project-id");
  const artSlot = document.getElementById("dialog-art-slot");
  const titleEl = document.getElementById("dialog-project-title");
  const summaryEl = document.getElementById("dialog-project-summary");
  const highlightsTitleEl = document.getElementById("dialog-highlights-title");
  const highlightsEl = document.getElementById("dialog-project-highlights");
  const tagsEl = document.getElementById("dialog-project-tags");
  const repoSlot = document.getElementById("dialog-repo-slot");
  const footerEl = document.getElementById("dialog-footer");

  clearDialogTelemetry();
  clearDialogMeter();
  if (artSlot) {
    artSlot.textContent = "";
    artSlot.appendChild(parseSvgNode(getPerkSvg(perk.iconKey)));
    artSlot.classList.remove("is-hidden");
  }

  if (idEl) idEl.textContent = localize(perk.tag);
  if (titleEl) titleEl.textContent = perk.title[state.lang];
  if (summaryEl) summaryEl.textContent = perk.expanded.details[state.lang];
  if (highlightsTitleEl) highlightsTitleEl.textContent = copy.modal.highlightsTitle;

  if (highlightsEl) {
    highlightsEl.textContent = "";
    perk.expanded.highlights[state.lang].forEach((point) => {
      highlightsEl.appendChild(createEl("li", "", point));
    });
  }

  if (tagsEl) {
    tagsEl.textContent = "";
    tagsEl.classList.add("is-hidden");
  }

  if (repoSlot) repoSlot.textContent = "";
  if (footerEl) footerEl.classList.add("is-hidden");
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

  state.activeModal = { kind: "project", id: projectId };
  populateProjectModal(project);
  const strip = mountProjectModalTelemetry(project);
  playSfx("modal");
  pushModalHistory("project", projectId);

  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }

  if (strip && telemetryManager) {
    telemetryManager.register(strip.canvas, strip.initialMode);
    telemetryManager.syncVisibility();
    window.requestAnimationFrame(() => telemetryManager.syncVisibility());
  }
}

function openExperienceModal(expId) {
  const dialog = document.getElementById("project-dialog");
  const exp = EXPERIENCE.find((item) => item.id === expId);
  if (!dialog || !exp) return;

  const other = document.getElementById("stack-dialog");
  if (other && other.open) {
    closingFromPopstate = true;
    other.close();
  }

  state.activeModal = { kind: "experience", id: expId };
  populateExperienceModal(exp);
  playSfx("modal");
  pushModalHistory("experience", expId);

  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function openPillarModal(code) {
  const dialog = document.getElementById("project-dialog");
  const pillar = PILLARS.find((item) => item.code === code);
  if (!dialog || !pillar) return;

  const other = document.getElementById("stack-dialog");
  if (other && other.open) {
    closingFromPopstate = true;
    other.close();
  }

  state.activeModal = { kind: "pillar", id: code };
  populatePillarModal(pillar);
  playSfx("modal");
  pushModalHistory("pillar", code);

  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function openPerkModal(perkId) {
  const dialog = document.getElementById("project-dialog");
  const perk = PERKS.find((item) => item.id === perkId);
  if (!dialog || !perk) return;

  const other = document.getElementById("stack-dialog");
  if (other && other.open) {
    closingFromPopstate = true;
    other.close();
  }

  state.activeModal = { kind: "perk", id: perkId };
  populatePerkModal(perk);
  playSfx("modal");
  pushModalHistory("perk", perkId);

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
  if (titleEl) titleEl.textContent = localize(item.name);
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
  renderReel();
  renderConsoleBoot();
  renderPillars();
  renderPerks();
  renderProjectFilters();
  renderProjects();
  renderRepoIndex();
  renderStack();
  renderCareerMap();
  renderContactChannels();

  if (telemetryManager) {
    window.requestAnimationFrame(() => telemetryManager.syncVisibility());
  }

  const projDialog = document.getElementById("project-dialog");
  if (projDialog && projDialog.open && state.activeModal) {
    if (state.activeModal.kind === "experience") {
      const exp = EXPERIENCE.find((item) => item.id === state.activeModal.id);
      if (exp) populateExperienceModal(exp);
    } else if (state.activeModal.kind === "pillar") {
      const pillar = PILLARS.find((item) => item.code === state.activeModal.id);
      if (pillar) populatePillarModal(pillar);
    } else if (state.activeModal.kind === "perk") {
      const perk = PERKS.find((item) => item.id === state.activeModal.id);
      if (perk) populatePerkModal(perk);
    } else {
      const project = FEATURED_PROJECTS.find((item) => item.id === state.activeModal.id);
      if (project) {
        populateProjectModal(project);
        const strip = mountProjectModalTelemetry(project);
        if (strip && telemetryManager) {
          telemetryManager.register(strip.canvas, strip.initialMode);
          telemetryManager.syncVisibility();
        }
      }
    }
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
  setIcon(document.getElementById("stat-print-resume-icon"), "download");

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

  const expModeBtn = document.getElementById("reel-mode-experience");
  const gigsModeBtn = document.getElementById("reel-mode-gigs");
  if (expModeBtn) {
    expModeBtn.addEventListener("click", () => {
      if (state.reelMode === "experience") return;
      playSfx("click");
      state.reelMode = "experience";
      renderReel();
      if (reelController) reelController.resetIndex();
    });
  }
  if (gigsModeBtn) {
    gigsModeBtn.addEventListener("click", () => {
      if (state.reelMode === "gigs") return;
      playSfx("click");
      state.reelMode = "gigs";
      renderReel();
      if (reelController) reelController.resetIndex();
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
    if (reelController) reelController.update();
    if (telemetryManager) telemetryManager.syncVisibility();
  });

  const searchInput = document.getElementById("project-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      state.featuredPage = 1;
      state.repoPage = 1;
      renderProjects();
      renderRepoIndex();
      if (telemetryManager) {
        window.requestAnimationFrame(() => telemetryManager.syncVisibility());
      }
    });
  }

  const stackSearchInput = document.getElementById("stack-search");
  if (stackSearchInput) {
    stackSearchInput.addEventListener("input", () => {
      state.stackSearch = stackSearchInput.value;
      state.stackPage = 1;
      renderStackGrid();
    });
  }

  const printBtn = document.getElementById("print-resume");
  if (printBtn) {
    printBtn.addEventListener("click", triggerPrintResume);
  }

  const statPrintBtn = document.getElementById("stat-print-resume");
  if (statPrintBtn) {
    statPrintBtn.addEventListener("click", triggerPrintResume);
  }

  window.addEventListener("beforeprint", renderPrintResume);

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
  telemetryManager = createTelemetryManager();
  reelController = createReelController({
    viewportEl: document.getElementById("stat-carousel-viewport"),
    trackEl: document.getElementById("stat-carousel-track"),
    dotsEl: document.getElementById("carousel-dots"),
    prevBtn: document.getElementById("carousel-prev"),
    nextBtn: document.getElementById("carousel-next"),
    onStepSound: () => playSfx("click"),
    isModalOpen: () => Boolean(getOpenDialog()),
    intervalMs: 4400
  });
  bindEvents();
  renderAll();
  activateTab(state.activeTab, { updateHash: false, animate: false, sound: false });
  runBootSequence();
});
