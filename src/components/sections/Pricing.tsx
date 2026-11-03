import { useState } from 'react';
import type { Currency } from '../../types';
import SectionHead from '../ui/SectionHead';

interface Plan {
  name: string;
  price: number;
  bdtPrice: number;
  market: string;
  bdtMarket: string;
  days: string;
  desc: string;
  features: string[];
  cut: string[];
  featured?: boolean;
}

function getPlanFeatures(p: Plan, currency: Currency): string[] {
  if (p.name === 'E-Commerce') {
    return currency === 'USD'
      ? [
          'Unlimited products & inventory',
          'Stripe, PayPal, Apple Pay, Google Pay & Cards',
          'Automated shipping & courier dispatch flow',
          'Admin sales dashboard',
          'Discount & coupon engine',
          'Unlimited revision rounds',
        ]
      : [
          'Unlimited products & inventory',
          'bKash, Nagad, Rocket, Cards (Visa/MC) & COD',
          'Steadfast, Pathao & RedX courier API dispatch',
          'Admin sales dashboard',
          'Discount & coupon engine',
          'Unlimited revision rounds',
        ];
  }
  return p.features;
}

const web: Plan[] = [
  {
    name: 'Starter',
    price: 179,
    bdtPrice: 19990,
    market: '$800+',
    bdtMarket: '৳85,000+',
    days: '7–10 days',
    desc: 'Portfolio, landing page, or high-trust personal brand site.',
    features: [
      'Up to 5 custom pages',
      'Mobile-first responsive design',
      'Contact form + Google Map',
      'On-page SEO structure',
      '2 revision rounds',
    ],
    cut: ['Headless CMS', 'E-commerce checkout'],
  },
  {
    name: 'Business',
    price: 349,
    bdtPrice: 39990,
    market: '$2,500+',
    bdtMarket: '৳280,000+',
    days: '10–14 days',
    featured: true,
    desc: 'Conversion-focused marketing hub for growing brands and companies.',
    features: [
      'Up to 15 pages',
      'Headless CMS + blog',
      'Lead capture & analytics',
      'Sub-second speed optimization',
      'Polished micro-animations',
      '5 revision rounds',
    ],
    cut: ['E-commerce checkout'],
  },
  {
    name: 'E-Commerce',
    price: 499,
    bdtPrice: 54990,
    market: '$3,500+',
    bdtMarket: '৳400,000+',
    days: '10–14 days',
    desc: 'A complete store processing real payments and dispatching orders from day one.',
    features: [
      'Unlimited products & inventory',
      'Stripe / PayPal / bKash / Nagad',
      'Courier & order dispatch flow',
      'Admin sales dashboard',
      'Discount & coupon engine',
      'Unlimited revision rounds',
    ],
    cut: [],
  },
];

const mobile: Plan[] = [
  {
    name: 'Android App',
    price: 349,
    bdtPrice: 39990,
    market: '$3,000+',
    bdtMarket: '৳350,000+',
    days: '7–10 days',
    desc: 'Single-platform Android app engineered for reach in Native Kotlin or Flutter with rapid Play Store deployment.',
    features: [
      'Android (Google Play)',
      'Native Kotlin or Flutter',
      'Up to 10 screens',
      'Push notifications',
      'Auth + cloud database',
      'Offline mode (SQLite)',
      'Play Store submission support',
      '3 revisions',
    ],
    cut: ['Apple App Store'],
  },
  {
    name: 'iOS App',
    price: 499,
    bdtPrice: 54990,
    market: '$4,500+',
    bdtMarket: '৳500,000+',
    days: '10–14 days',
    desc: 'Bespoke iOS app built to strict Apple Human Interface Guidelines in Flutter or React Native.',
    features: [
      'Apple iOS App Store',
      'Flutter or React Native',
      'Up to 10 screens',
      'Apple HIG compliance',
      'TestFlight staging build',
      'Auth + cloud database',
      'App Store submission support',
      '3 revisions',
    ],
    cut: ['Google Play Store'],
  },
  {
    name: 'iOS + Android',
    price: 799,
    bdtPrice: 89990,
    market: '$8,000+',
    bdtMarket: '৳900,000+',
    days: '14–21 days',
    featured: true,
    desc: 'Both platforms, every feature users expect, published end-to-end with unified Flutter or React Native engine.',
    features: [
      'Both iOS + Android',
      'Unified Flutter or React Native',
      'Unlimited screens',
      'Push notifications on both',
      'Auth + realtime database',
      'Offline local storage',
      'Both stores submission support',
      '5 revisions',
    ],
    cut: [],
  },
];

