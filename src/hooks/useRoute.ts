import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { RouteView } from '../types';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Scrolls to an element that may not be mounted yet (for example when a hash
 * link is followed from /services to a section on the home page).
 */
function scrollToAnchor(id: string) {
  let cancelled = false;
  let attempts = 0;
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

  const tick = () => {
    if (cancelled) return;

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior, block: 'start' });
      return;
    }

    if (attempts++ < 120) {
      window.requestAnimationFrame(tick);
    }
  };

  window.requestAnimationFrame(tick);

  return () => {
    cancelled = true;
  };
}

export function useRoute() {
  const location = useLocation();
  const navigate = useNavigate();

  const pathname = location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const view: RouteView =
    pathname === '/services' || pathname.startsWith('/services/') ? 'services' : 'home';

  // Restore anchor targets on direct loads and keep route changes at the top.
  useEffect(() => {
    if (location.hash) {
      return scrollToAnchor(location.hash.slice(1));
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  const navigateToServices = () => {
    navigate('/services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (anchor?: string) => {
    const hash = anchor && anchor !== '#home' ? anchor : '';
    const isSameLocation = location.pathname === '/' && location.hash === hash;

    if (isSameLocation) {
      if (hash) {
        scrollToAnchor(hash.slice(1));
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    navigate({ pathname: '/', hash: hash || undefined });
  };

  return {
    view,
    navigateToServices,
    navigateToHome,
  };
}
