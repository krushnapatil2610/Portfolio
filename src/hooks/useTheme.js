import { useEffect, useState, useCallback } from 'react';

const STORAGE_KEY = 'color-scheme';

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredOverride() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function applySchemeToDom(override) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (override === 'light' || override === 'dark') {
    if (meta) meta.setAttribute('content', override);
    document.documentElement.dataset.theme = override;
  } else {
    if (meta) meta.setAttribute('content', 'light dark');
    delete document.documentElement.dataset.theme;
  }
}

export function useTheme() {
  const [override, setOverride] = useState(() => getStoredOverride());
  const [systemTheme, setSystemTheme] = useState(() => getSystemTheme());

  const resolvedTheme = override ?? systemTheme;

  useEffect(() => {
    applySchemeToDom(override);
  }, [override]);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (e) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };
    const handleStorageChange = (e) => {
      if (e.key === STORAGE_KEY) {
        const next = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null;
        setOverride(next);
      }
    };

    mql.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      mql.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Two-state toggle per Modern Web Guidance:
  // Switch to the opposite of what is currently rendered; if that matches OS, revert to system.
  const toggleTheme = useCallback(() => {
    const currentResolved = override ?? systemTheme;
    const target = currentResolved === 'dark' ? 'light' : 'dark';
    const nextOverride = target === systemTheme ? null : target;

    try {
      if (nextOverride) {
        localStorage.setItem(STORAGE_KEY, nextOverride);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Theme still applies in memory if storage is blocked
    }
    setOverride(nextOverride);
  }, [override, systemTheme]);

  return {
    theme: resolvedTheme,
    isOverride: override !== null,
    toggleTheme,
  };
}
