/**
 * PROJECT BUILDER — the guided client flow.
 * Types, tiers (with launch-discount list pricing), conditional scoping
 * questions, type-filtered add-ons, hosting terms, and care plans.
 * One source of truth so the wizard, the estimate sheet and the email brief
 * never disagree.
 */

export type BuildKind = 'website' | 'ai' | 'store' | 'mobile' | 'webapp' | 'other';
export type BuilderIcon = 'globe' | 'ai' | 'cart' | 'phone' | 'code' | 'pencil';
export type BuilderTone = 'blue' | 'red' | 'yellow' | 'mint' | 'coral' | 'lilac';

export interface Tier {
  id: string;
  name: string;
  lines: string[];
  usd: number;
  bdt: number;
  days: string;
}

export interface KindDef {
  id: BuildKind;
  label: string;
  icon: BuilderIcon;
  tone: BuilderTone;
  line: string;
  tiers: Tier[];
}

/** Show the "launch" list price crossed out beside the real price. */
const LIST = 1.35;
export const listPrice = (usd: number) => Math.round((usd * LIST) / 5) * 5;
export const listPriceBdt = (bdt: number) => Math.round((bdt * LIST) / 500) * 500;
export const savePct = (list: number, price: number) => Math.round((1 - price / list) * 100);

export const BUILD_KINDS: KindDef[] = [
  {
    id: 'website', label: 'Website', icon: 'globe', tone: 'blue',
    line: 'Landing pages, brand hubs, booking sites',
    tiers: [
      { id: 'launch', name: 'Launch Page', usd: 180, bdt: 20000, days: '5–7 days', lines: ['Conversion-first one-pager', 'Mobile-perfect custom design', 'Lead form + WhatsApp alerts', 'SEO schema + source files'] },
      { id: 'hub', name: 'Business Hub', usd: 350, bdt: 40000, days: '8–14 days', lines: ['Up to 12 custom pages', 'Easy blog / CMS editor', 'Booking + lead routing', 'Performance polish + 30-day support'] },
    ],
  },
  {
    id: 'ai', label: 'AI & automation', icon: 'ai', tone: 'lilac',
    line: 'Chat assistants, workflows, voice booking',
    tiers: [
      { id: 'concierge', name: 'AI Concierge', usd: 200, bdt: 23000, days: '4–7 days', lines: ['Website & WhatsApp chat', 'Trained on your content', 'Tested guardrails', 'Human handoff included'] },
      { id: 'autopilot', name: 'AI Autopilot', usd: 250, bdt: 28000, days: '5–10 days', lines: ['2–4 tools connected', 'AI summaries + reply drafts', 'Document data extraction', 'Approval checkpoints'] },
      { id: 'receptionist', name: 'AI Receptionist', usd: 350, bdt: 40000, days: '7–10 days', lines: ['Custom voice + call flow', 'Live calendar booking', 'Call summary to your phone', 'Escalation to a person'] },
    ],
  },
  {
    id: 'store', label: 'Online store', icon: 'cart', tone: 'yellow',
    line: 'Catalog, checkout, orders — zero platform cuts',
    tiers: [
      { id: 'starter', name: 'Starter Store', usd: 450, bdt: 50000, days: '10–14 days', lines: ['Catalog, cart & checkout', 'Stripe / bKash / Nagad + COD', 'Order & inventory dashboard', 'Courier dispatch alerts'] },
      { id: 'pro', name: 'Store + AI Catalog', usd: 600, bdt: 68000, days: '12–16 days', lines: ['Everything in Starter Store', 'AI product copy & SEO writer', 'Discounts + abandoned-cart emails', 'Advanced admin portal'] },
    ],
  },
  {
    id: 'mobile', label: 'Mobile app', icon: 'phone', tone: 'coral',
    line: 'Flutter · Android + iOS from one codebase',
    tiers: [
      { id: 'mvp', name: 'Mobile MVP', usd: 350, bdt: 40000, days: '10–14 days', lines: ['Up to 10 agreed screens', 'Flutter app + test build', 'Auth, data & offline basics', 'Store submission guidance'] },
      { id: 'dual', name: 'Dual Mobile', usd: 800, bdt: 90000, days: '14–21 days', lines: ['iOS + Android codebase', 'Push + offline support', 'TestFlight + APK builds', 'Store submission handled'] },
    ],
  },
  {
    id: 'webapp', label: 'Web app', icon: 'code', tone: 'mint',
    line: 'Portals, dashboards & SaaS MVPs',
    tiers: [
      { id: 'mvp', name: 'Focused MVP', usd: 500, bdt: 55000, days: '10–18 days', lines: ['One complete user journey', 'Auth, roles & database', 'Live staging for review', 'Deploy + full repo handover'] },
      { id: 'saas', name: 'SaaS + Billing', usd: 900, bdt: 100000, days: '14–21 days', lines: ['Multi-role admin portal', 'Secure, efficient backend', 'Subscriptions & invoices', 'Usage analytics dashboard'] },
    ],
  },
  {
    id: 'other', label: 'Other', icon: 'pencil', tone: 'red',
    line: 'Something different — describe it',
    tiers: [],
  },
];

