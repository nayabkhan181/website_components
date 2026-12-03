/* ==========================================================================
   WebParts Lab — Main Application Logic
   Coordinates catalog filtering, favorites, responsive viewport preview,
   code viewer + copy helpers, and the live theme customizer.
   ========================================================================== */

(function () {
  const FAVORITES_KEY = 'webparts_lab_favorites_v1';
  const COMPONENTS = (window.WEBPARTS_COMPONENTS || [])
    .slice()
    .sort((a, b) => a.title.localeCompare(b.title));
  const Theme = window.WebPartsTheme;
  const Syntax = window.WebPartsSyntax;

  // Application State
  const state = {
    viewMode: 'detail', // 'detail' | 'overview'
    selectedId: COMPONENTS[0] ? COMPONENTS[0].id : null,
    variantIndex: 0,
    viewport: 'desktop',
    codeLang: 'html',
    wrapLines: false,
    search: '',
    category: 'All',
    difficulty: 'all',
    tech: 'all',
    favoritesOnly: false,
    favorites: loadFavorites(),
    theme: Theme.load()
  };

  // DOM References
  const el = {
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    brandHomeBtn: document.getElementById('brandHomeBtn'),
    overviewBtn: document.getElementById('overviewBtn'),
    backToGridBtn: document.getElementById('backToGridBtn'),

    searchInput: document.getElementById('searchInput'),
    favoritesFilterBtn: document.getElementById('favoritesFilterBtn'),
    favoritesCount: document.getElementById('favoritesCount'),
    categoryChips: document.getElementById('categoryChips'),
    difficultyFilter: document.getElementById('difficultyFilter'),
    techFilter: document.getElementById('techFilter'),
    clearFiltersBtn: document.getElementById('clearFiltersBtn'),
    visibleCountLabel: document.getElementById('visibleCountLabel'),
    componentList: document.getElementById('componentList'),

    overviewView: document.getElementById('overviewView'),
    overviewGrid: document.getElementById('overviewGrid'),
    overviewEmpty: document.getElementById('overviewEmpty'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    statTotalComponents: document.getElementById('statTotalComponents'),
    statTotalStyles: document.getElementById('statTotalStyles'),

    detailView: document.getElementById('detailView'),
    detailCategoryBadge: document.getElementById('detailCategoryBadge'),
    detailDifficultyBadge: document.getElementById('detailDifficultyBadge'),
    detailTechBadge: document.getElementById('detailTechBadge'),
    detailTitle: document.getElementById('detailTitle'),
    detailTagline: document.getElementById('detailTagline'),
    detailFavoriteBtn: document.getElementById('detailFavoriteBtn'),
    detailFavoriteLabel: document.getElementById('detailFavoriteLabel'),

    variantTabs: document.getElementById('variantTabs'),
    viewportButtons: document.querySelectorAll('[data-viewport]'),
    reloadPreviewBtn: document.getElementById('reloadPreviewBtn'),
    previewMetaLabel: document.getElementById('previewMetaLabel'),
    variantNoteBadge: document.getElementById('variantNoteBadge'),
    previewFrameWrap: document.getElementById('previewFrameWrap'),
    previewIframe: document.getElementById('previewIframe'),

    explainWhat: document.getElementById('explainWhat'),
    explainWhen: document.getElementById('explainWhen'),
    explainParts: document.getElementById('explainParts'),
    explainTip: document.getElementById('explainTip'),

    codeTabs: document.querySelectorAll('.code-tab'),
    jsCodeTab: document.getElementById('jsCodeTab'),
    wrapToggleBtn: document.getElementById('wrapToggleBtn'),
    copyFullBtn: document.getElementById('copyFullBtn'),
    copyCodeBtn: document.getElementById('copyCodeBtn'),
    codeViewer: document.getElementById('codeViewer'),
    codeContent: document.getElementById('codeContent'),
    codeHintText: document.getElementById('codeHintText'),

    customizerToggleBtn: document.getElementById('customizerToggleBtn'),
    customizerDrawer: document.getElementById('customizerDrawer'),
    closeCustomizerBtn: document.getElementById('closeCustomizerBtn'),
    colorSwatches: document.getElementById('colorSwatches'),
    customColorPicker: document.getElementById('customColorPicker'),
    customColorHex: document.getElementById('customColorHex'),
    surfaceModeControl: document.getElementById('surfaceModeControl'),
    fontSizeSlider: document.getElementById('fontSizeSlider'),
    fontSizeValue: document.getElementById('fontSizeValue'),
    spacingSlider: document.getElementById('spacingSlider'),
    spacingValue: document.getElementById('spacingValue'),
    radiusSlider: document.getElementById('radiusSlider'),
    radiusValue: document.getElementById('radiusValue'),
    borderWidthControl: document.getElementById('borderWidthControl'),
    shadowControl: document.getElementById('shadowControl'),
    resetThemeBtn: document.getElementById('resetThemeBtn'),

    toastBanner: document.getElementById('toastBanner')
  };

  /* ------------------------------------------------------------------------
     HELPERS: FAVORITES, FILTERING, CLIPBOARD, TOAST
     ------------------------------------------------------------------------ */
  function loadFavorites() {
    try {
      const arr = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(state.favorites)));
    } catch (e) {
      // Ignore storage failures
    }
  }

  function getCategories() {
    const cats = new Set(['All']);
    COMPONENTS.forEach((c) => cats.add(c.category));
    return Array.from(cats);
  }

  function getFilteredComponents() {
    const q = state.search.trim().toLowerCase();

    return COMPONENTS.filter((comp) => {
      if (state.category !== 'All' && comp.category !== state.category) return false;
      if (state.difficulty !== 'all' && comp.difficulty !== state.difficulty) return false;
      if (state.tech === 'css-only' && comp.hasJs) return false;
      if (state.tech === 'with-js' && !comp.hasJs) return false;
      if (state.favoritesOnly && !state.favorites.has(comp.id)) return false;

      if (q) {
        const haystack = [
          comp.title,
          comp.category,
          comp.tagline,
          comp.explanation.what,
          ...(comp.tags || [])
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }

  function getActiveComponent() {
    return COMPONENTS.find((c) => c.id === state.selectedId) || COMPONENTS[0];
  }

  let toastTimer = null;
  function showToast(message) {
    el.toastBanner.textContent = message;
    el.toastBanner.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toastBanner.classList.remove('show');
    }, 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (e) {
      showToast('Copy failed — please select and copy manually.');
    }
    ta.remove();
  }

  /* ------------------------------------------------------------------------
     RENDER: SIDEBAR, CATEGORIES, OVERVIEW GALLERY
     ------------------------------------------------------------------------ */
  function renderCategories() {
    const cats = getCategories();
    el.categoryChips.innerHTML = cats
      .map(
        (cat) =>
          `<button type="button" class="category-chip ${state.category === cat ? 'active' : ''}" data-category="${cat}">${cat}</button>`
      )
      .join('');

    el.categoryChips.querySelectorAll('.category-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.category;
        renderCatalog();
      });
    });
  }

  function updateFilterIndicators() {
    const hasActiveFilters =
      state.search.trim() !== '' ||
      state.category !== 'All' ||
      state.difficulty !== 'all' ||
      state.tech !== 'all' ||
      state.favoritesOnly;

    el.clearFiltersBtn.classList.toggle('hidden', !hasActiveFilters);
    el.favoritesCount.textContent = String(state.favorites.size);
    el.favoritesFilterBtn.setAttribute('aria-pressed', String(state.favoritesOnly));
  }

  function renderCatalog() {
    renderCategories();
    updateFilterIndicators();

    const list = getFilteredComponents();
    el.visibleCountLabel.textContent = `${list.length} shown`;

    if (list.length === 0) {
      el.componentList.innerHTML = `<p class="muted-small" style="padding: 0.5rem 0.25rem;">No components match your filters.</p>`;
    } else {
      let currentLetter = '';
      el.componentList.innerHTML = list
        .map((comp) => {
          const letter = comp.title.charAt(0).toUpperCase();
          const letterHeader = letter !== currentLetter
            ? `<div class="alpha-divider" aria-hidden="true">${letter}</div>`
            : '';
          currentLetter = letter;

          const isActive = state.viewMode === 'detail' && comp.id === state.selectedId;
          const isFav = state.favorites.has(comp.id);
          const newTag = comp.isNew ? '<span class="new-pill">New</span>' : '';
          return `
            ${letterHeader}
            <div class="nav-item ${isActive ? 'active' : ''}" data-id="${comp.id}" role="button" tabindex="0">
              <div class="nav-item-main">
                <span class="nav-item-title">${comp.title} ${newTag}</span>
                <span class="nav-item-meta">${comp.category} • ${comp.variants.length} styles</span>
              </div>
              <button
                type="button"
                class="nav-fav-btn ${isFav ? 'favorited' : ''}"
                data-fav-id="${comp.id}"
                aria-label="Toggle favorite for ${comp.title}"
                title="${isFav ? 'Remove from favorites' : 'Save to favorites'}"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 21s-7-4.5-9.5-8.5C.5 9.2 2.2 5 6 5c2.2 0 4 1.3 5 3 1-1.7 2.8-3 5-3 3.8 0 5.5 4.2 3.5 7.5C19 16.5 12 21 12 21z" />
                </svg>
              </button>
            </div>
          `;
        })
        .join('');

      el.componentList.querySelectorAll('.nav-item').forEach((item) => {
        item.addEventListener('click', (e) => {
          const favBtn = e.target.closest('[data-fav-id]');
          if (favBtn) {
            e.stopPropagation();
            toggleFavorite(favBtn.dataset.favId);
            return;
          }
          selectComponent(item.dataset.id);
        });
        item.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectComponent(item.dataset.id);
          }
        });
      });
    }

    if (state.viewMode === 'overview') {
      renderOverviewGrid(list);
    }
  }

  function renderOverviewGrid(list) {
    const totalStyles = COMPONENTS.reduce((sum, c) => sum + c.variants.length, 0);
    el.statTotalComponents.textContent = String(COMPONENTS.length);
    el.statTotalStyles.textContent = String(totalStyles);

    if (list.length === 0) {
      el.overviewGrid.innerHTML = '';
      el.overviewEmpty.classList.remove('hidden');
      return;
    }

    el.overviewEmpty.classList.add('hidden');
    el.overviewGrid.innerHTML = list
      .map((comp) => {
        const isFav = state.favorites.has(comp.id);
        const newTag = comp.isNew ? '<span class="new-pill">New</span>' : '';
        return `
          <article class="overview-card" data-open-id="${comp.id}" tabindex="0">
            <div class="overview-card-top">
              <div>
                <span class="badge category-badge">${comp.category}</span>
                ${newTag}
              </div>
              <button
                type="button"
                class="nav-fav-btn ${isFav ? 'favorited' : ''}"
                data-fav-id="${comp.id}"
                aria-label="Toggle favorite for ${comp.title}"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 21s-7-4.5-9.5-8.5C.5 9.2 2.2 5 6 5c2.2 0 4 1.3 5 3 1-1.7 2.8-3 5-3 3.8 0 5.5 4.2 3.5 7.5C19 16.5 12 21 12 21z" />
                </svg>
              </button>
            </div>
            <h3>${comp.title}</h3>
            <p>${comp.tagline}</p>
            <div class="overview-card-footer">
              <span>${comp.difficulty} • ${comp.variants.length} styles</span>
              <span class="overview-open-cta">Try Live →</span>
            </div>
          </article>
        `;
      })
      .join('');

    el.overviewGrid.querySelectorAll('.overview-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const favBtn = e.target.closest('[data-fav-id]');
        if (favBtn) {
          e.stopPropagation();
          toggleFavorite(favBtn.dataset.favId);
          return;
        }
        selectComponent(card.dataset.openId);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectComponent(card.dataset.openId);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     RENDER: DETAIL STUDIO, LIVE IFRAME PREVIEW, EXPLANATION & CODE
     ------------------------------------------------------------------------ */
  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      showToast('Removed from favorites');
    } else {
      state.favorites.add(id);
      showToast('Saved to favorites ♥');
    }
    saveFavorites();
    renderCatalog();
    if (state.viewMode === 'detail') {
      syncDetailFavoriteButton();
    }
  }

  function syncDetailFavoriteButton() {
    const comp = getActiveComponent();
    const isFav = state.favorites.has(comp.id);
    el.detailFavoriteBtn.setAttribute('aria-pressed', String(isFav));
    el.detailFavoriteLabel.textContent = isFav ? 'Favorited' : 'Save Favorite';
  }

  function selectComponent(id) {
    state.selectedId = id;
    state.variantIndex = 0;
    state.viewMode = 'detail';
    closeMobileSidebar();
    renderViewMode();
    renderCatalog();
    renderDetail();
  }

  function showOverview() {
    state.viewMode = 'overview';
    closeMobileSidebar();
    renderViewMode();
    renderCatalog();
  }

  function renderViewMode() {
    const isOverview = state.viewMode === 'overview';
    el.overviewView.classList.toggle('hidden', !isOverview);
    el.detailView.classList.toggle('hidden', isOverview);
  }

  function buildFullHtmlDocument(variant, includeComment) {
    const themeCss = Theme.buildThemeCssString(state.theme);
    const baseCss = `/* Base setup for clean typography and theme variables */
*, *::before, *::after { box-sizing: border-box; }
html { font-size: var(--font-size); }
body {
  margin: 0;
  padding: 24px;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
}`;
    const scriptBlock = variant.js
      ? `\n  <script>\n${variant.js}\n  </script>`
      : '';

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${getActiveComponent().title} — ${variant.name}</title>
  <style>
${themeCss}

${baseCss}

${variant.css}
  </style>
</head>
<body>
${includeComment ? '  <!-- Component Markup -->\n' : ''}${variant.html}${scriptBlock}
</body>
</html>`;
  }

  function renderIframePreview() {
    const comp = getActiveComponent();
    const variant = comp.variants[state.variantIndex] || comp.variants[0];
    el.variantNoteBadge.textContent = variant.note || 'Interactive Live Preview';
    el.previewIframe.srcdoc = buildFullHtmlDocument(variant, false);
  }

  function renderDetail() {
    const comp = getActiveComponent();
    const variant = comp.variants[state.variantIndex] || comp.variants[0];

    el.detailCategoryBadge.textContent = comp.category;
    el.detailDifficultyBadge.textContent = comp.difficulty;
    el.detailTechBadge.textContent = comp.hasJs ? 'HTML + CSS + JS' : 'HTML + CSS';
    el.detailTitle.textContent = comp.title;
    el.detailTagline.textContent = comp.tagline;
    syncDetailFavoriteButton();

    // Variant style switcher
    el.variantTabs.innerHTML = comp.variants
      .map(
        (v, idx) =>
          `<button type="button" class="seg-btn ${idx === state.variantIndex ? 'active' : ''}" data-variant="${idx}" role="tab" aria-selected="${idx === state.variantIndex}">${v.name}</button>`
      )
      .join('');

    el.variantTabs.querySelectorAll('[data-variant]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.variantIndex = Number(btn.dataset.variant);
        renderDetail();
      });
    });

    // Explanation
    el.explainWhat.textContent = comp.explanation.what;
    el.explainWhen.textContent = comp.explanation.when;
    el.explainParts.innerHTML = comp.explanation.parts.map((p) => `<li>${p}</li>`).join('');
    el.explainTip.textContent = comp.explanation.tip;

    // Show/hide JS tab depending on whether this variant has JS
    const hasVariantJs = Boolean(variant.js && variant.js.trim());
    el.jsCodeTab.classList.toggle('hidden', !hasVariantJs);
    if (!hasVariantJs && state.codeLang === 'js') {
      state.codeLang = 'html';
    }

    renderIframePreview();
    renderCodeViewer();
  }

  function getActiveCodeString() {
    const comp = getActiveComponent();
    const variant = comp.variants[state.variantIndex] || comp.variants[0];

    if (state.codeLang === 'html') return variant.html;
    if (state.codeLang === 'css') return variant.css;
    if (state.codeLang === 'js') return variant.js || '// This style uses pure HTML & CSS (no JavaScript needed).';
    if (state.codeLang === 'tokens') return Theme.buildThemeCssString(state.theme);
    return '';
  }

  function renderCodeViewer() {
    el.codeTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.lang === state.codeLang);
    });

    const code = getActiveCodeString();
    el.codeContent.innerHTML = Syntax.renderCodeLines(code, state.codeLang);

    const hints = {
      html: 'Semantic HTML markup for this style. Click "Copy Full Page" for a ready-to-open .html file.',
      css: 'Component CSS using theme variables (--accent, --radius, --space, --shadow).',
      js: 'Clean, beginner-friendly vanilla JavaScript powering interactivity.',
      tokens: 'Live CSS variables generated by your Customize Style settings.'
    };
    el.codeHintText.textContent = hints[state.codeLang] || '';
  }

  /* ------------------------------------------------------------------------
     VIEWPORT SWITCHER (DESKTOP / TABLET / MOBILE)
     ------------------------------------------------------------------------ */
  function setViewport(mode) {
    state.viewport = mode;
    el.viewportButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.viewport === mode);
    });

    el.previewFrameWrap.classList.remove('viewport-desktop', 'viewport-tablet', 'viewport-mobile');
    el.previewFrameWrap.classList.add(`viewport-${mode}`);

    const labels = {
      desktop: 'Desktop • Responsive Width (100%)',
      tablet: 'Tablet • 768px Width',
      mobile: 'Mobile • 375px Width'
    };
    el.previewMetaLabel.textContent = labels[mode];
  }

  /* ------------------------------------------------------------------------
     CUSTOMIZER DRAWER & LIVE TOKEN UPDATES
     ------------------------------------------------------------------------ */
  function renderCustomizerControls() {
    const t = state.theme;

    // Swatches
    el.colorSwatches.innerHTML = Theme.PRESET_COLORS.map(
      (c) =>
        `<button type="button" class="swatch-btn ${t.accent.toLowerCase() === c.hex ? 'active' : ''}" style="background:${c.hex}" data-hex="${c.hex}" title="${c.name}" aria-label="${c.name} accent color"></button>`
    ).join('');

    el.colorSwatches.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateTheme({ accent: btn.dataset.hex });
      });
    });

    el.customColorPicker.value = t.accent;
    el.customColorHex.textContent = t.accent;

    el.surfaceModeControl.querySelectorAll('[data-surface]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.surface === t.surfaceMode);
    });

    el.fontSizeSlider.value = String(t.fontSize);
    el.fontSizeValue.textContent = `${t.fontSize}px`;

    el.spacingSlider.value = String(t.spacing);
    el.spacingValue.textContent = `${Number(t.spacing).toFixed(2).replace(/\.00$/, '.0')}x`;

    el.radiusSlider.value = String(t.radius);
    el.radiusValue.textContent = `${t.radius}px`;

    el.borderWidthControl.querySelectorAll('[data-border]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.border === t.borderWidth);
    });

    el.shadowControl.querySelectorAll('[data-shadow]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.shadow === t.shadow);
    });
  }

  function updateTheme(patch) {
    state.theme = Object.assign({}, state.theme, patch);
    Theme.save(state.theme);
    renderCustomizerControls();
    Theme.applyThemeToIframe(el.previewIframe, state.theme);
    if (state.codeLang === 'tokens') {
      renderCodeViewer();
    }
  }

  function toggleCustomizer(forceOpen) {
    const open = typeof forceOpen === 'boolean'
      ? forceOpen
      : !el.customizerDrawer.classList.contains('open');
    el.customizerDrawer.classList.toggle('open', open);
    el.customizerDrawer.setAttribute('aria-hidden', String(!open));
    el.customizerToggleBtn.setAttribute('aria-expanded', String(open));
  }

  /* ------------------------------------------------------------------------
     MOBILE SIDEBAR & EVENT BINDINGS
     ------------------------------------------------------------------------ */
  function openMobileSidebar() {
    el.sidebar.classList.add('open');
    el.sidebarBackdrop.classList.remove('hidden');
    el.mobileMenuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileSidebar() {
    el.sidebar.classList.remove('open');
    el.sidebarBackdrop.classList.add('hidden');
    el.mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  function resetAllFilters() {
    state.search = '';
    state.category = 'All';
    state.difficulty = 'all';
    state.tech = 'all';
    state.favoritesOnly = false;
    el.searchInput.value = '';
    el.difficultyFilter.value = 'all';
    el.techFilter.value = 'all';
    renderCatalog();
  }

  function bindEvents() {
    el.mobileMenuBtn.addEventListener('click', () => {
      if (el.sidebar.classList.contains('open')) closeMobileSidebar();
      else openMobileSidebar();
    });
    el.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    el.brandHomeBtn.addEventListener('click', showOverview);
    el.overviewBtn.addEventListener('click', showOverview);
    el.backToGridBtn.addEventListener('click', showOverview);

    el.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderCatalog();
    });

    el.difficultyFilter.addEventListener('change', (e) => {
      state.difficulty = e.target.value;
      renderCatalog();
    });

    el.techFilter.addEventListener('change', (e) => {
      state.tech = e.target.value;
      renderCatalog();
    });

    el.favoritesFilterBtn.addEventListener('click', () => {
      state.favoritesOnly = !state.favoritesOnly;
      renderCatalog();
    });

    el.clearFiltersBtn.addEventListener('click', resetAllFilters);
    el.emptyResetBtn.addEventListener('click', resetAllFilters);

    el.detailFavoriteBtn.addEventListener('click', () => {
      toggleFavorite(getActiveComponent().id);
    });

    el.viewportButtons.forEach((btn) => {
      btn.addEventListener('click', () => setViewport(btn.dataset.viewport));
    });

    el.reloadPreviewBtn.addEventListener('click', () => {
      renderIframePreview();
      showToast('Preview reset');
    });

    el.codeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        state.codeLang = tab.dataset.lang;
        renderCodeViewer();
      });
    });

    el.wrapToggleBtn.addEventListener('click', () => {
      state.wrapLines = !state.wrapLines;
      el.wrapToggleBtn.setAttribute('aria-pressed', String(state.wrapLines));
      el.codeViewer.classList.toggle('wrap-lines', state.wrapLines);
    });

    el.copyCodeBtn.addEventListener('click', () => {
      copyText(getActiveCodeString(), `Copied ${state.codeLang.toUpperCase()} code!`);
    });

    el.copyFullBtn.addEventListener('click', () => {
      const comp = getActiveComponent();
      const variant = comp.variants[state.variantIndex] || comp.variants[0];
      copyText(buildFullHtmlDocument(variant, true), 'Copied complete standalone HTML page!');
    });

    // Customizer controls
    el.customizerToggleBtn.addEventListener('click', () => toggleCustomizer());
    el.closeCustomizerBtn.addEventListener('click', () => toggleCustomizer(false));

    el.customColorPicker.addEventListener('input', (e) => {
      updateTheme({ accent: e.target.value });
    });

    el.surfaceModeControl.querySelectorAll('[data-surface]').forEach((btn) => {
      btn.addEventListener('click', () => updateTheme({ surfaceMode: btn.dataset.surface }));
    });

    el.fontSizeSlider.addEventListener('input', (e) => {
      updateTheme({ fontSize: Number(e.target.value) });
    });

    el.spacingSlider.addEventListener('input', (e) => {
      updateTheme({ spacing: Number(e.target.value) });
    });

    el.radiusSlider.addEventListener('input', (e) => {
      updateTheme({ radius: Number(e.target.value) });
    });

    el.borderWidthControl.querySelectorAll('[data-border]').forEach((btn) => {
      btn.addEventListener('click', () => updateTheme({ borderWidth: btn.dataset.border }));
    });

    el.shadowControl.querySelectorAll('[data-shadow]').forEach((btn) => {
      btn.addEventListener('click', () => updateTheme({ shadow: btn.dataset.shadow }));
    });

    el.resetThemeBtn.addEventListener('click', () => {
      updateTheme(Object.assign({}, Theme.DEFAULTS));
      showToast('Theme reset to defaults');
    });

    // Re-apply live theme whenever iframe finishes loading
    el.previewIframe.addEventListener('load', () => {
      Theme.applyThemeToIframe(el.previewIframe, state.theme);
    });

    // Keyboard shortcuts: "/" focuses search, "Escape" closes drawers
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== el.searchInput &&
          !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        el.searchInput.focus();
      } else if (e.key === 'Escape') {
        closeMobileSidebar();
        toggleCustomizer(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     INITIALIZE APPLICATION
     ------------------------------------------------------------------------ */
  function init() {
    bindEvents();
    renderCustomizerControls();
    renderViewMode();
    renderCatalog();
    renderDetail();
  }

  init();
})();
