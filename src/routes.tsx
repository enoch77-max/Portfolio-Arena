import type { RouteRecord } from 'vite-react-ssg';
import App from './App';

export const routes: RouteRecord[] = [
  { path: '/', element: <App /> },
  { path: '/services', element: <App /> },
  { path: '/builder', element: <App /> },
  { path: '/services/:slug', element: <App /> },
  { path: '/guides/:slug', element: <App /> },
  { path: '/work/:slug', element: <App /> },
  { path: '*', element: <App /> },
];
