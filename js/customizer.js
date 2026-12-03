/* ==========================================================================
   WebParts Lab — Theme Customizer Module
   Manages live design tokens (colors, font size, spacing, borders, shadows)
   and applies them directly to the preview iframe and copyable Theme CSS.
   ========================================================================== */

window.WebPartsTheme = (function () {
  const STORAGE_KEY = 'webparts_lab_theme_v1';

  const PRESET_COLORS = [
    { name: 'Indigo', hex: '#4f46e5' },
    { name: 'Ocean', hex: '#0284c7' },
    { name: 'Emerald', hex: '#059669' },
    { name: 'Rose', hex: '#e11d48' },
    { name: 'Amber', hex: '#d97706' },
    { name: 'Violet', hex: '#7c3aed' }
  ];

  const SURFACES = {
    light: {
      bg: '#f8fafc',
      surface: '#ffffff',
      surface2: '#f1f5f9',
      text: '#0f172a',
      muted: '#64748b',
      borderColor: '#e2e8f0'
    },
    warm: {
      bg: '#faf8f5',
      surface: '#ffffff',
      surface2: '#f3efe8',
      text: '#1c1917',
      muted: '#78716c',
      borderColor: '#e7e5e4'
    },
    dark: {
      bg: '#0b1120',
      surface: '#111827',
      surface2: '#1e293b',
      text: '#f8fafc',
      muted: '#94a3b8',
      borderColor: '#334155'
    }
  };

  const SHADOWS = {
    none: 'none',
    soft: '0 4px 14px rgba(15, 23, 42, 0.08)',
    medium: '0 10px 25px rgba(15, 23, 42, 0.14)',
    strong: '0 18px 38px rgba(15, 23, 42, 0.22)'
  };

  const DEFAULTS = {
    accent: '#4f46e5',
    surfaceMode: 'light',
    fontSize: 16,
    spacing: 1,
    radius: 12,
    borderWidth: '1px',
    shadow: 'soft'
  };

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  function darkenHex(hex, amount) {
    const { r, g, b } = hexToRgb(hex);
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const nr = clamp(r * (1 - amount));
    const ng = clamp(g * (1 - amount));
    const nb = clamp(b * (1 - amount));
    return '#' + [nr, ng, nb].map((x) => x.toString(16).padStart(2, '0')).join('');
  }

  function rgbaHex(hex, alpha) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      return Object.assign({}, DEFAULTS, saved || {});
    } catch (e) {
      return Object.assign({}, DEFAULTS);
    }
  }

  function save(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
    } catch (e) {
      // Ignore storage errors in private mode
    }
  }

  function getCssVarsMap(theme) {
    const surface = SURFACES[theme.surfaceMode] || SURFACES.light;
    const isDark = theme.surfaceMode === 'dark';

    return {
      '--accent': theme.accent,
      '--accent-hover': darkenHex(theme.accent, 0.14),
      '--accent-soft': rgbaHex(theme.accent, isDark ? 0.2 : 0.11),
      '--accent-text': '#ffffff',
      '--bg': surface.bg,
      '--surface': surface.surface,
      '--surface-2': surface.surface2,
      '--text': surface.text,
      '--text-muted': surface.muted,
      '--border-color': surface.borderColor,
      '--border-width': theme.borderWidth,
      '--radius': `${theme.radius}px`,
      '--font-size': `${theme.fontSize}px`,
      '--space': String(theme.spacing),
      '--shadow': SHADOWS[theme.shadow] || SHADOWS.soft
    };
  }

  function buildThemeCssString(theme) {
    const vars = getCssVarsMap(theme);
    const lines = Object.entries(vars).map(([key, val]) => `  ${key}: ${val};`);
    return `/* Design tokens controlled by the Customize panel */\n:root {\n${lines.join('\n')}\n}`;
  }

  function applyThemeToIframe(iframe, theme) {
    if (!iframe || !iframe.contentDocument || !iframe.contentDocument.documentElement) {
      return;
    }
    const rootStyle = iframe.contentDocument.documentElement.style;
    const vars = getCssVarsMap(theme);
    Object.entries(vars).forEach(([key, val]) => {
      rootStyle.setProperty(key, val);
    });
  }

  return {
    PRESET_COLORS,
    DEFAULTS,
    load,
    save,
    buildThemeCssString,
    applyThemeToIframe
  };
})();