export default function Pricing({
  currency = 'USD',
  onCurrencyChange,
  onEstimate,
}: {
  currency?: Currency;
  onCurrencyChange?: (c: Currency) => void;
  onEstimate: () => void;
}) {
  const [tab, setTab] = useState<'web' | 'mobile'>('web');
  const [localCurrency, setLocalCurrency] = useState<Currency>('USD');
  const activeCurrency = onCurrencyChange ? currency : localCurrency;
  const setCurr = (c: Currency) => (onCurrencyChange ? onCurrencyChange(c) : setLocalCurrency(c));

  const plans = tab === 'web' ? web : mobile;

  const compare = [
    [
      'Typical agency',
      activeCurrency === 'USD' ? '$3,000–$10,000' : '৳350,000–৳1,000,000',
      '2–4 months',
    ],
    [
      'Freelance platforms',
      activeCurrency === 'USD' ? '$500–$2,000' : '৳60,000–৳240,000',
      'Unpredictable',
    ],
    [
      'Template resellers',
      activeCurrency === 'USD' ? '$200–$600' : '৳25,000–৳70,000',
      'Generic output',
    ],
    [
      'Rymthos Dev',
      tab === 'web'
        ? activeCurrency === 'USD'
          ? 'From $179'
          : 'From ৳19,990'
        : activeCurrency === 'USD'
          ? 'From $349'
          : 'From ৳39,990',
      tab === 'web' ? '7–14 days' : '7–21 days',
    ],
  ];

  const go = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="pricing" className="sec border-t border-line">
      <div className="shell">
        <SectionHead index="07" label="Pricing" aside="Flat fees. Zero hourly surprises." />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="t-h2">
              Agency craft.
              <br />
              <span className="text-red">Startup price.</span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="t-body max-w-[42ch] text-[0.9375rem]">
              Built with modern, AI-accelerated engineering to ship in days what legacy agencies
              take months to deliver. Every number below is a published starting point.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex border border-line-3">
                {(['web', 'mobile'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`t-label px-4 py-2 transition-colors ${
                      tab === t ? 'bg-ink text-paper' : 'text-mut hover:text-ink'
                    }`}
                  >
                    {t === 'web' ? 'Websites' : 'Mobile apps'}
                  </button>
                ))}
              </div>
              <div className="inline-flex border border-line-3">
                {(['USD', 'BDT'] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurr(c)}
                    className={`t-label px-3 py-2 transition-colors ${
                      activeCurrency === c ? 'bg-red text-white' : 'text-mut hover:text-ink'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* plans */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`card-lift relative flex flex-col border p-7 ${
                p.featured ? 'border-ink bg-ink text-paper' : 'border-line-3 bg-white'
              }`}
            >
              {p.featured && (
                <span className="t-label absolute -top-2.5 left-7 bg-red px-2 py-1 text-white">
                  Most popular
                </span>
              )}
              <div className="flex items-baseline justify-between gap-3">
                <h3 className={`font-display text-[1.375rem] font-bold tracking-[-0.03em] ${p.featured ? 'text-paper' : 'text-ink'}`}>
                  {p.name}
                </h3>
                <span className={`t-label ${p.featured ? 'text-paper/45' : 'text-mut-2'} normal-case line-through`}>
                  {activeCurrency === 'USD' ? p.market : p.bdtMarket}
                </span>
              </div>
              <p className={`t-body mt-2 text-[0.875rem] ${p.featured ? 'text-paper/60' : ''}`}>
                {p.desc}
              </p>

              <div className="mt-6 flex items-end gap-2">
                <span className="font-display text-[2.75rem] leading-none font-extrabold tracking-[-0.045em] tabular">
                  {activeCurrency === 'USD' ? `$${p.price}` : `৳${p.bdtPrice.toLocaleString()}`}
                </span>
                <span className={`pb-1.5 text-[0.8125rem] ${p.featured ? 'text-paper/45' : 'text-mut-2'}`}>
                  one-time
                </span>
              </div>
              <p className={`t-label mt-2 ${p.featured ? 'text-red' : 'text-red'}`}>{p.days}</p>

              <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-5 ${p.featured ? 'border-paper/15' : 'border-line'}`}>
                {getPlanFeatures(p, activeCurrency).map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[0.875rem] leading-relaxed">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke={p.featured ? '#e33225' : '#e33225'}
                      strokeWidth="2.2"
                      strokeLinecap="square"
                      className="mt-[3px] shrink-0"
                      aria-hidden
                    >
                      <path d="M2.5 8.5l3.5 3.5 7.5-8" />
                    </svg>
                    <span className={p.featured ? 'text-paper/85' : 'text-ink'}>{f}</span>
                  </li>
                ))}
                {p.cut.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-2.5 text-[0.875rem] line-through ${p.featured ? 'text-paper/35' : 'text-mut-2'}`}
                  >
                    <svg width="12" height="12" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.8" className="mt-[3px] shrink-0" aria-hidden>
                      <path d="M3 3l10 10M13 3L3 13" />
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={go}
                className={`group mt-7 flex w-full items-center justify-between gap-3 px-4 py-3 text-[0.9375rem] font-semibold transition-colors ${
                  p.featured
                    ? 'bg-red text-white hover:bg-red-ink'
                    : 'bg-ink text-paper hover:bg-red'
                }`}
              >
                Start {p.name}
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* comparison table */}
        <div className="stick-lg relative mt-14 overflow-hidden rounded-[18px] bg-white">
          <div className="t-label border-b-2 border-ink bg-paper-2 px-4 py-3 text-mut sm:px-6">
            {tab === 'web'
              ? 'Market comparison · average business software & website'
              : 'Market comparison · custom mobile app development'}
          </div>
          <div className="divide-y divide-line">
            {compare.slice(0, 3).map(([who, price, time]) => (
              <div
                key={who}
                className="grid grid-cols-[1.35fr_1.1fr_0.95fr] items-center gap-2 px-4 py-3.5 text-[0.8125rem] sm:grid-cols-3 sm:px-6 sm:text-[0.875rem]"
              >
                <span className="font-semibold text-ink">{who}</span>
                <span className="tabular text-mut">{price}</span>
                <span className="text-right text-mut">{time}</span>
              </div>
            ))}
          </div>
          <div className="p-2 sm:p-2.5 pt-0">
            <div className="grid grid-cols-[1.35fr_1.1fr_0.95fr] items-center gap-2 rounded-[12px] bg-ink px-4 py-3 text-[0.8125rem] text-paper shadow-sm sm:grid-cols-3 sm:px-5 sm:text-[0.875rem]">
              <div className="flex items-center gap-2">
                <span className="font-bold text-paper">{compare[3][0]}</span>
                <span className="hidden rounded-[4px] bg-red px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-white uppercase sm:inline-block">
                  Verified
                </span>
              </div>
              <span className="tabular font-medium text-paper">{compare[3][1]}</span>
              <span className="text-right font-bold text-red">{compare[3][2]}</span>
            </div>
          </div>
        </div>

        {/* calculator CTA */}
        <div className="mt-6 flex flex-col gap-5 border border-ink bg-paper-2 p-6 md:flex-row md:items-center md:justify-between lg:p-8">
          <div>
            <p className="font-display text-[1.25rem] font-bold tracking-[-0.03em] text-ink">
              Want the full picture?
            </p>
            <p className="t-body mt-1.5 max-w-[52ch] text-[0.875rem]">
              Mix plans, add-ons, care, and hosting in the interactive calculator and see your exact
              number before you ever talk to me.
            </p>
          </div>
          <button onClick={onEstimate} className="btn-primary shrink-0">
            Open the calculator
            <span className="btn-primary__arrow">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" aria-hidden>
                <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