/* ---------------------------------- questions ---------------------------------- */

export interface ScopeQuestion {
  id: string;
  label: string;
  options: string[];
}

/** 2–3 scoping questions per type — selected answers flow into the brief. */
export const SCOPE_QUESTIONS: Record<BuildKind, ScopeQuestion[]> = {
  website: [
    { id: 'purpose', label: 'Main goal', options: ['Get leads', 'Show my work', 'Take bookings', 'Explain my business'] },
    { id: 'content', label: 'Your content', options: ['Ready to use', 'Needs writing help', 'Use my old site'] },
    { id: 'extra', label: 'Visitors will', options: ['Send enquiries', 'Book appointments', 'Read & learn', 'Call me'] },
  ],
  ai: [
    { id: 'lives', label: 'It lives on', options: ['My website', 'WhatsApp', 'Phone calls', 'Internal tools'] },
    { id: 'job', label: 'Main job', options: ['Answer questions', 'Qualify leads', 'Book appointments', 'Process documents'] },
    { id: 'data', label: 'Knowledge source', options: ['My FAQs/docs', 'My product catalog', 'Live business data', 'Mixed'] },
  ],
  store: [
    { id: 'sell', label: 'You sell', options: ['Physical products', 'Digital products', 'Services', 'Food & delivery'] },
    { id: 'catalog', label: 'Catalog size', options: ['Under 25 items', '25–100 items', '100+ items'] },
    { id: 'payments', label: 'Payments', options: ['bKash / Nagad / COD', 'Stripe / PayPal', 'Both local + cards'] },
  ],
  mobile: [
    { id: 'platforms', label: 'Platforms', options: ['Android first', 'iOS first', 'Both stores'] },
    { id: 'accounts', label: 'User accounts', options: ['Login needed', 'No login', 'Not sure'] },
    { id: 'offline', label: 'Connectivity', options: ['Must work offline', 'Online only', 'Mixed is fine'] },
  ],
  webapp: [
    { id: 'users', label: 'Who uses it', options: ['My customers', 'My team', 'Both'] },
    { id: 'accounts', label: 'Login & roles', options: ['Simple login', 'Multiple roles', 'Public + admin'] },
    { id: 'integrations', label: 'Connects to', options: ['Payments', 'Email / WhatsApp', 'Other APIs', 'Nothing yet'] },
  ],
  other: [],
};

/* ----------------------------------- add-ons ----------------------------------- */

export interface Addon {
  id: string;
  name: string;
  note: string;
  usd: number;
  bdt: number;
  kinds: BuildKind[];
}

