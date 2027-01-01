/* ==========================================================================
   Portfolio Interactive Controller — AndersonCSM.github.io
   ========================================================================== */

import { PROFILE, UI, PILLARS, PROJECTS, STACK_GROUPS, ROADMAP } from "./data.js";

const STORAGE_KEYS = {
  lang: "acsm_lang",
  theme: "acsm_theme",
  crt: "acsm_crt"
};

const state = {
  lang: resolveInitialLang(),
  theme: resolveInitialTheme(),
  crt: resolveInitialCrt(),
  activeFilter: "all",
  activeProjectId: null
};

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
  return saved === "pip-phosphor" ? "pip-phosphor" : "cyber-vault";
}

function resolveInitialCrt() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return "off";
  const saved = localStorage.getItem(STORAGE_KEYS.crt);
  return saved === "off" ? "off" : "on";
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

function applyThemeAndCrt() {
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.dataset.crt = state.crt;

  const themeBtn = document.getElementById("theme-toggle");
  const crtBtn = document.getElementById("crt-toggle");
  const copy = UI[state.lang].controls;

  if (themeBtn) {
    themeBtn.textContent = state.theme === "cyber-vault" ? copy.themeCyber : copy.themePip;
    themeBtn.setAttribute("aria-pressed", String(state.theme === "pip-phosphor"));
  }

  if (crtBtn) {
    crtBtn.textContent = state.crt === "on" ? copy.crtOn : copy.crtOff;
    crtBtn.setAttribute("aria-pressed", String(state.crt === "on"));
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

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.textContent = state.lang === "pt" ? "PT | en" : "pt | EN";
    langBtn.setAttribute("aria-label", `${dict.controls.langLabel}: ${state.lang.toUpperCase()}`);
  }

  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (menuBtn && nav) {
    const isOpen = nav.classList.contains("is-open");
    menuBtn.textContent = isOpen ? dict.nav.menuClose : dict.nav.menuOpen;
  }
}

