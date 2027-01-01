/* ==========================================================================
   Reusable HUD Card & Horizontal Reel Components — AndersonCSM.github.io v0.7
   Camada modular de cards, paginacao e carretel horizontal.
   ========================================================================== */

import { parseSvgNode, getIconSvg } from "./sprites.js?v=0.7";

let cardUid = 0;

export function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function isNestedControl(target, container) {
  if (!target || typeof target.closest !== "function") return false;
  const hit = target.closest("a, button, input, textarea, select");
  return Boolean(hit && hit !== container);
}

/**
 * Constroi um card HUD reutilizavel.
 * expandMode: "inline" | "modal" | "none"
 */
export function createHudCard(options = {}) {
  const {
    tag = "article",
    variant = "static",
    expandMode = "none",
    className = "",
    code = "",
    status = "",
    badge = "",
    iconNode = null,
    artNode = null,
    title = "",
    subtitle = "",
    description = "",
    tags = [],
    telemetrySlot = null,
    footerNode = null,
    expandedContent = null,
    expandLabel = "Expand",
    collapseLabel = "Collapse",
    ariaLabel = "",
    onOpen = null,
    onInteract = null
  } = options;

  const classes = ["hud-panel", "hud-card", `hud-card--${variant}`];
  if (expandMode === "inline") classes.push("hud-card--interactive", "hud-card--expandable");
  if (expandMode === "modal") classes.push("hud-card--interactive");
  if (className) classes.push(className);

  const card = createEl(tag, classes.join(" "));
  const layout = artNode ? createEl("div", "hud-card__media-layout") : null;
  const body = createEl("div", "hud-card__content");

  const hasHeader = Boolean(code || status || badge || iconNode || expandMode === "inline");
  let toggleHintEl = null;
  let drawerEl = null;

  if (hasHeader) {
    const head = createEl("div", "hud-card__head");
    const headMeta = createEl("div", "hud-card__meta");
    if (code) headMeta.appendChild(createEl("span", "project-card__id", code));
    if (status) headMeta.appendChild(createEl("span", "project-status", status));
    if (badge) headMeta.appendChild(createEl("span", "hud-card__badge", badge));
    if (headMeta.childNodes.length > 0) head.appendChild(headMeta);

    const headRight = createEl("div", "hud-card__head-right");
    if (iconNode) headRight.appendChild(iconNode);
    if (expandMode === "inline") {
      const indicator = createEl("span", "hud-card__toggle");
      toggleHintEl = createEl("span", "hud-card__toggle-hint", expandLabel);
      const chevron = createEl("span", "hud-card__chevron");
      chevron.appendChild(parseSvgNode(getIconSvg("chevron-down")));
      indicator.append(toggleHintEl, chevron);
      headRight.appendChild(indicator);
    }
    if (headRight.childNodes.length > 0) head.appendChild(headRight);

    body.appendChild(head);
  }

  if (title) body.appendChild(createEl("h3", "hud-card__title", title));
  if (subtitle) body.appendChild(createEl("p", "hud-card__subtitle", subtitle));
  if (description) body.appendChild(createEl("p", "hud-card__desc", description));

  if (Array.isArray(tags) && tags.length > 0) {
    const tagList = createEl("ul", "tag-list");
    tags.forEach((tagText) => tagList.appendChild(createEl("li", "tag", tagText)));
    body.appendChild(tagList);
  }

  if (telemetrySlot) {
    body.appendChild(telemetrySlot);
  }

  if (expandMode === "inline" && expandedContent) {
    cardUid += 1;
    const drawerId = `hud-card-drawer-${cardUid}`;
    drawerEl = createEl("div", "hud-card__drawer");
    drawerEl.id = drawerId;
    drawerEl.setAttribute("aria-hidden", "true");

    const drawerInner = createEl("div", "hud-card__drawer-inner");
    const expandedBody = createEl("div", "hud-card__expanded-body");

    if (expandedContent.details) {
      expandedBody.appendChild(createEl("p", "hud-card__expanded-text", expandedContent.details));
    }

    if (Array.isArray(expandedContent.highlights) && expandedContent.highlights.length > 0) {
      const list = createEl("ul", "hud-card__expanded-list");
      expandedContent.highlights.forEach((point) => {
        list.appendChild(createEl("li", "", point));
      });
      expandedBody.appendChild(list);
    }

    if (Array.isArray(expandedContent.repos) && expandedContent.repos.length > 0) {
      const reposWrap = createEl("div", "hud-card__expanded-repos");
      expandedContent.repos.forEach((repo) => {
        const link = createEl("a", "repo-ext-link");
        link.href = repo.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.appendChild(createEl("span", "", repo.name));
        link.appendChild(parseSvgNode(getIconSvg("external")));
        link.addEventListener("click", (event) => {
          event.stopPropagation();
          if (onInteract) onInteract("click");
        });
        reposWrap.appendChild(link);
      });
      expandedBody.appendChild(reposWrap);
    }

    drawerInner.appendChild(expandedBody);
    drawerEl.appendChild(drawerInner);
    body.appendChild(drawerEl);

    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-expanded", "false");
    card.setAttribute("aria-controls", drawerId);
    if (ariaLabel) card.setAttribute("aria-label", ariaLabel);

    const toggleExpand = () => {
      const nextExpanded = !card.classList.contains("is-expanded");
      card.classList.toggle("is-expanded", nextExpanded);
      card.setAttribute("aria-expanded", String(nextExpanded));
      drawerEl.setAttribute("aria-hidden", String(!nextExpanded));
      if (toggleHintEl) {
        toggleHintEl.textContent = nextExpanded ? collapseLabel : expandLabel;
      }
      if (onInteract) onInteract("click");
    };

    card.addEventListener("click", (event) => {
      if (isNestedControl(event.target, card)) return;
      toggleExpand();
    });

    card.addEventListener("keydown", (event) => {
      if (isNestedControl(event.target, card)) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleExpand();
      }
    });
  } else if (expandMode === "modal" && typeof onOpen === "function") {
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    if (ariaLabel) card.setAttribute("aria-label", ariaLabel);

    card.addEventListener("click", (event) => {
      if (isNestedControl(event.target, card)) return;
      onOpen();
    });

    card.addEventListener("keydown", (event) => {
      if (isNestedControl(event.target, card)) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onOpen();
      }
    });
  }

  if (footerNode) {
    body.appendChild(footerNode);
  }

  if (layout) {
    layout.append(artNode, body);
    card.appendChild(layout);
  } else {
    card.appendChild(body);
  }

  return card;
}

