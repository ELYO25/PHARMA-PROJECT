import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

function storedTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function initialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return storedTheme()
    ?? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

/** Mount once in a header or toolbar; the preference is stored under "theme". */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    const syncSystemTheme = () => {
      if (!storedTheme()) setTheme(media?.matches ? 'dark' : 'light');
    };
    const syncStoredTheme = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        setTheme(initialTheme());
      }
    };

    media?.addEventListener('change', syncSystemTheme);
    window.addEventListener('storage', syncStoredTheme);
    return () => {
      media?.removeEventListener('change', syncSystemTheme);
      window.removeEventListener('storage', syncStoredTheme);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Private browsing can deny storage; switching must still work.
    }
    setTheme(nextTheme);
  };

  const label = theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre';
  const Icon = theme === 'dark' ? Sun : Moon;

  return (
    <button
      type="button"
      className="theme-toggle glass-card"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={theme === 'dark'}
      title={label}
    >
      <Icon size={18} aria-hidden="true" />
      <span>{theme === 'dark' ? 'Thème clair' : 'Thème sombre'}</span>
    </button>
  );
}