export const BUILDER_ADDONS: Addon[] = [
  { id: 'cms', name: 'Easy CMS editor', note: 'Edit pages without code', usd: 130, bdt: 14000, kinds: ['website'] },
  { id: 'booking', name: 'Booking calendar sync', note: 'Google Calendar / Cal.com', usd: 100, bdt: 11000, kinds: ['website'] },
  { id: 'chat', name: 'AI chat concierge', note: 'Answers visitors 24/7', usd: 150, bdt: 16000, kinds: ['website', 'store'] },
  { id: 'i18n', name: 'Multi-language', note: 'EN + BN / AR / ES', usd: 100, bdt: 11000, kinds: ['website', 'store', 'webapp'] },
  { id: 'alerts', name: 'Instant lead alerts', note: 'Telegram / WhatsApp pings', usd: 70, bdt: 7500, kinds: ['website', 'store', 'ai', 'webapp'] },
  { id: 'copyai', name: 'AI copy + SEO writer', note: 'Product copy on demand', usd: 100, bdt: 11000, kinds: ['store'] },
  { id: 'courier', name: 'Courier dispatch API', note: 'Pathao, Steadfast, DHL', usd: 80, bdt: 8500, kinds: ['store'] },
  { id: 'payments', name: 'Payment gateway', note: 'Stripe, PayPal, bKash…', usd: 80, bdt: 8500, kinds: ['store', 'webapp'] },
  { id: 'admin', name: 'Advanced admin portal', note: 'Roles, stats, controls', usd: 220, bdt: 25000, kinds: ['store', 'webapp'] },
  { id: 'push', name: 'Push notifications', note: 'Cross-platform pushes', usd: 90, bdt: 10000, kinds: ['mobile'] },
  { id: 'storekit', name: 'Store listing kit', note: 'Screens, copy, ASO basics', usd: 60, bdt: 7000, kinds: ['mobile'] },
  { id: 'whatsbot', name: 'WhatsApp bot channel', note: 'Chat where customers are', usd: 120, bdt: 13500, kinds: ['ai'] },
  { id: 'voiceui', name: 'Voice input', note: 'Talk instead of type', usd: 130, bdt: 14500, kinds: ['ai'] },
  { id: 'reports', name: 'Analytics digest', note: 'Daily/weekly summaries', usd: 90, bdt: 10000, kinds: ['ai', 'webapp'] },
  { id: 'authx', name: 'Advanced auth & roles', note: 'SSO, roles, audit log', usd: 140, bdt: 16000, kinds: ['webapp'] },
];

/* ---------------------------- hosting (dropdown-driven) ---------------------------- */

export type HostingKind = 'none' | 'shared' | 'vps';
export type PurchaseMode = 'managed' | 'direct';

export interface HostPlan {
  id: string;
  kind: 'shared' | 'vps';
  name: string;
  monthlyUsd: number;
  monthlyBdt: number;
  specs: string;
  terms: number[];
}

const toBdt = (usd: number) => Math.round((usd * 115) / 50) * 50;

export const HOST_PLANS: HostPlan[] = [
  { id: 'premium', kind: 'shared', name: 'Premium', monthlyUsd: 3, monthlyBdt: toBdt(3), specs: '100 GB SSD · weekly backups', terms: [1, 2, 3, 4] },
  { id: 'business', kind: 'shared', name: 'Business', monthlyUsd: 4, monthlyBdt: toBdt(4), specs: '200 GB NVMe · daily backups · CDN', terms: [1, 2, 3, 4] },
  { id: 'kvm1', kind: 'vps', name: 'VPS KVM 1', monthlyUsd: 6.5, monthlyBdt: toBdt(6.5), specs: '1 vCPU · 4 GB RAM', terms: [1, 2] },
  { id: 'kvm2', kind: 'vps', name: 'VPS KVM 2', monthlyUsd: 9, monthlyBdt: toBdt(9), specs: '2 vCPU · 8 GB RAM', terms: [1, 2] },
  { id: 'kvm4', kind: 'vps', name: 'VPS KVM 4', monthlyUsd: 13, monthlyBdt: toBdt(13), specs: '4 vCPU · 16 GB RAM', terms: [1, 2] },
];

export const MANAGED_FEE_USD = { shared: 50, vps: 90 };
export const MANAGED_FEE_BDT = { shared: toBdt(50), vps: toBdt(90) };
export const DIRECT_FEE_USD = { shared: 35, vps: 60 };
export const DIRECT_FEE_BDT = { shared: toBdt(35), vps: toBdt(60) };

/* ------------------------------- care with discounts ----------------------------- */

