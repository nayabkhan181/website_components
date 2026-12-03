/* ==========================================================================
   WebParts Lab — Component Catalog (Part 2 of 3)
   Includes: Accordions, Popups & Modals, Tables, Pricing, Testimonials, Footers
   ========================================================================== */

window.WEBPARTS_COMPONENTS = window.WEBPARTS_COMPONENTS || [];

window.WEBPARTS_COMPONENTS.push(
  /* ------------------------------------------------------------------------
     7. ACCORDIONS
     ------------------------------------------------------------------------ */
  {
    id: 'accordions',
    title: 'Accordions',
    category: 'Interactive',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['faq', 'collapse', 'expand', 'toggle', 'disclosure'],
    tagline: 'Expandable question-and-answer lists that keep long pages tidy.',
    explanation: {
      what: 'An accordion stacks clickable headings that expand or collapse detailed answers underneath.',
      when: 'Use for FAQ sections, course syllabi, or mobile filter panels where showing everything at once would overwhelm the reader.',
      parts: [
        '<code>.acc-trigger</code>: Full-width <code>&lt;button&gt;</code> with <code>aria-expanded</code>.',
        '<code>.acc-icon</code>: Plus/chevron icon that rotates when open.',
        '<code>.acc-panel</code>: Collapsible answer container toggled via JS.'
      ],
      tip: 'Always use a real <button> inside a heading for the clickable row—never a plain <div>—so keyboard users can press Enter or Space to open it.'
    },
    variants: [
      {
        name: 'Clean Divided',
        note: 'Single-open FAQ accordion',
        html: `<div class="acc-list">
  <div class="acc-item is-open">
    <button class="acc-trigger" type="button" aria-expanded="true">
      <span>What do I need to learn web components?</span>
      <span class="acc-icon">+</span>
    </button>
    <div class="acc-panel">
      <p>Just basic HTML, CSS, and a tiny bit of JavaScript. Every example here runs without build tools.</p>
    </div>
  </div>

  <div class="acc-item">
    <button class="acc-trigger" type="button" aria-expanded="false">
      <span>Can I use this code in commercial projects?</span>
      <span class="acc-icon">+</span>
    </button>
    <div class="acc-panel" hidden>
      <p>Yes! Copy, customize, and adapt any snippet freely for personal or client websites.</p>
    </div>
  </div>

  <div class="acc-item">
    <button class="acc-trigger" type="button" aria-expanded="false">
      <span>How do CSS custom properties help?</span>
      <span class="acc-icon">+</span>
    </button>
    <div class="acc-panel" hidden>
      <p>Variables like --accent and --radius let you re-theme dozens of components from one place.</p>
    </div>
  </div>
</div>`,
        css: `.acc-list {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.acc-item + .acc-item {
  border-top: var(--border-width) solid var(--border-color);
}

.acc-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: calc(15px * var(--space)) calc(18px * var(--space));
  background: transparent;
  border: none;
  text-align: left;
  font-weight: 600;
  color: var(--text);
  cursor: pointer;
}

.acc-trigger:hover {
  background: var(--surface-2);
}

.acc-icon {
  font-size: 1.2em;
  color: var(--accent);
  transition: transform 0.2s ease;
}

.acc-item.is-open .acc-icon {
  transform: rotate(45deg);
}

.acc-panel {
  padding: 0 calc(18px * var(--space)) calc(16px * var(--space));
  color: var(--text-muted);
  line-height: 1.55;
}

.acc-panel p {
  margin: 0;
}`,
        js: `const items = document.querySelectorAll('.acc-item');

items.forEach(function (item) {
  const trigger = item.querySelector('.acc-trigger');
  const panel = item.querySelector('.acc-panel');

  trigger.addEventListener('click', function () {
    const isCurrentlyOpen = item.classList.contains('is-open');

    // Close all items first (single-open behavior)
    items.forEach(function (other) {
      other.classList.remove('is-open');
      other.querySelector('.acc-trigger').setAttribute('aria-expanded', 'false');
      other.querySelector('.acc-panel').hidden = true;
    });

    if (!isCurrentlyOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
    }
  });
});`
      },
      {
        name: 'Bordered Cards',
        note: 'Spaced multi-open cards',
        html: `<div class="acc-cards">
  <div class="acc-card is-open">
    <button class="acc-btn" type="button" aria-expanded="true">
      <span>Step 1: Structure with HTML</span>
      <span>▾</span>
    </button>
    <div class="acc-body">Write clean semantic tags like header, nav, main, section, and footer.</div>
  </div>
  <div class="acc-card">
    <button class="acc-btn" type="button" aria-expanded="false">
      <span>Step 2: Style with CSS</span>
      <span>▾</span>
    </button>
    <div class="acc-body" hidden>Use Grid, Flexbox, and CSS variables for spacing and responsive breakpoints.</div>
  </div>
</div>`,
        css: `.acc-cards {
  display: flex;
  flex-direction: column;
  gap: calc(10px * var(--space));
}

.acc-card {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.acc-card.is-open {
  border-color: var(--accent);
}

.acc-btn {
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: calc(14px * var(--space)) calc(18px * var(--space));
  border: none;
  background: transparent;
  font-weight: 600;
  color: var(--text);
  cursor: pointer;
  text-align: left;
}

.acc-body {
  padding: 0 calc(18px * var(--space)) calc(15px * var(--space));
  color: var(--text-muted);
  line-height: 1.5;
}`,
        js: `document.querySelectorAll('.acc-card').forEach(function (card) {
  const btn = card.querySelector('.acc-btn');
  const body = card.querySelector('.acc-body');
  btn.addEventListener('click', function () {
    const open = card.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
    body.hidden = !open;
  });
});`
      },
      {
        name: 'Pure HTML Details',
        note: 'Zero-JavaScript native <details>',
        html: `<div class="native-acc">
  <details open>
    <summary>Did you know HTML has a built-in accordion?</summary>
    <p>The native &lt;details&gt; and &lt;summary&gt; elements toggle open and closed with zero JavaScript!</p>
  </details>
  <details>
    <summary>Is it accessible by default?</summary>
    <p>Yes! Browsers handle keyboard focus, Enter/Space keys, and screen reader state automatically.</p>
  </details>
</div>`,
        css: `.native-acc {
  display: flex;
  flex-direction: column;
  gap: calc(10px * var(--space));
}

.native-acc details {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  padding: calc(14px * var(--space)) calc(18px * var(--space));
  box-shadow: var(--shadow);
}

.native-acc summary {
  font-weight: 600;
  color: var(--text);
  cursor: pointer;
}

.native-acc p {
  margin: calc(10px * var(--space)) 0 0;
  color: var(--text-muted);
  line-height: 1.5;
}`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     8. POPUPS & MODALS
     ------------------------------------------------------------------------ */
  {
    id: 'popups',
    title: 'Popups & Modals',
    category: 'Feedback',
    difficulty: 'Intermediate',
    hasJs: true,
    tags: ['modal', 'dialog', 'overlay', 'drawer', 'lightbox'],
    tagline: 'Focused overlay windows for confirmations, quick forms, and announcements.',
    explanation: {
      what: 'A popup (or modal dialog) opens on top of the page with a dimmed backdrop, asking the user to confirm an action or complete a short task.',
      when: 'Use sparingly for important confirmations (like deleting an item), quick edits, or sign-up promos.',
      parts: [
        '<code>.modal-backdrop</code>: Full-screen dimmed overlay behind the box.',
        '<code>role="dialog"</code> &amp; <code>aria-modal="true"</code>: Tells assistive tech a dialog is active.',
        '<code>Escape</code> key &amp; backdrop click: Standard ways users expect to close a popup.'
      ],
      tip: 'Always offer at least three ways to close a popup: a clear Close (✕) button, clicking the dark backdrop, and pressing the Escape key.'
    },
    variants: [
      {
        name: 'Confirmation Dialog',
        note: 'Click button to open, click backdrop or Esc to close',
        html: `<div class="demo-stage">
  <button type="button" class="open-btn" id="openModalBtn">Open Confirmation Popup</button>
  <p class="status-text" id="modalResult">Popup is closed.</p>
</div>

<div class="modal-backdrop" id="modalBackdrop" hidden>
  <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal-head">
      <h3 id="modalTitle">Publish changes?</h3>
      <button type="button" class="close-x" id="closeXBtn" aria-label="Close popup">✕</button>
    </div>
    <p class="modal-desc">
      Your updated landing page will go live immediately for all visitors.
    </p>
    <div class="modal-actions">
      <button type="button" class="btn-cancel" id="cancelModalBtn">Cancel</button>
      <button type="button" class="btn-confirm" id="confirmModalBtn">Yes, Publish</button>
    </div>
  </div>
</div>`,
        css: `.demo-stage {
  padding: calc(28px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  text-align: center;
  box-shadow: var(--shadow);
}

.open-btn {
  padding: calc(11px * var(--space)) calc(20px * var(--space));
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.status-text {
  margin: 12px 0 0;
  color: var(--text-muted);
  font-size: 0.9em;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  display: grid;
  place-items: center;
  padding: 16px;
  z-index: 50;
}

.modal-backdrop[hidden] {
  display: none;
}

.modal-box {
  width: 100%;
  max-width: 420px;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  padding: calc(22px * var(--space));
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.25);
}

.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.modal-head h3 { margin: 0; color: var(--text); }

.close-x {
  background: var(--surface-2);
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  color: var(--text);
  cursor: pointer;
}

.modal-desc {
  margin: 0 0 calc(20px * var(--space));
  color: var(--text-muted);
  line-height: 1.5;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.btn-cancel,
.btn-confirm {
  padding: calc(9px * var(--space)) calc(16px * var(--space));
  border-radius: calc(var(--radius) * 0.8);
  font-weight: 600;
  cursor: pointer;
}

.btn-cancel {
  background: var(--surface-2);
  border: var(--border-width) solid var(--border-color);
  color: var(--text);
}

.btn-confirm {
  background: var(--accent);
  border: none;
  color: #ffffff;
}`,
        js: `const backdrop = document.getElementById('modalBackdrop');
const openBtn = document.getElementById('openModalBtn');
const closeX = document.getElementById('closeXBtn');
const cancelBtn = document.getElementById('cancelModalBtn');
const confirmBtn = document.getElementById('confirmModalBtn');
const resultText = document.getElementById('modalResult');

function closeModal(msg) {
  backdrop.hidden = true;
  if (msg) resultText.textContent = msg;
}

openBtn.addEventListener('click', function () {
  backdrop.hidden = false;
  resultText.textContent = 'Popup is open.';
});

closeX.addEventListener('click', function () { closeModal('Popup dismissed.'); });
cancelBtn.addEventListener('click', function () { closeModal('Action cancelled.'); });
confirmBtn.addEventListener('click', function () { closeModal('Changes published! ✓'); });

backdrop.addEventListener('click', function (e) {
  if (e.target === backdrop) closeModal('Closed by clicking backdrop.');
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !backdrop.hidden) closeModal('Closed with Escape key.');
});`
      },
      {
        name: 'Promo Popup',
        note: 'Discount offer modal with email box',
        html: `<div class="demo-stage">
  <button type="button" class="open-btn" id="openPromo">Preview Promo Popup</button>
</div>

<div class="promo-backdrop" id="promoBackdrop" hidden>
  <div class="promo-card" role="dialog" aria-modal="true">
    <button class="promo-close" id="closePromo" aria-label="Close">✕</button>
    <span class="promo-badge">WELCOME GIFT</span>
    <h3>Get 25% off your first kit</h3>
    <p>Join our newsletter for starter templates and weekly CSS lessons.</p>
    <input type="email" placeholder="you@example.com" aria-label="Email" />
    <button type="button" class="promo-submit" id="claimPromo">Claim 25% Off</button>
  </div>
</div>`,
        css: `.demo-stage {
  padding: calc(28px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  text-align: center;
}

.open-btn {
  padding: calc(11px * var(--space)) calc(20px * var(--space));
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.promo-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  display: grid;
  place-items: center;
  padding: 16px;
}

.promo-backdrop[hidden] { display: none; }

.promo-card {
  position: relative;
  width: 100%;
  max-width: 380px;
  padding: calc(26px * var(--space));
  background: var(--surface);
  border-radius: var(--radius);
  text-align: center;
  box-shadow: 0 22px 45px rgba(15, 23, 42, 0.25);
}

.promo-close {
  position: absolute;
  top: 12px;
  right: 12px;
  border: none;
  background: var(--surface-2);
  color: var(--text);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  cursor: pointer;
}

.promo-badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.72em;
  font-weight: 700;
}

.promo-card h3 { margin: 12px 0 6px; color: var(--text); }
.promo-card p { margin: 0 0 14px; color: var(--text-muted); font-size: 0.9em; }

.promo-card input {
  width: 100%;
  padding: 10px 12px;
  border: var(--border-width) solid var(--border-color);
  border-radius: calc(var(--radius) * 0.75);
  margin-bottom: 10px;
  background: var(--bg);
  color: var(--text);
}

.promo-submit {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}`,
        js: `const promoBackdrop = document.getElementById('promoBackdrop');
document.getElementById('openPromo').addEventListener('click', function () {
  promoBackdrop.hidden = false;
});
document.getElementById('closePromo').addEventListener('click', function () {
  promoBackdrop.hidden = true;
});
document.getElementById('claimPromo').addEventListener('click', function () {
  promoBackdrop.hidden = true;
});`
      },
      {
        name: 'Slide-Over Drawer',
        note: 'Side panel sliding in from the right',
        html: `<div class="demo-stage">
  <button type="button" class="open-btn" id="openDrawer">Open Side Drawer</button>
</div>

<div class="drawer-backdrop" id="drawerBackdrop" hidden>
  <aside class="drawer-panel" role="dialog" aria-modal="true">
    <div class="drawer-head">
      <h3>Shopping Cart (2)</h3>
      <button type="button" class="close-btn" id="closeDrawer">✕</button>
    </div>
    <div class="drawer-items">
      <div class="cart-row"><span>UI Starter Kit</span><strong>$29</strong></div>
      <div class="cart-row"><span>Icon Pack Pro</span><strong>$19</strong></div>
    </div>
    <button type="button" class="checkout-btn" id="doneDrawer">Checkout • $48</button>
  </aside>
</div>`,
        css: `.demo-stage {
  padding: calc(28px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  text-align: center;
}

.open-btn {
  padding: calc(11px * var(--space)) calc(20px * var(--space));
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  display: flex;
  justify-content: flex-end;
}

.drawer-backdrop[hidden] { display: none; }

.drawer-panel {
  width: 100%;
  max-width: 320px;
  height: 100%;
  background: var(--surface);
  padding: calc(20px * var(--space));
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: -10px 0 30px rgba(15, 23, 42, 0.2);
}

.drawer-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: var(--border-width) solid var(--border-color);
  padding-bottom: 12px;
}

.drawer-head h3 { margin: 0; color: var(--text); }

.close-btn {
  background: var(--surface-2);
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  color: var(--text);
  cursor: pointer;
}

.drawer-items { flex: 1; display: flex; flex-direction: column; gap: 10px; }

.cart-row {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  background: var(--surface-2);
  border-radius: calc(var(--radius) * 0.7);
  color: var(--text);
}

.checkout-btn {
  padding: 12px;
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}`,
        js: `const drawer = document.getElementById('drawerBackdrop');
document.getElementById('openDrawer').addEventListener('click', function () { drawer.hidden = false; });
document.getElementById('closeDrawer').addEventListener('click', function () { drawer.hidden = true; });
document.getElementById('doneDrawer').addEventListener('click', function () { drawer.hidden = true; });
drawer.addEventListener('click', function (e) { if (e.target === drawer) drawer.hidden = true; });`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     9. TABLES
     ------------------------------------------------------------------------ */
  {
    id: 'tables',
    title: 'Tables',
    category: 'Forms & Data',
    difficulty: 'Intermediate',
    hasJs: true,
    tags: ['data', 'rows', 'columns', 'sort', 'responsive'],
    tagline: 'Structured data grids with clean alignment, status badges, and mobile scrolling.',
    explanation: {
      what: 'HTML tables display structured rows and columns—like invoices, user rosters, or comparison charts.',
      when: 'Use for tabular data where comparing values across rows and columns matters (never use tables for general page layout!).',
      parts: [
        '<code>.table-wrap</code>: Wrapper with <code>overflow-x: auto</code> so tables scroll cleanly on phones.',
        '<code>&lt;thead&gt;</code> &amp; <code>&lt;th&gt;</code>: Column headers.',
        '<code>&lt;tbody&gt;</code> &amp; <code>&lt;tr&gt;</code>: Data rows with subtle hover highlights.'
      ],
      tip: 'Always wrap wide tables in a container with overflow-x: auto so mobile screens never break horizontally.'
    },
    variants: [
      {
        name: 'Filterable Roster',
        note: 'Type in the box to filter rows live',
        html: `<div class="table-card">
  <div class="table-top">
    <h3>Team Members</h3>
    <input type="search" id="tableSearch" placeholder="Filter by name or role..." />
  </div>

  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>Status</th>
          <th>Joined</th>
        </tr>
      </thead>
      <tbody id="tableBody">
        <tr><td>Maya Lin</td><td>UI Designer</td><td><span class="pill ok">Active</span></td><td>Jan 2026</td></tr>
        <tr><td>Leo Carter</td><td>Frontend Dev</td><td><span class="pill ok">Active</span></td><td>Mar 2026</td></tr>
        <tr><td>Samira Patel</td><td>Product Lead</td><td><span class="pill warn">Away</span></td><td>May 2026</td></tr>
        <tr><td>Noah Kim</td><td>QA Engineer</td><td><span class="pill ok">Active</span></td><td>Aug 2026</td></tr>
      </tbody>
    </table>
  </div>
</div>`,
        css: `.table-card {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.table-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: calc(14px * var(--space)) calc(18px * var(--space));
  border-bottom: var(--border-width) solid var(--border-color);
}

.table-top h3 { margin: 0; color: var(--text); }

.table-top input {
  padding: 7px 12px;
  border: var(--border-width) solid var(--border-color);
  border-radius: calc(var(--radius) * 0.7);
  background: var(--bg);
  color: var(--text);
}

.table-wrap {
  width: 100%;
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 480px;
  text-align: left;
}

.data-table th {
  padding: calc(11px * var(--space)) calc(16px * var(--space));
  background: var(--surface-2);
  color: var(--text-muted);
  font-size: 0.78em;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.data-table td {
  padding: calc(12px * var(--space)) calc(16px * var(--space));
  border-top: var(--border-width) solid var(--border-color);
  color: var(--text);
}

.data-table tbody tr:hover {
  background: var(--surface-2);
}

.pill {
  display: inline-block;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 0.78em;
  font-weight: 600;
}

.pill.ok { background: #dcfce7; color: #166534; }
.pill.warn { background: #fef3c7; color: #92400e; }`,
        js: `const searchBox = document.getElementById('tableSearch');
const rows = document.querySelectorAll('#tableBody tr');

if (searchBox) {
  searchBox.addEventListener('input', function () {
    const query = searchBox.value.toLowerCase();
    rows.forEach(function (row) {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(query) ? '' : 'none';
    });
  });
}`
      },
      {
        name: 'Clean Striped',
        note: 'Zebra-striped invoice table',
        html: `<div class="table-wrap striped-box">
  <table class="striped-table">
    <thead>
      <tr><th>Invoice</th><th>Plan</th><th>Amount</th><th>Date</th></tr>
    </thead>
    <tbody>
      <tr><td>#INV-104</td><td>Pro Monthly</td><td>$29.00</td><td>Nov 01</td></tr>
      <tr><td>#INV-103</td><td>Pro Monthly</td><td>$29.00</td><td>Oct 01</td></tr>
      <tr><td>#INV-102</td><td>Starter</td><td>$12.00</td><td>Sep 01</td></tr>
    </tbody>
  </table>
</div>`,
        css: `.striped-box {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow-x: auto;
}

.striped-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 420px;
  text-align: left;
}

.striped-table th {
  padding: calc(12px * var(--space)) calc(16px * var(--space));
  background: var(--accent-soft);
  color: var(--accent);
}

.striped-table td {
  padding: calc(12px * var(--space)) calc(16px * var(--space));
  color: var(--text);
}

.striped-table tbody tr:nth-child(even) {
  background: var(--surface-2);
}`,
        js: ''
      },
      {
        name: 'Sortable Metrics',
        note: 'Click "Visitors" header to sort rows',
        html: `<div class="table-wrap sort-box">
  <table class="sort-table">
    <thead>
      <tr>
        <th>Page</th>
        <th><button type="button" class="sort-btn" id="sortVisitors">Visitors ⇅</button></th>
        <th>Bounce Rate</th>
      </tr>
    </thead>
    <tbody id="metricsBody">
      <tr data-val="4200"><td>/home</td><td>4,200</td><td>32%</td></tr>
      <tr data-val="8900"><td>/components</td><td>8,900</td><td>21%</td></tr>
      <tr data-val="1950"><td>/pricing</td><td>1,950</td><td>40%</td></tr>
    </tbody>
  </table>
</div>`,
        css: `.sort-box {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow-x: auto;
}

.sort-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.sort-table th,
.sort-table td {
  padding: calc(12px * var(--space)) calc(16px * var(--space));
  border-bottom: var(--border-width) solid var(--border-color);
  color: var(--text);
}

.sort-btn {
  border: none;
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
}`,
        js: `const sortBtn = document.getElementById('sortVisitors');
const tbody = document.getElementById('metricsBody');
let ascending = false;

if (sortBtn && tbody) {
  sortBtn.addEventListener('click', function () {
    const rows = Array.from(tbody.querySelectorAll('tr'));
    ascending = !ascending;
    rows.sort(function (a, b) {
      const va = Number(a.dataset.val);
      const vb = Number(b.dataset.val);
      return ascending ? va - vb : vb - va;
    });
    rows.forEach(function (r) { tbody.appendChild(r); });
  });
}`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     10. PRICING SECTIONS
     ------------------------------------------------------------------------ */
  {
    id: 'pricing',
    title: 'Pricing Sections',
    category: 'Marketing',
    difficulty: 'Intermediate',
    hasJs: true,
    tags: ['plans', 'billing', 'tiers', 'toggle', 'saas'],
    tagline: 'Compare subscription plans clearly with a highlighted recommended tier.',
    explanation: {
      what: 'Pricing sections present tiers side by side so customers can compare features, switch between monthly/yearly billing, and pick a plan.',
      when: 'Use on SaaS, course, or membership websites to clearly communicate value and reduce decision friction.',
      parts: [
        '<code>.billing-toggle</code>: Switches prices dynamically between monthly and yearly.',
        '<code>.plan-card.featured</code>: Emphasizes the most popular plan with an accent border.',
        '<code>.feature-list</code>: Scannable checkmarks for what is included.'
      ],
      tip: 'Highlight one recommended tier ("Most Popular") so visitors do not feel paralyzed by equal-looking choices.'
    },
    variants: [
      {
        name: '3-Tier Interactive',
        note: 'Includes Monthly / Yearly toggle',
        html: `<section class="pricing-wrap">
  <div class="billing-bar">
    <span>Monthly</span>
    <button type="button" class="switch-btn" id="billingSwitch" aria-pressed="false" aria-label="Toggle yearly billing">
      <span class="switch-knob"></span>
    </button>
    <span>Yearly <small class="save-tag">Save 20%</small></span>
  </div>

  <div class="plans-grid">
    <article class="plan-card">
      <h3>Starter</h3>
      <p class="plan-price" data-month="9" data-year="7"><strong>$9</strong><span>/mo</span></p>
      <ul>
        <li>✓ 5 Projects</li>
        <li>✓ Basic Analytics</li>
        <li>✓ Community Support</li>
      </ul>
      <a href="#" class="plan-btn">Choose Starter</a>
    </article>

    <article class="plan-card featured">
      <span class="popular-pill">Most Popular</span>
      <h3>Pro</h3>
      <p class="plan-price" data-month="24" data-year="19"><strong>$24</strong><span>/mo</span></p>
      <ul>
        <li>✓ Unlimited Projects</li>
        <li>✓ Custom Themes</li>
        <li>✓ Priority Email Support</li>
      </ul>
      <a href="#" class="plan-btn primary">Start Pro Trial</a>
    </article>

    <article class="plan-card">
      <h3>Team</h3>
      <p class="plan-price" data-month="59" data-year="47"><strong>$59</strong><span>/mo</span></p>
      <ul>
        <li>✓ 10 Team Seats</li>
        <li>✓ Shared Libraries</li>
        <li>✓ Dedicated Support</li>
      </ul>
      <a href="#" class="plan-btn">Contact Sales</a>
    </article>
  </div>
</section>`,
        css: `.billing-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: calc(20px * var(--space));
  color: var(--text);
  font-weight: 600;
}

.save-tag {
  padding: 2px 8px;
  border-radius: 999px;
  background: #dcfce7;
  color: #166534;
  font-size: 0.78em;
}

.switch-btn {
  width: 48px;
  height: 26px;
  padding: 3px;
  border-radius: 999px;
  border: none;
  background: var(--border-color);
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: background 0.2s ease;
}

.switch-btn[aria-pressed='true'] {
  background: var(--accent);
}

.switch-knob {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #ffffff;
  transition: transform 0.2s ease;
}

.switch-btn[aria-pressed='true'] .switch-knob {
  transform: translateX(22px);
}

.plans-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: calc(16px * var(--space));
}

.plan-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.plan-card.featured {
  border: 2px solid var(--accent);
}

.popular-pill {
  position: absolute;
  top: -11px;
  right: 16px;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--accent);
  color: #ffffff;
  font-size: 0.72em;
  font-weight: 700;
}

.plan-card h3 { margin: 0 0 8px; color: var(--text); }

.plan-price {
  margin: 0 0 14px;
  color: var(--text-muted);
}

.plan-price strong {
  font-size: 2em;
  color: var(--text);
}

.plan-card ul {
  margin: 0 0 20px;
  padding: 0;
  list-style: none;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: var(--text-muted);
}

.plan-btn {
  display: block;
  text-align: center;
  padding: calc(10px * var(--space));
  border-radius: var(--radius);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  text-decoration: none;
}

.plan-btn.primary {
  background: var(--accent);
  color: #ffffff;
}`,
        js: `const switchBtn = document.getElementById('billingSwitch');
const prices = document.querySelectorAll('.plan-price');

if (switchBtn) {
  switchBtn.addEventListener('click', function () {
    const isYearly = switchBtn.getAttribute('aria-pressed') !== 'true';
    switchBtn.setAttribute('aria-pressed', String(isYearly));

    prices.forEach(function (el) {
      const value = isYearly ? el.dataset.year : el.dataset.month;
      el.querySelector('strong').textContent = '$' + value;
    });
  });
}`
      },
      {
        name: 'Two-Column Focus',
        note: 'Simple Free vs Pro comparison',
        html: `<div class="two-plans">
  <div class="tier-box">
    <h3>Community</h3>
    <div class="tier-amt">$0 <span>forever</span></div>
    <p>Perfect for students and hobby projects.</p>
    <a href="#" class="tier-link">Get Started</a>
  </div>
  <div class="tier-box dark">
    <h3>Studio Pro</h3>
    <div class="tier-amt">$19 <span>/ month</span></div>
    <p>Unlimited exports, team workspaces, and priority help.</p>
    <a href="#" class="tier-link accent">Upgrade Now</a>
  </div>
</div>`,
        css: `.two-plans {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: calc(16px * var(--space));
}

.tier-box {
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  color: var(--text);
}

.tier-box.dark {
  background: #0f172a;
  color: #f8fafc;
  border-color: #1e293b;
}

.tier-box h3 { margin: 0 0 8px; }
.tier-amt { font-size: 2em; font-weight: 800; margin-bottom: 8px; }
.tier-amt span { font-size: 0.45em; font-weight: 500; opacity: 0.75; }
.tier-box p { margin: 0 0 18px; opacity: 0.8; line-height: 1.5; }

.tier-link {
  display: inline-block;
  padding: 10px 18px;
  border-radius: var(--radius);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  text-decoration: none;
}

.tier-link.accent {
  background: var(--accent);
  color: #ffffff;
}`,
        js: ''
      },
      {
        name: 'Compact Strip',
        note: 'Single horizontal banner offer',
        html: `<div class="strip-plan">
  <div>
    <span class="strip-tag">LIFETIME ACCESS</span>
    <h3>All-Access Learner Pass</h3>
    <p>Unlock every component, template, and future lesson with a single payment.</p>
  </div>
  <div class="strip-price">
    <strong>$49</strong>
    <a href="#" class="strip-cta">Buy Pass</a>
  </div>
</div>`,
        css: `.strip-plan {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: calc(18px * var(--space));
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: 2px solid var(--accent);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.strip-tag {
  font-size: 0.75em;
  font-weight: 700;
  color: var(--accent);
}

.strip-plan h3 { margin: 4px 0 6px; color: var(--text); }
.strip-plan p { margin: 0; color: var(--text-muted); max-width: 44ch; }

.strip-price {
  display: flex;
  align-items: center;
  gap: 14px;
}

.strip-price strong { font-size: 2em; color: var(--text); }

.strip-cta {
  padding: calc(10px * var(--space)) calc(20px * var(--space));
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  text-decoration: none;
}`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     11. TESTIMONIALS
     ------------------------------------------------------------------------ */
  {
    id: 'testimonials',
    title: 'Testimonials',
    category: 'Marketing',
    difficulty: 'Beginner',
    hasJs: false,
    tags: ['reviews', 'quotes', 'social proof', 'stars'],
    tagline: 'Customer quotes and ratings that build trust with new visitors.',
    explanation: {
      what: 'Testimonial blocks share real feedback from happy users, showing their quote, name, role, and optional star rating.',
      when: 'Place near pricing sections or below hero banners to answer "Do people actually like this?"',
      parts: [
        '<code>&lt;blockquote&gt;</code>: Semantic tag for quoted text.',
        '<code>.stars</code>: Visual 5-star rating indicator.',
        '<code>.author</code>: Avatar initials + name + job title.'
      ],
      tip: 'Use <blockquote> and <figcaption> inside a <figure> for semantically accurate quotes.'
    },
    variants: [
      {
        name: '3-Column Grid',
        note: 'Balanced social proof cards',
        html: `<div class="quote-grid">
  <figure class="quote-card">
    <div class="stars">★★★★★</div>
    <blockquote>“This made CSS Grid click for me in one afternoon. Being able to toggle mobile view is awesome.”</blockquote>
    <figcaption class="author">
      <span class="avatar">ER</span>
      <div><strong>Elena Ross</strong><small>Junior Developer</small></div>
    </figcaption>
  </figure>

  <figure class="quote-card">
    <div class="stars">★★★★★</div>
    <blockquote>“Clean, readable code without bloated frameworks. I use these patterns in client sites every week.”</blockquote>
    <figcaption class="author">
      <span class="avatar">MJ</span>
      <div><strong>Marcus James</strong><small>Freelance Designer</small></div>
    </figcaption>
  </figure>

  <figure class="quote-card">
    <div class="stars">★★★★★</div>
    <blockquote>“Our students love tweaking the colors and spacing sliders to see how design tokens work.”</blockquote>
    <figcaption class="author">
      <span class="avatar">AK</span>
      <div><strong>Aisha Khan</strong><small>Bootcamp Instructor</small></div>
    </figcaption>
  </figure>
</div>`,
        css: `.quote-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: calc(16px * var(--space));
}

.quote-card {
  margin: 0;
  display: flex;
  flex-direction: column;
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.stars {
  color: #f59e0b;
  letter-spacing: 2px;
  margin-bottom: 10px;
}

.quote-card blockquote {
  margin: 0 0 16px;
  flex: 1;
  color: var(--text);
  line-height: 1.55;
}

.author {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 700;
  font-size: 0.85em;
  display: grid;
  place-items: center;
}

.author strong { display: block; font-size: 0.9em; color: var(--text); }
.author small { color: var(--text-muted); font-size: 0.8em; }`,
        js: ''
      },
      {
        name: 'Featured Spotlight',
        note: 'Large single quote banner',
        html: `<figure class="spotlight-quote">
  <span class="big-mark">“</span>
  <blockquote>
    Studying real working examples side-by-side with clean code cut my learning time in half.
  </blockquote>
  <figcaption>
    <strong>Jordan Lee</strong> • Product Designer at Northstar
  </figcaption>
</figure>`,
        css: `.spotlight-quote {
  margin: 0;
  text-align: center;
  padding: calc(32px * var(--space)) calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.big-mark {
  display: block;
  font-size: 3em;
  line-height: 0.7;
  color: var(--accent);
}

.spotlight-quote blockquote {
  max-width: 42ch;
  margin: 12px auto 16px;
  font-size: 1.25em;
  font-weight: 500;
  line-height: 1.45;
  color: var(--text);
}

.spotlight-quote figcaption {
  color: var(--text-muted);
  font-size: 0.92em;
}`,
        js: ''
      },
      {
        name: 'Accent Border Quote',
        note: 'Editorial left-accent testimonial',
        html: `<blockquote class="editorial-quote">
  <p>“Great interfaces feel effortless because the fundamentals—spacing, contrast, and hierarchy—are done right.”</p>
  <footer>— Priya Nair, Frontend Architect</footer>
</blockquote>`,
        css: `.editorial-quote {
  margin: 0;
  padding: calc(20px * var(--space)) calc(24px * var(--space));
  background: var(--surface);
  border-left: 4px solid var(--accent);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.editorial-quote p {
  margin: 0 0 10px;
  font-size: 1.08em;
  line-height: 1.55;
  color: var(--text);
}

.editorial-quote footer {
  color: var(--text-muted);
  font-weight: 600;
  font-size: 0.9em;
}`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     12. FOOTERS
     ------------------------------------------------------------------------ */
  {
    id: 'footers',
    title: 'Footers',
    category: 'Navigation',
    difficulty: 'Beginner',
    hasJs: false,
    tags: ['bottom', 'sitemap', 'copyright', 'links'],
    tagline: 'Bottom site map with brand info, grouped links, and copyright notice.',
    explanation: {
      what: 'The footer closes out every page with secondary links (About, Privacy, Contact), social links, and legal copyright details.',
      when: 'Include at the bottom of your layout so users who scroll to the end always have a clear next step.',
      parts: [
        '<code>&lt;footer&gt;</code>: Semantic landmark at the bottom of the page.',
        '<code>.footer-cols</code>: Responsive grid of link columns.',
        '<code>.footer-bottom</code>: Copyright and legal links bar.'
      ],
      tip: 'Use CSS Grid with auto-fit so 3 or 4 link columns automatically stack neatly on mobile without cramped text.'
    },
    variants: [
      {
        name: 'Multi-Column',
        note: 'Brand summary + 3 link columns',
        html: `<footer class="site-footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <strong>BrightSite</strong>
      <p>Clear, beginner-friendly UI patterns for modern web builders.</p>
    </div>
    <div>
      <h4>Product</h4>
      <a href="#">Components</a>
      <a href="#">Templates</a>
      <a href="#">Pricing</a>
    </div>
    <div>
      <h4>Learn</h4>
      <a href="#">HTML Basics</a>
      <a href="#">CSS Grid Guide</a>
      <a href="#">Accessibility</a>
    </div>
    <div>
      <h4>Company</h4>
      <a href="#">About</a>
      <a href="#">Contact</a>
      <a href="#">Privacy</a>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 BrightSite. All rights reserved.</span>
    <span>Built with clean HTML &amp; CSS</span>
  </div>
</footer>`,
        css: `.site-footer {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: calc(28px * var(--space)) calc(24px * var(--space)) calc(18px * var(--space));
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.4fr repeat(3, 1fr);
  gap: calc(20px * var(--space));
  padding-bottom: calc(20px * var(--space));
  border-bottom: var(--border-width) solid var(--border-color);
}

.footer-brand strong { font-size: 1.1em; color: var(--text); }
.footer-brand p { margin: 8px 0 0; color: var(--text-muted); font-size: 0.9em; line-height: 1.5; }

.footer-grid h4 {
  margin: 0 0 10px;
  font-size: 0.9em;
  color: var(--text);
}

.footer-grid a {
  display: block;
  margin-bottom: 6px;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.9em;
}

.footer-grid a:hover { color: var(--accent); }

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  padding-top: 14px;
  font-size: 0.84em;
  color: var(--text-muted);
}

@media (max-width: 700px) {
  .footer-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 440px) {
  .footer-grid { grid-template-columns: 1fr; }
}`,
        js: ''
      },
      {
        name: 'Minimal Bar',
        note: 'Compact single-row footer',
        html: `<footer class="mini-footer">
  <span>© 2026 StudioKit</span>
  <nav class="mini-links" aria-label="Footer links">
    <a href="#">Terms</a>
    <a href="#">Privacy</a>
    <a href="#">Support</a>
  </nav>
</footer>`,
        css: `.mini-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: calc(16px * var(--space)) calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  color: var(--text-muted);
  font-size: 0.9em;
}

.mini-links {
  display: flex;
  gap: 16px;
}

.mini-links a {
  color: var(--text);
  text-decoration: none;
  font-weight: 500;
}

.mini-links a:hover { color: var(--accent); }`,
        js: ''
      },
      {
        name: 'Dark Brand Footer',
        note: 'High-contrast dark footer',
        html: `<footer class="dark-footer">
  <div class="df-top">
    <div>
      <strong>NovaUI</strong>
      <p>Crafting accessible interfaces for everyone.</p>
    </div>
    <div class="df-links">
      <a href="#">Docs</a>
      <a href="#">GitHub</a>
      <a href="#">Changelog</a>
      <a href="#">Contact</a>
    </div>
  </div>
  <div class="df-copy">© 2026 NovaUI Lab</div>
</footer>`,
        css: `.dark-footer {
  padding: calc(24px * var(--space));
  background: #0f172a;
  color: #cbd5e1;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.df-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #1e293b;
}

.df-top strong { color: #ffffff; font-size: 1.1em; }
.df-top p { margin: 4px 0 0; font-size: 0.88em; color: #94a3b8; }

.df-links { display: flex; flex-wrap: wrap; gap: 16px; }
.df-links a { color: #e2e8f0; text-decoration: none; font-size: 0.9em; }
.df-links a:hover { color: #ffffff; }

.df-copy {
  padding-top: 14px;
  font-size: 0.82em;
  color: #64748b;
}`,
        js: ''
      }
    ]
  }
);
