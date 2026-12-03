/* ==========================================================================
   WebParts Lab — Component Catalog (Part 4 of 5)
   Includes: Avatar, Badge, Button Group, Carousel, Chips, Close Button,
             Collapse, Dialog, Drawer, List Group
   ========================================================================== */

window.WEBPARTS_COMPONENTS = window.WEBPARTS_COMPONENTS || [];

window.WEBPARTS_COMPONENTS.push(
  /* ------------------------------------------------------------------------
     18. AVATAR
     ------------------------------------------------------------------------ */
  {
    id: 'avatar',
    title: 'Avatar',
    category: 'Layout',
    difficulty: 'Beginner',
    hasJs: false,
    isNew: true,
    tags: ['avatarnew', 'profile', 'user', 'initials', 'presence', 'picture'],
    tagline: 'User profile circles and rounded squares with initials, sizes, and status dots.',
    explanation: {
      what: 'An avatar represents a person or team using initials, an icon, or a photo inside a neat circle or rounded square.',
      when: 'Use in headers, comment threads, chat apps, and team member lists.',
      parts: [
        '<code>.avatar</code>: Fixed square box with <code>border-radius: 50%</code> and centered content.',
        '<code>.av-sm / .av-md / .av-lg</code>: Consistent size scale.',
        '<code>.status-dot</code>: Absolute-positioned online/busy indicator.'
      ],
      tip: 'Always include meaningful alt text on image avatars, or aria-label on initials avatars when they stand alone without a visible name.'
    },
    variants: [
      {
        name: 'Sizes & Shapes',
        note: 'Small, medium, large, and rounded-square avatars',
        html: `<div class="av-showcase">
  <span class="av av-sm">AL</span>
  <span class="av av-md">MK</span>
  <span class="av av-lg">SR</span>
  <span class="av av-lg square">UI</span>
</div>`,
        css: `.av-showcase {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(14px * var(--space));
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.av {
  display: inline-grid;
  place-items: center;
  border-radius: 50%;
  background: var(--accent);
  color: #ffffff;
  font-weight: 700;
}

.av-sm { width: 32px; height: 32px; font-size: 0.75em; }
.av-md { width: 44px; height: 44px; font-size: 0.92em; }
.av-lg { width: 60px; height: 60px; font-size: 1.15em; }
.av.square { border-radius: var(--radius); background: var(--accent-soft); color: var(--accent); }`,
        js: ''
      },
      {
        name: 'Status Presence',
        note: 'Online, away, and busy corner indicators',
        html: `<div class="presence-row">
  <div class="av-wrap"><span class="av">ER</span><span class="dot online" title="Online"></span></div>
  <div class="av-wrap"><span class="av alt">JL</span><span class="dot away" title="Away"></span></div>
  <div class="av-wrap"><span class="av dark">NK</span><span class="dot busy" title="Busy"></span></div>
</div>`,
        css: `.presence-row {
  display: flex;
  gap: calc(18px * var(--space));
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.av-wrap { position: relative; display: inline-block; }

.av {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--accent);
  color: #ffffff;
  font-weight: 700;
  display: grid;
  place-items: center;
}

.av.alt { background: #0284c7; }
.av.dark { background: #334155; }

.dot {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  border: 2px solid var(--surface);
}

.dot.online { background: #22c55e; }
.dot.away { background: #f59e0b; }
.dot.busy { background: #ef4444; }`,
        js: ''
      },
      {
        name: 'Avatar Group',
        note: 'Overlapping team stack with counter',
        html: `<div class="group-box">
  <div class="av-group">
    <span class="av c1">ML</span>
    <span class="av c2">LC</span>
    <span class="av c3">SP</span>
    <span class="av c4">+4</span>
  </div>
  <span class="group-text">Shared with 7 teammates</span>
</div>`,
        css: `.group-box {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: calc(16px * var(--space)) calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.av-group { display: flex; }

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
.c1 { background: var(--accent); }
.c2 { background: #059669; }
.c3 { background: #d97706; }
.c4 { background: var(--surface-2); color: var(--text); }
.group-text { color: var(--text-muted); font-size: 0.9em; }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     19. BADGE
     ------------------------------------------------------------------------ */
  {
    id: 'badge',
    title: 'Badge',
    category: 'Feedback',
    difficulty: 'Beginner',
    hasJs: false,
    tags: ['tag', 'label', 'counter', 'pill', 'status'],
    tagline: 'Compact labels for counts, categories, and status indicators.',
    explanation: {
      what: 'A badge is a small non-clickable label that highlights status, counts (like unread messages), or version tags.',
      when: 'Use next to headings, inside buttons, or inside table cells to call out quick metadata.',
      parts: [
        '<code>.badge</code>: Inline-flex pill with tight padding and bold small font.',
        '<code>.badge-dot</code>: Tiny circle inside a status badge.',
        '<code>.count-badge</code>: Positioned counter on an icon button.'
      ],
      tip: 'Use badges for static labels and counts. If the user can click or remove it, use a Button or Chip instead.'
    },
    variants: [
      {
        name: 'Semantic Pills',
        note: 'Color-coded status badges',
        html: `<div class="badge-row">
  <span class="badge primary">New</span>
  <span class="badge success">Published</span>
  <span class="badge warning">In Review</span>
  <span class="badge danger">Overdue</span>
  <span class="badge neutral">Draft</span>
</div>`,
        css: `.badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: calc(10px * var(--space));
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 0.8em;
  font-weight: 700;
}

.badge.primary { background: var(--accent-soft); color: var(--accent); }
.badge.success { background: #dcfce7; color: #166534; }
.badge.warning { background: #fef3c7; color: #92400e; }
.badge.danger { background: #ffe4e6; color: #9f1239; }
.badge.neutral { background: var(--surface-2); color: var(--text-muted); }`,
        js: ''
      },
      {
        name: 'Button Counter',
        note: 'Unread count badge attached to a button',
        html: `<div class="counter-stage">
  <button type="button" class="inbox-btn">
    <span>Notifications</span>
    <span class="num-pill">12</span>
  </button>

  <button type="button" class="bell-btn" aria-label="4 unread alerts">
    🔔
    <span class="corner-badge">4</span>
  </button>
</div>`,
        css: `.counter-stage {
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

.inbox-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: calc(10px * var(--space)) calc(16px * var(--space));
  border-radius: var(--radius);
  border: var(--border-width) solid var(--border-color);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
}

.num-pill {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--accent);
  color: #ffffff;
  font-size: 0.78em;
}

.bell-btn {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: var(--radius);
  border: var(--border-width) solid var(--border-color);
  background: var(--surface);
  font-size: 1.2em;
  cursor: pointer;
}

.corner-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  background: #e11d48;
  color: #ffffff;
  font-size: 0.65em;
  font-weight: 700;
  display: grid;
  place-items: center;
}`,
        js: ''
      },
      {
        name: 'Outlined & Dot',
        note: 'Subtle bordered badges with status dots',
        html: `<div class="dot-badges">
  <span class="d-badge ok"><i></i> Operational</span>
  <span class="d-badge warn"><i></i> Degraded</span>
  <span class="d-badge accent"><i></i> Beta v2</span>
</div>`,
        css: `.dot-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
}

.d-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px;
  border-radius: calc(var(--radius) * 0.75);
  border: var(--border-width) solid var(--border-color);
  color: var(--text);
  font-size: 0.85em;
  font-weight: 600;
}

.d-badge i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}

.d-badge.ok i { background: #22c55e; }
.d-badge.warn i { background: #f59e0b; }
.d-badge.accent i { background: var(--accent); }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     20. BUTTON GROUP
     ------------------------------------------------------------------------ */
  {
    id: 'button-group',
    title: 'Button Group',
    category: 'Interactive',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['toolbar', 'segmented', 'group', 'alignment', 'buttons'],
    tagline: 'Connected row or stack of related buttons sharing crisp borders.',
    explanation: {
      what: 'A button group joins related buttons side by side—such as view switchers (List / Grid), text formatting tools, or Day/Week/Month selectors.',
      when: 'Use when 2–5 closely related actions belong together as one compact control.',
      parts: [
        '<code>role="group"</code>: Groups buttons semantically for assistive tools.',
        '<code>margin-left: -1px</code>: Prevents double-thick borders between adjacent buttons.',
        '<code>:first-child / :last-child</code>: Rounds only the outer left and right corners.'
      ],
      tip: 'Use aria-pressed="true/false" on toggle button groups so screen readers announce which option is currently active.'
    },
    variants: [
      {
        name: 'Segmented Group',
        note: 'Interactive view switcher',
        html: `<div class="bg-stage">
  <div class="btn-group" role="group" aria-label="Timeframe">
    <button type="button" class="grp-btn active" aria-pressed="true">Day</button>
    <button type="button" class="grp-btn" aria-pressed="false">Week</button>
    <button type="button" class="grp-btn" aria-pressed="false">Month</button>
    <button type="button" class="grp-btn" aria-pressed="false">Year</button>
  </div>
  <p class="grp-status" id="grpStatus">Selected view: Day</p>
</div>`,
        css: `.bg-stage {
  padding: calc(24px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.btn-group {
  display: inline-flex;
  flex-wrap: wrap;
}

.grp-btn {
  padding: calc(9px * var(--space)) calc(16px * var(--space));
  border: var(--border-width) solid var(--border-color);
  background: var(--surface);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
  margin-left: calc(var(--border-width) * -1);
}

.grp-btn:first-child {
  margin-left: 0;
  border-top-left-radius: var(--radius);
  border-bottom-left-radius: var(--radius);
}

.grp-btn:last-child {
  border-top-right-radius: var(--radius);
  border-bottom-right-radius: var(--radius);
}

.grp-btn:hover { background: var(--surface-2); }

.grp-btn.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
  z-index: 1;
}

.grp-status {
  margin: 14px 0 0;
  color: var(--text-muted);
  font-size: 0.9em;
}`,
        js: `const buttons = document.querySelectorAll('.grp-btn');
const status = document.getElementById('grpStatus');

buttons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    buttons.forEach(function (b) {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    status.textContent = 'Selected view: ' + btn.textContent.trim();
  });
});`
      },
      {
        name: 'Editor Toolbar',
        note: 'Multi-select formatting bar',
        html: `<div class="toolbar-wrap">
  <div class="btn-group" role="group" aria-label="Text formatting">
    <button type="button" class="tool-btn" aria-pressed="false"><strong>B</strong></button>
    <button type="button" class="tool-btn" aria-pressed="false"><em>I</em></button>
    <button type="button" class="tool-btn" aria-pressed="false"><u>U</u></button>
  </div>
</div>`,
        css: `.toolbar-wrap {
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
}

.btn-group { display: inline-flex; }

.tool-btn {
  width: 42px;
  height: 38px;
  border: var(--border-width) solid var(--border-color);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  margin-left: calc(var(--border-width) * -1);
}

.tool-btn:first-child { margin-left: 0; border-radius: var(--radius) 0 0 var(--radius); }
.tool-btn:last-child { border-radius: 0 var(--radius) var(--radius) 0; }
.tool-btn[aria-pressed='true'] {
  background: var(--accent-soft);
  color: var(--accent);
  border-color: var(--accent);
  z-index: 1;
}`,
        js: `document.querySelectorAll('.tool-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const active = btn.getAttribute('aria-pressed') === 'true';
    btn.setAttribute('aria-pressed', String(!active));
  });
});`
      },
      {
        name: 'Vertical Stack',
        note: 'Stacked sidebar action group',
        html: `<div class="v-group" role="group" aria-label="Document actions">
  <button type="button">Edit Draft</button>
  <button type="button">Duplicate Copy</button>
  <button type="button">Download PDF</button>
</div>`,
        css: `.v-group {
  display: inline-flex;
  flex-direction: column;
  min-width: 190px;
  box-shadow: var(--shadow);
  border-radius: var(--radius);
}

.v-group button {
  padding: calc(10px * var(--space)) calc(16px * var(--space));
  border: var(--border-width) solid var(--border-color);
  background: var(--surface);
  color: var(--text);
  text-align: left;
  font-weight: 500;
  cursor: pointer;
  margin-top: calc(var(--border-width) * -1);
}

.v-group button:first-child { margin-top: 0; border-radius: var(--radius) var(--radius) 0 0; }
.v-group button:last-child { border-radius: 0 0 var(--radius) var(--radius); }
.v-group button:hover { background: var(--surface-2); color: var(--accent); }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     21. CAROUSEL
     ------------------------------------------------------------------------ */
  {
    id: 'carousel',
    title: 'Carousel',
    category: 'Interactive',
    difficulty: 'Intermediate',
    hasJs: true,
    isNew: true,
    tags: ['carouselnew', 'slider', 'slideshow', 'gallery', 'slides'],
    tagline: 'Interactive slide viewer with Next/Prev arrows and dot indicators.',
    explanation: {
      what: 'A carousel cycles through a set of slides—such as featured tips, product screenshots, or testimonials—one frame at a time.',
      when: 'Use for image galleries or step-by-step highlights where visitors want to browse slides without scrolling down.',
      parts: [
        '<code>.carousel-track</code>: Flex row shifted horizontally with <code>transform: translateX(...)</code>.',
        '<code>.carousel-btn</code>: Previous and Next arrow controls.',
        '<code>.carousel-dots</code>: Clickable dot buttons showing which slide is active.'
      ],
      tip: 'Always give users clear Previous/Next buttons and pause auto-advance on hover so nobody loses their place while reading.'
    },
    variants: [
      {
        name: 'Interactive Slides',
        note: 'Click arrows or dots to switch slides',
        html: `<div class="carousel" role="region" aria-label="Featured highlights">
  <div class="carousel-viewport">
    <div class="carousel-track" id="cTrack">
      <div class="slide s1">
        <span>Slide 1 of 3</span>
        <h3>Build Responsive Grids</h3>
        <p>Test how your layout adapts across desktop, tablet, and phone widths.</p>
      </div>
      <div class="slide s2">
        <span>Slide 2 of 3</span>
        <h3>Customize Design Tokens</h3>
        <p>Update accent colors, corner radius, and shadows with CSS variables.</p>
      </div>
      <div class="slide s3">
        <span>Slide 3 of 3</span>
        <h3>Copy Clean Code</h3>
        <p>Grab standalone HTML, CSS, and vanilla JS ready for any project.</p>
      </div>
    </div>
  </div>

  <button type="button" class="c-arrow prev" id="cPrev" aria-label="Previous slide">‹</button>
  <button type="button" class="c-arrow next" id="cNext" aria-label="Next slide">›</button>

  <div class="c-dots" id="cDots">
    <button type="button" class="dot active" data-index="0" aria-label="Go to slide 1"></button>
    <button type="button" class="dot" data-index="1" aria-label="Go to slide 2"></button>
    <button type="button" class="dot" data-index="2" aria-label="Go to slide 3"></button>
  </div>
</div>`,
        css: `.carousel {
  position: relative;
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  border: var(--border-width) solid var(--border-color);
}

.carousel-viewport {
  overflow: hidden;
}

.carousel-track {
  display: flex;
  transition: transform 0.35s ease;
}

.slide {
  min-width: 100%;
  padding: calc(36px * var(--space)) calc(48px * var(--space));
  color: #ffffff;
  text-align: center;
}

.s1 { background: linear-gradient(135deg, var(--accent), #7c3aed); }
.s2 { background: linear-gradient(135deg, #0284c7, #0d9488); }
.s3 { background: linear-gradient(135deg, #1e293b, #475569); }

.slide span { font-size: 0.78em; opacity: 0.85; font-weight: 600; }
.slide h3 { margin: 8px 0; font-size: 1.45em; }
.slide p { margin: 0 auto; max-width: 44ch; opacity: 0.9; }

.c-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(15, 23, 42, 0.45);
  color: #ffffff;
  font-size: 1.4em;
  cursor: pointer;
}

.c-arrow.prev { left: 10px; }
.c-arrow.next { right: 10px; }

.c-dots {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}

.c-dots .dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.45);
  cursor: pointer;
}

.c-dots .dot.active {
  background: #ffffff;
  transform: scale(1.2);
}`,
        js: `const track = document.getElementById('cTrack');
const dots = document.querySelectorAll('#cDots .dot');
let index = 0;

function goToSlide(next) {
  index = (next + 3) % 3;
  track.style.transform = 'translateX(-' + (index * 100) + '%)';
  dots.forEach(function (d, i) {
    d.classList.toggle('active', i === index);
  });
}

document.getElementById('cPrev').addEventListener('click', function () { goToSlide(index - 1); });
document.getElementById('cNext').addEventListener('click', function () { goToSlide(index + 1); });
dots.forEach(function (dot) {
  dot.addEventListener('click', function () { goToSlide(Number(dot.dataset.index)); });
});`
      },
      {
        name: 'Snap Scroll Gallery',
        note: 'Pure CSS horizontal scroll-snap cards',
        html: `<div class="snap-row" aria-label="Scrollable cards">
  <div class="snap-card"><strong>01</strong><h4>HTML Semantics</h4><p>Clean structure first.</p></div>
  <div class="snap-card"><strong>02</strong><h4>CSS Grid</h4><p>Two-dimensional layouts.</p></div>
  <div class="snap-card"><strong>03</strong><h4>Flexbox</h4><p>Easy row alignment.</p></div>
  <div class="snap-card"><strong>04</strong><h4>Vanilla JS</h4><p>Lightweight interactivity.</p></div>
</div>`,
        css: `.snap-row {
  display: flex;
  gap: calc(14px * var(--space));
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: 10px;
}

.snap-card {
  min-width: 220px;
  scroll-snap-align: start;
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.snap-card strong { color: var(--accent); font-size: 0.85em; }
.snap-card h4 { margin: 6px 0 4px; color: var(--text); }
.snap-card p { margin: 0; color: var(--text-muted); font-size: 0.9em; }`,
        js: ''
      },
      {
        name: 'Caption Cards',
        note: 'Compact step-by-step slide switcher',
        html: `<div class="mini-slider">
  <div class="mini-body" id="miniBody">Step 1: Pick a component from the catalog.</div>
  <div class="mini-controls">
    <button type="button" id="mPrev">← Back</button>
    <span id="mCounter">1 / 3</span>
    <button type="button" id="mNext">Next →</button>
  </div>
</div>`,
        css: `.mini-slider {
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.mini-body {
  font-size: 1.05em;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 16px;
}

.mini-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--text-muted);
}

.mini-controls button {
  padding: 7px 14px;
  border-radius: calc(var(--radius) * 0.75);
  border: var(--border-width) solid var(--border-color);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
}`,
        js: `const slides = [
  'Step 1: Pick a component from the catalog.',
  'Step 2: Preview on Desktop, Tablet, and Mobile.',
  'Step 3: Copy the HTML, CSS, and JS code.'
];
let cur = 0;
const bodyEl = document.getElementById('miniBody');
const countEl = document.getElementById('mCounter');

function render() {
  bodyEl.textContent = slides[cur];
  countEl.textContent = (cur + 1) + ' / ' + slides.length;
}
document.getElementById('mPrev').addEventListener('click', function () {
  cur = (cur - 1 + slides.length) % slides.length; render();
});
document.getElementById('mNext').addEventListener('click', function () {
  cur = (cur + 1) % slides.length; render();
});`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     22. CHIPS
     ------------------------------------------------------------------------ */
  {
    id: 'chips',
    title: 'Chips',
    category: 'Interactive',
    difficulty: 'Beginner',
    hasJs: true,
    isNew: true,
    tags: ['chipsnew', 'tags', 'filter', 'removable', 'pills'],
    tagline: 'Interactive filter pills and removable tag chips for selections.',
    explanation: {
      what: 'Chips are compact, interactive pills used to filter content, pick multi-select options, or display removable tags.',
      when: 'Use for search filters, skill tags, or email recipient lists where users click or remove items.',
      parts: [
        '<code>.chip</code>: Clickable <code>&lt;button&gt;</code> with <code>aria-pressed</code>.',
        '<code>.chip-remove</code>: Small <code>✕</code> button inside removable chips.'
      ],
      tip: 'Unlike static Badges, interactive Chips should use real <button> elements so keyboard users can Tab to them and toggle or remove them.'
    },
    variants: [
      {
        name: 'Filter Chips',
        note: 'Click to toggle multiple selections',
        html: `<div class="chips-card">
  <div class="chips-row" id="filterChips">
    <button type="button" class="chip active" aria-pressed="true">HTML</button>
    <button type="button" class="chip active" aria-pressed="true">CSS</button>
    <button type="button" class="chip" aria-pressed="false">JavaScript</button>
    <button type="button" class="chip" aria-pressed="false">Accessibility</button>
    <button type="button" class="chip" aria-pressed="false">Responsive</button>
  </div>
  <p class="chips-out" id="chipsOut">Selected: HTML, CSS</p>
</div>`,
        css: `.chips-card {
  padding: calc(22px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.chips-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  padding: 6px 14px;
  border-radius: 999px;
  border: var(--border-width) solid var(--border-color);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.14s ease;
}

.chip.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}

.chips-out {
  margin: 14px 0 0;
  color: var(--text-muted);
  font-size: 0.9em;
}`,
        js: `const chips = document.querySelectorAll('#filterChips .chip');
const out = document.getElementById('chipsOut');

function updateOut() {
  const active = Array.from(chips)
    .filter(function (c) { return c.classList.contains('active'); })
    .map(function (c) { return c.textContent.trim(); });
  out.textContent = active.length ? 'Selected: ' + active.join(', ') : 'No topics selected';
}

chips.forEach(function (chip) {
  chip.addEventListener('click', function () {
    const isActive = chip.classList.toggle('active');
    chip.setAttribute('aria-pressed', String(isActive));
    updateOut();
  });
});`
      },
      {
        name: 'Removable Tag Input',
        note: 'Type a tag and press Enter, or click ✕',
        html: `<div class="tag-input-box">
  <div class="tags-list" id="tagsList">
    <span class="rem-chip">Frontend <button type="button" aria-label="Remove Frontend">✕</button></span>
    <span class="rem-chip">UI Kit <button type="button" aria-label="Remove UI Kit">✕</button></span>
  </div>
  <input type="text" id="newTagInput" placeholder="Add a tag and press Enter..." />
</div>`,
        css: `.tag-input-box {
  padding: calc(16px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.rem-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.86em;
  font-weight: 600;
}

.rem-chip button {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 0 2px;
  font-weight: 700;
}

.tag-input-box input {
  width: 100%;
  padding: 9px 12px;
  border: var(--border-width) solid var(--border-color);
  border-radius: calc(var(--radius) * 0.7);
  background: var(--bg);
  color: var(--text);
  font: inherit;
}`,
        js: `const list = document.getElementById('tagsList');
const input = document.getElementById('newTagInput');

list.addEventListener('click', function (e) {
  if (e.target.tagName === 'BUTTON') {
    e.target.closest('.rem-chip').remove();
  }
});

input.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && input.value.trim()) {
    e.preventDefault();
    const label = input.value.trim();
    const span = document.createElement('span');
    span.className = 'rem-chip';
    span.textContent = label + ' ';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Remove ' + label);
    btn.textContent = '✕';
    span.appendChild(btn);
    list.appendChild(span);
    input.value = '';
  }
});`
      },
      {
        name: 'Contact Chips',
        note: 'Avatar + name recipient pills',
        html: `<div class="contact-chips">
  <span class="c-chip"><span class="mini-av">ML</span> Maya Lin</span>
  <span class="c-chip"><span class="mini-av">LC</span> Leo Carter</span>
  <span class="c-chip"><span class="mini-av">NK</span> Noah Kim</span>
</div>`,
        css: `.contact-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
}

.c-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 12px 4px 4px;
  border-radius: 999px;
  background: var(--surface-2);
  border: var(--border-width) solid var(--border-color);
  color: var(--text);
  font-weight: 500;
  font-size: 0.9em;
}

.mini-av {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--accent);
  color: #ffffff;
  font-size: 0.72em;
  font-weight: 700;
  display: grid;
  place-items: center;
}`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     23. CLOSE BUTTON
     ------------------------------------------------------------------------ */
  {
    id: 'close-button',
    title: 'Close Button',
    category: 'Interactive',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['dismiss', 'x', 'cancel', 'icon', 'accessible'],
    tagline: 'Accessible dismiss (✕) button for alerts, modals, drawers, and tags.',
    explanation: {
      what: 'A close button provides a clear, recognizable way to dismiss a banner, modal, or floating card.',
      when: 'Include on every popup, drawer, toast, or dismissible notice.',
      parts: [
        '<code>aria-label="Close"</code>: Essential because a visual ✕ symbol alone is unclear to screen readers.',
        '<code>min-width / min-height: 36px</code>: Comfortable tap target on mobile touchscreens.'
      ],
      tip: 'Always pair an icon-only close button with aria-label="Close" (or "Dismiss notice") and a visible :focus-visible ring.'
    },
    variants: [
      {
        name: 'Standard & Dark Variants',
        note: 'Default, soft, circular, and dark-surface close buttons',
        html: `<div class="close-grid">
  <div class="cb-box">
    <span>Default</span>
    <button type="button" class="close-btn" aria-label="Close">✕</button>
  </div>
  <div class="cb-box">
    <span>Circle Soft</span>
    <button type="button" class="close-btn circle" aria-label="Close">✕</button>
  </div>
  <div class="cb-box dark">
    <span>On Dark</span>
    <button type="button" class="close-btn on-dark" aria-label="Close">✕</button>
  </div>
  <div class="cb-box">
    <span>Disabled</span>
    <button type="button" class="close-btn" aria-label="Close" disabled>✕</button>
  </div>
</div>`,
        css: `.close-grid {
  display: flex;
  flex-wrap: wrap;
  gap: calc(14px * var(--space));
}

.cb-box {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: calc(12px * var(--space)) calc(16px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  color: var(--text);
}

.cb-box.dark {
  background: #0f172a;
  color: #f8fafc;
  border-color: #1e293b;
}

.close-btn {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: calc(var(--radius) * 0.65);
  background: transparent;
  color: inherit;
  font-size: 1.05em;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background 0.15s ease;
}

.close-btn:hover:not(:disabled) { background: var(--surface-2); }
.close-btn.circle { border-radius: 50%; background: var(--surface-2); }
.close-btn.on-dark:hover { background: rgba(255, 255, 255, 0.14); }
.close-btn:disabled { opacity: 0.35; cursor: not-allowed; }`,
        js: ''
      },
      {
        name: 'Dismissible Card',
        note: 'Click ✕ to hide card, or restore it',
        html: `<div class="dismiss-card" id="dCard">
  <div>
    <strong>Welcome to WebParts Lab</strong>
    <p>Click the close button on the right to dismiss this card.</p>
  </div>
  <button type="button" class="x-btn" id="xHideBtn" aria-label="Dismiss welcome card">✕</button>
</div>
<button type="button" class="restore-btn" id="xRestoreBtn" hidden>Show Card Again</button>`,
        css: `.dismiss-card {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding: calc(18px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.dismiss-card[hidden],
.restore-btn[hidden] { display: none; }

.dismiss-card strong { color: var(--text); }
.dismiss-card p { margin: 4px 0 0; color: var(--text-muted); font-size: 0.9em; }

.x-btn {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: none;
  background: var(--surface-2);
  color: var(--text);
  cursor: pointer;
  flex-shrink: 0;
}

.restore-btn {
  padding: 9px 16px;
  border-radius: var(--radius);
  border: none;
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}`,
        js: `const card = document.getElementById('dCard');
const restore = document.getElementById('xRestoreBtn');

document.getElementById('xHideBtn').addEventListener('click', function () {
  card.hidden = true;
  restore.hidden = false;
});

restore.addEventListener('click', function () {
  card.hidden = false;
  restore.hidden = true;
});`
      },
      {
        name: 'Labeled Close',
        note: 'Icon + text button for extra clarity',
        html: `<button type="button" class="labeled-close" aria-label="Close panel">
  <span>✕</span>
  <span>Close</span>
</button>`,
        css: `.labeled-close {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: calc(9px * var(--space)) calc(14px * var(--space));
  border-radius: var(--radius);
  border: var(--border-width) solid var(--border-color);
  background: var(--surface);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
}

.labeled-close:hover { background: var(--surface-2); }`,
        js: ''
      }
    ]
  },

  /* ------------------------------------------------------------------------
     24. COLLAPSE
     ------------------------------------------------------------------------ */
  {
    id: 'collapse',
    title: 'Collapse',
    category: 'Interactive',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['expand', 'toggle', 'show more', 'read more', 'panel'],
    tagline: 'Show or hide extra details on demand with a button or link.',
    explanation: {
      what: 'A collapse component toggles visibility of a single content block (like "Show advanced options" or "Read more") without cluttering the screen.',
      when: 'Use when a secondary section—like filter options, code output, or long bio text—should stay tucked away until requested.',
      parts: [
        '<code>aria-expanded</code> &amp; <code>aria-controls</code>: Links the toggle button to the panel ID.',
        '<code>.collapse-panel</code>: Hidden or smoothly revealed container.'
      ],
      tip: 'Use Collapse for a single independent section, and an Accordion when you have a stack of related Q&A rows.'
    },
    variants: [
      {
        name: 'Toggle Panel',
        note: 'Click button to expand or collapse details',
        html: `<div class="collapse-demo">
  <button type="button" class="col-btn" id="colBtn" aria-expanded="false" aria-controls="colPanel">
    Show Advanced Options ▾
  </button>
  <div class="col-panel" id="colPanel" hidden>
    <p><strong>Advanced Settings:</strong> Enable automatic backups, custom webhooks, and dark-mode sync.</p>
  </div>
</div>`,
        css: `.collapse-demo {
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.col-btn {
  padding: calc(10px * var(--space)) calc(16px * var(--space));
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.col-panel {
  margin-top: calc(14px * var(--space));
  padding: calc(16px * var(--space));
  border-radius: calc(var(--radius) * 0.8);
  background: var(--surface-2);
  border: var(--border-width) solid var(--border-color);
  color: var(--text);
}

.col-panel p { margin: 0; line-height: 1.5; }`,
        js: `const btn = document.getElementById('colBtn');
const panel = document.getElementById('colPanel');

btn.addEventListener('click', function () {
  const isOpen = panel.hidden;
  panel.hidden = !isOpen;
  btn.setAttribute('aria-expanded', String(isOpen));
  btn.textContent = isOpen ? 'Hide Advanced Options ▴' : 'Show Advanced Options ▾';
});`
      },
      {
        name: 'Read More Clamp',
        note: 'Expand truncated article summary',
        html: `<article class="readmore-card">
  <h3>Why Semantic HTML Matters</h3>
  <p class="summary">
    Writing semantic elements like header, nav, main, and footer gives browsers and assistive
    technologies a clear map of your page.
    <span id="moreText" hidden>
      It also improves search engine understanding, keeps your CSS cleaner, and reduces the number
      of extra ARIA attributes you need to write manually.
    </span>
  </p>
  <button type="button" class="more-link" id="moreBtn">Read more</button>
</article>`,
        css: `.readmore-card {
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.readmore-card h3 { margin: 0 0 8px; color: var(--text); }
.summary { margin: 0 0 10px; color: var(--text-muted); line-height: 1.6; }

.more-link {
  border: none;
  background: none;
  padding: 0;
  color: var(--accent);
  font-weight: 700;
  cursor: pointer;
}`,
        js: `const moreBtn = document.getElementById('moreBtn');
const moreText = document.getElementById('moreText');

moreBtn.addEventListener('click', function () {
  const show = moreText.hidden;
  moreText.hidden = !show;
  moreBtn.textContent = show ? 'Show less' : 'Read more';
});`
      },
      {
        name: 'Dual Target Toggle',
        note: 'One button toggling two side-by-side boxes',
        html: `<div class="dual-wrap">
  <button type="button" class="dual-btn" id="dualBtn">Toggle Both Panels</button>
  <div class="dual-grid">
    <div class="dual-box">Panel A: Design Specs</div>
    <div class="dual-box">Panel B: Export Notes</div>
  </div>
</div>`,
        css: `.dual-wrap {
  padding: calc(20px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
}

.dual-btn {
  padding: 9px 16px;
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.dual-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
  margin-top: 14px;
}

.dual-box {
  padding: 16px;
  border-radius: calc(var(--radius) * 0.75);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 500;
}

.dual-box[hidden] { display: none; }`,
        js: `document.getElementById('dualBtn').addEventListener('click', function () {
  document.querySelectorAll('.dual-box').forEach(function (box) {
    box.hidden = !box.hidden;
  });
});`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     25. DIALOG
     ------------------------------------------------------------------------ */
  {
    id: 'dialog',
    title: 'Dialog',
    category: 'Feedback',
    difficulty: 'Intermediate',
    hasJs: true,
    isNew: true,
    tags: ['dialognew', 'modal', 'native', 'confirm', 'alert'],
    tagline: 'Native HTML <dialog> window with built-in backdrop and Escape key handling.',
    explanation: {
      what: 'The native HTML <dialog> element creates accessible modal dialogs with built-in Escape key support and ::backdrop styling.',
      when: 'Use for confirmations, quick forms, or alerts where you want clean browser-native modal behavior with minimal JS.',
      parts: [
        '<code>&lt;dialog&gt;</code>: Native modal element.',
        '<code>dialog.showModal()</code> &amp; <code>dialog.close()</code>: Built-in JavaScript methods.',
        '<code>dialog::backdrop</code>: CSS pseudo-element for the dimmed overlay.'
      ],
      tip: 'Using showModal() automatically traps focus inside the dialog and lets users close it with the Escape key for free!'
    },
    variants: [
      {
        name: 'Native <dialog>',
        note: 'Uses browser-native showModal() & ::backdrop',
        html: `<div class="dlg-stage">
  <button type="button" class="dlg-open" id="openNativeDlg">Open Native Dialog</button>
  <p class="dlg-out" id="nativeDlgOut">Waiting for response...</p>
</div>

<dialog class="native-dlg" id="nativeDlg">
  <form method="dialog">
    <div class="dlg-head">
      <h3>Delete project?</h3>
      <button type="submit" value="cancel" class="dlg-x" aria-label="Close">✕</button>
    </div>
    <p>This action removes the starter project from your workspace.</p>
    <div class="dlg-foot">
      <button type="submit" value="cancel" class="btn-sec">Keep Project</button>
      <button type="submit" value="delete" class="btn-del">Delete</button>
    </div>
  </form>
</dialog>`,
        css: `.dlg-stage {
  padding: calc(28px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  text-align: center;
  box-shadow: var(--shadow);
}

.dlg-open {
  padding: calc(10px * var(--space)) calc(18px * var(--space));
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.dlg-out { margin: 12px 0 0; color: var(--text-muted); font-size: 0.9em; }

.native-dlg {
  width: min(92vw, 400px);
  padding: calc(22px * var(--space));
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 22px 48px rgba(15, 23, 42, 0.25);
}

.native-dlg::backdrop {
  background: rgba(15, 23, 42, 0.55);
}

.dlg-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.dlg-head h3 { margin: 0; }

.dlg-x {
  border: none;
  background: var(--surface-2);
  color: var(--text);
  width: 30px;
  height: 30px;
  border-radius: 8px;
  cursor: pointer;
}

.native-dlg p { margin: 0 0 18px; color: var(--text-muted); line-height: 1.5; }

.dlg-foot { display: flex; justify-content: flex-end; gap: 10px; }

.btn-sec,
.btn-del {
  padding: 9px 15px;
  border-radius: calc(var(--radius) * 0.75);
  font-weight: 600;
  cursor: pointer;
}

.btn-sec {
  background: var(--surface-2);
  border: var(--border-width) solid var(--border-color);
  color: var(--text);
}

.btn-del { background: #e11d48; border: none; color: #ffffff; }`,
        js: `const dlg = document.getElementById('nativeDlg');
const out = document.getElementById('nativeDlgOut');

document.getElementById('openNativeDlg').addEventListener('click', function () {
  dlg.showModal();
});

dlg.addEventListener('close', function () {
  out.textContent = 'Dialog closed with result: "' + (dlg.returnValue || 'esc') + '"';
});`
      },
      {
        name: 'Quick Form Dialog',
        note: 'Collect a project name inside a dialog',
        html: `<div class="dlg-stage">
  <button type="button" class="dlg-open" id="openFormDlg">Create New Folder</button>
  <p class="dlg-out" id="formDlgOut"></p>
</div>

<dialog class="native-dlg" id="formDlg">
  <form method="dialog" class="dlg-form">
    <h3>New Folder</h3>
    <label for="folderName">Folder name</label>
    <input id="folderName" type="text" value="Portfolio Assets" required />
    <div class="dlg-foot">
      <button type="submit" value="cancel" class="btn-sec">Cancel</button>
      <button type="submit" value="create" class="btn-pri">Create</button>
    </div>
  </form>
</dialog>`,
        css: `.dlg-stage {
  padding: calc(28px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  text-align: center;
}

.dlg-open {
  padding: 10px 18px;
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.dlg-out { margin: 12px 0 0; color: var(--accent); font-weight: 600; }

.native-dlg {
  width: min(92vw, 380px);
  padding: calc(22px * var(--space));
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
}

.native-dlg::backdrop { background: rgba(15, 23, 42, 0.55); }
.dlg-form { display: flex; flex-direction: column; gap: 10px; }
.dlg-form h3 { margin: 0; }
.dlg-form label { font-size: 0.86em; font-weight: 600; }
.dlg-form input {
  padding: 9px 12px;
  border: var(--border-width) solid var(--border-color);
  border-radius: calc(var(--radius) * 0.7);
  background: var(--bg);
  color: var(--text);
}

.dlg-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 6px; }
.btn-sec { padding: 8px 14px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--surface-2); color: var(--text); cursor: pointer; }
.btn-pri { padding: 8px 14px; border-radius: 8px; border: none; background: var(--accent); color: #ffffff; font-weight: 600; cursor: pointer; }`,
        js: `const fDlg = document.getElementById('formDlg');
const fOut = document.getElementById('formDlgOut');
document.getElementById('openFormDlg').addEventListener('click', function () { fDlg.showModal(); });
fDlg.addEventListener('close', function () {
  if (fDlg.returnValue === 'create') {
    fOut.textContent = 'Created folder: ' + document.getElementById('folderName').value;
  }
});`
      },
      {
        name: 'Info Notice Dialog',
        note: 'Simple announcement dialog',
        html: `<div class="dlg-stage">
  <button type="button" class="dlg-open" id="openInfoDlg">View Shortcuts</button>
</div>
<dialog class="native-dlg" id="infoDlg">
  <h3>Keyboard Shortcuts</h3>
  <p>Press <strong>/</strong> to focus search, and <strong>Esc</strong> to close panels.</p>
  <button type="button" class="btn-pri" id="closeInfoDlg">Got it</button>
</dialog>`,
        css: `.dlg-stage { padding: 26px; background: var(--surface); border: var(--border-width) solid var(--border-color); border-radius: var(--radius); text-align: center; }
.dlg-open, .btn-pri { padding: 10px 18px; border: none; border-radius: var(--radius); background: var(--accent); color: #ffffff; font-weight: 600; cursor: pointer; }
.native-dlg { width: min(92vw, 360px); padding: 22px; border: var(--border-width) solid var(--border-color); border-radius: var(--radius); background: var(--surface); color: var(--text); }
.native-dlg::backdrop { background: rgba(15, 23, 42, 0.5); }
.native-dlg h3 { margin: 0 0 8px; }
.native-dlg p { margin: 0 0 16px; color: var(--text-muted); }`,
        js: `const iDlg = document.getElementById('infoDlg');
document.getElementById('openInfoDlg').addEventListener('click', function () { iDlg.showModal(); });
document.getElementById('closeInfoDlg').addEventListener('click', function () { iDlg.close(); });`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     26. DRAWER
     ------------------------------------------------------------------------ */
  {
    id: 'drawer',
    title: 'Drawer',
    category: 'Navigation',
    difficulty: 'Intermediate',
    hasJs: true,
    isNew: true,
    tags: ['drawernew', 'sidebar', 'off-canvas', 'sheet', 'slide'],
    tagline: 'Slide-in edge panel from the left, right, or bottom of the screen.',
    explanation: {
      what: 'A drawer (or off-canvas panel) slides in from an edge of the viewport to hold navigation links, filters, or shopping carts.',
      when: 'Use on mobile navigation menus, filter panels, or shopping carts without forcing a full page reload.',
      parts: [
        '<code>.drawer-backdrop</code>: Full-screen overlay with flex alignment.',
        '<code>.drawer-panel</code>: Edge-pinned panel (left, right, or bottom).',
        '<code>Escape</code> key &amp; backdrop click: Easy dismissal.'
      ],
      tip: 'Use a left drawer for primary app navigation, a right drawer for details/carts, and a bottom sheet on mobile screens.'
    },
    variants: [
      {
        name: 'Left Nav Drawer',
        note: 'Classic mobile sidebar navigation drawer',
        html: `<div class="dr-stage">
  <button type="button" class="dr-btn" id="openLeftDr">☰ Open Left Drawer</button>
</div>

<div class="dr-backdrop" id="leftDr" hidden>
  <nav class="dr-panel left" aria-label="Drawer menu">
    <div class="dr-head">
      <strong>BrightSite</strong>
      <button type="button" class="dr-close" id="closeLeftDr" aria-label="Close">✕</button>
    </div>
    <a href="#" class="dr-link active">Dashboard</a>
    <a href="#" class="dr-link">Components</a>
    <a href="#" class="dr-link">Saved Items</a>
    <a href="#" class="dr-link">Settings</a>
  </nav>
</div>`,
        css: `.dr-stage {
  padding: calc(28px * var(--space));
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  text-align: center;
  box-shadow: var(--shadow);
}

.dr-btn {
  padding: calc(10px * var(--space)) calc(18px * var(--space));
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.dr-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.5);
  display: flex;
}

.dr-backdrop[hidden] { display: none; }

.dr-panel.left {
  width: 260px;
  height: 100%;
  background: var(--surface);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-shadow: 10px 0 30px rgba(15, 23, 42, 0.2);
}

.dr-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  margin-bottom: 6px;
  border-bottom: var(--border-width) solid var(--border-color);
  color: var(--text);
}

.dr-close {
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 8px;
  background: var(--surface-2);
  color: var(--text);
  cursor: pointer;
}

.dr-link {
  padding: 10px 12px;
  border-radius: calc(var(--radius) * 0.7);
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 500;
}

.dr-link.active,
.dr-link:hover {
  background: var(--accent-soft);
  color: var(--accent);
}`,
        js: `const leftDr = document.getElementById('leftDr');
document.getElementById('openLeftDr').addEventListener('click', function () { leftDr.hidden = false; });
document.getElementById('closeLeftDr').addEventListener('click', function () { leftDr.hidden = true; });
leftDr.addEventListener('click', function (e) { if (e.target === leftDr) leftDr.hidden = true; });`
      },
      {
        name: 'Right Filter Drawer',
        note: 'Right-hand slide-over filters',
        html: `<div class="dr-stage">
  <button type="button" class="dr-btn" id="openRightDr">Filter Options ⚙</button>
</div>
<div class="dr-backdrop right" id="rightDr" hidden>
  <aside class="dr-panel right">
    <div class="dr-head">
      <strong>Filters</strong>
      <button type="button" class="dr-close" id="closeRightDr">✕</button>
    </div>
    <label class="chk"><input type="checkbox" checked /> Free templates</label>
    <label class="chk"><input type="checkbox" checked /> Responsive ready</label>
    <label class="chk"><input type="checkbox" /> Dark mode</label>
    <button type="button" class="dr-btn full" id="applyRightDr">Apply Filters</button>
  </aside>
</div>`,
        css: `.dr-stage { padding: 28px; background: var(--surface); border: var(--border-width) solid var(--border-color); border-radius: var(--radius); text-align: center; }
.dr-btn { padding: 10px 18px; border: none; border-radius: var(--radius); background: var(--accent); color: #ffffff; font-weight: 600; cursor: pointer; }
.dr-btn.full { width: 100%; margin-top: auto; }
.dr-backdrop.right { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.5); display: flex; justify-content: flex-end; }
.dr-backdrop[hidden] { display: none; }
.dr-panel.right { width: 270px; height: 100%; background: var(--surface); padding: 18px; display: flex; flex-direction: column; gap: 12px; color: var(--text); }
.dr-head { display: flex; justify-content: space-between; align-items: center; border-bottom: var(--border-width) solid var(--border-color); padding-bottom: 10px; }
.dr-close { width: 30px; height: 30px; border: none; border-radius: 8px; background: var(--surface-2); color: var(--text); cursor: pointer; }
.chk { display: flex; align-items: center; gap: 8px; }`,
        js: `const rDr = document.getElementById('rightDr');
document.getElementById('openRightDr').addEventListener('click', function () { rDr.hidden = false; });
document.getElementById('closeRightDr').addEventListener('click', function () { rDr.hidden = true; });
document.getElementById('applyRightDr').addEventListener('click', function () { rDr.hidden = true; });`
      },
      {
        name: 'Bottom Sheet',
        note: 'Mobile-friendly bottom drawer',
        html: `<div class="dr-stage">
  <button type="button" class="dr-btn" id="openBottomDr">Open Bottom Sheet</button>
</div>
<div class="dr-backdrop bottom" id="bottomDr" hidden>
  <div class="sheet">
    <div class="sheet-handle"></div>
    <h3>Share Component</h3>
    <p>Copy a link or export this example as a standalone HTML file.</p>
    <button type="button" class="dr-btn" id="closeBottomDr">Done</button>
  </div>
</div>`,
        css: `.dr-stage { padding: 28px; background: var(--surface); border: var(--border-width) solid var(--border-color); border-radius: var(--radius); text-align: center; }
.dr-btn { padding: 10px 18px; border: none; border-radius: var(--radius); background: var(--accent); color: #ffffff; font-weight: 600; cursor: pointer; }
.dr-backdrop.bottom { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.5); display: flex; align-items: flex-end; justify-content: center; }
.dr-backdrop[hidden] { display: none; }
.sheet { width: 100%; max-width: 480px; background: var(--surface); padding: 14px 22px 24px; border-radius: 18px 18px 0 0; color: var(--text); text-align: center; }
.sheet-handle { width: 42px; height: 4px; border-radius: 99px; background: var(--border-color); margin: 0 auto 14px; }
.sheet h3 { margin: 0 0 6px; }
.sheet p { margin: 0 0 16px; color: var(--text-muted); }`,
        js: `const bDr = document.getElementById('bottomDr');
document.getElementById('openBottomDr').addEventListener('click', function () { bDr.hidden = false; });
document.getElementById('closeBottomDr').addEventListener('click', function () { bDr.hidden = true; });
bDr.addEventListener('click', function (e) { if (e.target === bDr) bDr.hidden = true; });`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     27. LIST GROUP
     ------------------------------------------------------------------------ */
  {
    id: 'list-group',
    title: 'List Group',
    category: 'Layout',
    difficulty: 'Beginner',
    hasJs: true,
    tags: ['list', 'items', 'rows', 'selectable', 'checklist'],
    tagline: 'Clean stacked list rows for settings, tasks, messages, or selectable items.',
    explanation: {
      what: 'A list group displays a vertical stack of related rows separated by crisp dividers inside a rounded container.',
      when: 'Use for settings menus, inbox previews, checklists, or selectable sidebar lists.',
      parts: [
        '<code>&lt;ul class="list-group"&gt;</code>: Outer bordered container.',
        '<code>.list-item</code>: Individual row with consistent padding.',
        '<code>.list-item.active</code>: Highlighted selected row.'
      ],
      tip: 'If clicking a list row triggers an action or selection, use <button> or <a> inside each <li> instead of making the <li> clickable.'
    },
    variants: [
      {
        name: 'Selectable List',
        note: 'Click any row to mark it active',
        html: `<ul class="list-group" id="selectList">
  <li><button type="button" class="lg-btn active"><span>Inbox</span><span class="lg-count">14</span></button></li>
  <li><button type="button" class="lg-btn"><span>Starred</span><span class="lg-count">3</span></button></li>
  <li><button type="button" class="lg-btn"><span>Drafts</span><span class="lg-count">2</span></button></li>
  <li><button type="button" class="lg-btn"><span>Archive</span><span class="lg-count">28</span></button></li>
</ul>`,
        css: `.list-group {
  margin: 0;
  padding: 0;
  list-style: none;
  max-width: 380px;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.list-group li + li {
  border-top: var(--border-width) solid var(--border-color);
}

.lg-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: calc(12px * var(--space)) calc(16px * var(--space));
  border: none;
  background: transparent;
  color: var(--text);
  font-weight: 500;
  cursor: pointer;
}

.lg-btn:hover { background: var(--surface-2); }

.lg-btn.active {
  background: var(--accent);
  color: #ffffff;
}

.lg-count {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--surface-2);
  color: var(--text);
  font-size: 0.78em;
  font-weight: 700;
}

.lg-btn.active .lg-count {
  background: rgba(255, 255, 255, 0.22);
  color: #ffffff;
}`,
        js: `const items = document.querySelectorAll('#selectList .lg-btn');
items.forEach(function (btn) {
  btn.addEventListener('click', function () {
    items.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
  });
});`
      },
      {
        name: 'Checklist Group',
        note: 'Interactive task list with checkboxes',
        html: `<ul class="check-list">
  <li><label><input type="checkbox" checked /> <span>Set up semantic HTML</span></label></li>
  <li><label><input type="checkbox" checked /> <span>Add responsive CSS Grid</span></label></li>
  <li><label><input type="checkbox" /> <span>Test mobile screen width</span></label></li>
</ul>`,
        css: `.check-list {
  margin: 0;
  padding: 0;
  list-style: none;
  max-width: 400px;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.check-list li + li { border-top: var(--border-width) solid var(--border-color); }

.check-list label {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: calc(12px * var(--space)) calc(16px * var(--space));
  color: var(--text);
  cursor: pointer;
}

.check-list input:checked + span {
  text-decoration: line-through;
  color: var(--text-muted);
}`,
        js: ''
      },
      {
        name: 'Rich Metadata Rows',
        note: 'Title, subtitle, and right timestamp',
        html: `<ul class="rich-list">
  <li>
    <div><strong>Deployment succeeded</strong><small>Production build v2.4</small></div>
    <span class="time">2m ago</span>
  </li>
  <li>
    <div><strong>New team member joined</strong><small>Maya Lin accepted invite</small></div>
    <span class="time">1h ago</span>
  </li>
</ul>`,
        css: `.rich-list {
  margin: 0;
  padding: 0;
  list-style: none;
  background: var(--surface);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.rich-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: calc(14px * var(--space)) calc(18px * var(--space));
}

.rich-list li + li { border-top: var(--border-width) solid var(--border-color); }
.rich-list strong { display: block; color: var(--text); }
.rich-list small { color: var(--text-muted); }
.time { font-size: 0.8em; color: var(--text-muted); white-space: nowrap; }`,
        js: ''
      }
    ]
  }
);
