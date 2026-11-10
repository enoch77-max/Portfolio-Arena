import { useState } from 'react';
import { ArrowUpRight, Calculator } from 'lucide-react';
import type { Currency } from '../../types';
import { listPrice, PLAN_TO_BUILD, type BuildKind } from '../../data/builder';
import SectionHead from '../ui/SectionHead';
import { Doodle, Tile, type DoodleName, type Tone } from '../ui/Doodle';

interface Plan {
  name: string;
  short: string;
  price: number;
  bdtPrice: number;
  days: string;
  bestFor: string;
  features: string[];
  formType: string;
  featured?: boolean;
}

const WEB: Plan[] = [
  { name: 'Launch', short: 'Launch', price: 180, bdtPrice: 20000, days: '5–7 days', bestFor: 'Landing page · Personal brand', formType: 'Website', features: ['Up to 5 sections', 'Mobile-first design', 'WhatsApp / contact form', 'SEO + source files'] },
  { name: 'Business Hub', short: 'Business', price: 350, bdtPrice: 40000, days: '8–14 days', bestFor: 'Company · Service brand', formType: 'Website', featured: true, features: ['Up to 12 pages', 'CMS or blog', 'Booking + lead routing', '30-day support'] },
  { name: 'Commerce', short: 'Commerce', price: 450, bdtPrice: 50000, days: '10–14 days', bestFor: 'Focused online store', formType: 'E-Commerce', features: ['Catalog + checkout', 'Stripe / bKash / Nagad', 'Order dashboard', 'Dispatch alerts'] },
];

const AI: Plan[] = [
  { name: 'AI Concierge', short: 'AI chat', price: 200, bdtPrice: 23000, days: '4–7 days', bestFor: 'FAQs · Lead capture', formType: 'AI System', features: ['Website chat', 'Your approved content', 'Tested guardrails', 'Human handoff'] },
  { name: 'AI Autopilot', short: 'Autopilot', price: 250, bdtPrice: 28000, days: '5–10 days', bestFor: 'Admin · Follow-ups', formType: 'AI System', featured: true, features: ['2–4 linked tools', 'AI summaries + drafts', 'Document extraction', 'Approval checkpoints'] },
  { name: 'AI Receptionist', short: 'Voice AI', price: 350, bdtPrice: 40000, days: '7–10 days', bestFor: 'Appointment businesses', formType: 'AI System', features: ['Custom voice + flow', 'Live calendar booking', 'Call summary to phone', 'Escalate to a person'] },
];

const APPS: Plan[] = [
  { name: 'Mobile MVP', short: 'Mobile MVP', price: 350, bdtPrice: 40000, days: '10–14 days', bestFor: 'Testing one app idea', formType: 'Mobile App', features: ['Up to 10 screens', 'Flutter + test build', 'Auth, data, offline', 'Store guidance'] },
  { name: 'Web App MVP', short: 'Web MVP', price: 500, bdtPrice: 55000, days: '10–18 days', bestFor: 'Portal · Dashboard · AI tool', formType: 'Web App', featured: true, features: ['One full user journey', 'Auth, roles, database', 'Live staging', 'Deploy + repo'] },
  { name: 'Dual Mobile', short: 'Dual mobile', price: 800, bdtPrice: 90000, days: '14–21 days', bestFor: 'iOS + Android launch', formType: 'Mobile App', features: ['One iOS + Android codebase', 'Push + offline', 'TestFlight + APK builds', 'Store submission'] },
];

// Mirrors CARE_PLANS in data/estimate.ts so the pricing card and the estimator never disagree.
const CARE: { name: string; usd: number; bdt: number; detail: string; icon: DoodleName; tone: Tone }[] = [
  { name: 'Self-serve', usd: 0, bdt: 0, detail: 'Everything handed over. No plan needed.', icon: 'key', tone: 'blue' },
  { name: 'Shield', usd: 20, bdt: 2000, detail: 'Backups, updates and uptime checks.', icon: 'shield', tone: 'mint' },
  { name: 'Growth', usd: 60, bdt: 6000, detail: 'Priority support + 2h of edits a month.', icon: 'rocket', tone: 'coral' },
];

const TAB_TONE: Record<'web' | 'ai' | 'apps', Tone> = { web: 'blue', ai: 'lilac', apps: 'coral' };

