/**
 * Self-contained preview entry (used only by `vite.preview.config.ts`).
 *
 * Arena-style previews serve dist/index.html on its own — from an arbitrary
 * URL, sub-path, blob or srcdoc — so a browser router would never match "/".
 * A memory router keeps every route working regardless of the host URL.
 */
import { createMemoryRouter } from 'react-router-dom';
import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './routes';
import { getLandingPage } from './content/landingPages';
import './index.css';
import './refined.css';
import './compact.css';
import './builder.css';
import './landing.css';

function initialEntry() {
  try {
    const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    const route = path === '/services' || getLandingPage(path) ? path : '/';
    return route + (window.location.hash || '');
  } catch {
    return '/';
  }
}

export const createRoot = ViteReactSSG({
  routes,
  customCreateRouter: ((r, opts) =>
    createMemoryRouter(r, {
      ...opts,
      basename: undefined,
      initialEntries: [initialEntry()],
    })) as typeof import('react-router-dom').createBrowserRouter,
});