function renderConsoleBoot() {
  const output = document.getElementById("console-output");
  const commandsWrap = document.getElementById("console-commands");
  if (!output || !commandsWrap) return;

  const consoleCopy = UI[state.lang].console;
  output.textContent = "";

  consoleCopy.bootLines.forEach((line) => {
    const p = createEl("p", `console-line console-line--${line.type}`, line.text);
    output.appendChild(p);
  });

  commandsWrap.textContent = "";
  consoleCopy.commands.forEach((cmd) => {
    const btn = createEl("button", "console-cmd-btn", `$ ${cmd.label}`);
    btn.type = "button";
    btn.dataset.cmd = cmd.id;
    btn.addEventListener("click", () => runConsoleCommand(cmd.id));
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

function renderProjectFilters() {
  const bar = document.getElementById("project-filters");
  if (!bar) return;

  const filters = UI[state.lang].projects.filters;
  bar.textContent = "";

  filters.forEach((filter) => {
    const count = filter.id === "all"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === filter.id).length;

    const btn = createEl(
      "button",
      filter.id === state.activeFilter ? "filter-btn is-active" : "filter-btn",
      `${filter.label} [${count}]`
    );
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(filter.id === state.activeFilter));
    btn.addEventListener("click", () => {
      state.activeFilter = filter.id;
      renderProjectFilters();
      renderProjects();
    });
    bar.appendChild(btn);
  });
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const copy = UI[state.lang].projects;
  const filtered = state.activeFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === state.activeFilter);

  grid.textContent = "";

  filtered.forEach((project) => {
    const card = createEl("article", "hud-panel project-card");

    const top = createEl("div", "project-card__top");
    top.appendChild(createEl("span", "project-card__id", project.id));

    const badge = createEl(
      "span",
      `project-status project-status--${project.status}`,
      copy.statusLabels[project.status]
    );
    top.appendChild(badge);
    card.appendChild(top);

    card.appendChild(createEl("h3", "project-card__title", project.title[state.lang]));
    card.appendChild(createEl("p", "project-card__desc", project.summary[state.lang]));

    const tags = createEl("ul", "tag-list");
    project.tags.forEach((tag) => {
      tags.appendChild(createEl("li", "tag", tag));
    });
    card.appendChild(tags);

    const footer = createEl("div", "project-card__footer");
    footer.appendChild(createEl("span", "project-card__phase", project.phase[state.lang]));

    const actions = createEl("div", "project-card__actions");
    const inspectBtn = createEl("button", "inline-action", copy.inspect);
    inspectBtn.type = "button";
    inspectBtn.addEventListener("click", () => openProjectModal(project.id));
    actions.appendChild(inspectBtn);

    if (project.repoUrl) {
      const repoLink = createEl("a", "inline-action", copy.source);
      repoLink.href = project.repoUrl;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      actions.appendChild(repoLink);
    }

    footer.appendChild(actions);
    card.appendChild(footer);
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

  const copy = UI[state.lang].contact;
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

  // Email + Copy button
  const mailRow = createEl("div", "channel-row");
  const mailMeta = createEl("div", "channel-row__meta");
  mailMeta.appendChild(createEl("span", "channel-row__label", copy.emailLabel));
  const mailAnchor = createEl("a", "channel-row__value", PROFILE.email);
  mailAnchor.href = `mailto:${PROFILE.email}`;
  mailMeta.appendChild(mailAnchor);

  const copyBtn = createEl("button", "btn btn--ghost", copy.copyEmail);
  copyBtn.type = "button";
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      copyBtn.textContent = copy.copiedEmail;
      window.setTimeout(() => {
        copyBtn.textContent = UI[state.lang].contact.copyEmail;
      }, 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  });
  mailRow.append(mailMeta, copyBtn);
  wrap.appendChild(mailRow);

  // Optional LinkedIn rendered only when configured in data.js
  if (PROFILE.linkedinUrl && PROFILE.linkedinUrl.trim().length > 0) {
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
}

function openProjectModal(projectId) {
  const dialog = document.getElementById("project-dialog");
  const project = PROJECTS.find((item) => item.id === projectId);
  if (!dialog || !project) return;

  state.activeProjectId = projectId;
  populateProjectModal(project);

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
    idEl.textContent = `${project.id} // ${copy.projects.statusLabels[project.status]} // ${project.phase[state.lang]}`;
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
    if (project.repoUrl) {
      const link = createEl("a", "btn btn--primary", copy.modal.openRepo);
      link.href = project.repoUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      repoSlot.appendChild(link);
    } else {
      repoSlot.appendChild(createEl("span", "project-card__phase", copy.modal.noRepoYet));
    }
  }
}

function renderAll() {
  applyThemeAndCrt();
  applyStaticTranslations();
  renderConsoleBoot();
  renderPillars();
  renderProjectFilters();
  renderProjects();
  renderStack();
  renderRoadmap();
  renderContactChannels();

  const dialog = document.getElementById("project-dialog");
  if (dialog && dialog.open && state.activeProjectId) {
    const project = PROJECTS.find((item) => item.id === state.activeProjectId);
    if (project) populateProjectModal(project);
  }
}

function bindEvents() {
  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      state.lang = state.lang === "pt" ? "en" : "pt";
      localStorage.setItem(STORAGE_KEYS.lang, state.lang);
      renderAll();
    });
  }

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      state.theme = state.theme === "cyber-vault" ? "pip-phosphor" : "cyber-vault";
      localStorage.setItem(STORAGE_KEYS.theme, state.theme);
      applyThemeAndCrt();
    });
  }

  const crtBtn = document.getElementById("crt-toggle");
  if (crtBtn) {
    crtBtn.addEventListener("click", () => {
      state.crt = state.crt === "on" ? "off" : "on";
      localStorage.setItem(STORAGE_KEYS.crt, state.crt);
      applyThemeAndCrt();
    });
  }

  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const nextOpen = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", nextOpen);
      menuBtn.setAttribute("aria-expanded", String(nextOpen));
      menuBtn.textContent = nextOpen ? UI[state.lang].nav.menuClose : UI[state.lang].nav.menuOpen;
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = UI[state.lang].nav.menuOpen;
      });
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

  // Highlight active section in top navigation
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".hud-nav__link");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            if (matches) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  renderAll();
});
