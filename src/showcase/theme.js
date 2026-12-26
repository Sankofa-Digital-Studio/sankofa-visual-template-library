export const THEME_STORAGE_KEY = 'sankofa-ui-theme';
export const DEFAULT_THEME = 'spatial';

export const THEMES = [
  {
    id: 'spatial',
    label: 'Spatial',
    description: 'Carbon dot-matrix surface with specular 1px bevels',
    themeColor: '#08090A',
    colorScheme: 'dark',
  },
  {
    id: 'daylight',
    label: 'Daylight',
    description: 'Luminous Geist daylight grid with crisp slate hairlines',
    themeColor: '#FAFAFA',
    colorScheme: 'light',
  },
  {
    id: 'executive',
    label: 'Executive',
    description: 'Deep forest-obsidian paired with flat brushed brass',
    themeColor: '#0B1412',
    colorScheme: 'dark',
  },
];

const THEME_MAP = new Map(THEMES.map((theme) => [theme.id, theme]));

export const THEME_CONTRAST_SPEC = [
  { theme: 'spatial', pair: 'ink on canvas', fg: '#F4F5F6', bg: '#08090A' },
  { theme: 'spatial', pair: 'muted on canvas', fg: '#9CA3AF', bg: '#08090A' },
  { theme: 'spatial', pair: 'ink on panel', fg: '#F4F5F6', bg: '#111215' },
  { theme: 'spatial', pair: 'cta text on cta', fg: '#08090A', bg: '#F4F5F6' },
  { theme: 'spatial', pair: 'accent on canvas', fg: '#34D399', bg: '#08090A' },
  { theme: 'daylight', pair: 'ink on canvas', fg: '#09090B', bg: '#FAFAFA' },
  { theme: 'daylight', pair: 'muted on canvas', fg: '#52525B', bg: '#FAFAFA' },
  { theme: 'daylight', pair: 'ink on panel', fg: '#09090B', bg: '#FFFFFF' },
  { theme: 'daylight', pair: 'cta text on cta', fg: '#FFFFFF', bg: '#09090B' },
  { theme: 'daylight', pair: 'accent on panel', fg: '#0F6B4E', bg: '#FFFFFF' },
  { theme: 'executive', pair: 'ink on canvas', fg: '#F8FAF9', bg: '#0B1412' },
  { theme: 'executive', pair: 'muted on canvas', fg: '#A6B8B2', bg: '#0B1412' },
  { theme: 'executive', pair: 'ink on panel', fg: '#F8FAF9', bg: '#13221E' },
  { theme: 'executive', pair: 'cta text on cta', fg: '#0B1412', bg: '#D6A647' },
  { theme: 'executive', pair: 'accent on canvas', fg: '#E2B85E', bg: '#0B1412' },
];

export function normalizeTheme(value) {
  return THEME_MAP.has(value) ? value : DEFAULT_THEME;
}

export function resolveInitialTheme() {
  if (typeof window === 'undefined') return DEFAULT_THEME;
  try {
    const queryTheme = new URLSearchParams(window.location.search).get('theme');
    if (queryTheme && THEME_MAP.has(queryTheme)) return queryTheme;
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && THEME_MAP.has(saved)) return saved;
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
  const attr = typeof document !== 'undefined' ? document.documentElement.dataset.theme : '';
  return normalizeTheme(attr);
}

export function applyTheme(themeId, { persist = true } = {}) {
  const next = normalizeTheme(themeId);
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = next;
    const entry = THEME_MAP.get(next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', entry.themeColor);
    const colorScheme = document.querySelector('meta[name="color-scheme"]');
    if (colorScheme) colorScheme.setAttribute('content', entry.colorScheme);
  }
  if (persist && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  }
  return next;
}
