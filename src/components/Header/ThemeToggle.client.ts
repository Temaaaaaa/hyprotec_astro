type Theme = 'light' | 'dark';

const THEME_KEY = 'hyprotec:theme';
const themeWindow = window as Window & { __hyprotecThemeReady?: boolean };

const getTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

const getStoredTheme = (): Theme | null => {
  try {
    const theme = localStorage.getItem(THEME_KEY);
    return theme === 'light' || theme === 'dark' ? theme : null;
  } catch {
    return null;
  }
};

const syncThemeControls = () => {
  const theme = getTheme();

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
    const isDark = theme === 'dark';
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute('aria-label', isDark
      ? button.dataset.lightLabel ?? 'Enable light theme'
      : button.dataset.darkLabel ?? 'Enable dark theme');
  });
};

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Theme switching still works when persistent storage is unavailable.
  }

  syncThemeControls();
};

if (!themeWindow.__hyprotecThemeReady) {
  themeWindow.__hyprotecThemeReady = true;

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const button = target.closest<HTMLButtonElement>('[data-theme-toggle]');
    if (!button) return;

    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });

  document.addEventListener('astro:before-swap', (event) => {
    const theme = getStoredTheme() ?? getTheme();
    event.newDocument.documentElement.dataset.theme = theme;
    event.newDocument.documentElement.style.colorScheme = theme;
  });

  document.addEventListener('astro:page-load', () => {
    const storedTheme = getStoredTheme();
    if (storedTheme && storedTheme !== getTheme()) {
      document.documentElement.dataset.theme = storedTheme;
      document.documentElement.style.colorScheme = storedTheme;
    }
    syncThemeControls();
  });
}

syncThemeControls();
