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
const env = (import.meta as ImportMeta & { env?: Record<string, string> }).env ?? {};
export const HOSTINGER_WEB_PARTNER_ACTIVE = Boolean(env.VITE_HOSTINGER_WEB?.trim());
export const HOSTINGER_VPS_PARTNER_ACTIVE = Boolean(env.VITE_HOSTINGER_VPS?.trim());
export const HOSTINGER_AFFILIATE_URL =
  env.VITE_HOSTINGER_WEB || 'https://www.hostinger.com/web-hosting';
export const HOSTINGER_VPS_URL =
  env.VITE_HOSTINGER_VPS || 'https://www.hostinger.com/vps-hosting';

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
    blurb: 'Landing page, personal brand, or company website',
    tiers: [
      { name: 'Launch Page', usd: 180, bdt: 20000 },
      { name: 'Business Hub', usd: 350, bdt: 40000 },
    ],
  },
  {
    id: 'ai',
    label: 'AI & automation',
    blurb: 'Chat concierge, workflow autopilot, or voice booking',
    tiers: [
      { name: 'AI Concierge', usd: 200, bdt: 23000 },
      { name: 'AI Autopilot', usd: 250, bdt: 28000 },
      { name: 'AI Receptionist', usd: 350, bdt: 40000 },
    ],
  },
  {
    id: 'ecommerce',
    label: 'Online store',
    blurb: 'Product catalogue, checkout, and order workflow',
    tiers: [
      { name: 'Starter Store', usd: 450, bdt: 50000 },
      { name: 'Store + AI Catalogue', usd: 600, bdt: 68000 },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile app',
    blurb: 'Flutter app for Android & iOS from one codebase',
    tiers: [
      { name: 'Mobile MVP', usd: 350, bdt: 40000 },
      { name: 'Dual Mobile (iOS + Android)', usd: 800, bdt: 90000 },
    ],
  },
  {
    id: 'webapp',
    label: 'Web app / SaaS',
    blurb: 'Client dashboard, custom portal, or SaaS MVP',
    tiers: [
      { name: 'Focused Web MVP', usd: 500, bdt: 55000 },
      { name: 'SaaS + Billing', usd: 900, bdt: 100000 },
    ],
  },
];

export const ESTIMATE_ADDONS: { name: string; usd: number; bdt: number; note: string }[] = [
  { name: 'AI Website & WhatsApp Concierge', usd: 150, bdt: 16000, note: 'Answers customer questions from your documents 24/7' },
  { name: 'Instant Telegram & WhatsApp Lead Alerts', usd: 70, bdt: 7500, note: 'Sends new inquiries straight to your phone in seconds' },
  { name: 'AI Product Copy & SEO Generator', usd: 100, bdt: 11000, note: 'Writes persuasive descriptions and meta tags automatically' },
  { name: 'Easy Visual Blog & CMS Editor', usd: 130, bdt: 14000, note: 'Update text, photos, and articles without touching code' },
  { name: 'Multi-Language Switcher (EN + BN/AR/ES)', usd: 100, bdt: 11000, note: 'Bilingual toggle with clean localized typography' },
  { name: 'Live Calendar Booking Sync', usd: 100, bdt: 11000, note: 'Connects Google Calendar or Cal.com for appointment slots' },
  { name: 'Payment Gateway Integration', usd: 80, bdt: 8500, note: 'Stripe, PayPal, bKash, or Nagad checkout rails' },
  { name: 'Courier API Dispatch Integration', usd: 80, bdt: 8500, note: 'One-click shipment booking with Pathao, Steadfast, or DHL' },
];

export const CARE_PLANS: { name: string; usd: number; bdt: number; desc: string }[] = [
  { name: 'Self-managed', usd: 0, bdt: 0, desc: 'Full code, documentation, and 30 days of free bug fixes. No ongoing plan required.' },
  { name: 'Shield Care', usd: 20, bdt: 2000, desc: 'Hosting watch, daily backups, security patches, and automated SSL/domain renewals.' },
  { name: 'Growth Partner', usd: 60, bdt: 6000, desc: 'Everything in Shield Care plus priority WhatsApp support, speed tuning, and 2 hours of edits every month.' },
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