export interface CarePlan {
  id: string;
  name: string;
  monthlyUsd: number;
  monthlyBdt: number;
  annualUsd: number;
  annualBdt: number;
  lines: string[];
  tone: BuilderTone;
}

export const CARE_PLANS: CarePlan[] = [
  { id: 'self', name: 'Self-serve', tone: 'blue', monthlyUsd: 0, monthlyBdt: 0, annualUsd: 0, annualBdt: 0, lines: ['Full code + docs handover', '30 days of free bug fixes', 'No monthly cost'] },
  { id: 'shield', name: 'Shield Care', tone: 'mint', monthlyUsd: 20, monthlyBdt: 2000, annualUsd: 168, annualBdt: 19000, lines: ['Backups + uptime watch', 'Security patches', 'SSL & domain renewals'] },
  { id: 'growth', name: 'Growth Partner', tone: 'coral', monthlyUsd: 60, monthlyBdt: 6000, annualUsd: 504, annualBdt: 58000, lines: ['Everything in Shield', 'Priority WhatsApp support', '2h of edits every month'] },
];

/** Care annual vs monthly×12 */
export const careAnnualSave = (plan: CarePlan) =>
  plan.monthlyUsd > 0 ? Math.round((1 - plan.annualUsd / (plan.monthlyUsd * 12)) * 100) : 0;

/* ------------------------------- agency comparison ------------------------------ */

/** Honest framing: "typical agency" estimate for the same scope. */
export const AGENCY_BUILD_MULTIPLIER = 2.4;
export const agencyBuild = (usd: number) => Math.round((usd * AGENCY_BUILD_MULTIPLIER) / 10) * 10;
export const agencyBuildBdt = (bdt: number) => Math.round((bdt * AGENCY_BUILD_MULTIPLIER) / 1000) * 1000;

export const BUDGET_BANDS = ['Not sure yet', 'Under $200', '$200–$500', '$500–$1,000', '$1,000–$2,500', '$2,500+'] as const;

export function budgetForUsd(usd: number): string {
  if (usd < 200) return 'Under $200';
  if (usd <= 500) return '$200–$500';
  if (usd <= 1000) return '$500–$1,000';
  if (usd <= 2500) return '$1,000–$2,500';
  return '$2,500+';
}

export const money = (usd: number, bdt: number, currency: 'USD' | 'BDT') =>
  currency === 'USD' ? `$${usd.toLocaleString('en-US')}` : `৳${bdt.toLocaleString('en-US')}`;

/* ------------------------------ caller → builder maps ------------------------------ */

/** Offer deck card → builder package. */
export const OFFER_TO_BUILD: Record<string, [BuildKind, string]> = {
  landing: ['website', 'launch'],
  portfolio: ['website', 'launch'],
  store: ['store', 'starter'],
  saas: ['webapp', 'mvp'],
  restaurant: ['website', 'hub'],
  corporate: ['website', 'hub'],
  blog: ['website', 'launch'],
  realestate: ['webapp', 'mvp'],
};

/** Pricing-card name → builder package. */
export const PLAN_TO_BUILD: Record<string, [BuildKind, string]> = {
  Launch: ['website', 'launch'],
  'Business Hub': ['website', 'hub'],
  Commerce: ['store', 'starter'],
  'AI Concierge': ['ai', 'concierge'],
  'AI Autopilot': ['ai', 'autopilot'],
  'AI Receptionist': ['ai', 'receptionist'],
  'Mobile MVP': ['mobile', 'mvp'],
  'Dual Mobile': ['mobile', 'dual'],
  'Web App MVP': ['webapp', 'mvp'],
};

/** AI-studio demo service id → builder package. */
export const AI_STUDIO_TO_TIER: Record<string, string> = {
  chat: 'concierge',
  workflow: 'autopilot',
  voice: 'receptionist',
  content: 'concierge',
};

/** Services-page category → builder kind. */
export const SERVICE_KIND_BY_CATEGORY: Record<string, BuildKind> = {
  'Web & SaaS': 'website',
  'AI & Automation': 'ai',
  'E-Commerce & POS': 'store',
  'Mobile Apps': 'mobile',
  'Redesign & Speed': 'website',
};