/**
 * Controlador reutilizavel para carretel horizontal responsivo com autoplay pausavel.
 */
export function createReelController(options = {}) {
  const {
    viewportEl = null,
    trackEl = null,
    dotsEl = null,
    prevBtn = null,
    nextBtn = null,
    onStepSound = null,
    isModalOpen = () => false,
    intervalMs = 4400
  } = options;

  let itemCount = 0;
  let currentIndex = 0;
  let timerId = null;
  let paused = false;

  function getVisibleCount() {
    if (window.matchMedia("(max-width: 820px)").matches) return 1;
    if (window.matchMedia("(max-width: 1024px)").matches) return 2;
    return 3;
  }

  function getMaxIndex() {
    return Math.max(0, itemCount - getVisibleCount());
  }

  function updateTransform() {
    if (!trackEl) return;
    const maxIndex = getMaxIndex();
    currentIndex = Math.min(Math.max(0, currentIndex), maxIndex);

    const firstCard = trackEl.querySelector(".reel-card");
    if (!firstCard) {
      trackEl.style.transform = "translateX(0px)";
      return;
    }

    const styles = window.getComputedStyle(trackEl);
    const gap = parseFloat(styles.columnGap || styles.gap || "16") || 16;
    const offset = currentIndex * (firstCard.getBoundingClientRect().width + gap);
    trackEl.style.transform = `translateX(-${offset}px)`;

    if (dotsEl) {
      dotsEl.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
        const active = idx === currentIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", String(active));
      });
    }
  }

  function renderDots() {
    if (!dotsEl) return;
    const maxIndex = getMaxIndex();
    dotsEl.textContent = "";

    for (let i = 0; i <= maxIndex; i += 1) {
      const dot = createEl("button", i === currentIndex ? "carousel-dot is-active" : "carousel-dot");
      dot.type = "button";
      dot.setAttribute("aria-label", `Slide ${i + 1}`);
      dot.setAttribute("aria-pressed", String(i === currentIndex));
      dot.addEventListener("click", () => {
        if (onStepSound) onStepSound();
        currentIndex = i;
        updateTransform();
      });
      dotsEl.appendChild(dot);
    }
  }

  function step(delta) {
    const maxIndex = getMaxIndex();
    if (maxIndex === 0) return;
    currentIndex += delta;
    if (currentIndex > maxIndex) currentIndex = 0;
    if (currentIndex < 0) currentIndex = maxIndex;
    updateTransform();
  }

  function stop() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function start() {
    stop();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || document.hidden || getMaxIndex() === 0) return;
    timerId = window.setInterval(() => {
      if (!paused && !isModalOpen()) {
        step(1);
      }
    }, intervalMs);
  }

  function setItemCount(count) {
    itemCount = Math.max(0, Number(count) || 0);
    renderDots();
    window.requestAnimationFrame(updateTransform);
  }

  function resetIndex() {
    currentIndex = 0;
    renderDots();
    window.requestAnimationFrame(updateTransform);
  }

  function update() {
    renderDots();
    window.requestAnimationFrame(updateTransform);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (onStepSound) onStepSound();
      step(-1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (onStepSound) onStepSound();
      step(1);
    });
  }

  if (viewportEl) {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchTracking = false;

    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
    };
    viewportEl.addEventListener("mouseenter", pause);
    viewportEl.addEventListener("mouseleave", resume);
    viewportEl.addEventListener("focusin", pause);
    viewportEl.addEventListener("focusout", resume);

    viewportEl.addEventListener(
      "touchstart",
      (event) => {
        if (!event.touches || event.touches.length !== 1) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
        touchTracking = true;
        pause();
      },
      { passive: true }
    );

    viewportEl.addEventListener(
      "touchend",
      (event) => {
        if (touchTracking && event.changedTouches && event.changedTouches.length === 1) {
          const dx = event.changedTouches[0].clientX - touchStartX;
          const dy = event.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
            if (onStepSound) onStepSound();
            step(dx < 0 ? 1 : -1);
          }
        }
        touchTracking = false;
        resume();
      },
      { passive: true }
    );

    viewportEl.addEventListener(
      "touchcancel",
      () => {
        touchTracking = false;
        resume();
      },
      { passive: true }
    );
  }

  return {
    setItemCount,
    resetIndex,
    step,
    update,
    start,
    stop
  };
}

