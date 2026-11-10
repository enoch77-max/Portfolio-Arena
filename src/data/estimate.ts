/**
 * Single source of truth for the project estimator: build packages, add-ons,
 * care plans, and hosting / VPS / deployment options.
 *
 * Hosting & VPS pricing:
 *  • Exact official Hostinger promotional rates — zero markup on the hosting plan itself.
 *  • Presented as a monthly equivalent, but billed annually upfront (minimum 1 year, like Hostinger).
 *  • Web hosting: 1–4 years.  VPS hosting: 1–2 years.
 *  • Two crystal-clear options:
 *      1. Studio-managed hosting — the studio arranges the plan at cost and configures it,
 *         deploys the project, and tracks renewals for the selected prepaid term.
 *      2. Direct Hostinger purchase — The customer buys in their own account using the
 *         partner link; the studio handles the separately-priced deployment.
 */
import type { Currency } from '../types';

const BDT_RATE = 115;
export const toBdt = (usd: number) => Math.round((usd * BDT_RATE) / 50) * 50;

/** Add your live Hostinger partner URLs at build time when the account is ready. */
const partnerUrl = (value: string | undefined) => {
  const url = (value ?? '').trim();
  if (!url) return '';
  try {
    return new URL(url).protocol === 'https:' ? url : '';
  } catch {
    return '';
  }
};
const HOSTINGER_WEB_PARTNER = partnerUrl(import.meta.env.VITE_HOSTINGER_WEB);
const HOSTINGER_VPS_PARTNER = partnerUrl(import.meta.env.VITE_HOSTINGER_VPS);
export const HOSTINGER_WEB_PARTNER_ACTIVE = Boolean(HOSTINGER_WEB_PARTNER);
export const HOSTINGER_VPS_PARTNER_ACTIVE = Boolean(HOSTINGER_VPS_PARTNER);
export const HOSTINGER_AFFILIATE_URL = HOSTINGER_WEB_PARTNER || 'https://www.hostinger.com/web-hosting';
export const HOSTINGER_VPS_URL = HOSTINGER_VPS_PARTNER || 'https://www.hostinger.com/vps-hosting';

export type BuildType = 'website' | 'ai' | 'ecommerce' | 'mobile' | 'webapp';

export interface BuildTier {
  name: string;
  usd: number;
  bdt: number;
}