export default function Pricing({
  currency = 'USD',
  onCurrencyChange,
  onEstimate,
  onStart,
}: {
  currency?: Currency;
  onCurrencyChange?: (c: Currency) => void;
  onEstimate?: () => void;
  onStart?: (kind: BuildKind, tier: string) => void;
}) {
  const [tab, setTab] = useState<'web' | 'ai' | 'apps'>('web');
  const [localCurrency, setLocalCurrency] = useState<Currency>('USD');
  const activeCurrency = onCurrencyChange ? currency : localCurrency;
  const plans = tab === 'web' ? WEB : tab === 'ai' ? AI : APPS;
  const money = (usd: number, bdt: number) => activeCurrency === 'USD' ? `$${usd}` : `৳${bdt.toLocaleString('en-US')}`;

  return (
    <section id="pricing" className="sec pricing-section">
      <div className="shell">
        <SectionHead index="07" label="Starting prices" aside="Fixed. 50/50." />
        <div className="pricing-head" data-reveal>
          <div>
            <h2 className="t-h2">Clear scope.<br /><span className="text-red">Clear price.</span></h2>
            <p className="t-body">Website, app and AI project costs from a single starting figure. <b>Your final price is agreed in writing</b> before work begins.</p>
          </div>
          <div className="pricing-controls">
            <div className="segmented" role="tablist" aria-label="Pricing category">
              {([['web', 'Websites'], ['ai', 'AI & automation'], ['apps', 'Apps']] as const).map(([key, label]) => (
                <button type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)} key={key}>{label}</button>
              ))}
            </div>
            <div className="segmented segmented--small" aria-label="Currency">
              {(['USD', 'BDT'] as const).map((c) => <button type="button" aria-pressed={activeCurrency === c} onClick={() => onCurrencyChange ? onCurrencyChange(c) : setLocalCurrency(c)} key={c}>{c}</button>)}
            </div>
          </div>
        </div>

        <div data-reveal>
          <div className={`price-grid tone-${TAB_TONE[tab]}`} data-tab={tab} key={tab}>
          {plans.map((plan) => (
            <article className={`price-card ${plan.featured ? 'is-featured' : ''}`} key={plan.name}>
              <div className="price-card__top"><span>{plan.days}</span>{plan.featured && <strong>Balanced scope</strong>}</div>
              <h3>{plan.name}</h3>
              <p className="price-card__fit">{plan.bestFor}</p>
              <div className="price-card__price"><small>from</small><strong>{money(plan.price, plan.bdtPrice)}</strong><span>project</span><s>{money(listPrice(plan.price), listPrice(plan.bdtPrice))}</s></div>
              <ul>{plan.features.map((feature) => <li key={feature}><Doodle name="check" tone={TAB_TONE[tab]} size={15} />{feature}</li>)}</ul>
              <button type="button" className={`btn-small ${plan.featured ? 'btn-small--red' : 'btn-small--dark'}`} onClick={() => { const b = PLAN_TO_BUILD[plan.name]; if (b) onStart?.(b[0], b[1]); }}>
                Start with {plan.short}<ArrowUpRight size={14} aria-hidden />
              </button>
            </article>
          ))}
        </div>
        </div>

        <div className="pricing-footer" data-reveal>
          <ul className="pricing-promises chip-row chip-row--4">
            <li className="dchip"><Tile name="doc" tone="blue" size={22} /><span>Scope in writing</span></li>
            <li className="dchip"><Tile name="wallet" tone="yellow" size={22} /><span>50 / 50 payment</span></li>
            <li className="dchip"><Tile name="key" tone="mint" size={22} /><span>You own the code</span></li>
            <li className="dchip"><Tile name="shield" tone="coral" size={22} /><span>30 days of fixes</span></li>
          </ul>
          {onEstimate && <button type="button" onClick={onEstimate} className="text-link"><Calculator size={14} />Custom estimate <ArrowUpRight size={13} /></button>}
        </div>

        <div id="care" className="care-row" data-reveal>
          <div className="care-row__intro"><span className="t-label text-red">After launch</span><h3>Care is optional.</h3></div>
          {CARE.map((item) => <div className={`care-option tone-${item.tone}`} key={item.name}><Tile name={item.icon} tone={item.tone} size={32} /><strong>{item.name}</strong><span>{item.usd === 0 ? money(0, 0) : `${money(item.usd, item.bdt)}/mo`}</span><p>{item.detail}</p></div>)}
        </div>
      </div>
    </section>
  );
}
