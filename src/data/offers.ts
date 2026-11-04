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
  features: string[];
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
    tagline: 'One page. One job. Convert visitors into leads.',
    bestFor: 'Launches, campaigns, product drops',
    usd: 180,
    bdt: 20000,
    days: '5–7 days',
    features: [
      'Conversion-first responsive layout',
      'Lead capture + WhatsApp/Telegram alert',
      'Fast load & on-page SEO schema',
      'Optional AI FAQ chat widget',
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
    name: 'Portfolio & Personal Brand',
    tagline: 'Your work, framed like a top-tier studio.',
    bestFor: 'Founders, creators, consultants',
    usd: 180,
    bdt: 20000,
    days: '5–9 days',
    features: [
      'Interactive case-study showcase',
      'Smooth micro-animations',
      'Calendar booking & inquiry flow',
      'Custom social share cards & SEO',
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
    name: 'E-Commerce Store',
    tagline: 'Real payments. Real orders. Zero platform cuts.',
    bestFor: 'Brands, retailers, D2C sellers',
    usd: 450,
    bdt: 50000,
    days: '10–14 days',
    features: [
      'Stripe / PayPal or bKash / Nagad + COD',
      'Product catalog & order admin panel',
      'Courier dispatch & WhatsApp alerts',
      'Coupons + AI product copy helper',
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
    name: 'SaaS & Web App MVP',
    tagline: 'Focused web apps & AI-powered tools.',
    bestFor: 'Startups, internal tools, portals',
    usd: 400,
    bdt: 45000,
    days: '10–16 days',
    features: [
      'User login, roles & Supabase DB',
      'Clean dashboard & core workflow',
      'OpenAI / Claude API integration ready',
      'Full Git repo & deployment handover',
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
    name: 'Restaurant, Clinic & Booking',
    tagline: 'Menus, slots, and instant reservations.',
    bestFor: 'Restaurants, cafés, salons, clinics',
    usd: 300,
    bdt: 35000,
    days: '7–12 days',
    features: [
      'Interactive digital menu or service list',
      'Table / appointment slot booking',
      'Instant WhatsApp order & booking alerts',
      'Google Maps, hours & review showcase',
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
    name: 'Business & Company Hub',
    tagline: 'A website that earns buyer trust in 5 seconds.',
    bestFor: 'Agencies, firms, growing companies',
    usd: 350,
    bdt: 40000,
    days: '8–14 days',
    features: [
      'Up to 10 custom-designed pages',
      'Easy visual CMS for news & updates',
      'Services, team & case-study layouts',
      'Bilingual (EN / BN / AR) ready',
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
    name: 'Editorial Blog & Media Hub',
    tagline: 'Publishing that feels like a modern magazine.',
    bestFor: 'Creators, newsletters, communities',
    usd: 280,
    bdt: 32000,
    days: '7–10 days',
    features: [
      'Visual article & category editor',
      'Newsletter capture & reader search',
      'Rich article schema & fast reading',
      'AI summary / audio-read add-on ready',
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
    name: 'Listings & Directory Platform',
    tagline: 'Search, filter, and inquire effortlessly.',
    bestFor: 'Real estate, rentals, marketplaces',
    usd: 450,
    bdt: 50000,
    days: '10–16 days',
    features: [
      'Smart category & price filters',
      'Easy listing upload & management',
      'Direct WhatsApp & form lead routing',
      'Map view & photo gallery lightbox',
    ],
    formType: 'Web App',
    mock: 'realestate',
    bg: '#ff8a5b',
    fg: '#181818',
    accent: '#181818',
    surface: '#fff7f2',
  },
];
