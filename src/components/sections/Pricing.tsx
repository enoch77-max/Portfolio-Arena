import { useState } from 'react';
import { ArrowUpRight, Check, Calculator } from 'lucide-react';
import type { Currency } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';
import SectionHead from '../ui/SectionHead';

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
  { name: 'Launch', short: 'Launch', price: 180, bdtPrice: 20000, days: '5–7 days', bestFor: 'A landing page or personal brand', formType: 'Website', features: ['Up to 5 focused sections', 'Mobile-first custom design', 'Contact or WhatsApp enquiry', 'SEO basics + source handover'] },
  { name: 'Business Hub', short: 'Business', price: 350, bdtPrice: 40000, days: '8–14 days', bestFor: 'A growing company or service brand', formType: 'Website', featured: true, features: ['Up to 12 custom pages', 'CMS or blog setup', 'Booking and lead routing', 'Performance polish + 30d support'] },
  { name: 'Commerce', short: 'Commerce', price: 450, bdtPrice: 50000, days: '10–14 days', bestFor: 'A focused online store', formType: 'E-Commerce', features: ['Catalog, cart and checkout', 'Stripe or bKash / Nagad', 'Order and inventory dashboard', 'Dispatch and order alerts'] },
];

const AI: Plan[] = [
  { name: 'AI Concierge', short: 'AI chat', price: 200, bdtPrice: 23000, days: '4–7 days', bestFor: 'Routine questions and lead capture', formType: 'AI System', features: ['Website chat experience', 'Your approved knowledge', 'Test cases and guardrails', 'Human WhatsApp handoff'] },
  { name: 'AI Autopilot', short: 'Autopilot', price: 250, bdtPrice: 28000, days: '5–10 days', bestFor: 'Repetitive admin and follow-ups', formType: 'AI System', featured: true, features: ['Two to four connected tools', 'AI summaries and drafts', 'Document data extraction', 'Human approval checkpoints'] },
  { name: 'AI Receptionist', short: 'Voice AI', price: 350, bdtPrice: 40000, days: '7–10 days', bestFor: 'Appointment-based businesses', formType: 'AI System', features: ['Custom voice and call flow', 'Live calendar booking', 'Call summary to your phone', 'Escalation to a person'] },
];

const APPS: Plan[] = [
  { name: 'Mobile MVP', short: 'Mobile MVP', price: 350, bdtPrice: 40000, days: '10–14 days', bestFor: 'Testing one focused app idea', formType: 'Mobile App', features: ['Up to 10 agreed screens', 'Flutter app and test build', 'Auth, data and offline basics', 'Source and submission guidance'] },
  { name: 'Web App MVP', short: 'Web MVP', price: 500, bdtPrice: 55000, days: '10–18 days', bestFor: 'A portal, dashboard or AI tool', formType: 'Web App', featured: true, features: ['One complete user journey', 'Auth, roles and database', 'Live staging for review', 'Deployment and repository'] },
  { name: 'Dual Mobile', short: 'Dual mobile', price: 800, bdtPrice: 90000, days: '14–21 days', bestFor: 'Launching on both app stores', formType: 'Mobile App', features: ['iOS and Android codebase', 'Push and offline support', 'TestFlight and Android builds', 'Store submission support'] },
];

const CARE = [
  { name: 'Self-managed', price: '$0', detail: 'Code, docs and 30 days of fixes.' },
  { name: 'Shield', price: '$20/mo', detail: 'Backups, updates and uptime checks.' },
  { name: 'Growth', price: '$60/mo', detail: 'Shield + priority support and 2h edits.' },
];

export default function Pricing({
  currency = 'USD',
  onCurrencyChange,
  onEstimate,
  onContact,
}: {
  currency?: Currency;
  onCurrencyChange?: (c: Currency) => void;
  onEstimate?: () => void;
  onContact?: (payload: FormBriefPayload) => void;
}) {
  const [tab, setTab] = useState<'web' | 'ai' | 'apps'>('web');
  const [localCurrency, setLocalCurrency] = useState<Currency>('USD');
  const activeCurrency = onCurrencyChange ? currency : localCurrency;
  const plans = tab === 'web' ? WEB : tab === 'ai' ? AI : APPS;
  const money = (usd: number, bdt: number) => activeCurrency === 'USD' ? `$${usd}` : `৳${bdt.toLocaleString('en-US')}`;

  return (
    <section id="pricing" className="sec pricing-section">
      <div className="shell">
        <SectionHead index="06" label="Starting prices" aside="Written scope. 50/50 milestones." />
        <div className="pricing-head" data-reveal>
          <div>
            <h2 className="t-h2">Clear scope.<br /><span className="text-red">Clear starting price.</span></h2>
            <p className="t-body">Focused first releases with custom design and a documented handover. Your final price is agreed in writing before work begins.</p>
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

        <div className="price-grid" data-reveal>
          {plans.map((plan) => (
            <article className={`price-card ${plan.featured ? 'is-featured' : ''}`} key={plan.name}>
              <div className="price-card__top"><span>{plan.days}</span>{plan.featured && <strong>Balanced scope</strong>}</div>
              <h3>{plan.name}</h3>
              <p className="price-card__fit">{plan.bestFor}</p>
              <div className="price-card__price"><small>from</small><strong>{money(plan.price, plan.bdtPrice)}</strong><span>project</span></div>
              <ul>{plan.features.map((feature) => <li key={feature}><Check size={13} aria-hidden />{feature}</li>)}</ul>
              <button type="button" className={`btn-small ${plan.featured ? 'btn-small--red' : 'btn-small--dark'}`} onClick={() => onContact?.({ type: plan.formType, budget: plan.price < 200 ? 'Under $200' : plan.price <= 500 ? '$200–$500' : '$500–$1,000', message: `Hello Rymthos team — I'm interested in the ${plan.name} starting scope (from ${money(plan.price, plan.bdtPrice)}). My project goal is: ` })}>
                Choose {plan.short}<ArrowUpRight size={14} aria-hidden />
              </button>
            </article>
          ))}
        </div>

        <div className="pricing-footer" data-reveal>
          <p><strong>Every package:</strong> written scope · 50% to start, 50% after you approve the preview · full code ownership · 30 days of defect support.</p>
          {onEstimate && <button type="button" onClick={onEstimate} className="text-link"><Calculator size={14} />Build a custom estimate <ArrowUpRight size={13} /></button>}
        </div>

        <div id="care" className="care-row" data-reveal>
          <div className="care-row__intro"><span className="t-label text-red">After launch</span><h3>Care only if you want it.</h3><p>No subscription required.</p></div>
          {CARE.map((item) => <div className="care-option" key={item.name}><strong>{item.name}</strong><span>{item.price}</span><p>{item.detail}</p></div>)}
        </div>
      </div>
    </section>
  );
}
