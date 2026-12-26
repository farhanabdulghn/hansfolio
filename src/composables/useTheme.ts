import { computed, ref, watch } from 'vue';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'hansfolio-theme';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors (e.g., private browsing)
  }

  try {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore matchMedia errors
  }

  return 'light';
}

const theme = ref<Theme>(getInitialTheme());

function applyTheme(next: Theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', next === 'dark');
  root.style.colorScheme = next;
  root.style.backgroundColor = '';

  const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.content = next === 'dark' ? '#0b1120' : '#fafbff';
  }
}

if (typeof window !== 'undefined') {
  applyTheme(theme.value);
}

watch(theme, (next) => {
  applyTheme(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors
  }
});

export function useTheme() {
  const isDark = computed(() => theme.value === 'dark');

  const setTheme = (next: Theme) => {
    theme.value = next;
  };

  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
  };

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
  };
}
