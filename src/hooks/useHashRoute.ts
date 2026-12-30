import { useCallback, useEffect, useState } from 'react';

export type AppRoute = '/' | '/vault' | '/print-book';

function parseHash(): AppRoute {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.hash.replace(/^#/, '') || '/';
  if (raw === '/vault' || raw.startsWith('/vault?')) return '/vault';
  if (raw === '/print-book' || raw.startsWith('/print-book?'))
    return '/print-book';
  return '/';
}

export function navigateToRoute(route: AppRoute, sectionId?: string) {
  if (typeof window === 'undefined') return;
  window.location.hash = `#${route}`;
  if (route === '/' && sectionId) {
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'auto' });
    }, 80);
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(() => parseHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute, sectionId?: string) => {
    navigateToRoute(nextRoute, sectionId);
  }, []);

  return { route, navigate };
}
