/* ==========================================================================
   WebParts Lab — Component Catalog (Part 3 of 3)
   Includes: Alerts & Toasts, Badges & Avatars, Breadcrumbs & Pagination,
             Dropdown Menus, Stats & Feature Grids
   ========================================================================== */

window.WEBPARTS_COMPONENTS = window.WEBPARTS_COMPONENTS || [];

window.WEBPARTS_COMPONENTS.push(
  /* ------------------------------------------------------------------------
     13. ALERTS & TOASTS
     ------------------------------------------------------------------------ */
  {
    id: 'alerts',
    title: 'Alerts & Toasts',
    category: 'Feedback',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['notification', 'banner', 'warning', 'success', 'toast'],
    tagline: 'Inline status messages and pop-up notifications after user actions.',
    explanation: {
      what: 'Alerts display important info inline on the page, while toasts briefly pop up in a corner after an action like saving or deleting.',
      when: 'Use alerts for warnings or form notices, and toasts for non-blocking confirmation messages.',
      parts: [
        '<code>role="alert"</code> / <code>aria-live="polite"</code>: Announces messages to screen readers.',
        '<code>.alert.success / .warning / .error</code>: Color-coded semantic states.',
        '<code>setTimeout()</code>: Automatically hides a toast after a few seconds.'
      ],
      tip: 'Never rely on color alone for status alerts—pair red/green/amber tints with clear words or icons like ✓, !, or ✕.'
    },
    variants: [
      {
        name: 'Dismissible Banners',
        note: 'Click ✕ to dismiss any alert',
        html: `<div class="alerts-stack">
  <div class="alert info" role="status">
    <div><strong>Tip:</strong> Customize colors and spacing using the top-right panel.</div>
    <button class="dismiss" type="button" aria-label="Dismiss">✕</button>
  </div>
  <div class="alert success" role="status">
    <div><strong>Saved!</strong> Your profile changes are now live.</div>
    <button class="dismiss" type="button" aria-label="Dismiss">✕</button>
  </div>
  <div class="alert warn" role="alert">
    <div><strong>Heads up:</strong> Your trial ends in 3 days.</div>
    <button class="dismiss" type="button" aria-label="Dismiss">✕</button>
  </div>
</div>`,
        css: `.alerts-stack {
  display: flex;
  flex-direction: column;
  gap: calc(10px * var(--space));
}

.alert {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: calc(12px * var(--space)) calc(16px * var(--space));
  border-radius: var(--radius);
  border-left: 4px solid currentColor;
  box-shadow: var(--shadow);
}

.alert.info { background: #eff6ff; color: #1e40af; }
.alert.success { background: #ecfdf5; color: #065f46; }
.alert.warn { background: #fffbeb; color: #92400e; }

.dismiss {
  border: none;
  background: rgba(0, 0, 0, 0.06);
  color: inherit;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  cursor: pointer;
  flex-shrink: 0;
}`,
        js: `document.querySelectorAll('.alert .dismiss').forEach(function (btn) {
  btn.addEventListener('click', function () {
    btn.closest('.alert').remove();
  });
});`
      },
      {
        name: 'Live Toast Trigger',
        note: 'Click buttons to pop live toast messages',
        html: `<div class="toast-demo">
  <button type="button" class="t-btn" id="showSuccessToast">Show Success Toast</button>
  <button type="button" class="t-btn alt" id="showInfoToast">Show Info Toast</button>
</div>
<div class="toast-corner" id="toastCorner" aria-live="polite"></div>`,
        css: `.toast-demo {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.t-btn {
  padding: calc(10px * var(--space)) calc(16px * var(--space));
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.t-btn.alt {
  background: var(--surface-2);
  color: var(--text);
}

.toast-corner {
  position: fixed;
  right: 16px;
  bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.toast-item {
  padding: 11px 16px;
  border-radius: var(--radius);
  background: #0f172a;
  color: #ffffff;
  font-size: 0.9em;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.25);
}`,
        js: `const corner = document.getElementById('toastCorner');

function pushToast(message) {
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = message;
  corner.appendChild(el);
  setTimeout(function () { el.remove(); }, 2500);
}

document.getElementById('showSuccessToast').addEventListener('click', function () {
  pushToast('✓ File saved successfully!');
});
document.getElementById('showInfoToast').addEventListener('click', function () {
  pushToast('ℹ New comment added to your task.');
});`
      },
      {
        name: 'Callout Box',
        note: 'Documentation note callout',
        html: `<aside class="callout-box">
  <span class="callout-icon">💡</span>
  <div>
    <strong>Pro Tip for Beginners</strong>
    <p>Start building layouts mobile-first, then add media queries for tablets and desktops.</p>
  </div>
</aside>`,
        css: `.callout-box {
  display: flex;
  gap: 12px;
  padding: calc(16px * var(--space)) calc(18px * var(--space));
  background: var(--accent-soft);
  border: var(--border-width) solid var(--accent);
  border-radius: var(--radius);
  color: var(--text);
}

.callout-icon { font-size: 1.3em; }
.callout-box p { margin: 4px 0 0; color: var(--text-muted); line-height: 1.5; }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     14. BADGES & AVATARS
     ------------------------------------------------------------------------ */
  {
    id: 'badges',
    title: 'Badges & Avatars',
    category: 'Layout',
    difficulty: 'Beginner',
    hasJs: false,
    tags: ['chips', 'tags', 'status', 'profile', 'user'],
    tagline: 'Small status labels, category tags, and overlapping user avatars.',
    explanation: {
      what: 'Badges highlight short metadata like "New", "Beta", or "Online", while avatars represent people with initials or profile photos.',
      when: 'Use inside cards, tables, navbars, and comment threads to show status or ownership at a glance.',
      parts: [
        '<code>.badge</code>: Pill-shaped inline span with <code>border-radius: 999px</code>.',
        '<code>.avatar-stack</code>: Overlapping circles using negative <code>margin-left</code>.',
        '<code>.status-dot</code>: Tiny colored circle anchored to an avatar corner.'
      ],
      tip: 'Give overlapping avatar stacks a solid border matching the card background so each circle separates cleanly.'
    },
    variants: [
      {
        name: 'Status Pills',
        note: 'Semantic status tags & counters',
        html: `<div class="badge-panel">
  <span class="b pill-accent">New Feature</span>
  <span class="b pill-ok">● Online</span>
  <span class="b pill-warn">Pending Review</span>
  <span class="b pill-err">Expired</span>
  <span class="b pill-neutral">v2.4.0</span>
</div>`,
        css: `.badge-panel {
  display: flex;
  flex-wrap: wrap;
  gap: calc(10px * var(--space));
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.b {
  display: inline-flex;
  align-items: center;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 0.82em;
  font-weight: 600;
}

.pill-accent { background: var(--accent-soft); color: var(--accent); }
.pill-ok { background: #dcfce7; color: #166534; }
.pill-warn { background: #fef3c7; color: #92400e; }
.pill-err { background: #ffe4e6; color: #9f1239; }
.pill-neutral { background: var(--surface-2); color: var(--text-muted); }`,
        js: ''
      },
      {
        name: 'Avatar Stack',
        note: 'Overlapping team member avatars',
        html: `<div class="team-chip">
  <div class="avatar-stack">
    <span class="av a1">AL</span>
    <span class="av a2">MK</span>
    <span class="av a3">SR</span>
    <span class="av a4">+5</span>
  </div>
  <span class="team-label">8 people collaborating</span>
</div>`,
        css: `.team-chip {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: calc(16px * var(--space)) calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.avatar-stack {
  display: flex;
}

.av {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 2px solid var(--surface);
  display: grid;
  place-items: center;
  font-size: 0.78em;
  font-weight: 700;
  color: #ffffff;
  margin-left: -10px;
}

.av:first-child { margin-left: 0; }
.a1 { background: var(--accent); }
.a2 { background: #0284c7; }
.a3 { background: #059669; }
.a4 { background: var(--surface-2); color: var(--text); }

.team-label { color: var(--text-muted); font-size: 0.9em; font-weight: 500; }`,
        js: ''
      },
      {
        name: 'Profile Presence',
        note: 'User chip with live online dot',
        html: `<div class="user-row">
  <div class="av-box">
    <span>JD</span>
    <span class="online-dot" title="Online"></span>
  </div>
  <div>
    <strong>Jamie Davis</strong>
    <small>Active now</small>
  </div>
</div>`,
        css: `.user-row {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: calc(14px * var(--space)) calc(18px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.av-box {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--accent);
  color: #ffffff;
  font-weight: 700;
  display: grid;
  place-items: center;
}

.online-dot {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #22c55e;
  border: 2px solid var(--surface);
}

.user-row strong { display: block; color: var(--text); }
.user-row small { color: var(--text-muted); }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     15. BREADCRUMBS & PAGINATION
     ------------------------------------------------------------------------ */
  {
    id: 'breadcrumbs',
    title: 'Breadcrumbs & Pagination',
    category: 'Navigation',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['trail', 'pages', 'next', 'previous', 'path'],
    tagline: 'Show the user’s path in a hierarchy and step through pages of items.',
    explanation: {
      what: 'Breadcrumbs show where the current page sits in the site tree (Home / Docs / Buttons), while pagination lets users move between pages of results.',
      when: 'Use breadcrumbs on deep blogs, docs, or stores, and pagination under long lists or tables.',
      parts: [
        '<code>&lt;nav aria-label="Breadcrumb"&gt;</code>: Landmark with <code>aria-current="page"</code> on the last item.',
        '<code>.page-btn</code>: Interactive page numbers with Prev/Next controls.'
      ],
      tip: 'Mark the active page in both breadcrumbs and pagination with aria-current="page" for clear screen reader navigation.'
    },
    variants: [
      {
        name: 'Breadcrumb + Pager',
        note: 'Interactive page switcher',
        html: `<div class="nav-aids">
  <nav class="crumbs" aria-label="Breadcrumb">
    <a href="#">Home</a>
    <span>/</span>
    <a href="#">Components</a>
    <span>/</span>
    <span class="current" aria-current="page">Navigation</span>
  </nav>

  <nav class="pager" aria-label="Pagination" id="pagerNav">
    <button type="button" class="pg-btn" data-dir="prev">← Prev</button>
    <button type="button" class="pg-btn active" data-page="1">1</button>
    <button type="button" class="pg-btn" data-page="2">2</button>
    <button type="button" class="pg-btn" data-page="3">3</button>
    <button type="button" class="pg-btn" data-dir="next">Next →</button>
  </nav>
  <p class="pg-status" id="pgStatus">Viewing page 1 of 3</p>
</div>`,
        css: `.nav-aids {
  display: flex;
  flex-direction: column;
  gap: calc(18px * var(--space));
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 0.9em;
  color: var(--text-muted);
}

.crumbs a { color: var(--accent); text-decoration: none; font-weight: 500; }
.crumbs .current { color: var(--text); font-weight: 600; }

.pager {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.pg-btn {
  padding: 7px 12px;
  border: var(--border-width) solid var(--border-color);
  border-radius: calc(var(--radius) * 0.7);
  background: var(--surface);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
}

.pg-btn.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}

.pg-status { margin: 0; font-size: 0.86em; color: var(--text-muted); }`,
        js: `let currentPage = 1;
const status = document.getElementById('pgStatus');
const pageButtons = document.querySelectorAll('.pg-btn[data-page]');

function setPage(next) {
  currentPage = Math.max(1, Math.min(3, next));
  pageButtons.forEach(function (btn) {
    btn.classList.toggle('active', Number(btn.dataset.page) === currentPage);
  });
  status.textContent = 'Viewing page ' + currentPage + ' of 3';
}

document.querySelectorAll('.pg-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    if (btn.dataset.page) setPage(Number(btn.dataset.page));
    else if (btn.dataset.dir === 'prev') setPage(currentPage - 1);
    else if (btn.dataset.dir === 'next') setPage(currentPage + 1);
  });
});`
      },
      {
        name: 'Step Progress',
        note: 'Checkout / onboarding step trail',
        html: `<ol class="steps">
  <li class="done">1. Account</li>
  <li class="active">2. Customize</li>
  <li>3. Publish</li>
</ol>`,
        css: `.steps {
  margin: 0;
  padding: calc(16px * var(--space)) calc(20px * var(--space));
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.steps li {
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--surface-2);
  color: var(--text-muted);
  font-weight: 600;
  font-size: 0.88em;
}

.steps li.done { background: #dcfce7; color: #166534; }
.steps li.active { background: var(--accent); color: #ffffff; }`,
        js: ''
      },
      {
        name: 'Pill Breadcrumbs',
        note: 'Soft pill hierarchy trail',
        html: `<nav class="pill-crumbs" aria-label="Breadcrumb">
  <a href="#">Dashboard</a>
  <span>›</span>
  <a href="#">Projects</a>
  <span>›</span>
  <span class="here">Landing Page</span>
</nav>`,
        css: `.pill-crumbs {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: calc(10px * var(--space)) calc(14px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: 999px;
  box-shadow: var(--shadow);
  color: var(--text-muted);
}

.pill-crumbs a {
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--surface-2);
  color: var(--text);
  text-decoration: none;
  font-size: 0.86em;
}

.pill-crumbs .here {
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 600;
  font-size: 0.86em;
}`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     16. DROPDOWN MENU
     ------------------------------------------------------------------------ */
  {
    id: 'dropdown',
    title: 'Dropdown Menu',
    category: 'Interactive',
    difficulty: 'Intermediate',
    hasJs: true,
    tags: ['popover', 'menu', 'actions', 'select', 'profile'],
    tagline: 'Compact button menu that opens a list of actions and closes on outside click.',
    explanation: {
      what: 'A dropdown menu tucks secondary actions—like Edit, Duplicate, or Sign Out—under one button until the user clicks it.',
      when: 'Use in toolbars, table rows, and profile headers when you have 3–6 actions that would clutter the screen if always visible.',
      parts: [
        '<code>.dropdown</code>: Wrapper with <code>position: relative</code>.',
        '<code>.dropdown-menu</code>: Floating list with <code>position: absolute</code>.',
        '<code>document.addEventListener("click", ...)</code>: Closes menu when clicking outside.'
      ],
      tip: 'Always attach a document-level click listener and Escape key listener so users can dismiss the menu naturally.'
    },
    variants: [
      {
        name: 'Action Menu',
        note: 'Click button to toggle, click outside to close',
        html: `<div class="dd-stage">
  <div class="dropdown" id="actionDropdown">
    <button type="button" class="dd-trigger" id="ddTrigger" aria-expanded="false">
      Project Actions ▾
    </button>
    <div class="dd-menu" id="ddMenu" hidden>
      <button type="button" class="dd-item">✎ Rename Project</button>
      <button type="button" class="dd-item">⧉ Duplicate</button>
      <button type="button" class="dd-item">↗ Export HTML</button>
      <hr />
      <button type="button" class="dd-item danger">🗑 Delete</button>
    </div>
  </div>
  <p class="dd-log" id="ddLog">Choose an action from the menu.</p>
</div>`,
        css: `.dd-stage {
  min-height: 200px;
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.dropdown {
  position: relative;
  display: inline-block;
}

.dd-trigger {
  padding: calc(10px * var(--space)) calc(16px * var(--space));
  border-radius: var(--radius);
  border: var(--border-width) solid var(--border-color);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.dd-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 195px;
  padding: 6px;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.16);
  display: flex;
  flex-direction: column;
  gap: 2px;
  z-index: 20;
}

.dd-menu[hidden] { display: none; }

.dd-item {
  text-align: left;
  padding: 8px 10px;
  border: none;
  border-radius: calc(var(--radius) * 0.6);
  background: transparent;
  color: var(--text);
  cursor: pointer;
}

.dd-item:hover { background: var(--surface-2); }
.dd-item.danger { color: #e11d48; }

.dd-menu hr {
  border: none;
  border-top: 1px solid var(--border-color);
  margin: 4px 0;
}

.dd-log {
  margin-top: 16px;
  color: var(--text-muted);
  font-size: 0.9em;
}`,
        js: `const trigger = document.getElementById('ddTrigger');
const menu = document.getElementById('ddMenu');
const log = document.getElementById('ddLog');

function setOpen(open) {
  menu.hidden = !open;
  trigger.setAttribute('aria-expanded', String(open));
}

trigger.addEventListener('click', function (e) {
  e.stopPropagation();
  setOpen(menu.hidden);
});

menu.querySelectorAll('.dd-item').forEach(function (item) {
  item.addEventListener('click', function () {
    log.textContent = 'Selected: ' + item.textContent.trim();
    setOpen(false);
  });
});

document.addEventListener('click', function () { setOpen(false); });
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') setOpen(false);
});`
      },
      {
        name: 'Profile Menu',
        note: 'Account avatar dropdown',
        html: `<div class="dd-stage">
  <div class="dropdown">
    <button type="button" class="profile-btn" id="profTrigger" aria-expanded="false">
      <span class="p-av">AR</span>
      <span>Alex Rivera</span>
      <span>▾</span>
    </button>
    <div class="dd-menu" id="profMenu" hidden>
      <div class="p-header">Signed in as <strong>alex@site.dev</strong></div>
      <a href="#" class="dd-link">Profile Settings</a>
      <a href="#" class="dd-link">Billing</a>
      <a href="#" class="dd-link">Sign Out</a>
    </div>
  </div>
</div>`,
        css: `.dd-stage {
  min-height: 190px;
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
}

.dropdown { position: relative; display: inline-block; }

.profile-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px 6px 6px;
  border-radius: 999px;
  border: var(--border-width) solid var(--border-color);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
}

.p-av {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--accent);
  color: #ffffff;
  font-size: 0.78em;
  display: grid;
  place-items: center;
}

.dd-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 200px;
  padding: 6px;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.14);
}

.dd-menu[hidden] { display: none; }

.p-header {
  padding: 8px 10px;
  font-size: 0.8em;
  color: var(--text-muted);
  border-bottom: var(--border-width) solid var(--border-color);
  margin-bottom: 4px;
}

.dd-link {
  display: block;
  padding: 8px 10px;
  border-radius: 6px;
  color: var(--text);
  text-decoration: none;
  font-size: 0.9em;
}

.dd-link:hover { background: var(--surface-2); }`,
        js: `const pBtn = document.getElementById('profTrigger');
const pMenu = document.getElementById('profMenu');
pBtn.addEventListener('click', function (e) {
  e.stopPropagation();
  const open = pMenu.hidden;
  pMenu.hidden = !open;
  pBtn.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', function () {
  pMenu.hidden = true;
  pBtn.setAttribute('aria-expanded', 'false');
});`
      },
      {
        name: 'Native Select',
        note: 'Zero-JS accessible select box',
        html: `<div class="select-box">
  <label for="sortSelect">Sort components by:</label>
  <select id="sortSelect">
    <option>Most Popular</option>
    <option>Newest First</option>
    <option>Beginner Friendly</option>
  </select>
</div>`,
        css: `.select-box {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.select-box label { font-weight: 600; color: var(--text); }

.select-box select {
  padding: 8px 12px;
  border-radius: calc(var(--radius) * 0.7);
  border: var(--border-width) solid var(--border-color);
  background: var(--bg);
  color: var(--text);
  font: inherit;
}`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     17. STATS & FEATURE GRID
     ------------------------------------------------------------------------ */
  {
    id: 'stats',
    title: 'Stats & Feature Grid',
    category: 'Layout',
    difficulty: 'Beginner',
    hasJs: false,
    tags: ['metrics', 'kpi', 'numbers', 'features', 'dashboard'],
    tagline: 'Clean KPI metric tiles and feature highlights using responsive CSS Grid.',
    explanation: {
      what: 'Stats and feature grids showcase key numbers (users, uptime, speed) or product highlights in balanced rows.',
      when: 'Use on dashboards, SaaS homepages, and "About Us" sections to make big metrics easy to scan.',
      parts: [
        '<code>grid-template-columns: repeat(auto-fit, minmax(180px, 1fr))</code>: Auto-wraps columns cleanly.',
        '<code>.kpi-value</code>: Large bold metric with a subtle trend pill.'
      ],
      tip: 'Use CSS Grid with auto-fit instead of fixed column counts so cards automatically go from 3 or 4 columns on desktop to 2 on tablet and 1 on mobile.'
    },
    variants: [
      {
        name: 'Dashboard KPIs',
        note: 'Auto-wrapping metric cards',
        html: `<section class="kpi-grid">
  <div class="kpi-card">
    <span class="kpi-label">Active Learners</span>
    <strong class="kpi-num">14,820</strong>
    <span class="kpi-trend up">↑ 12% this month</span>
  </div>
  <div class="kpi-card">
    <span class="kpi-label">Components Copied</span>
    <strong class="kpi-num">48,390</strong>
    <span class="kpi-trend up">↑ 18% this month</span>
  </div>
  <div class="kpi-card">
    <span class="kpi-label">Avg. Load Speed</span>
    <strong class="kpi-num">0.4s</strong>
    <span class="kpi-trend">Zero bundle bloat</span>
  </div>
</section>`,
        css: `.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: calc(14px * var(--space));
}

.kpi-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: calc(18px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.kpi-label { font-size: 0.84em; color: var(--text-muted); font-weight: 500; }
.kpi-num { font-size: 1.85em; color: var(--text); letter-spacing: -0.02em; }
.kpi-trend { font-size: 0.8em; color: var(--text-muted); }
.kpi-trend.up { color: #059669; font-weight: 600; }`,
        js: ''
      },
      {
        name: 'Feature Highlights',
        note: 'Icon + title + short copy grid',
        html: `<section class="feat-grid">
  <div class="feat-item">
    <div class="feat-ico">📱</div>
    <h3>Responsive First</h3>
    <p>Every block adapts naturally across phone, tablet, and desktop screens.</p>
  </div>
  <div class="feat-item">
    <div class="feat-ico">🎨</div>
    <h3>Live Tokens</h3>
    <p>Change colors, spacing, and shadows once with clean CSS custom properties.</p>
  </div>
  <div class="feat-item">
    <div class="feat-ico">⚡</div>
    <h3>Copy &amp; Run</h3>
    <p>Zero build tools needed—paste straight into any HTML file and open it.</p>
  </div>
</section>`,
        css: `.feat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: calc(16px * var(--space));
}

.feat-item {
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.feat-ico {
  width: 40px;
  height: 40px;
  border-radius: calc(var(--radius) * 0.7);
  background: var(--accent-soft);
  display: grid;
  place-items: center;
  font-size: 1.2em;
  margin-bottom: 12px;
}

.feat-item h3 { margin: 0 0 6px; color: var(--text); }
.feat-item p { margin: 0; color: var(--text-muted); font-size: 0.9em; line-height: 1.5; }`,
        js: ''
      },
      {
        name: 'Accent Banner Stats',
        note: 'Full-width solid accent bar',
        html: `<div class="accent-stats">
  <div><strong>17</strong><span>Components</span></div>
  <div><strong>51</strong><span>Live Styles</span></div>
  <div><strong>100%</strong><span>Beginner Friendly</span></div>
</div>`,
        css: `.accent-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: calc(16px * var(--space));
  padding: calc(26px * var(--space));
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  text-align: center;
  box-shadow: var(--shadow);
}

.accent-stats strong { display: block; font-size: 2em; }
.accent-stats span { font-size: 0.88em; opacity: 0.88; }`,
        js: ''
      }
    ]
  }
);