export const BUILD_TYPES: {
  id: BuildType;
  label: string;
  blurb: string;
  tiers: BuildTier[];
}[] = [
  {
    id: 'website',
    label: 'Website',
    blurb: 'Landing, brand or company site',
    tiers: [
      { name: 'Launch Page', usd: 180, bdt: 20000 },
      { name: 'Business Hub', usd: 350, bdt: 40000 },
    ],
  },
  {
    id: 'ai',
    label: 'AI & automation',
    blurb: 'Chat, workflow or voice booking',
    tiers: [
      { name: 'AI Concierge', usd: 200, bdt: 23000 },
      { name: 'AI Autopilot', usd: 250, bdt: 28000 },
      { name: 'AI Receptionist', usd: 350, bdt: 40000 },
    ],
  },
  {
    id: 'ecommerce',
    label: 'Online store',
    blurb: 'Catalog, checkout, orders',
    tiers: [
      { name: 'Starter Store', usd: 450, bdt: 50000 },
      { name: 'Store + AI Catalogue', usd: 600, bdt: 68000 },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile app',
    blurb: 'Flutter · Android + iOS',
    tiers: [
      { name: 'Mobile MVP', usd: 350, bdt: 40000 },
      { name: 'Dual Mobile (iOS + Android)', usd: 800, bdt: 90000 },
    ],
  },
  {
    id: 'webapp',
    label: 'Web app / SaaS',
    blurb: 'Dashboard, portal or SaaS',
    tiers: [
      { name: 'Focused Web MVP', usd: 500, bdt: 55000 },
      { name: 'SaaS + Billing', usd: 900, bdt: 100000 },
    ],
  },
];

export const ESTIMATE_ADDONS: { name: string; usd: number; bdt: number; note: string }[] = [
  { name: 'AI Website & WhatsApp Concierge', usd: 150, bdt: 16000, note: 'Answers from your content, 24/7' },
  { name: 'Instant Telegram & WhatsApp Lead Alerts', usd: 70, bdt: 7500, note: 'New inquiries to your phone' },
  { name: 'AI Product Copy & SEO Generator', usd: 100, bdt: 11000, note: 'Product copy + meta tags' },
  { name: 'Easy Visual Blog & CMS Editor', usd: 130, bdt: 14000, note: 'Edit content without code' },
  { name: 'Multi-Language Switcher (EN + BN/AR/ES)', usd: 100, bdt: 11000, note: 'Language toggle' },
  { name: 'Live Calendar Booking Sync', usd: 100, bdt: 11000, note: 'Google Calendar / Cal.com' },
  { name: 'Payment Gateway Integration', usd: 80, bdt: 8500, note: 'Stripe, PayPal, bKash, Nagad' },
  { name: 'Courier API Dispatch Integration', usd: 80, bdt: 8500, note: 'Pathao, Steadfast, DHL' },
];

export const CARE_PLANS: { name: string; usd: number; bdt: number; desc: string }[] = [
  { name: 'Self-managed', usd: 0, bdt: 0, desc: 'Code, docs, 30-day fixes.' },
  { name: 'Shield Care', usd: 20, bdt: 2000, desc: 'Backups, patches, SSL + domain renewals.' },
  { name: 'Growth Partner', usd: 60, bdt: 6000, desc: 'Shield + priority support, 2h edits/mo.' },
];

/* -------------------------------------------------------------------------- */
/* Hosting & VPS Infrastructure                                               */
/* -------------------------------------------------------------------------- */

export type InfraKind = 'shared' | 'vps';
export type PurchaseMode = 'managed' | 'direct';

export interface InfraPlan {
  id: string;
  kind: InfraKind;
  name: string;
  tag: string;
  /** Exact Hostinger promotional monthly equivalent rate. */
  monthlyUsd: number;
  monthlyBdt: number;
  specs: string[];
  terms: number[];
  bestFor: string;
}

export const INFRA_PLANS: InfraPlan[] = [
  {
    id: 'premium',
    kind: 'shared',
    name: 'Premium Web Hosting',
    tag: 'Starter',
    monthlyUsd: 3,
    monthlyBdt: toBdt(3),
    specs: ['Up to 100 websites', '100 GB SSD storage', 'Free SSL certificate', 'Weekly automated backups'],
    terms: [1, 2, 3, 4],
    bestFor: 'Landing pages, portfolios & brochure websites',
  },
  {
    id: 'business',
    kind: 'shared',
    name: 'Business Web Hosting',
    tag: 'Most Popular',
    monthlyUsd: 4,
    monthlyBdt: toBdt(4),
    specs: ['Up to 100 websites', '200 GB NVMe storage', 'Free CDN & free domain (year 1)', 'Daily automated backups'],
    terms: [1, 2, 3, 4],
    bestFor: 'Growing company websites, blogs & online stores',
  },
  {
    id: 'kvm1',
    kind: 'vps',
    name: 'VPS Server · KVM 1',
    tag: 'Starter Server',
    monthlyUsd: 6.5,
    monthlyBdt: toBdt(6.5),
    specs: ['1 vCPU core', '4 GB RAM', '50 GB NVMe storage', '4 TB monthly bandwidth'],
    terms: [1, 2],
    bestFor: 'One lightweight web app, custom API, or staging server',
  },
  {
    id: 'kvm2',
    kind: 'vps',
    name: 'VPS Server · KVM 2',
    tag: 'Recommended for Apps',
    monthlyUsd: 9,
    monthlyBdt: toBdt(9),
    specs: ['2 vCPU cores', '8 GB RAM', '100 GB NVMe storage', '8 TB monthly bandwidth'],
    terms: [1, 2],
    bestFor: 'Production web apps, Docker containers & databases',
  },
  {
    id: 'kvm4',
    kind: 'vps',
    name: 'VPS Server · KVM 4',
    tag: 'Heavy Workloads',
    monthlyUsd: 13,
    monthlyBdt: toBdt(13),
    specs: ['4 vCPU cores', '16 GB RAM', '200 GB NVMe storage', '16 TB monthly bandwidth'],
    terms: [1, 2],
    bestFor: 'High-traffic platforms, AI workers & multiple services',
  },
];

/**
 * Service fees for setup, deployment, and management:
 * - Studio-managed setup covers plan arrangement, server provisioning, domain linking,
 *   SSL/DNS, deployment, and renewal reminders during the chosen prepaid term.
 * - Direct-purchase setup covers technical deployment, DNS connection, SSL setup, and handover.
 */
export const MANAGED_SERVICE_FEE_USD: Record<InfraKind, number> = { shared: 50, vps: 90 };
export const MANAGED_SERVICE_FEE_BDT: Record<InfraKind, number> = { shared: toBdt(50), vps: toBdt(90) };

export const DIRECT_DEPLOY_FEE_USD: Record<InfraKind, number> = { shared: 35, vps: 60 };
export const DIRECT_DEPLOY_FEE_BDT: Record<InfraKind, number> = { shared: toBdt(35), vps: toBdt(60) };

export const money = (usd: number, bdt: number, currency: Currency) =>
  currency === 'USD' ? `$${usd}` : `৳${bdt.toLocaleString('en-US')}`;

export const money2 = (usd: number, bdt: number, currency: Currency) =>
  currency === 'USD'
    ? `$${Number(usd.toFixed(1))}`
    : `৳${bdt.toLocaleString('en-US')}`;
