import type { DoodleName } from '../components/ui/Doodle';

export type OfferMock =
  | 'landing'
  | 'portfolio'
  | 'store'
  | 'saas'
  | 'restaurant'
  | 'corporate'
  | 'blog'
  | 'realestate';

export interface Offer {
  id: string;
  n: string;
  name: string;
  tagline: string;
  bestFor: string;
  usd: number;
  bdt: number;
  days: string;
  features: [string, DoodleName][];
  formType: 'Website' | 'E-Commerce' | 'Web App';
  mock: OfferMock;
  bg: string;
  fg: string;
  accent: string;
  surface: string;
  badge?: string;
}

export const OFFERS: Offer[] = [
  {
    id: 'landing',
    n: '01',
    name: 'Landing Page',
    tagline: 'One page. One job. More leads.',
    bestFor: 'Launches · Campaigns',
    usd: 180,
    bdt: 20000,
    days: '5–7 days',
    features: [
      ['Conversion layout', 'chart'],
      ['Instant lead alerts', 'bolt'],
      ['Fast & SEO-ready', 'rocket'],
      ['AI chat add-on', 'ai'],
    ],
    formType: 'Website',
    mock: 'landing',
    bg: '#e33225',
    fg: '#ffffff',
    accent: '#181818',
    surface: '#ffffff',
    badge: 'Fastest launch',
  },
  {
    id: 'portfolio',
    n: '02',
    name: 'Portfolio',
    tagline: 'Your work, studio-grade.',
    bestFor: 'Founders · Creators',
    usd: 180,
    bdt: 20000,
    days: '5–9 days',
    features: [
      ['Case-study showcase', 'layers'],
      ['Smooth animations', 'star'],
      ['Booking & inquiries', 'calendar'],
      ['Share cards & SEO', 'globe'],
    ],
    formType: 'Website',
    mock: 'portfolio',
    bg: '#181818',
    fg: '#fafafa',
    accent: '#e33225',
    surface: '#262626',
  },
  {
    id: 'store',
    n: '03',
    name: 'Online Store',
    tagline: 'Real payments. Zero platform cuts.',
    bestFor: 'Brands · D2C sellers',
    usd: 450,
    bdt: 50000,
    days: '10–14 days',
    features: [
      ['Cards, bKash, COD', 'wallet'],
      ['Order & inventory admin', 'box'],
      ['Advanced admin portal', 'chart'],
      ['Secure backend & DB', 'lock'],
    ],
    formType: 'E-Commerce',
    mock: 'store',
    bg: '#ffcf3a',
    fg: '#181818',
    accent: '#e33225',
    surface: '#ffffff',
    badge: 'Most requested',
  },
  {
    id: 'saas',
    n: '04',
    name: 'SaaS & Web App',
    tagline: 'Focused apps & AI tools.',
    bestFor: 'Startups · Portals',
    usd: 400,
    bdt: 45000,
    days: '10–16 days',
    features: [
      ['Login, roles, database', 'lock'],
      ['Advanced admin portal', 'chart'],
      ['Secure, efficient backend', 'shield'],
      ['Git repo handover', 'code'],
    ],
    formType: 'Web App',
    mock: 'saas',
    bg: '#2b44ff',
    fg: '#ffffff',
    accent: '#ffcf3a',
    surface: '#ffffff',
  },
  {
    id: 'restaurant',
    n: '05',
    name: 'Booking & Menus',
    tagline: 'Menus, slots, instant bookings.',
    bestFor: 'Cafés · Clinics · Salons',
    usd: 300,
    bdt: 35000,
    days: '7–12 days',
    features: [
      ['Digital menu', 'utensils'],
      ['Slot booking', 'calendar'],
      ['WhatsApp alerts', 'chat'],
      ['Maps, hours, reviews', 'star'],
    ],
    formType: 'Website',
    mock: 'restaurant',
    bg: '#1d4a40',
    fg: '#f4f1e8',
    accent: '#ffcf3a',
    surface: '#f4f1e8',
  },
  {
    id: 'corporate',
    n: '06',
    name: 'Company Hub',
    tagline: 'Earn buyer trust in 5 seconds.',
    bestFor: 'Agencies · Firms',
    usd: 350,
    bdt: 40000,
    days: '8–14 days',
    features: [
      ['Up to 10 pages', 'doc'],
      ['Easy visual CMS', 'pencil'],
      ['Team & case studies', 'user'],
      ['EN / BN / AR', 'globe'],
    ],
    formType: 'Website',
    mock: 'corporate',
    bg: '#f2f2f2',
    fg: '#181818',
    accent: '#2b44ff',
    surface: '#ffffff',
  },
  {
    id: 'blog',
    n: '07',
    name: 'Blog & Media',
    tagline: 'A modern magazine feel.',
    bestFor: 'Creators · Newsletters',
    usd: 280,
    bdt: 32000,
    days: '7–10 days',
    features: [
      ['Visual editor', 'pencil'],
      ['Newsletter & search', 'mail'],
      ['Schema & fast reads', 'bolt'],
      ['AI audio add-on', 'mic'],
    ],
    formType: 'Website',
    mock: 'blog',
    bg: '#c9b8ff',
    fg: '#181818',
    accent: '#181818',
    surface: '#ffffff',
  },
  {
    id: 'realestate',
    n: '08',
    name: 'Listings & Directory',
    tagline: 'Search, filter, inquire.',
    bestFor: 'Real estate · Rentals',
    usd: 450,
    bdt: 50000,
    days: '10–16 days',
    features: [
      ['Category & price filters', 'tag'],
      ['Easy listing upload', 'box'],
      ['WhatsApp lead routing', 'chat'],
      ['Map & gallery', 'globe'],
    ],
    formType: 'Web App',
    mock: 'realestate',
    bg: '#ff8a5b',
    fg: '#181818',
    accent: '#181818',
    surface: '#fff7f2',
  },
];
