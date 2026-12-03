/* ==========================================================================
   WebParts Lab — Component Catalog (Part 1 of 3)
   Includes: Navigation Bars, Hero Sections, Buttons, Cards, Forms, Tabs
   ========================================================================== */

window.WEBPARTS_COMPONENTS = window.WEBPARTS_COMPONENTS || [];

window.WEBPARTS_COMPONENTS.push(
  /* ------------------------------------------------------------------------
     1. NAVIGATION BAR
     ------------------------------------------------------------------------ */
  {
    id: 'navbar',
    title: 'Navbar',
    category: 'Navigation',
    difficulty: 'Beginner',
    hasJs: true,
    isNew: true,
    tags: ['navbarnew', 'navigation bar', 'header', 'menu', 'hamburger', 'responsive', 'links'],
    tagline: 'Top bar that helps visitors jump to key pages and collapses into a menu on mobile.',
    explanation: {
      what: 'A navigation bar (navbar) sits at the top of a website. It displays the site logo, main links, and usually one primary call-to-action button.',
      when: 'Use on almost every multi-page website or web app so users always know where they are and how to navigate.',
      parts: [
        '<code>&lt;header&gt;</code> &amp; <code>&lt;nav&gt;</code>: Semantic landmarks for screen readers.',
        '<code>.brand</code>: Logo or site name linking back to the homepage.',
        '<code>.nav-links</code>: Horizontal link list on desktop, stacked dropdown on mobile.',
        '<code>.menu-toggle</code>: Hamburger button shown only below 768px.'
      ],
      tip: 'Always put navigation inside a <nav> element and toggle aria-expanded="true/false" on the mobile menu button so keyboard and screen reader users know when the menu is open.'
    },
    variants: [
      {
        name: 'Classic Bar',
        note: 'Logo left, links center, CTA right',
        html: `<header class="navbar">
  <div class="nav-inner">
    <a href="#" class="brand">
      <span class="logo-dot"></span>
      <span>BrightSite</span>
    </a>

    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">
      ☰
    </button>

    <nav class="nav-menu" aria-label="Main navigation">
      <a href="#" class="nav-link active">Home</a>
      <a href="#" class="nav-link">Features</a>
      <a href="#" class="nav-link">Pricing</a>
      <a href="#" class="nav-link">Docs</a>
      <a href="#" class="nav-cta">Get Started</a>
    </nav>
  </div>
</header>
<p class="demo-hint">Tip: Switch to <strong>Mobile</strong> view above and click the ☰ button!</p>`,
        css: `.navbar {
  background: var(--surface);
  border-bottom: var(--border-width) solid var(--border-color);
  box-shadow: var(--shadow);
  border-radius: var(--radius);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: calc(12px * var(--space));
  padding: calc(14px * var(--space)) calc(20px * var(--space));
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 1.1em;
  color: var(--text);
  text-decoration: none;
}

.logo-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--accent);
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: calc(18px * var(--space));
}

.nav-link {
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.15s ease;
}

.nav-link:hover,
.nav-link.active {
  color: var(--accent);
}

.nav-cta {
  padding: calc(8px * var(--space)) calc(16px * var(--space));
  background: var(--accent);
  color: var(--accent-text);
  text-decoration: none;
  font-weight: 600;
  border-radius: var(--radius);
  transition: background 0.15s ease;
}

.nav-cta:hover {
  background: var(--accent-hover);
}

.menu-toggle {
  display: none;
  background: var(--surface-2);
  color: var(--text);
  border: var(--border-width) solid var(--border-color);
  border-radius: calc(var(--radius) * 0.65);
  padding: 6px 11px;
  font-size: 1.1em;
  cursor: pointer;
}

.demo-hint {
  margin-top: 16px;
  color: var(--text-muted);
  font-size: 0.9em;
}

/* Responsive: collapse links into a vertical drawer below 768px */
@media (max-width: 768px) {
  .menu-toggle {
    display: inline-flex;
  }

  .nav-menu {
    display: none;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    padding-top: calc(12px * var(--space));
    border-top: var(--border-width) solid var(--border-color);
  }

  .nav-menu.open {
    display: flex;
  }

  .nav-cta {
    text-align: center;
  }
}`,
        js: `// Toggle the mobile menu when the hamburger button is clicked
const toggleBtn = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (toggleBtn && navMenu) {
  toggleBtn.addEventListener('click', function () {
    const isOpen = navMenu.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });
}`
      },
      {
        name: 'Centered Brand',
        note: 'Balanced links with centered logo',
        html: `<header class="navbar-centered">
  <div class="nav-row">
    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>

    <nav class="nav-group nav-left" aria-label="Primary links">
      <a href="#" class="nav-link active">Overview</a>
      <a href="#" class="nav-link">Templates</a>
    </nav>

    <a href="#" class="brand-center">StudioKit</a>

    <nav class="nav-group nav-right" aria-label="Secondary links">
      <a href="#" class="nav-link">Guides</a>
      <a href="#" class="nav-cta">Sign In</a>
    </nav>
  </div>
</header>`,
        css: `.navbar-centered {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: calc(14px * var(--space)) calc(20px * var(--space));
}

.nav-row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: calc(14px * var(--space));
}

.brand-center {
  font-weight: 800;
  font-size: 1.15em;
  letter-spacing: -0.02em;
  color: var(--accent);
  text-decoration: none;
  text-align: center;
}

.nav-group {
  display: flex;
  align-items: center;
  gap: calc(16px * var(--space));
}

.nav-right {
  justify-content: flex-end;
}

.nav-link {
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 500;
}

.nav-link:hover,
.nav-link.active {
  color: var(--text);
}

.nav-cta {
  padding: calc(7px * var(--space)) calc(14px * var(--space));
  border-radius: var(--radius);
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 600;
  text-decoration: none;
}

.menu-toggle {
  display: none;
  background: var(--surface-2);
  border: var(--border-width) solid var(--border-color);
  border-radius: 8px;
  padding: 6px 10px;
  color: var(--text);
  cursor: pointer;
}

@media (max-width: 768px) {
  .nav-row {
    grid-template-columns: auto 1fr;
  }

  .brand-center {
    text-align: right;
  }

  .menu-toggle {
    display: inline-flex;
    justify-self: start;
  }

  .nav-group {
    display: none;
    grid-column: 1 / -1;
    flex-direction: column;
    align-items: flex-start;
    padding-top: 8px;
    border-top: var(--border-width) solid var(--border-color);
  }

  .nav-group.open {
    display: flex;
  }
}`,
        js: `const toggleBtn = document.querySelector('.menu-toggle');
const groups = document.querySelectorAll('.nav-group');

if (toggleBtn) {
  toggleBtn.addEventListener('click', function () {
    let openState = false;
    groups.forEach(function (group) {
      openState = group.classList.toggle('open');
    });
    toggleBtn.setAttribute('aria-expanded', String(openState));
  });
}`
      },
      {
        name: 'Floating Pill',
        note: 'Dark glass pill navigation bar',
        html: `<header class="pill-navbar">
  <a href="#" class="pill-brand">NovaUI</a>
  <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
  <nav class="pill-links" aria-label="Main navigation">
    <a href="#" class="active">Showcase</a>
    <a href="#">Components</a>
    <a href="#">Changelog</a>
    <a href="#" class="pill-btn">Try Free</a>
  </nav>
</header>`,
        css: `.pill-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: calc(12px * var(--space));
  padding: calc(10px * var(--space)) calc(18px * var(--space));
  background: #0f172a;
  color: #f8fafc;
  border-radius: calc(var(--radius) * 1.5);
  box-shadow: var(--shadow);
}

.pill-brand {
  color: #ffffff;
  font-weight: 700;
  text-decoration: none;
  font-size: 1.05em;
}

.pill-links {
  display: flex;
  align-items: center;
  gap: calc(16px * var(--space));
}

.pill-links a {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.94em;
}

.pill-links a.active,
.pill-links a:hover {
  color: #ffffff;
}

.pill-links .pill-btn {
  padding: calc(7px * var(--space)) calc(14px * var(--space));
  border-radius: 999px;
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
}

.menu-toggle {
  display: none;
  background: #1e293b;
  color: #f8fafc;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 5px 10px;
  cursor: pointer;
}

@media (max-width: 768px) {
  .menu-toggle {
    display: inline-flex;
  }

  .pill-links {
    display: none;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    padding-top: 10px;
    border-top: 1px solid #334155;
  }

  .pill-links.open {
    display: flex;
  }

  .pill-links .pill-btn {
    text-align: center;
  }
}`,
        js: `const btn = document.querySelector('.menu-toggle');
const links = document.querySelector('.pill-links');

if (btn && links) {
  btn.addEventListener('click', function () {
    const isOpen = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
}`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     2. HERO SECTION
     ------------------------------------------------------------------------ */
  {
    id: 'hero',
    title: 'Hero Section',
    category: 'Marketing',
    difficulty: 'Beginner',
    hasJs: false,
    tags: ['banner', 'landing', 'headline', 'cta', 'above the fold'],
    tagline: 'The first big intro banner visitors see at the top of a landing page.',
    explanation: {
      what: 'A hero section introduces what a website or product does in seconds, combining a bold headline, a short subtitle, and clear action buttons.',
      when: 'Use at the top of homepages, product pages, or campaign landing pages to capture attention immediately.',
      parts: [
        '<code>.eyebrow</code>: Small badge above the heading for context.',
        '<code>&lt;h1&gt;</code>: Main page headline (only one per page).',
        '<code>.hero-actions</code>: Primary button + optional secondary button.',
        '<code>.hero-visual</code>: Illustration, product preview, or metric card.'
      ],
      tip: 'Keep your main headline short (6–10 words) and make sure the primary button contrasts strongly with the background.'
    },
    variants: [
      {
        name: 'Split Layout',
        note: 'Text on left, visual card on right',
        html: `<section class="hero-split">
  <div class="hero-copy">
    <span class="eyebrow">New Release v2.4</span>
    <h1>Build cleaner websites in half the time.</h1>
    <p>
      Learn modern HTML and CSS layout patterns with interactive building blocks
      you can customize and paste straight into your projects.
    </p>
    <div class="hero-actions">
      <a href="#" class="btn-primary">Start Learning</a>
      <a href="#" class="btn-secondary">Browse Examples</a>
    </div>
  </div>

  <div class="hero-visual" aria-hidden="true">
    <div class="mock-card">
      <div class="mock-bar"></div>
      <div class="mock-line short"></div>
      <div class="mock-line"></div>
      <div class="mock-grid">
        <div></div><div></div><div></div>
      </div>
    </div>
  </div>
</section>`,
        css: `.hero-split {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  gap: calc(28px * var(--space));
  padding: calc(32px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.eyebrow {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.78em;
  font-weight: 700;
  margin-bottom: calc(12px * var(--space));
}

.hero-copy h1 {
  margin: 0 0 calc(12px * var(--space));
  font-size: 2.1em;
  line-height: 1.15;
  color: var(--text);
}

.hero-copy p {
  margin: 0 0 calc(20px * var(--space));
  color: var(--text-muted);
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: calc(10px * var(--space));
}

.btn-primary,
.btn-secondary {
  padding: calc(10px * var(--space)) calc(18px * var(--space));
  border-radius: var(--radius);
  font-weight: 600;
  text-decoration: none;
}

.btn-primary {
  background: var(--accent);
  color: var(--accent-text);
}

.btn-secondary {
  background: var(--surface-2);
  color: var(--text);
  border: var(--border-width) solid var(--border-color);
}

.hero-visual {
  background: var(--accent-soft);
  padding: calc(20px * var(--space));
  border-radius: var(--radius);
}

.mock-card {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: calc(var(--radius) * 0.8);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mock-bar {
  height: 12px;
  width: 45%;
  border-radius: 6px;
  background: var(--accent);
}

.mock-line {
  height: 10px;
  border-radius: 6px;
  background: var(--surface-2);
}

.mock-line.short { width: 70%; }

.mock-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 6px;
}

.mock-grid div {
  height: 44px;
  border-radius: 8px;
  background: var(--surface-2);
}

@media (max-width: 768px) {
  .hero-split {
    grid-template-columns: 1fr;
    padding: calc(22px * var(--space));
  }

  .hero-copy h1 {
    font-size: 1.65em;
  }
}`,
        js: ''
      },
      {
        name: 'Centered Spotlight',
        note: 'Focused centered message with trust stats',
        html: `<section class="hero-center">
  <span class="eyebrow">Trusted by 12,000+ learners</span>
  <h1>Understand every part of a modern website.</h1>
  <p>
    Inspect clean markup, tweak colors and spacing in real time, and study how layouts adapt on phones and tablets.
  </p>
  <div class="center-actions">
    <a href="#" class="btn-primary">Get Started Free</a>
    <a href="#" class="btn-ghost">Watch 2-Min Tour →</a>
  </div>
  <div class="trust-row">
    <span>✓ Zero dependencies</span>
    <span>✓ Beginner friendly</span>
    <span>✓ Responsive ready</span>
  </div>
</section>`,
        css: `.hero-center {
  text-align: center;
  padding: calc(40px * var(--space)) calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.eyebrow {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.78em;
  font-weight: 700;
}

.hero-center h1 {
  max-width: 16ch;
  margin: calc(14px * var(--space)) auto;
  font-size: 2.2em;
  line-height: 1.15;
  color: var(--text);
}

.hero-center p {
  max-width: 54ch;
  margin: 0 auto calc(22px * var(--space));
  color: var(--text-muted);
  line-height: 1.6;
}

.center-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: calc(12px * var(--space));
}

.btn-primary {
  padding: calc(11px * var(--space)) calc(20px * var(--space));
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  text-decoration: none;
}

.btn-ghost {
  padding: calc(11px * var(--space)) calc(18px * var(--space));
  border-radius: var(--radius);
  color: var(--text);
  font-weight: 600;
  text-decoration: none;
}

.trust-row {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: calc(18px * var(--space));
  margin-top: calc(24px * var(--space));
  font-size: 0.86em;
  color: var(--text-muted);
}

@media (max-width: 600px) {
  .hero-center h1 { font-size: 1.65em; }
}`,
        js: ''
      },
      {
        name: 'Dark Gradient',
        note: 'High-contrast dark gradient banner',
        html: `<section class="hero-gradient">
  <span class="grad-badge">Launch Edition</span>
  <h1>Ship responsive pages with confidence.</h1>
  <p>Master grids, flexbox, cards, and interactive widgets with live code you can copy in one click.</p>
  <div class="grad-actions">
    <a href="#" class="grad-btn-main">Explore Components</a>
    <a href="#" class="grad-btn-alt">Read Guide</a>
  </div>
</section>`,
        css: `.hero-gradient {
  padding: calc(38px * var(--space)) calc(28px * var(--space));
  border-radius: var(--radius);
  background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, var(--accent) 100%);
  color: #ffffff;
  box-shadow: var(--shadow);
}

.grad-badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  font-size: 0.78em;
  font-weight: 600;
}

.hero-gradient h1 {
  margin: calc(14px * var(--space)) 0 calc(10px * var(--space));
  font-size: 2.1em;
  line-height: 1.15;
  max-width: 18ch;
}

.hero-gradient p {
  margin: 0 0 calc(22px * var(--space));
  max-width: 50ch;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.55;
}

.grad-actions {
  display: flex;
  flex-wrap: wrap;
  gap: calc(10px * var(--space));
}

.grad-btn-main {
  padding: calc(10px * var(--space)) calc(18px * var(--space));
  border-radius: var(--radius);
  background: #ffffff;
  color: #0f172a;
  font-weight: 700;
  text-decoration: none;
}

.grad-btn-alt {
  padding: calc(10px * var(--space)) calc(18px * var(--space));
  border-radius: var(--radius);
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: #ffffff;
  font-weight: 600;
  text-decoration: none;
}`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     3. BUTTONS
     ------------------------------------------------------------------------ */
  {
    id: 'buttons',
    title: 'Buttons',
    category: 'Interactive',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['cta', 'click', 'submit', 'states', 'hover'],
    tagline: 'Clickable actions with clear visual hierarchy and hover/loading states.',
    explanation: {
      what: 'Buttons trigger actions like submitting a form, saving changes, or opening a popup. Different styles show which action is most important.',
      when: 'Use a primary button for the main action on a screen, secondary or outline buttons for supporting choices, and danger buttons for destructive actions.',
      parts: [
        '<code>&lt;button type="button"&gt;</code>: Use &lt;button&gt; for actions and &lt;a&gt; for page links.',
        '<code>.btn-primary</code>: Solid accent fill for the main action.',
        '<code>.btn-outline</code> &amp; <code>.btn-ghost</code>: Lower-emphasis alternatives.',
        '<code>:disabled</code>: Dimmed, non-clickable state while loading.'
      ],
      tip: 'Always include a visible :focus-visible outline so keyboard users pressing Tab can clearly see which button is selected.'
    },
    variants: [
      {
        name: 'Solid & Outline',
        note: 'Core button hierarchy',
        html: `<div class="btn-showcase">
  <button type="button" class="btn btn-primary">Primary Action</button>
  <button type="button" class="btn btn-secondary">Secondary</button>
  <button type="button" class="btn btn-outline">Outline</button>
  <button type="button" class="btn btn-danger">Delete</button>
  <button type="button" class="btn btn-primary" disabled>Disabled</button>
</div>
<p class="click-log" id="btnLog">Click any button above to test its feedback.</p>`,
        css: `.btn-showcase {
  display: flex;
  flex-wrap: wrap;
  gap: calc(12px * var(--space));
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.btn {
  padding: calc(10px * var(--space)) calc(18px * var(--space));
  border-radius: var(--radius);
  border: var(--border-width) solid transparent;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.12s ease, background 0.15s ease, opacity 0.15s ease;
}

.btn:active:not(:disabled) {
  transform: scale(0.97);
}

.btn:focus-visible {
  outline: 3px solid var(--accent-soft);
  outline-offset: 2px;
}

.btn-primary {
  background: var(--accent);
  color: var(--accent-text);
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent-hover);
}

.btn-secondary {
  background: var(--surface-2);
  color: var(--text);
}

.btn-outline {
  background: transparent;
  color: var(--accent);
  border-color: var(--accent);
}

.btn-outline:hover {
  background: var(--accent-soft);
}

.btn-danger {
  background: #e11d48;
  color: #ffffff;
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.click-log {
  margin-top: 14px;
  color: var(--text-muted);
  font-size: 0.9em;
}`,
        js: `const log = document.getElementById('btnLog');
document.querySelectorAll('.btn-showcase .btn').forEach(function (button) {
  button.addEventListener('click', function () {
    log.textContent = 'Clicked: "' + button.textContent.trim() + '"';
  });
});`
      },
      {
        name: 'Icon & Pill',
        note: 'Rounded pill buttons with icons',
        html: `<div class="pill-row">
  <button type="button" class="pill-btn primary">＋ New Project</button>
  <button type="button" class="pill-btn soft">↓ Download</button>
  <button type="button" class="pill-btn ghost">↗ Share Link</button>
</div>`,
        css: `.pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: calc(12px * var(--space));
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: calc(10px * var(--space)) calc(20px * var(--space));
  border-radius: 999px;
  border: var(--border-width) solid transparent;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.14s ease, background 0.15s ease;
}

.pill-btn:hover {
  transform: translateY(-1px);
}

.pill-btn.primary {
  background: var(--accent);
  color: #ffffff;
}

.pill-btn.soft {
  background: var(--accent-soft);
  color: var(--accent);
}

.pill-btn.ghost {
  background: var(--surface-2);
  color: var(--text);
  border-color: var(--border-color);
}`,
        js: ''
      },
      {
        name: 'Interactive Loading',
        note: 'Click to simulate async save state',
        html: `<div class="loading-box">
  <button type="button" class="save-btn" id="saveBtn">
    <span class="btn-label">Save Changes</span>
  </button>
  <span class="save-status" id="saveStatus">Ready</span>
</div>`,
        css: `.loading-box {
  display: flex;
  align-items: center;
  gap: calc(14px * var(--space));
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.save-btn {
  padding: calc(11px * var(--space)) calc(22px * var(--space));
  border-radius: var(--radius);
  border: none;
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.save-btn.is-loading {
  opacity: 0.75;
  cursor: wait;
}

.save-status {
  color: var(--text-muted);
  font-size: 0.92em;
}`,
        js: `const saveBtn = document.getElementById('saveBtn');
const saveStatus = document.getElementById('saveStatus');

if (saveBtn) {
  saveBtn.addEventListener('click', function () {
    if (saveBtn.classList.contains('is-loading')) return;
    saveBtn.classList.add('is-loading');
    saveBtn.querySelector('.btn-label').textContent = 'Saving...';
    saveStatus.textContent = 'Sending data...';

    setTimeout(function () {
      saveBtn.classList.remove('is-loading');
      saveBtn.querySelector('.btn-label').textContent = 'Saved ✓';
      saveStatus.textContent = 'All changes saved!';
    }, 1000);
  });
}`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     4. CARDS
     ------------------------------------------------------------------------ */
  {
    id: 'cards',
    title: 'Cards',
    category: 'Layout',
    difficulty: 'Beginner',
    hasJs: false,
    tags: ['grid', 'article', 'product', 'container', 'box'],
    tagline: 'Flexible content boxes used for blog posts, products, and dashboards.',
    explanation: {
      what: 'Cards group related information—like an image, title, summary, and button—into one neat, scannable container.',
      when: 'Use cards inside CSS Grid layouts to display collections of articles, products, courses, or team profiles.',
      parts: [
        '<code>.card-grid</code>: Responsive CSS Grid using <code>repeat(auto-fit, minmax(220px, 1fr))</code>.',
        '<code>.card-media</code>: Top visual header or image area.',
        '<code>.card-body</code>: Padded text area with badge, title, and description.',
        '<code>.card-footer</code>: Bottom action link or price.'
      ],
      tip: 'Use display: flex; flex-direction: column; and flex: 1 on the card description so card footers line up evenly across a row even when text lengths differ.'
    },
    variants: [
      {
        name: 'Article Cards',
        note: 'Responsive 3-column blog grid',
        html: `<div class="card-grid">
  <article class="card">
    <div class="card-banner b1">CSS Grid</div>
    <div class="card-body">
      <span class="tag">Layout</span>
      <h3>Responsive Grids Without Media Queries</h3>
      <p>Learn how auto-fit and minmax() create flexible multi-column layouts automatically.</p>
      <a href="#" class="card-link">Read article →</a>
    </div>
  </article>

  <article class="card">
    <div class="card-banner b2">Flexbox</div>
    <div class="card-body">
      <span class="tag">Alignment</span>
      <h3>Centering &amp; Spacing Made Simple</h3>
      <p>Use gap, justify-content, and align-items to align navbars and toolbars cleanly.</p>
      <a href="#" class="card-link">Read article →</a>
    </div>
  </article>

  <article class="card">
    <div class="card-banner b3">Tokens</div>
    <div class="card-body">
      <span class="tag">Design</span>
      <h3>Using CSS Variables for Themes</h3>
      <p>Store colors, radius, and spacing once in :root to restyle an entire site fast.</p>
      <a href="#" class="card-link">Read article →</a>
    </div>
  </article>
</div>`,
        css: `.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: calc(16px * var(--space));
}

.card {
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
  transition: transform 0.15s ease;
}

.card:hover {
  transform: translateY(-3px);
}

.card-banner {
  height: 92px;
  display: grid;
  place-items: center;
  color: #ffffff;
  font-weight: 800;
  font-size: 1.25em;
  letter-spacing: -0.02em;
}

.b1 { background: linear-gradient(135deg, var(--accent), #7c3aed); }
.b2 { background: linear-gradient(135deg, #0284c7, #0d9488); }
.b3 { background: linear-gradient(135deg, #d97706, #e11d48); }

.card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: calc(16px * var(--space));
}

.tag {
  align-self: flex-start;
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.74em;
  font-weight: 700;
  margin-bottom: 8px;
}

.card-body h3 {
  margin: 0 0 8px;
  font-size: 1.05em;
  color: var(--text);
}

.card-body p {
  margin: 0 0 14px;
  flex: 1;
  color: var(--text-muted);
  font-size: 0.9em;
  line-height: 1.5;
}

.card-link {
  color: var(--accent);
  font-weight: 600;
  text-decoration: none;
  font-size: 0.9em;
}`,
        js: ''
      },
      {
        name: 'Product Card',
        note: 'E-commerce card with price & action',
        html: `<div class="product-wrap">
  <article class="product-card">
    <div class="product-img">
      <span class="sale-badge">20% OFF</span>
      <span class="product-icon">🎧</span>
    </div>
    <div class="product-info">
      <div class="product-head">
        <h3>Studio Wireless Headphones</h3>
        <span class="price">$129</span>
      </div>
      <p>Lightweight over-ear design with 35-hour battery life and clear voice mic.</p>
      <button type="button" class="add-btn">Add to Cart</button>
    </div>
  </article>
</div>`,
        css: `.product-wrap {
  max-width: 340px;
}

.product-card {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.product-img {
  position: relative;
  height: 150px;
  background: var(--surface-2);
  display: grid;
  place-items: center;
}

.product-icon {
  font-size: 3.2em;
}

.sale-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 3px 9px;
  border-radius: 999px;
  background: #e11d48;
  color: #ffffff;
  font-size: 0.72em;
  font-weight: 700;
}

.product-info {
  padding: calc(18px * var(--space));
}

.product-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 8px;
}

.product-head h3 {
  margin: 0;
  font-size: 1.05em;
  color: var(--text);
}

.price {
  font-weight: 800;
  color: var(--accent);
}

.product-info p {
  margin: 0 0 calc(16px * var(--space));
  color: var(--text-muted);
  font-size: 0.9em;
  line-height: 1.45;
}

.add-btn {
  width: 100%;
  padding: calc(10px * var(--space));
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}`,
        js: ''
      },
      {
        name: 'Horizontal Feature',
        note: 'Side-by-side summary card',
        html: `<article class="h-card">
  <div class="h-icon">⚡</div>
  <div class="h-content">
    <h3>Fast Prototyping Workflow</h3>
    <p>Combine reusable CSS tokens with semantic HTML blocks to build polished interfaces in minutes.</p>
  </div>
  <a href="#" class="h-action">Explore</a>
</article>`,
        css: `.h-card {
  display: flex;
  align-items: center;
  gap: calc(16px * var(--space));
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.h-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius);
  background: var(--accent-soft);
  color: var(--accent);
  display: grid;
  place-items: center;
  font-size: 1.4em;
  flex-shrink: 0;
}

.h-content {
  flex: 1;
}

.h-content h3 {
  margin: 0 0 4px;
  color: var(--text);
}

.h-content p {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.92em;
  line-height: 1.45;
}

.h-action {
  padding: calc(8px * var(--space)) calc(14px * var(--space));
  border-radius: var(--radius);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  text-decoration: none;
}

@media (max-width: 600px) {
  .h-card {
    flex-direction: column;
    align-items: flex-start;
  }
}`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     5. FORMS
     ------------------------------------------------------------------------ */
  {
    id: 'forms',
    title: 'Forms',
    category: 'Forms & Data',
    difficulty: 'Intermediate',
    hasJs: true,
    tags: ['input', 'validation', 'contact', 'login', 'newsletter'],
    tagline: 'Accessible inputs, labels, validation messages, and submit feedback.',
    explanation: {
      what: 'Forms collect information from users—such as contact messages, account sign-ins, or email subscriptions—and validate input before sending.',
      when: 'Use whenever you need typed user input, selections, or credentials.',
      parts: [
        '<code>&lt;label for="..."&gt;</code>: Connects text label to its input.',
        '<code>input</code> / <code>textarea</code>: Styled controls with clear focus rings.',
        '<code>.error-msg</code>: Helpful message shown when a field is invalid.',
        '<code>submit</code> event: Intercepted in JS with <code>event.preventDefault()</code>.'
      ],
      tip: 'Never rely on placeholder text alone instead of a <label>. Labels remain visible while typing and tell screen readers what each box is for.'
    },
    variants: [
      {
        name: 'Contact Form',
        note: 'With live JS validation',
        html: `<form class="contact-form" id="contactForm" novalidate>
  <h2>Send us a message</h2>

  <div class="field-grid">
    <div class="field">
      <label for="fullName">Full Name</label>
      <input id="fullName" type="text" placeholder="Alex Rivera" required />
    </div>
    <div class="field">
      <label for="emailInput">Email Address</label>
      <input id="emailInput" type="email" placeholder="alex@example.com" required />
    </div>
  </div>

  <div class="field">
    <label for="messageInput">Message</label>
    <textarea id="messageInput" rows="3" placeholder="Tell us what you are building..." required></textarea>
  </div>

  <p class="form-feedback" id="formFeedback" aria-live="polite"></p>
  <button type="submit" class="submit-btn">Send Message</button>
</form>`,
        css: `.contact-form {
  max-width: 560px;
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.contact-form h2 {
  margin: 0 0 calc(16px * var(--space));
  color: var(--text);
}

.field-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: calc(12px * var(--space));
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: calc(14px * var(--space));
}

.field label {
  font-size: 0.88em;
  font-weight: 600;
  color: var(--text);
}

.field input,
.field textarea {
  padding: calc(10px * var(--space)) calc(12px * var(--space));
  border: var(--border-width) solid var(--border-color);
  border-radius: calc(var(--radius) * 0.75);
  background: var(--bg);
  color: var(--text);
  font: inherit;
}

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.form-feedback {
  margin: 0 0 12px;
  font-size: 0.88em;
  min-height: 1.2em;
}

.form-feedback.error { color: #e11d48; }
.form-feedback.success { color: #059669; }

.submit-btn {
  width: 100%;
  padding: calc(11px * var(--space));
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

@media (max-width: 600px) {
  .field-grid {
    grid-template-columns: 1fr;
  }
}`,
        js: `const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const message = document.getElementById('messageInput').value.trim();

    if (!name || !email.includes('@') || !message) {
      feedback.className = 'form-feedback error';
      feedback.textContent = 'Please enter your name, a valid email, and a message.';
      return;
    }

    feedback.className = 'form-feedback success';
    feedback.textContent = 'Thanks, ' + name + '! Your message was sent.';
    form.reset();
  });
}`
      },
      {
        name: 'Sign-In Card',
        note: 'Compact login form with password toggle',
        html: `<form class="login-card" id="loginForm">
  <h2>Welcome back</h2>
  <p class="sub">Sign in to continue to your workspace.</p>

  <div class="field">
    <label for="loginEmail">Email</label>
    <input id="loginEmail" type="email" value="learner@webparts.dev" required />
  </div>

  <div class="field">
    <label for="loginPass">Password</label>
    <div class="pass-wrap">
      <input id="loginPass" type="password" value="password123" required />
      <button type="button" class="toggle-pass" id="togglePass">Show</button>
    </div>
  </div>

  <button type="submit" class="submit-btn">Sign In</button>
  <p class="login-msg" id="loginMsg"></p>
</form>`,
        css: `.login-card {
  max-width: 380px;
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.login-card h2 { margin: 0 0 4px; color: var(--text); }
.sub { margin: 0 0 calc(18px * var(--space)); color: var(--text-muted); font-size: 0.9em; }

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: calc(14px * var(--space));
}

.field label { font-size: 0.86em; font-weight: 600; color: var(--text); }

.field input {
  width: 100%;
  padding: calc(10px * var(--space)) calc(12px * var(--space));
  border: var(--border-width) solid var(--border-color);
  border-radius: calc(var(--radius) * 0.75);
  background: var(--bg);
  color: var(--text);
  font: inherit;
}

.pass-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.pass-wrap input { padding-right: 64px; }

.toggle-pass {
  position: absolute;
  right: 8px;
  border: none;
  background: var(--surface-2);
  color: var(--text);
  padding: 4px 9px;
  border-radius: 6px;
  font-size: 0.78em;
  cursor: pointer;
}

.submit-btn {
  width: 100%;
  padding: calc(10px * var(--space));
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.login-msg {
  margin: 10px 0 0;
  font-size: 0.86em;
  color: #059669;
}`,
        js: `const passInput = document.getElementById('loginPass');
const togglePass = document.getElementById('togglePass');
const loginForm = document.getElementById('loginForm');
const loginMsg = document.getElementById('loginMsg');

if (togglePass && passInput) {
  togglePass.addEventListener('click', function () {
    const isHidden = passInput.type === 'password';
    passInput.type = isHidden ? 'text' : 'password';
    togglePass.textContent = isHidden ? 'Hide' : 'Show';
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    loginMsg.textContent = 'Signed in successfully (demo mode).';
  });
}`
      },
      {
        name: 'Newsletter Inline',
        note: 'Single-row email signup strip',
        html: `<form class="newsletter-box" id="newsForm">
  <div class="news-copy">
    <h3>Weekly UI Tips</h3>
    <p>One short HTML/CSS trick in your inbox every Tuesday.</p>
  </div>
  <div class="news-controls">
    <input type="email" id="newsEmail" placeholder="you@domain.com" aria-label="Email address" required />
    <button type="submit">Subscribe</button>
  </div>
  <p class="news-msg" id="newsMsg"></p>
</form>`,
        css: `.newsletter-box {
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.news-copy h3 { margin: 0 0 4px; color: var(--text); }
.news-copy p { margin: 0 0 calc(14px * var(--space)); color: var(--text-muted); font-size: 0.92em; }

.news-controls {
  display: flex;
  gap: calc(10px * var(--space));
}

.news-controls input {
  flex: 1;
  padding: calc(10px * var(--space)) calc(14px * var(--space));
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  background: var(--bg);
  color: var(--text);
  font: inherit;
}

.news-controls button {
  padding: calc(10px * var(--space)) calc(18px * var(--space));
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.news-msg {
  margin: 10px 0 0;
  font-size: 0.86em;
  color: var(--accent);
}

@media (max-width: 540px) {
  .news-controls { flex-direction: column; }
}`,
        js: `const newsForm = document.getElementById('newsForm');
const newsMsg = document.getElementById('newsMsg');

if (newsForm) {
  newsForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('newsEmail').value.trim();
    newsMsg.textContent = email ? 'Subscribed ' + email + '!' : 'Please enter an email.';
  });
}`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     6. TABS
     ------------------------------------------------------------------------ */
  {
    id: 'tabs',
    title: 'Tabs',
    category: 'Interactive',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['tab', 'switch', 'panels', 'segmented', 'content'],
    tagline: 'Switch between related views inside one compact area without leaving the page.',
    explanation: {
      what: 'Tabs organize related sections of content into clickable labels so users only see one panel at a time.',
      when: 'Use for settings pages, product details (Overview / Specs / Reviews), or code language switchers.',
      parts: [
        '<code>role="tablist"</code>: Container holding the tab buttons.',
        '<code>role="tab"</code> &amp; <code>aria-selected</code>: Each clickable tab.',
        '<code>role="tabpanel"</code>: The content section matching the active tab.',
        '<code>hidden</code> attribute: Hides inactive panels cleanly.'
      ],
      tip: 'Use data-target="panelId" on each button so a tiny loop in JavaScript can switch any number of tabs cleanly without duplicating code.'
    },
    variants: [
      {
        name: 'Underline Tabs',
        note: 'Classic clean underline indicator',
        html: `<div class="tabs-card">
  <div class="tab-list" role="tablist" aria-label="Course info">
    <button class="tab-btn active" role="tab" aria-selected="true" data-target="tab-1">Overview</button>
    <button class="tab-btn" role="tab" aria-selected="false" data-target="tab-2">Curriculum</button>
    <button class="tab-btn" role="tab" aria-selected="false" data-target="tab-3">FAQ</button>
  </div>

  <div class="tab-panel" id="tab-1" role="tabpanel">
    <h3>Course Overview</h3>
    <p>Learn HTML structure, CSS Flexbox &amp; Grid, and interactive JavaScript patterns step by step.</p>
  </div>
  <div class="tab-panel" id="tab-2" role="tabpanel" hidden>
    <h3>Weekly Curriculum</h3>
    <p>Week 1: Semantic HTML • Week 2: Responsive Layouts • Week 3: Interactive DOM Components.</p>
  </div>
  <div class="tab-panel" id="tab-3" role="tabpanel" hidden>
    <h3>Frequently Asked</h3>
    <p>No prior coding experience is needed. Every lesson includes live examples you can edit.</p>
  </div>
</div>`,
        css: `.tabs-card {
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.tab-list {
  display: flex;
  gap: calc(6px * var(--space));
  padding: 0 calc(16px * var(--space));
  border-bottom: var(--border-width) solid var(--border-color);
  overflow-x: auto;
}

.tab-btn {
  padding: calc(12px * var(--space)) calc(14px * var(--space));
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--text-muted);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.tab-btn:hover { color: var(--text); }

.tab-btn.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.tab-panel {
  padding: calc(20px * var(--space));
}

.tab-panel h3 {
  margin: 0 0 8px;
  color: var(--text);
}

.tab-panel p {
  margin: 0;
  color: var(--text-muted);
  line-height: 1.55;
}`,
        js: `const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    const targetId = btn.getAttribute('data-target');

    tabButtons.forEach(function (b) {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });

    tabPanels.forEach(function (panel) {
      panel.hidden = panel.id !== targetId;
    });

    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
  });
});`
      },
      {
        name: 'Pill Tabs',
        note: 'Segmented pill switcher',
        html: `<div class="pill-tabs-wrap">
  <div class="pill-tablist" role="tablist">
    <button class="pill-tab active" role="tab" aria-selected="true" data-target="p-1">Design</button>
    <button class="pill-tab" role="tab" aria-selected="false" data-target="p-2">Code</button>
    <button class="pill-tab" role="tab" aria-selected="false" data-target="p-3">Export</button>
  </div>
  <div class="pill-panel" id="p-1" role="tabpanel">Adjust colors, spacing, and typography tokens visually.</div>
  <div class="pill-panel" id="p-2" role="tabpanel" hidden>Inspect clean HTML, CSS, and vanilla JS snippets.</div>
  <div class="pill-panel" id="p-3" role="tabpanel" hidden>Download or copy a complete ready-to-run HTML page.</div>
</div>`,
        css: `.pill-tabs-wrap {
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.pill-tablist {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  background: var(--surface-2);
  border-radius: calc(var(--radius) * 0.85);
  margin-bottom: calc(16px * var(--space));
}

.pill-tab {
  padding: calc(7px * var(--space)) calc(14px * var(--space));
  border: none;
  border-radius: calc(var(--radius) * 0.65);
  background: transparent;
  color: var(--text-muted);
  font-weight: 600;
  cursor: pointer;
}

.pill-tab.active {
  background: var(--accent);
  color: #ffffff;
}

.pill-panel {
  color: var(--text);
  line-height: 1.55;
}`,
        js: `const tabs = document.querySelectorAll('.pill-tab');
const panels = document.querySelectorAll('.pill-panel');

tabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    const id = tab.getAttribute('data-target');
    tabs.forEach(function (t) {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    panels.forEach(function (p) {
      p.hidden = p.id !== id;
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
  });
});`
      },
      {
        name: 'Vertical Tabs',
        note: 'Sidebar tabs that stack on mobile',
        html: `<div class="v-tabs">
  <div class="v-tablist" role="tablist">
    <button class="v-tab active" role="tab" data-target="v-1">Account</button>
    <button class="v-tab" role="tab" data-target="v-2">Notifications</button>
    <button class="v-tab" role="tab" data-target="v-3">Security</button>
  </div>
  <div class="v-content">
    <div class="v-panel" id="v-1"><h3>Account Settings</h3><p>Update your display name, avatar, and public bio.</p></div>
    <div class="v-panel" id="v-2" hidden><h3>Notifications</h3><p>Choose which email and push alerts you want to receive.</p></div>
    <div class="v-panel" id="v-3" hidden><h3>Security</h3><p>Manage two-factor authentication and active browser sessions.</p></div>
  </div>
</div>`,
        css: `.v-tabs {
  display: grid;
  grid-template-columns: 180px 1fr;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.v-tablist {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: calc(12px * var(--space));
  background: var(--surface-2);
  border-right: var(--border-width) solid var(--border-color);
}

.v-tab {
  text-align: left;
  padding: calc(9px * var(--space)) calc(12px * var(--space));
  border: none;
  border-radius: calc(var(--radius) * 0.65);
  background: transparent;
  color: var(--text-muted);
  font-weight: 600;
  cursor: pointer;
}

.v-tab.active {
  background: var(--surface);
  color: var(--accent);
}

.v-content {
  padding: calc(20px * var(--space));
}

.v-panel h3 { margin: 0 0 6px; color: var(--text); }
.v-panel p { margin: 0; color: var(--text-muted); line-height: 1.5; }

@media (max-width: 600px) {
  .v-tabs { grid-template-columns: 1fr; }
  .v-tablist {
    flex-direction: row;
    overflow-x: auto;
    border-right: none;
    border-bottom: var(--border-width) solid var(--border-color);
  }
}`,
        js: `const vTabs = document.querySelectorAll('.v-tab');
const vPanels = document.querySelectorAll('.v-panel');

vTabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    const id = tab.getAttribute('data-target');
    vTabs.forEach(function (t) { t.classList.remove('active'); });
    vPanels.forEach(function (p) { p.hidden = p.id !== id; });
    tab.classList.add('active');
  });
});`
      }
    ]
  }
);
