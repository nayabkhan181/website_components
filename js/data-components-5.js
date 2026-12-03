/* ==========================================================================
   WebParts Lab — Component Catalog (Part 5 of 5)
   Includes: Menu, Nav Overflow, Pagination, Placeholder, Popover,
             Progress, Scrollspy, Spinner, Stepper, Toggler
   ========================================================================== */

window.WEBPARTS_COMPONENTS = window.WEBPARTS_COMPONENTS || [];

window.WEBPARTS_COMPONENTS.push(
  /* ------------------------------------------------------------------------
     28. MENU
     ------------------------------------------------------------------------ */
  {
    id: 'menu',
    title: 'Menu',
    category: 'Navigation',
    difficulty: 'Beginner',
    hasJs: true,
    isNew: true,
    tags: ['menunew', 'context', 'commands', 'shortcuts', 'sidebar'],
    tagline: 'Vertical list of commands or navigation links with icons, dividers, and shortcuts.',
    explanation: {
      what: 'A menu presents a structured list of commands or destinations, often including section labels, icons, keyboard shortcut hints, and dividers.',
      when: 'Use inside popovers, app sidebars, or right-click command palettes.',
      parts: [
        '<code>role="menu"</code> &amp; <code>role="menuitem"</code>: Semantic ARIA roles for action menus.',
        '<code>.menu-heading</code>: Non-clickable group label.',
        '<code>&lt;kbd&gt;</code>: Keyboard shortcut badge aligned to the right.'
      ],
      tip: 'Separate destructive actions (like Delete) at the bottom with a divider line and distinct color so users do not click them by mistake.'
    },
    variants: [
      {
        name: 'Command Menu',
        note: 'With section headings and keyboard shortcuts',
        html: `<div class="menu-box" role="menu" aria-label="Editor commands">
  <div class="menu-label">File</div>
  <button type="button" class="menu-item" role="menuitem"><span>New File</span><kbd>Ctrl+N</kbd></button>
  <button type="button" class="menu-item" role="menuitem"><span>Save Copy</span><kbd>Ctrl+S</kbd></button>
  <hr class="menu-div" />
  <div class="menu-label">Edit</div>
  <button type="button" class="menu-item" role="menuitem"><span>Duplicate</span><kbd>Ctrl+D</kbd></button>
  <button type="button" class="menu-item danger" role="menuitem"><span>Delete</span><kbd>Del</kbd></button>
</div>
<p class="menu-log" id="menuLog">Click any command item.</p>`,
        css: `.menu-box {
  max-width: 270px;
  padding: 6px;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.menu-label {
  padding: 6px 10px 3px;
  font-size: 0.74em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: calc(8px * var(--space)) 10px;
  border: none;
  border-radius: calc(var(--radius) * 0.65);
  background: transparent;
  color: var(--text);
  cursor: pointer;
  font-weight: 500;
}

.menu-item:hover { background: var(--surface-2); }
.menu-item.danger { color: #e11d48; }

.menu-item kbd {
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--surface-2);
  color: var(--text-muted);
  font-size: 0.76em;
  font-family: ui-monospace, monospace;
}

.menu-div {
  border: none;
  border-top: var(--border-width) solid var(--border-color);
  margin: 4px 0;
}

.menu-log { margin: 12px 0 0; color: var(--text-muted); font-size: 0.9em; }`,
        js: `const menuLog = document.getElementById('menuLog');
document.querySelectorAll('.menu-item').forEach(function (item) {
  item.addEventListener('click', function () {
    menuLog.textContent = 'Triggered: ' + item.querySelector('span').textContent;
  });
});`
      },
      {
        name: 'App Sidebar Menu',
        note: 'Active highlight bar & section groups',
        html: `<nav class="side-menu" aria-label="Workspace">
  <a href="#" class="sm-link active">🏠 Overview</a>
  <a href="#" class="sm-link">📦 Components</a>
  <a href="#" class="sm-link">🎨 Themes</a>
  <a href="#" class="sm-link">⚙ Settings</a>
</nav>`,
        css: `.side-menu {
  max-width: 240px;
  padding: 8px;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sm-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: calc(9px * var(--space)) 12px;
  border-radius: calc(var(--radius) * 0.7);
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 600;
}

.sm-link:hover { background: var(--surface-2); color: var(--text); }
.sm-link.active { background: var(--accent-soft); color: var(--accent); }`,
        js: ''
      },
      {
        name: 'Dark Floating Menu',
        note: 'High-contrast dark command surface',
        html: `<div class="dark-menu" role="menu">
  <button type="button" role="menuitem">Copy Link</button>
  <button type="button" role="menuitem">Open in New Tab</button>
  <button type="button" role="menuitem">Download HTML</button>
</div>`,
        css: `.dark-menu {
  max-width: 220px;
  padding: 6px;
  background: #0f172a;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dark-menu button {
  text-align: left;
  padding: 9px 12px;
  border: none;
  border-radius: calc(var(--radius) * 0.65);
  background: transparent;
  color: #e2e8f0;
  cursor: pointer;
}

.dark-menu button:hover { background: #1e293b; color: #ffffff; }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     29. NAV OVERFLOW
     ------------------------------------------------------------------------ */
  {
    id: 'nav-overflow',
    title: 'Nav Overflow',
    category: 'Navigation',
    difficulty: 'Intermediate',
    hasJs: true,
    isNew: true,
    tags: ['nav overflownew', 'more', 'responsive', 'priority-plus', 'scroll'],
    tagline: 'Priority+ navigation bar that tucks extra links into a "More ▾" menu on smaller screens.',
    explanation: {
      what: 'A Nav Overflow (Priority+ pattern) keeps important links visible and automatically moves overflowing links into a "More" dropdown when horizontal space shrinks.',
      when: 'Use in dashboards or docs headers with 6+ top-level links so items never wrap awkwardly onto two lines.',
      parts: [
        '<code>.overflow-bar</code>: Flex row measuring available width.',
        '<code>.more-wrap</code>: Dropdown holding links that do not fit on smaller viewports.',
        '<code>ResizeObserver</code> / <code>resize</code>: Recalculates visible links cleanly when switching Tablet/Mobile!'
      ],
      tip: 'Try switching between Desktop, Tablet, and Mobile above—you will watch links automatically move in and out of the "More ▾" button!'
    },
    variants: [
      {
        name: 'Priority+ "More" Menu',
        note: 'Resize screen (Desktop/Tablet/Mobile) to watch items move into More ▾',
        html: `<nav class="prio-nav" id="prioNav" aria-label="Priority navigation">
  <a href="#" class="p-link active">Home</a>
  <a href="#" class="p-link">Components</a>
  <a href="#" class="p-link">Templates</a>
  <a href="#" class="p-link">Guides</a>
  <a href="#" class="p-link">Playground</a>
  <a href="#" class="p-link">Changelog</a>

  <div class="more-wrap" id="moreWrap" hidden>
    <button type="button" class="more-btn" id="moreBtn" aria-expanded="false">More ▾</button>
    <div class="more-menu" id="moreMenu" hidden></div>
  </div>
</nav>`,
        css: `.prio-nav {
  position: relative;
  display: flex;
  align-items: center;
  gap: calc(8px * var(--space));
  padding: calc(10px * var(--space)) calc(14px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.p-link {
  padding: 7px 12px;
  border-radius: calc(var(--radius) * 0.7);
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 600;
  white-space: nowrap;
}

.p-link.active,
.p-link:hover {
  background: var(--accent-soft);
  color: var(--accent);
}

.more-wrap {
  position: relative;
  margin-left: auto;
}

.more-wrap[hidden] { display: none; }

.more-btn {
  padding: 7px 12px;
  border-radius: calc(var(--radius) * 0.7);
  border: var(--border-width) solid var(--border-color);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.more-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  min-width: 170px;
  padding: 6px;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.15);
  display: flex;
  flex-direction: column;
  gap: 2px;
  z-index: 20;
}

.more-menu[hidden] { display: none; }`,
        js: `const nav = document.getElementById('prioNav');
const moreWrap = document.getElementById('moreWrap');
const moreBtn = document.getElementById('moreBtn');
const moreMenu = document.getElementById('moreMenu');
const allLinks = Array.from(nav.querySelectorAll('.p-link'));

function layoutNav() {
  moreMenu.innerHTML = '';
  moreWrap.hidden = true;
  allLinks.forEach(function (link) { link.style.display = ''; });

  const available = nav.clientWidth - 110;
  let used = 0;
  const overflowed = [];

  allLinks.forEach(function (link) {
    used += link.offsetWidth + 8;
    if (used > available) {
      link.style.display = 'none';
      overflowed.push(link);
    }
  });

  if (overflowed.length) {
    moreWrap.hidden = false;
    overflowed.forEach(function (link) {
      const clone = link.cloneNode(true);
      clone.style.display = 'block';
      moreMenu.appendChild(clone);
    });
  }
}

moreBtn.addEventListener('click', function (e) {
  e.stopPropagation();
  const open = moreMenu.hidden;
  moreMenu.hidden = !open;
  moreBtn.setAttribute('aria-expanded', String(open));
});

document.addEventListener('click', function () {
  moreMenu.hidden = true;
  moreBtn.setAttribute('aria-expanded', 'false');
});

window.addEventListener('resize', layoutNav);
layoutNav();`
      },
      {
        name: 'Horizontal Scroll Pills',
        note: 'Touch-friendly horizontally scrollable nav',
        html: `<nav class="scroll-nav" aria-label="Categories">
  <a href="#" class="active">All</a>
  <a href="#">Navigation</a>
  <a href="#">Forms</a>
  <a href="#">Feedback</a>
  <a href="#">Marketing</a>
  <a href="#">Overlays</a>
  <a href="#">Data Display</a>
</nav>`,
        css: `.scroll-nav {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: calc(10px * var(--space)) calc(12px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  scrollbar-width: thin;
}

.scroll-nav a {
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--surface-2);
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 600;
  white-space: nowrap;
}

.scroll-nav a.active {
  background: var(--accent);
  color: #ffffff;
}`,
        js: ''
      },
      {
        name: 'Fade-Edge Overflow',
        note: 'Subtle fade mask hints at more items',
        html: `<div class="fade-wrap">
  <nav class="fade-nav" aria-label="Topics">
    <a href="#" class="active">Overview</a>
    <a href="#">Tokens</a>
    <a href="#">Typography</a>
    <a href="#">Spacing</a>
    <a href="#">Colors</a>
    <a href="#">Borders</a>
  </nav>
</div>`,
        css: `.fade-wrap {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  padding: 6px;
}

.fade-nav {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 6px 24px 6px 8px;
  -webkit-mask-image: linear-gradient(to right, #000 85%, transparent);
  mask-image: linear-gradient(to right, #000 85%, transparent);
}

.fade-nav a {
  padding: 6px 12px;
  border-radius: calc(var(--radius) * 0.7);
  color: var(--text-muted);
  text-decoration: none;
  white-space: nowrap;
  font-weight: 600;
}

.fade-nav a.active { background: var(--accent-soft); color: var(--accent); }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     30. PAGINATION
     ------------------------------------------------------------------------ */
  {
    id: 'pagination',
    title: 'Pagination',
    category: 'Navigation',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['pages', 'pager', 'next', 'previous', 'numbers'],
    tagline: 'Page controls for stepping through long lists, tables, or search results.',
    explanation: {
      what: 'Pagination splits large datasets into numbered pages with Previous/Next buttons so pages load fast and stay easy to scan.',
      when: 'Use below tables, product catalogs, or blog archives when showing more than ~20 items.',
      parts: [
        '<code>&lt;nav aria-label="Pagination"&gt;</code>: Accessible landmark.',
        '<code>aria-current="page"</code>: Marks the currently active page button.',
        '<code>disabled</code>: Disables Prev on page 1 and Next on the last page.'
      ],
      tip: 'Always disable the Previous button on page 1 and Next button on the last page so users know when they hit the boundary.'
    },
    variants: [
      {
        name: 'Numbered Pager',
        note: 'Interactive page switcher with disabled bounds',
        html: `<div class="pg-card">
  <nav class="pager" aria-label="Pagination">
    <button type="button" class="pg-btn" id="pgPrev">← Prev</button>
    <button type="button" class="pg-btn num active" data-p="1" aria-current="page">1</button>
    <button type="button" class="pg-btn num" data-p="2">2</button>
    <button type="button" class="pg-btn num" data-p="3">3</button>
    <button type="button" class="pg-btn num" data-p="4">4</button>
    <button type="button" class="pg-btn" id="pgNext">Next →</button>
  </nav>
  <p class="pg-info" id="pgInfo">Showing items 1–10 of 40</p>
</div>`,
        css: `.pg-card {
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.pager {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.pg-btn {
  min-width: 38px;
  height: 38px;
  padding: 0 12px;
  border: var(--border-width) solid var(--border-color);
  border-radius: calc(var(--radius) * 0.7);
  background: var(--surface);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
}

.pg-btn:hover:not(:disabled) { background: var(--surface-2); }
.pg-btn:disabled { opacity: 0.45; cursor: not-allowed; }

.pg-btn.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}

.pg-info { margin: 12px 0 0; color: var(--text-muted); font-size: 0.9em; }`,
        js: `let page = 1;
const total = 4;
const nums = document.querySelectorAll('.pg-btn.num');
const prev = document.getElementById('pgPrev');
const next = document.getElementById('pgNext');
const info = document.getElementById('pgInfo');

function updatePager(p) {
  page = Math.max(1, Math.min(total, p));
  nums.forEach(function (btn) {
    const active = Number(btn.dataset.p) === page;
    btn.classList.toggle('active', active);
    if (active) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  prev.disabled = page === 1;
  next.disabled = page === total;
  const start = (page - 1) * 10 + 1;
  info.textContent = 'Showing items ' + start + '–' + (page * 10) + ' of 40';
}

nums.forEach(function (b) { b.addEventListener('click', function () { updatePager(Number(b.dataset.p)); }); });
prev.addEventListener('click', function () { updatePager(page - 1); });
next.addEventListener('click', function () { updatePager(page + 1); });
updatePager(1);`
      },
      {
        name: 'Circular Pills',
        note: 'Compact rounded page circles',
        html: `<nav class="circle-pager" aria-label="Pages">
  <a href="#" class="cp">‹</a>
  <a href="#" class="cp active" aria-current="page">1</a>
  <a href="#" class="cp">2</a>
  <a href="#" class="cp">3</a>
  <a href="#" class="cp">›</a>
</nav>`,
        css: `.circle-pager {
  display: inline-flex;
  gap: 8px;
  padding: calc(14px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: 999px;
  box-shadow: var(--shadow);
}

.cp {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  text-decoration: none;
  color: var(--text);
  font-weight: 600;
}

.cp:hover { background: var(--surface-2); }
.cp.active { background: var(--accent); color: #ffffff; }`,
        js: ''
      },
      {
        name: 'Simple Next/Prev Bar',
        note: 'Minimal two-button footer pager',
        html: `<div class="simple-pager">
  <span>Page <strong>2</strong> of <strong>12</strong></span>
  <div class="sp-actions">
    <button type="button">← Previous</button>
    <button type="button" class="pri">Next →</button>
  </div>
</div>`,
        css: `.simple-pager {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: calc(16px * var(--space)) calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  color: var(--text-muted);
}

.sp-actions { display: flex; gap: 8px; }
.sp-actions button {
  padding: 8px 14px;
  border-radius: calc(var(--radius) * 0.7);
  border: var(--border-width) solid var(--border-color);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
}
.sp-actions button.pri { background: var(--accent); border-color: var(--accent); color: #ffffff; }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     31. PLACEHOLDER
     ------------------------------------------------------------------------ */
  {
    id: 'placeholder',
    title: 'Placeholder',
    category: 'Feedback',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['skeleton', 'loading', 'shimmer', 'wireframe', 'empty'],
    tagline: 'Animated skeleton placeholders shown while real content is loading.',
    explanation: {
      what: 'Placeholders (skeleton screens) mimic the shape of cards, avatars, and text lines before data finishes loading.',
      when: 'Use instead of blank screens when fetching data from an API so the page feels fast and avoids sudden layout jumps.',
      parts: [
        '<code>.sk-line / .sk-circle</code>: Gray shapes matching your final layout.',
        '<code>@keyframes shimmer</code>: Smooth left-to-right gradient sweep.',
        '<code>aria-busy="true"</code>: Tells assistive tools the region is still loading.'
      ],
      tip: 'Add a toggle or replace placeholders as soon as data arrives, and respect prefers-reduced-motion for users sensitive to animations.'
    },
    variants: [
      {
        name: 'Shimmer Card Skeleton',
        note: 'Animated gradient loading placeholder',
        html: `<div class="sk-card" aria-busy="true" aria-label="Loading article">
  <div class="sk sk-banner"></div>
  <div class="sk sk-title"></div>
  <div class="sk sk-text"></div>
  <div class="sk sk-text short"></div>
  <div class="sk-row">
    <div class="sk sk-av"></div>
    <div class="sk sk-meta"></div>
  </div>
</div>`,
        css: `.sk-card {
  max-width: 340px;
  padding: calc(18px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sk {
  border-radius: calc(var(--radius) * 0.5);
  background: linear-gradient(90deg, var(--surface-2) 25%, var(--border-color) 50%, var(--surface-2) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite linear;
}

.sk-banner { height: 110px; border-radius: calc(var(--radius) * 0.75); }
.sk-title { height: 18px; width: 70%; }
.sk-text { height: 12px; width: 100%; }
.sk-text.short { width: 60%; }

.sk-row { display: flex; align-items: center; gap: 10px; margin-top: 4px; }
.sk-av { width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0; }
.sk-meta { height: 12px; width: 45%; }

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}`,
        js: ''
      },
      {
        name: 'Simulate Load Toggle',
        note: 'Click button to switch between skeleton & real content',
        html: `<div class="sim-wrap">
  <button type="button" class="sim-btn" id="toggleLoadBtn">Finish Loading</button>

  <div class="profile-box" id="skState">
    <div class="sk sk-circle"></div>
    <div class="sk-lines">
      <div class="sk l1"></div>
      <div class="sk l2"></div>
    </div>
  </div>

  <div class="profile-box" id="realState" hidden>
    <div class="real-av">ML</div>
    <div>
      <strong>Maya Lin</strong>
      <p>UI Engineer • Ready to collaborate</p>
    </div>
  </div>
</div>`,
        css: `.sim-wrap {
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.sim-btn {
  margin-bottom: 14px;
  padding: 8px 14px;
  border: none;
  border-radius: calc(var(--radius) * 0.75);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.profile-box { display: flex; align-items: center; gap: 14px; }
.profile-box[hidden] { display: none; }

.sk { background: var(--surface-2); animation: pulse 1.2s ease-in-out infinite; border-radius: 6px; }
.sk-circle { width: 48px; height: 48px; border-radius: 50%; flex-shrink: 0; }
.sk-lines { flex: 1; display: flex; flex-direction: column; gap: 8px; }
.sk.l1 { height: 14px; width: 140px; }
.sk.l2 { height: 11px; width: 210px; max-width: 100%; }

.real-av { width: 48px; height: 48px; border-radius: 50%; background: var(--accent); color: #ffffff; display: grid; place-items: center; font-weight: 700; }
.profile-box strong { color: var(--text); }
.profile-box p { margin: 2px 0 0; color: var(--text-muted); font-size: 0.9em; }

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}`,
        js: `const btn = document.getElementById('toggleLoadBtn');
const sk = document.getElementById('skState');
const real = document.getElementById('realState');

btn.addEventListener('click', function () {
  const loaded = sk.hidden;
  sk.hidden = !loaded;
  real.hidden = loaded;
  btn.textContent = loaded ? 'Finish Loading' : 'Reset to Skeleton';
});`
      },
      {
        name: 'Text Paragraph Skeleton',
        note: 'Simple wave lines for article body',
        html: `<div class="para-sk">
  <div class="sk w40"></div>
  <div class="sk w100"></div>
  <div class="sk w90"></div>
  <div class="sk w70"></div>
</div>`,
        css: `.para-sk {
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sk {
  height: 12px;
  border-radius: 6px;
  background: var(--surface-2);
}

.w40 { width: 40%; height: 18px; }
.w100 { width: 100%; }
.w90 { width: 90%; }
.w70 { width: 70%; }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     32. POPOVER
     ------------------------------------------------------------------------ */
  {
    id: 'popover',
    title: 'Popover',
    category: 'Feedback',
    difficulty: 'Intermediate',
    hasJs: true,
    tags: ['tooltip', 'bubble', 'info', 'hint', 'overlay'],
    tagline: 'Floating info bubble anchored to a trigger button with title and body.',
    explanation: {
      what: 'A popover is a rich floating box anchored next to a button—larger than a simple tooltip, it can hold a title, paragraph, and even action links.',
      when: 'Use for contextual help ("What is a CSS token?") or quick user preview cards.',
      parts: [
        '<code>.pop-wrap</code>: Relative parent anchoring the bubble.',
        '<code>.pop-box</code>: Positioned floating card with a small CSS triangle arrow.',
        '<code>aria-expanded</code> &amp; <code>Escape</code>: Accessible keyboard toggling.'
      ],
      tip: 'Use a Tooltip for a short 3–5 word label on hover, and a Popover when the user needs clickable buttons or a paragraph of explanation.'
    },
    variants: [
      {
        name: 'Click Info Popover',
        note: 'Click button to toggle floating explanation bubble',
        html: `<div class="pop-stage">
  <div class="pop-wrap">
    <button type="button" class="pop-trigger" id="popBtn" aria-expanded="false">
      What are Design Tokens? ⓘ
    </button>
    <div class="pop-box" id="popBox" role="dialog" hidden>
      <div class="pop-arrow"></div>
      <strong>Design Tokens</strong>
      <p>Reusable CSS variables like --accent and --radius that keep colors and spacing consistent.</p>
    </div>
  </div>
</div>`,
        css: `.pop-stage {
  min-height: 200px;
  padding: calc(28px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.pop-wrap { position: relative; display: inline-block; }

.pop-trigger {
  padding: calc(10px * var(--space)) calc(16px * var(--space));
  border-radius: var(--radius);
  border: none;
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.pop-box {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  width: 260px;
  padding: 14px;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.16);
  z-index: 20;
}

.pop-box[hidden] { display: none; }

.pop-arrow {
  position: absolute;
  top: -6px;
  left: 20px;
  width: 10px;
  height: 10px;
  background: var(--surface);
  border-left: var(--border-width) solid var(--border-color);
  border-top: var(--border-width) solid var(--border-color);
  transform: rotate(45deg);
}

.pop-box strong { display: block; margin-bottom: 4px; color: var(--text); }
.pop-box p { margin: 0; color: var(--text-muted); font-size: 0.88em; line-height: 1.45; }`,
        js: `const popBtn = document.getElementById('popBtn');
const popBox = document.getElementById('popBox');

popBtn.addEventListener('click', function (e) {
  e.stopPropagation();
  const open = popBox.hidden;
  popBox.hidden = !open;
  popBtn.setAttribute('aria-expanded', String(open));
});

document.addEventListener('click', function (e) {
  if (!popBox.contains(e.target)) {
    popBox.hidden = true;
    popBtn.setAttribute('aria-expanded', 'false');
  }
});`
      },
      {
        name: 'CSS Hover Tooltip',
        note: 'Pure CSS popover/tooltip on hover & focus',
        html: `<div class="tt-stage">
  <button type="button" class="tt-btn" data-tip="Copies HTML + CSS to clipboard">
    Hover or Focus Me
  </button>
</div>`,
        css: `.tt-stage {
  padding: calc(44px * var(--space)) calc(24px * var(--space)) calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  text-align: center;
}

.tt-btn {
  position: relative;
  padding: 10px 18px;
  border-radius: var(--radius);
  border: var(--border-width) solid var(--border-color);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
}

.tt-btn::after {
  content: attr(data-tip);
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  padding: 6px 10px;
  border-radius: 8px;
  background: #0f172a;
  color: #ffffff;
  font-size: 0.78em;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
}

.tt-btn:hover::after,
.tt-btn:focus-visible::after {
  opacity: 1;
}`,
        js: ''
      },
      {
        name: 'Native HTML Popover',
        note: 'Uses modern HTML popover="auto" attribute',
        html: `<div class="nat-pop-stage">
  <button type="button" class="np-btn" popovertarget="nativeHelp">Open Native Popover</button>
  <div id="nativeHelp" popover class="np-card">
    <strong>Zero-JS Popover!</strong>
    <p>Built with the native HTML <code>popover</code> attribute—clicks outside close it automatically.</p>
  </div>
</div>`,
        css: `.nat-pop-stage {
  padding: calc(28px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  text-align: center;
}

.np-btn {
  padding: 10px 18px;
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.np-card {
  max-width: 280px;
  padding: 16px;
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.2);
}

.np-card p { margin: 6px 0 0; color: var(--text-muted); font-size: 0.9em; }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     33. PROGRESS
     ------------------------------------------------------------------------ */
  {
    id: 'progress',
    title: 'Progress',
    category: 'Feedback',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['bar', 'percentage', 'loading', 'upload', 'meter'],
    tagline: 'Visual progress bars showing task completion or upload percentage.',
    explanation: {
      what: 'A progress bar fills horizontally from 0% to 100% to show how far along an upload, lesson, or setup checklist is.',
      when: 'Use when you can measure completion percentage; use a Spinner when wait time is unknown.',
      parts: [
        '<code>role="progressbar"</code> &amp; <code>aria-valuenow</code>: Exposes percentage to screen readers.',
        '<code>.bar-fill</code>: Inner bar whose width animates smoothly with CSS transitions.'
      ],
      tip: 'Add transition: width 0.3s ease on the inner fill bar so progress updates glide smoothly instead of snapping.'
    },
    variants: [
      {
        name: 'Interactive Progress Bar',
        note: 'Click -15% or +15% to animate progress',
        html: `<div class="prog-card">
  <div class="prog-head">
    <span>Course Completion</span>
    <strong id="progLabel">60%</strong>
  </div>
  <div class="prog-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60" id="progTrack">
    <div class="prog-fill" id="progFill" style="width: 60%"></div>
  </div>
  <div class="prog-btns">
    <button type="button" id="decProg">-15%</button>
    <button type="button" id="incProg" class="pri">+15%</button>
  </div>
</div>`,
        css: `.prog-card {
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.prog-head {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  color: var(--text);
  font-weight: 600;
}

.prog-track {
  height: 14px;
  border-radius: 999px;
  background: var(--surface-2);
  overflow: hidden;
}

.prog-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--accent);
  transition: width 0.3s ease;
}

.prog-btns {
  display: flex;
  gap: 8px;
  margin-top: 14px;
}

.prog-btns button {
  padding: 7px 14px;
  border-radius: calc(var(--radius) * 0.7);
  border: var(--border-width) solid var(--border-color);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
}

.prog-btns button.pri { background: var(--accent); border-color: var(--accent); color: #ffffff; }`,
        js: `let pct = 60;
const fill = document.getElementById('progFill');
const label = document.getElementById('progLabel');
const track = document.getElementById('progTrack');

function setPct(next) {
  pct = Math.max(0, Math.min(100, next));
  fill.style.width = pct + '%';
  label.textContent = pct + '%';
  track.setAttribute('aria-valuenow', String(pct));
}

document.getElementById('decProg').addEventListener('click', function () { setPct(pct - 15); });
document.getElementById('incProg').addEventListener('click', function () { setPct(pct + 15); });`
      },
      {
        name: 'Striped Animated',
        note: 'CSS diagonal stripes for active uploads',
        html: `<div class="stripe-wrap">
  <div class="stripe-track">
    <div class="stripe-fill" style="width: 72%">72%</div>
  </div>
</div>`,
        css: `.stripe-wrap {
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
}

.stripe-track {
  height: 22px;
  border-radius: 999px;
  background: var(--surface-2);
  overflow: hidden;
}

.stripe-fill {
  height: 100%;
  display: grid;
  place-items: center;
  color: #ffffff;
  font-size: 0.78em;
  font-weight: 700;
  background-color: var(--accent);
  background-image: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.2) 25%,
    transparent 25%,
    transparent 50%,
    rgba(255, 255, 255, 0.2) 50%,
    rgba(255, 255, 255, 0.2) 75%,
    transparent 75%,
    transparent
  );
  background-size: 24px 24px;
  animation: moveStripes 1s linear infinite;
}

@keyframes moveStripes {
  from { background-position: 0 0; }
  to { background-position: 24px 0; }
}`,
        js: ''
      },
      {
        name: 'Multi-Segment Breakdown',
        note: 'Storage usage split across categories',
        html: `<div class="seg-card">
  <div class="seg-bar">
    <span style="width: 45%; background: var(--accent)"></span>
    <span style="width: 25%; background: #059669"></span>
    <span style="width: 15%; background: #f59e0b"></span>
  </div>
  <div class="seg-legend">
    <span>● HTML/CSS (45%)</span>
    <span>● Images (25%)</span>
    <span>● Scripts (15%)</span>
  </div>
</div>`,
        css: `.seg-card {
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
}

.seg-bar {
  height: 14px;
  border-radius: 999px;
  background: var(--surface-2);
  display: flex;
  gap: 2px;
  overflow: hidden;
  margin-bottom: 12px;
}

.seg-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 0.84em;
  color: var(--text-muted);
}`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     34. SCROLLSPY
     ------------------------------------------------------------------------ */
  {
    id: 'scrollspy',
    title: 'Scrollspy',
    category: 'Navigation',
    difficulty: 'Intermediate',
    hasJs: true,
    isNew: true,
    tags: ['scrollspynew', 'toc', 'anchor', 'scroll', 'docs'],
    tagline: 'Automatically highlights the active navigation link as the reader scrolls through sections.',
    explanation: {
      what: 'Scrollspy watches scroll position inside a page or container and highlights the table-of-contents link matching the currently visible section.',
      when: 'Use in documentation sidebars, long guides, and single-page landing sites.',
      parts: [
        '<code>.spy-nav</code>: Sticky table-of-contents links pointing to section IDs.',
        '<code>.spy-content</code>: Scrollable container with <code>scroll-behavior: smooth</code>.',
        '<code>scroll</code> listener: Compares section offsets against <code>scrollTop</code>.'
      ],
      tip: 'Scroll the right box below (or click Section 1, 2, 3) to see the active highlight move automatically!'
    },
    variants: [
      {
        name: 'Docs Table of Contents',
        note: 'Scroll the right pane or click links to watch active highlight',
        html: `<div class="spy-layout">
  <nav class="spy-nav" id="spyNav" aria-label="On this page">
    <a href="#sec-1" class="spy-link active">1. Introduction</a>
    <a href="#sec-2" class="spy-link">2. Responsive Rules</a>
    <a href="#sec-3" class="spy-link">3. Accessibility</a>
  </nav>

  <div class="spy-content" id="spyBox" tabindex="0">
    <section id="sec-1">
      <h3>1. Introduction</h3>
      <p>Scrollspy keeps long guides effortless to read by showing your current section in the sidebar. Scroll down inside this panel to test it live.</p>
    </section>
    <section id="sec-2">
      <h3>2. Responsive Rules</h3>
      <p>On smaller screens, the table of contents collapses into a compact horizontal strip above the article body so text stays readable.</p>
    </section>
    <section id="sec-3">
      <h3>3. Accessibility</h3>
      <p>Using real anchor links (#sec-1) with smooth scrolling ensures keyboard navigation and browser back/forward history keep working.</p>
    </section>
  </div>
</div>`,
        css: `.spy-layout {
  display: grid;
  grid-template-columns: 180px 1fr;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.spy-nav {
  padding: 12px;
  background: var(--surface-2);
  border-right: var(--border-width) solid var(--border-color);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.spy-link {
  padding: 8px 10px;
  border-radius: calc(var(--radius) * 0.65);
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.88em;
  font-weight: 600;
}

.spy-link.active {
  background: var(--accent);
  color: #ffffff;
}

.spy-content {
  height: 220px;
  overflow-y: auto;
  scroll-behavior: smooth;
  padding: 16px 20px;
}

.spy-content section {
  padding-bottom: 110px;
}

.spy-content h3 { margin: 0 0 6px; color: var(--text); }
.spy-content p { margin: 0; color: var(--text-muted); line-height: 1.55; }

@media (max-width: 600px) {
  .spy-layout { grid-template-columns: 1fr; }
  .spy-nav {
    flex-direction: row;
    overflow-x: auto;
    border-right: none;
    border-bottom: var(--border-width) solid var(--border-color);
  }
}`,
        js: `const box = document.getElementById('spyBox');
const links = document.querySelectorAll('.spy-link');
const sections = box.querySelectorAll('section');

function updateSpy() {
  let currentId = sections[0].id;
  sections.forEach(function (sec) {
    if (box.scrollTop >= sec.offsetTop - 40) {
      currentId = sec.id;
    }
  });
  links.forEach(function (link) {
    link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
  });
}

box.addEventListener('scroll', updateSpy);`
      },
      {
        name: 'Top Sticky Pill Spy',
        note: 'Horizontal section spy bar',
        html: `<div class="top-spy">
  <nav class="top-spy-bar" id="topSpyBar">
    <a href="#ts-a" class="ts-link active">Overview</a>
    <a href="#ts-b" class="ts-link">Setup</a>
    <a href="#ts-c" class="ts-link">Examples</a>
  </nav>
  <div class="ts-scroll" id="tsScroll">
    <div id="ts-a"><h4>Overview</h4><p>Scroll down to watch the top pills track your reading position.</p></div>
    <div id="ts-b"><h4>Setup</h4><p>Drop the CSS and tiny JS observer into any scrollable container.</p></div>
    <div id="ts-c"><h4>Examples</h4><p>Works great on product landing pages and documentation portals.</p></div>
  </div>
</div>`,
        css: `.top-spy {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  overflow: hidden;
}

.top-spy-bar {
  display: flex;
  gap: 6px;
  padding: 10px 14px;
  background: var(--surface-2);
  border-bottom: var(--border-width) solid var(--border-color);
}

.ts-link {
  padding: 5px 12px;
  border-radius: 999px;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.85em;
  font-weight: 600;
}

.ts-link.active { background: var(--accent); color: #ffffff; }
.ts-scroll { height: 170px; overflow-y: auto; scroll-behavior: smooth; padding: 14px 18px; }
.ts-scroll div { padding-bottom: 100px; }
.ts-scroll h4 { margin: 0 0 4px; color: var(--text); }
.ts-scroll p { margin: 0; color: var(--text-muted); }`,
        js: `const sc = document.getElementById('tsScroll');
const tLinks = document.querySelectorAll('.ts-link');
const blocks = sc.querySelectorAll('div');
sc.addEventListener('scroll', function () {
  let id = blocks[0].id;
  blocks.forEach(function (b) { if (sc.scrollTop >= b.offsetTop - 60) id = b.id; });
  tLinks.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + id); });
});`
      },
      {
        name: 'Left Accent Line Spy',
        note: 'Minimal border-left highlight indicator',
        html: `<div class="line-spy">
  <nav class="ls-nav">
    <a href="#ls-1" class="ls-a active">Colors</a>
    <a href="#ls-2" class="ls-a">Spacing</a>
    <a href="#ls-3" class="ls-a">Shadows</a>
  </nav>
  <div class="ls-body" id="lsBody">
    <div id="ls-1"><h4>Colors</h4><p>Scroll inside this pane to move the left accent bar.</p></div>
    <div id="ls-2"><h4>Spacing</h4><p>Consistent padding and gap multiples keep layouts balanced.</p></div>
    <div id="ls-3"><h4>Shadows</h4><p>Subtle elevation separates cards and overlays from the canvas.</p></div>
  </div>
</div>`,
        css: `.line-spy {
  display: grid;
  grid-template-columns: 140px 1fr;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
}
.ls-nav { padding: 14px; display: flex; flex-direction: column; }
.ls-a { padding: 6px 10px; border-left: 2px solid var(--border-color); color: var(--text-muted); text-decoration: none; font-size: 0.88em; }
.ls-a.active { border-left-color: var(--accent); color: var(--accent); font-weight: 700; }
.ls-body { height: 160px; overflow-y: auto; scroll-behavior: smooth; padding: 14px; }
.ls-body div { padding-bottom: 95px; }
.ls-body h4 { margin: 0 0 4px; color: var(--text); }
.ls-body p { margin: 0; color: var(--text-muted); }`,
        js: `const lb = document.getElementById('lsBody');
const la = document.querySelectorAll('.ls-a');
const ld = lb.querySelectorAll('div');
lb.addEventListener('scroll', function () {
  let id = ld[0].id;
  ld.forEach(function (d) { if (lb.scrollTop >= d.offsetTop - 40) id = d.id; });
  la.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + id); });
});`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     35. SPINNER
     ------------------------------------------------------------------------ */
  {
    id: 'spinner',
    title: 'Spinner',
    category: 'Feedback',
    difficulty: 'Beginner',
    hasJs: false,
    tags: ['loader', 'loading', 'ring', 'dots', 'activity'],
    tagline: 'Lightweight CSS loading indicators for buttons, cards, and async tasks.',
    explanation: {
      what: 'Spinners communicate that the website is working on something right now—like fetching search results or saving a form.',
      when: 'Use inside buttons during form submission or centered in small loading regions when duration is unknown.',
      parts: [
        '<code>border-top-color: var(--accent)</code>: Colored arc spinning over a muted ring.',
        '<code>@keyframes spin</code>: Smooth 360-degree CSS rotation.',
        '<code>role="status"</code> + visually hidden text: Announces "Loading..." to screen readers.'
      ],
      tip: 'Always include a hidden or visible "Loading..." label with role="status" so screen reader users know something is in progress.'
    },
    variants: [
      {
        name: 'Ring & Sizes',
        note: 'Pure CSS rotating border spinners',
        html: `<div class="spin-row" role="status" aria-label="Loading">
  <span class="spinner sm"></span>
  <span class="spinner md"></span>
  <span class="spinner lg"></span>
  <span class="spin-label">Loading data...</span>
</div>`,
        css: `.spin-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.spinner {
  display: inline-block;
  border-radius: 50%;
  border: 3px solid var(--surface-2);
  border-top-color: var(--accent);
  animation: spin 0.75s linear infinite;
}

.spinner.sm { width: 20px; height: 20px; border-width: 2.5px; }
.spinner.md { width: 32px; height: 32px; }
.spinner.lg { width: 46px; height: 46px; border-width: 4px; }

.spin-label { color: var(--text-muted); font-weight: 500; }

@keyframes spin {
  to { transform: rotate(360deg); }
}`,
        js: ''
      },
      {
        name: 'Bouncing Dots',
        note: 'Three-dot chat/typing loader',
        html: `<div class="dots-wrap" role="status" aria-label="Loading">
  <span class="dot-loader"><i></i><i></i><i></i></span>
</div>`,
        css: `.dots-wrap {
  padding: calc(26px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  display: inline-flex;
  box-shadow: var(--shadow);
}

.dot-loader {
  display: inline-flex;
  gap: 6px;
}

.dot-loader i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent);
  animation: bounce 0.9s infinite ease-in-out;
}

.dot-loader i:nth-child(2) { animation-delay: 0.15s; }
.dot-loader i:nth-child(3) { animation-delay: 0.3s; }

@keyframes bounce {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.45; }
  40% { transform: scale(1); opacity: 1; }
}`,
        js: ''
      },
      {
        name: 'Button Spinner',
        note: 'Inline spinner inside a disabled loading button',
        html: `<div class="btn-spin-box">
  <button type="button" class="loading-btn" disabled>
    <span class="mini-spin" aria-hidden="true"></span>
    <span>Uploading...</span>
  </button>
</div>`,
        css: `.btn-spin-box {
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
}

.loading-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 18px;
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  opacity: 0.88;
}

.mini-spin {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #ffffff;
  animation: spin 0.7s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     36. STEPPER
     ------------------------------------------------------------------------ */
  {
    id: 'stepper',
    title: 'Stepper',
    category: 'Navigation',
    difficulty: 'Intermediate',
    hasJs: true,
    isNew: true,
    tags: ['steppernew', 'wizard', 'steps', 'checkout', 'onboarding'],
    tagline: 'Guided multi-step progress indicator for forms, checkouts, and onboarding.',
    explanation: {
      what: 'A stepper breaks a multi-part task into numbered steps (e.g., 1. Account → 2. Customize → 3. Review) and shows what is done, active, and remaining.',
      when: 'Use in sign-up flows, checkout wizards, or multi-screen setup guides.',
      parts: [
        '<code>.step.done</code>: Completed step marked with a checkmark.',
        '<code>.step.active</code>: Current highlighted step.',
        '<code>.step-controls</code>: Back and Continue buttons.'
      ],
      tip: 'Let users click Back freely without losing what they typed, and clearly indicate which step number they are on.'
    },
    variants: [
      {
        name: 'Interactive Wizard',
        note: 'Click Back and Next Step to advance through steps',
        html: `<div class="wizard-card">
  <ol class="stepper" id="stepperList">
    <li class="step active"><span>1</span><strong>Details</strong></li>
    <li class="step"><span>2</span><strong>Theme</strong></li>
    <li class="step"><span>3</span><strong>Publish</strong></li>
  </ol>

  <div class="step-body" id="stepBody">Step 1: Enter your site name and tagline.</div>

  <div class="step-actions">
    <button type="button" id="stepBack" disabled>← Back</button>
    <button type="button" id="stepNext" class="pri">Next Step →</button>
  </div>
</div>`,
        css: `.wizard-card {
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.stepper {
  margin: 0 0 18px;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.step {
  flex: 1;
  min-width: 100px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: calc(var(--radius) * 0.75);
  background: var(--surface-2);
  color: var(--text-muted);
}

.step span {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--border-color);
  color: var(--text);
  display: grid;
  place-items: center;
  font-size: 0.8em;
  font-weight: 700;
}

.step.active { background: var(--accent-soft); color: var(--accent); }
.step.active span { background: var(--accent); color: #ffffff; }
.step.done { background: #dcfce7; color: #166534; }
.step.done span { background: #16a34a; color: #ffffff; }

.step-body {
  padding: 16px;
  border-radius: calc(var(--radius) * 0.75);
  background: var(--bg);
  color: var(--text);
  margin-bottom: 16px;
}

.step-actions { display: flex; justify-content: space-between; }
.step-actions button {
  padding: 8px 16px;
  border-radius: calc(var(--radius) * 0.7);
  border: var(--border-width) solid var(--border-color);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
}
.step-actions button:disabled { opacity: 0.45; cursor: not-allowed; }
.step-actions button.pri { background: var(--accent); border-color: var(--accent); color: #ffffff; }`,
        js: `const messages = [
  'Step 1: Enter your site name and tagline.',
  'Step 2: Pick your accent color, spacing, and corner radius.',
  'Step 3: Review your layout and publish live!'
];
let curStep = 0;
const steps = document.querySelectorAll('#stepperList .step');
const body = document.getElementById('stepBody');
const back = document.getElementById('stepBack');
const next = document.getElementById('stepNext');

function renderStep() {
  steps.forEach(function (li, i) {
    li.classList.toggle('done', i < curStep);
    li.classList.toggle('active', i === curStep);
    li.querySelector('span').textContent = i < curStep ? '✓' : String(i + 1);
  });
  body.textContent = messages[curStep];
  back.disabled = curStep === 0;
  next.textContent = curStep === steps.length - 1 ? 'Finish ✓' : 'Next Step →';
}

back.addEventListener('click', function () { if (curStep > 0) { curStep--; renderStep(); } });
next.addEventListener('click', function () { if (curStep < steps.length - 1) { curStep++; renderStep(); } });`
      },
      {
        name: 'Vertical Timeline Stepper',
        note: 'Order tracking / onboarding timeline',
        html: `<ol class="v-stepper">
  <li class="done"><strong>Order Confirmed</strong><small>Today at 9:15 AM</small></li>
  <li class="active"><strong>Packed &amp; Ready</strong><small>Waiting for courier pickup</small></li>
  <li><strong>Out for Delivery</strong><small>Estimated tomorrow</small></li>
</ol>`,
        css: `.v-stepper {
  margin: 0;
  padding: calc(20px * var(--space)) calc(20px * var(--space)) calc(20px * var(--space)) 38px;
  list-style: none;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.v-stepper li {
  position: relative;
  padding-bottom: 18px;
  padding-left: 16px;
  border-left: 2px solid var(--border-color);
}

.v-stepper li:last-child { border-left-color: transparent; padding-bottom: 0; }

.v-stepper li::before {
  content: '';
  position: absolute;
  left: -7px;
  top: 3px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--border-color);
}

.v-stepper li.done::before { background: #16a34a; }
.v-stepper li.active::before { background: var(--accent); box-shadow: 0 0 0 4px var(--accent-soft); }
.v-stepper strong { display: block; color: var(--text); }
.v-stepper small { color: var(--text-muted); }`,
        js: ''
      },
      {
        name: 'Compact Connector Bar',
        note: 'Clean numbered circles with connecting lines',
        html: `<div class="conn-steps">
  <div class="cs done"><span>✓</span><p>Plan</p></div>
  <div class="cs-line done"></div>
  <div class="cs active"><span>2</span><p>Payment</p></div>
  <div class="cs-line"></div>
  <div class="cs"><span>3</span><p>Done</p></div>
</div>`,
        css: `.conn-steps {
  display: flex;
  align-items: center;
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
}

.cs { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.cs span { width: 32px; height: 32px; border-radius: 50%; background: var(--surface-2); color: var(--text-muted); display: grid; place-items: center; font-weight: 700; }
.cs p { margin: 0; font-size: 0.8em; color: var(--text-muted); }
.cs.done span { background: #16a34a; color: #ffffff; }
.cs.active span { background: var(--accent); color: #ffffff; }
.cs.active p { color: var(--accent); font-weight: 700; }

.cs-line { flex: 1; height: 2px; background: var(--border-color); margin: 0 8px 18px; }
.cs-line.done { background: #16a34a; }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     37. TOGGLER
     ------------------------------------------------------------------------ */
  {
    id: 'toggler',
    title: 'Toggler',
    category: 'Interactive',
    difficulty: 'Beginner',
    hasJs: true,
    isNew: true,
    tags: ['togglernew', 'switch', 'toggle', 'on-off', 'hamburger'],
    tagline: 'On/off switch toggles and animated panel/menu toggler buttons.',
    explanation: {
      what: 'A toggler lets users flip a binary state—like turning notifications on/off, switching dark mode, or opening a mobile menu.',
      when: 'Use switch togglers for instant settings that take effect immediately without clicking a Save button.',
      parts: [
        '<code>role="switch"</code> &amp; <code>aria-checked</code>: Proper ARIA semantics for a toggle switch.',
        '<code>.switch-knob</code>: Sliding circle animated with <code>transform: translateX(...)</code>.'
      ],
      tip: 'Use a Toggle Switch when a setting applies immediately (e.g. "Auto-save: On"), and a Checkbox inside forms that require clicking Submit.'
    },
    variants: [
      {
        name: 'Settings Switch List',
        note: 'Click any switch to toggle its live state',
        html: `<div class="switch-card">
  <div class="sw-row">
    <div><strong>Email Notifications</strong><small>Receive weekly component updates</small></div>
    <button type="button" class="sw-btn" role="switch" aria-checked="true">
      <span class="sw-knob"></span>
    </button>
  </div>
  <div class="sw-row">
    <div><strong>Auto-Save Drafts</strong><small>Save theme changes automatically</small></div>
    <button type="button" class="sw-btn" role="switch" aria-checked="false">
      <span class="sw-knob"></span>
    </button>
  </div>
</div>`,
        css: `.switch-card {
  max-width: 420px;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.sw-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: calc(15px * var(--space)) calc(18px * var(--space));
}

.sw-row + .sw-row { border-top: var(--border-width) solid var(--border-color); }
.sw-row strong { display: block; color: var(--text); }
.sw-row small { color: var(--text-muted); }

.sw-btn {
  width: 48px;
  height: 26px;
  padding: 3px;
  border-radius: 999px;
  border: none;
  background: var(--border-color);
  display: flex;
  align-items: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.2s ease;
}

.sw-btn[aria-checked='true'] { background: var(--accent); }

.sw-knob {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #ffffff;
  transition: transform 0.2s ease;
}

.sw-btn[aria-checked='true'] .sw-knob { transform: translateX(22px); }`,
        js: `document.querySelectorAll('.sw-btn').forEach(function (sw) {
  sw.addEventListener('click', function () {
    const next = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(next));
  });
});`
      },
      {
        name: 'Animated Hamburger Toggler',
        note: 'Morphs from ☰ lines into an ✕ close icon',
        html: `<div class="ham-box">
  <button type="button" class="ham-btn" id="hamBtn" aria-expanded="false" aria-label="Toggle menu">
    <span></span><span></span><span></span>
  </button>
  <span class="ham-label" id="hamLabel">Menu closed</span>
</div>`,
        css: `.ham-box {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.ham-btn {
  width: 42px;
  height: 42px;
  border-radius: calc(var(--radius) * 0.75);
  border: var(--border-width) solid var(--border-color);
  background: var(--surface-2);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}

.ham-btn span {
  width: 20px;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.ham-btn.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.ham-btn.open span:nth-child(2) { opacity: 0; }
.ham-btn.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

.ham-label { color: var(--text-muted); font-weight: 600; }`,
        js: `const ham = document.getElementById('hamBtn');
const lbl = document.getElementById('hamLabel');

ham.addEventListener('click', function () {
  const open = ham.classList.toggle('open');
  ham.setAttribute('aria-expanded', String(open));
  lbl.textContent = open ? 'Menu open' : 'Menu closed';
});`
      },
      {
        name: 'View Mode Toggler',
        note: 'Two-state Grid vs List toggle button',
        html: `<button type="button" class="mode-toggle" id="modeToggle" aria-pressed="false">
  <span class="mt-opt active">⊞ Grid</span>
  <span class="mt-opt">☰ List</span>
</button>`,
        css: `.mode-toggle {
  display: inline-flex;
  padding: 4px;
  border-radius: var(--radius);
  border: var(--border-width) solid var(--border-color);
  background: var(--surface-2);
  cursor: pointer;
  gap: 4px;
}

.mt-opt {
  padding: 7px 14px;
  border-radius: calc(var(--radius) * 0.7);
  color: var(--text-muted);
  font-weight: 600;
}

.mt-opt.active {
  background: var(--surface);
  color: var(--accent);
  box-shadow: var(--shadow);
}`,
        js: `const mt = document.getElementById('modeToggle');
mt.addEventListener('click', function () {
  const pressed = mt.getAttribute('aria-pressed') !== 'true';
  mt.setAttribute('aria-pressed', String(pressed));
  const opts = mt.querySelectorAll('.mt-opt');
  opts[0].classList.toggle('active', !pressed);
  opts[1].classList.toggle('active', pressed);
});`
      }
    ]
  }
);