/**
 * Barra de paginacao compartilhada entre GIGS, STACK e MAP.
 */
export function renderPaginationBar(options = {}) {
  const {
    navEl = null,
    currentPage = 1,
    totalPages = 1,
    prevLabel = "Prev",
    nextLabel = "Next",
    statusTemplate = "Page {current} of {total}",
    alwaysShow = false,
    onPageChange = null
  } = options;

  if (!navEl) return;
  navEl.textContent = "";

  if (totalPages <= 0 || (totalPages <= 1 && !alwaysShow)) return;

  const safeCurrent = Math.min(Math.max(1, currentPage), totalPages);

  const prevBtn = createEl("button", "filter-btn", prevLabel);
  prevBtn.type = "button";
  prevBtn.disabled = safeCurrent <= 1;
  prevBtn.addEventListener("click", () => {
    if (safeCurrent <= 1 || typeof onPageChange !== "function") return;
    onPageChange(safeCurrent - 1);
  });
  navEl.appendChild(prevBtn);

  for (let page = 1; page <= totalPages; page += 1) {
    const isActive = page === safeCurrent;
    const pageBtn = createEl("button", isActive ? "filter-btn is-active" : "filter-btn", String(page));
    pageBtn.type = "button";
    pageBtn.setAttribute("aria-current", isActive ? "page" : "false");
    pageBtn.addEventListener("click", () => {
      if (isActive || typeof onPageChange !== "function") return;
      onPageChange(page);
    });
    navEl.appendChild(pageBtn);
  }

  const nextBtn = createEl("button", "filter-btn", nextLabel);
  nextBtn.type = "button";
  nextBtn.disabled = safeCurrent >= totalPages;
  nextBtn.addEventListener("click", () => {
    if (safeCurrent >= totalPages || typeof onPageChange !== "function") return;
    onPageChange(safeCurrent + 1);
  });
  navEl.appendChild(nextBtn);

  const statusText = String(statusTemplate)
    .replace("{current}", String(safeCurrent))
    .replace("{total}", String(totalPages));
  navEl.appendChild(createEl("span", "pagination-status", statusText));
}
