export type RouteView = 'home' | 'services' | 'builder' | 'landing' | 'not-found';

export type LegalDoc = 'terms' | 'privacy';

export interface NavLink {
  label: string;
  href: string;
}
