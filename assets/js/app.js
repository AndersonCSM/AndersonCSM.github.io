/* ==========================================================================
   Pip-Boy & Cyberdeck Controller — AndersonCSM.github.io v2.0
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
  ROADMAP
} from "./data.js";
import { setSfxEnabled, playSfx } from "./audio.js";
import { createTelemetryScope } from "./telemetry.js";

const STORAGE_KEYS = {
  lang: "acsm_lang",
  theme: "acsm_theme",
  crt: "acsm_crt",
  booted: "acsm_booted_v2"
};

const state = {
  lang: resolveInitialLang(),
  theme: resolveInitialTheme(),
  crt: resolveInitialCrt(),
  sfx: false,
  activeTab: resolveInitialTab(),
  activeFilter: "all",
  searchQuery: "",
  activeProjectId: null
};

let telemetryScope = null;
let bootTimers = [];

function resolveInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang === "pt" || urlLang === "en") return urlLang;

  const saved = localStorage.getItem(STORAGE_KEYS.lang);
  if (saved === "pt" || saved === "en") return saved;

  return navigator.language && navigator.language.toLowerCase().startsWith("en") ? "en" : "pt";
}

function resolveInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  return THEMES.some((t) => t.id === saved) ? saved : "cyber-vault";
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

function isMobileLayout() {
  return window.matchMedia("(max-width: 820px)").matches;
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
      // Force reflow for crisp controlled glitch transition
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
    if (tabId === "stat" || isMobileLayout()) {
      telemetryScope.start();
    } else {
      telemetryScope.stop();
    }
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
    }, index * 240);
    bootTimers.push(tId);
  });

  const endTimer = window.setTimeout(finishBoot, 1250);
  bootTimers.push(endTimer);
}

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

function renderPillars() {
  const grid = document.getElementById("pillars-grid");
  if (!grid) return;

  grid.textContent = "";
  PILLARS.forEach((pillar) => {
    const card = createEl("article", "hud-panel pillar-card");
    card.appendChild(createEl("span", "pillar-card__code", pillar.code));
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
    card.appendChild(createEl("span", "perk-card__tag", perk.tag));
    card.appendChild(createEl("h3", "perk-card__title", perk.title[state.lang]));
    card.appendChild(createEl("p", "perk-card__desc", perk.description[state.lang]));
    grid.appendChild(card);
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
    const card = createEl("article", "hud-panel project-card");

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
    const inspectBtn = createEl("button", "inline-action", copy.inspect);
    inspectBtn.type = "button";
    inspectBtn.addEventListener("click", () => openProjectModal(project.id));
    actions.appendChild(inspectBtn);

    const repoLink = createEl("a", "inline-action", copy.source);
    repoLink.href = project.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    actions.appendChild(repoLink);

    footer.appendChild(actions);
    card.appendChild(footer);
    grid.appendChild(card);
  });
}

function renderRepoIndex() {
  const grid = document.getElementById("repo-index-grid");
  const countEl = document.getElementById("repo-count");
  if (!grid) return;

  const copy = UI[state.lang].proj;
  const filtered = REPO_INDEX.filter((repo) => {
    const catOk = state.activeFilter === "all" || repo.category === state.activeFilter;
    const searchOk = matchesSearch([repo.name, repo.lang, repo.desc[state.lang]]);
    return catOk && searchOk;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} / ${REPO_INDEX.length}`;
  }

  grid.textContent = "";

  if (filtered.length === 0) {
    grid.appendChild(createEl("p", "empty-state", copy.emptyCatalog));
    return;
  }

  filtered.forEach((repo) => {
    const card = createEl("a", "repo-item");
    card.href = repo.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    const head = createEl("div", "repo-item__head");
    head.appendChild(createEl("span", "repo-item__name", repo.name));
    head.appendChild(createEl("span", "repo-item__lang", repo.lang));
    card.appendChild(head);

    card.appendChild(createEl("p", "repo-item__desc", repo.desc[state.lang]));
    grid.appendChild(card);
  });
}

function renderStack() {
  const grid = document.getElementById("stack-grid");
  if (!grid) return;

  grid.textContent = "";
  STACK_GROUPS.forEach((group) => {
    const card = createEl("article", "hud-panel stack-group");

    const head = createEl("div", "stack-group__head");
    head.appendChild(createEl("h3", "stack-group__title", group.title[state.lang]));
    head.appendChild(createEl("span", "stack-group__code", group.code));
    card.appendChild(head);

    const list = createEl("ul", "stack-items");
    group.items.forEach((item) => {
      const row = createEl("li", "stack-row");
      row.appendChild(createEl("span", "stack-row__name", item.name));
      row.appendChild(createEl("span", "stack-row__level", item.level[state.lang]));
      list.appendChild(row);
    });

    card.appendChild(list);
    grid.appendChild(card);
  });
}

function renderRoadmap() {
  const grid = document.getElementById("roadmap-grid");
  if (!grid) return;

  grid.textContent = "";
  ROADMAP.forEach((phase) => {
    const card = createEl("article", "hud-panel roadmap-card");
    card.appendChild(createEl("span", "roadmap-card__window", phase.window[state.lang]));
    card.appendChild(createEl("h3", "roadmap-card__title", phase.title[state.lang]));

    const list = createEl("ul", "roadmap-list");
    phase.items[state.lang].forEach((entry) => {
      list.appendChild(createEl("li", "", entry));
    });

    card.appendChild(list);
    grid.appendChild(card);
  });
}

function renderContactChannels() {
  const wrap = document.getElementById("contact-channels");
  if (!wrap) return;

  const copy = UI[state.lang].comms;
  wrap.textContent = "";

  // GitHub
  const ghRow = createEl("div", "channel-row");
  const ghMeta = createEl("div", "channel-row__meta");
  ghMeta.appendChild(createEl("span", "channel-row__label", copy.githubLabel));
  ghMeta.appendChild(createEl("span", "channel-row__value", `github.com/${PROFILE.githubUser}`));
  const ghLink = createEl("a", "btn btn--secondary", copy.openLink);
  ghLink.href = PROFILE.githubUrl;
  ghLink.target = "_blank";
  ghLink.rel = "noopener noreferrer";
  ghRow.append(ghMeta, ghLink);
  wrap.appendChild(ghRow);

  // LinkedIn
  if (PROFILE.linkedinUrl) {
    const liRow = createEl("div", "channel-row");
    const liMeta = createEl("div", "channel-row__meta");
    liMeta.appendChild(createEl("span", "channel-row__label", copy.linkedinLabel));
    liMeta.appendChild(createEl("span", "channel-row__value", PROFILE.linkedinUrl.replace(/^https?:\/\//, "")));
    const liLink = createEl("a", "btn btn--secondary", copy.openLink);
    liLink.href = PROFILE.linkedinUrl;
    liLink.target = "_blank";
    liLink.rel = "noopener noreferrer";
    liRow.append(liMeta, liLink);
    wrap.appendChild(liRow);
  }

  // Direct Email + Copy button
  const mailRow = createEl("div", "channel-row");
  const mailMeta = createEl("div", "channel-row__meta");
  mailMeta.appendChild(createEl("span", "channel-row__label", copy.emailLabel));
  const mailAnchor = createEl("a", "channel-row__value", PROFILE.email);
  mailAnchor.href = `mailto:${PROFILE.email}`;
  mailMeta.appendChild(mailAnchor);

  const copyBtn = createEl("button", "btn btn--ghost", copy.copyEmail);
  copyBtn.type = "button";
  copyBtn.addEventListener("click", async () => {
    playSfx("click");
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      copyBtn.textContent = copy.copiedEmail;
      window.setTimeout(() => {
        copyBtn.textContent = UI[state.lang].comms.copyEmail;
      }, 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  });
  mailRow.append(mailMeta, copyBtn);
  wrap.appendChild(mailRow);
}

function openProjectModal(projectId) {
  const dialog = document.getElementById("project-dialog");
  const project = FEATURED_PROJECTS.find((item) => item.id === projectId);
  if (!dialog || !project) return;

  state.activeProjectId = projectId;
  populateProjectModal(project);
  playSfx("modal");

  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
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
  const closeBtn = document.getElementById("dialog-close");

  if (idEl) {
    idEl.textContent = `${project.id} // ${project.track[state.lang]}`;
  }
  if (titleEl) titleEl.textContent = project.title[state.lang];
  if (summaryEl) summaryEl.textContent = project.summary[state.lang];
  if (highlightsTitleEl) highlightsTitleEl.textContent = copy.modal.highlightsTitle;
  if (closeBtn) closeBtn.textContent = copy.modal.close;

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

function renderAll() {
  applyControls();
  applyStaticTranslations();
  renderConsoleBoot();
  renderPillars();
  renderPerks();
  renderProjectFilters();
  renderProjects();
  renderRepoIndex();
  renderStack();
  renderRoadmap();
  renderContactChannels();

  const dialog = document.getElementById("project-dialog");
  if (dialog && dialog.open && state.activeProjectId) {
    const project = FEATURED_PROJECTS.find((item) => item.id === state.activeProjectId);
    if (project) populateProjectModal(project);
  }
}

function bindEvents() {
  const avatarImg = document.getElementById("profile-avatar");
  const avatarFrame = document.getElementById("avatar-frame");
  if (avatarImg && avatarFrame) {
    avatarImg.addEventListener("error", () => {
      avatarFrame.classList.add("is-fallback");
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

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    const dialog = document.getElementById("project-dialog");
    if (dialog && dialog.open) return;

    const num = Number(event.key);
    if (num >= 1 && num <= TABS.length) {
      activateTab(TABS[num - 1], { updateHash: true, animate: true, sound: true });
    }
  });

  window.addEventListener("hashchange", () => {
    const next = resolveInitialTab();
    if (next !== state.activeTab) {
      activateTab(next, { updateHash: false, animate: true, sound: false });
    }
  });

  const searchInput = document.getElementById("project-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      renderProjects();
      renderRepoIndex();
    });
  }

  const printBtn = document.getElementById("print-resume");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      playSfx("click");
      window.print();
    });
  }

  const dialog = document.getElementById("project-dialog");
  const closeBtn = document.getElementById("dialog-close");
  if (dialog && closeBtn) {
    closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      state.activeProjectId = null;
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  telemetryScope = createTelemetryScope(document.getElementById("telemetry-canvas"));
  bindEvents();
  renderAll();
  activateTab(state.activeTab, { updateHash: false, animate: false, sound: false });
  runBootSequence();
});
