import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Globe,
  Mail,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  ShoppingCart,
  ExternalLink,
} from 'lucide-react';
import type { Currency } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';
import { EMAIL, WA_NUMBER } from '../../lib/lead';
import {
  BUILD_TYPES,
  CARE_PLANS,
  DIRECT_DEPLOY_FEE_BDT,
  DIRECT_DEPLOY_FEE_USD,
  ESTIMATE_ADDONS,
  HOSTINGER_AFFILIATE_URL,
  HOSTINGER_WEB_PARTNER_ACTIVE,
  HOSTINGER_VPS_PARTNER_ACTIVE,
  HOSTINGER_VPS_URL,
  INFRA_PLANS,
  MANAGED_SERVICE_FEE_BDT,
  MANAGED_SERVICE_FEE_USD,
  money,
  money2,
  type BuildType,
  type InfraKind,
  type PurchaseMode,
} from '../../data/estimate';

const TYPE_ICON: Record<BuildType, typeof Globe> = {
  website: Globe,
  ai: Sparkles,
  ecommerce: ShoppingCart,
  mobile: Smartphone,
  webapp: Code2,
};

const budgetFor = (usd: number) =>
  usd < 200 ? 'Under $200' : usd <= 500 ? '$200–$500' : usd <= 1000 ? '$500–$1,000' : '$1,000–$2,500';

const Step = ({ n, title, hint, children }: { n: string; title: string; hint?: string; children: React.ReactNode }) => (
  <section className="est-step">
    <header className="est-step__head">
      <span>{n}</span>
      <h3>{title}</h3>
      {hint && <em>{hint}</em>}
    </header>
    {children}
  </section>
);

export default function EstimatorPanel({
  currency,
  onContact,
  defaultType = 'website',
}: {
  currency: Currency;
  onContact: (payload: FormBriefPayload) => void;
  defaultType?: BuildType;
}) {
  const [type, setType] = useState<BuildType>(defaultType);
  const [tier, setTier] = useState(0);
  const [addons, setAddons] = useState<number[]>([]);
  const [infra, setInfra] = useState<InfraKind | 'none'>('shared');
  const [planId, setPlanId] = useState('business');
  const [years, setYears] = useState(1);
  const [mode, setMode] = useState<PurchaseMode>('managed');
  const [care, setCare] = useState(0);
  const [email, setEmail] = useState(false);

  const typeData = BUILD_TYPES.find((b) => b.id === type) ?? BUILD_TYPES[0];
  const tiers = typeData.tiers;
  const activeTier = tiers[Math.min(tier, tiers.length - 1)];

  const plan = INFRA_PLANS.find((p) => p.id === planId) ?? INFRA_PLANS[0];
  const availablePlans = INFRA_PLANS.filter((p) => p.kind === infra);
  const termList = infra === 'none' ? [] : plan.terms;
  const partnerLinkActive = infra === 'vps' ? HOSTINGER_VPS_PARTNER_ACTIVE : HOSTINGER_WEB_PARTNER_ACTIVE;
  const directHostingCopy = partnerLinkActive
    ? 'You pay Hostinger directly in your own account. The hosting account and renewals stay in your name. We handle deployment for the listed fee.'
    : 'You pay Hostinger directly in your own account at its published rate. Billing stays in your name. We handle deployment for the listed fee.';

  const totals = useMemo(() => {
    const build = activeTier.usd + addons.reduce((s, i) => s + ESTIMATE_ADDONS[i].usd, 0);
    const buildBdt = activeTier.bdt + addons.reduce((s, i) => s + ESTIMATE_ADDONS[i].bdt, 0);

    const isInfra = infra !== 'none';
    const serverMonthlyUsd = isInfra ? plan.monthlyUsd : 0;
    const serverMonthlyBdt = isInfra ? plan.monthlyBdt : 0;
    const serverAnnualUsd = serverMonthlyUsd * 12 * years;
    const serverAnnualBdt = serverMonthlyBdt * 12 * years;

    // Service fee based on purchase mode
    let serviceFeeUsd = 0;
    let serviceFeeBdt = 0;
    if (isInfra) {
      if (mode === 'managed') {
        serviceFeeUsd = MANAGED_SERVICE_FEE_USD[infra];
        serviceFeeBdt = MANAGED_SERVICE_FEE_BDT[infra];
      } else {
        serviceFeeUsd = DIRECT_DEPLOY_FEE_USD[infra];
        serviceFeeBdt = DIRECT_DEPLOY_FEE_BDT[infra];
      }
    }

    const careUsd = CARE_PLANS[care].usd;
    const careBdt = CARE_PLANS[care].bdt;
    const emailUsd = email ? 6 : 0;
    const emailBdt = email ? 700 : 0;

    // If client buys hosting themselves, hosting server cost is paid to Hostinger directly
    const rymthosHostingUsd = mode === 'managed' ? serverAnnualUsd : 0;
    const rymthosHostingBdt = mode === 'managed' ? serverAnnualBdt : 0;

    const upfrontUsd = Math.round(build / 2) + serviceFeeUsd + rymthosHostingUsd;
    const upfrontBdt = Math.round(buildBdt / 2) + serviceFeeBdt + rymthosHostingBdt;
    const balanceUsd = build - Math.round(build / 2);
    const balanceBdt = buildBdt - Math.round(buildBdt / 2);
    const monthlyUsd = careUsd + emailUsd;
    const monthlyBdt = careBdt + emailBdt;

    return {
      build,
      buildBdt,
      serverMonthlyUsd,
      serverMonthlyBdt,
      serverAnnualUsd,
      serverAnnualBdt,
      serviceFeeUsd,
      serviceFeeBdt,
      careUsd,
      careBdt,
      emailUsd,
      emailBdt,
      upfrontUsd,
      upfrontBdt,
      balanceUsd,
      balanceBdt,
      monthlyUsd,
      monthlyBdt,
    };
  }, [activeTier, addons, mode, infra, plan, years, care, email]);

  const M = (usd: number, bdt: number) => money(Math.round(usd), Math.round(bdt), currency);
  const M2 = (usd: number, bdt: number) => money2(usd, bdt, currency);

  const payload = (): FormBriefPayload => {
    const lines = [
      `Build package: ${typeData.label} — ${activeTier.name} (${M(totals.build, totals.buildBdt)})`,
      addons.length ? `Selected add-ons: ${addons.map((i) => ESTIMATE_ADDONS[i].name).join(', ')}` : '',
      infra === 'none'
        ? 'Hosting: Existing provider; deployment handled by the customer'
        : mode === 'managed'
          ? `Hosting: ${plan.name} arranged at Hostinger's published rate — ${M2(plan.monthlyUsd, plan.monthlyBdt)}/mo equivalent for ${years} year(s), billed upfront. Setup & term-management fee: ${M(totals.serviceFeeUsd, totals.serviceFeeBdt)}.`
          : `Hosting: You pay Hostinger directly for ${plan.name} — ${M2(plan.monthlyUsd, plan.monthlyBdt)}/mo equivalent for ${years} year(s), billed upfront. Deployment fee: ${M(totals.serviceFeeUsd, totals.serviceFeeBdt)}.${partnerLinkActive ? ' The studio may earn a referral commission at no extra cost.' : ''}`,
      `Care plan: ${CARE_PLANS[care].name}${email ? ' + business email' : ''}`,
      '',
      `One-time build sprint: ${M(totals.build, totals.buildBdt)} (50% to start / 50% after live preview approval)`,
      infra === 'none'
        ? ''
        : mode === 'managed'
          ? `Estimated amount due at project start (50% build, setup fee, and ${years}-year hosting): ${M(totals.upfrontUsd, totals.upfrontBdt)}`
          : `Estimated amount due at project start (50% build and deployment): ${M(totals.upfrontUsd, totals.upfrontBdt)}. Hostinger annual payment is separate.`,
      `Monthly care after launch: ${M(totals.monthlyUsd, totals.monthlyBdt)}/mo`,
      '',
      'Project goal and notes: ',
    ].filter(Boolean);

    return {
      type: typeData.label,
      budget: budgetFor(totals.build),
      message: lines.join('\n'),
    };
  };

  const send = () => onContact(payload());
  const whatsappText = () => `Hello Rymthos — here is the estimate configured on your website:\n\n${payload().message}`;

  return (
    <div className="estimator" data-lenis-prevent>
      <div className="estimator__grid">
        <div className="estimator__steps">
          {/* 1 — what to build */}
          <Step n="01" title="What are we building?">
            <div className="est-types">
              {BUILD_TYPES.map((b) => {
                const Icon = TYPE_ICON[b.id];
                const on = b.id === type;
                return (
                  <button key={b.id} type="button" aria-pressed={on} onClick={() => { setType(b.id); setTier(0); }} className={`est-type ${on ? 'is-on' : ''}`}>
                    <Icon size={16} strokeWidth={1.8} aria-hidden />
                    <span>{b.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="est-tiers">
              {tiers.map((t, i) => (
                <button key={t.name} type="button" aria-pressed={tier === i} onClick={() => setTier(i)} className={`est-tier ${tier === i ? 'is-on' : ''}`}>
                  <span>{t.name}</span>
                  <strong>{M(t.usd, t.bdt)}</strong>
                </button>
              ))}
            </div>
            <p className="est-note">{typeData.blurb} · 50% starts the sprint, 50% only after you test the live preview</p>
          </Step>

          {/* 2 — add-ons */}
          <Step n="02" title="Optional add-ons" hint="tap to add or remove">
            <div className="est-addons">
              {ESTIMATE_ADDONS.map((a, i) => {
                const on = addons.includes(i);
                return (
                  <button
                    key={a.name}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setAddons((prev) => (on ? prev.filter((x) => x !== i) : [...prev, i]))}
                    className={`est-addon ${on ? 'is-on' : ''}`}
                  >
                    <span className="est-check">{on && <Check size={11} strokeWidth={3} />}</span>
                    <span className="est-addon__name">
                      <strong>{a.name}</strong>
                      <small className="block text-[11px] text-mut mt-0.5">{a.note}</small>
                    </span>
                    <span className="est-addon__price">+{M(a.usd, a.bdt)}</span>
                  </button>
                );
              })}
            </div>
          </Step>

          {/* 3 — hosting / VPS / deployment */}
          <Step n="03" title="Hosting &amp; server setup" hint="exact Hostinger rate, zero markup">
            <div className="seg est-seg" role="tablist" aria-label="Hosting type">
              {([['none', 'I have hosting'], ['shared', 'Web hosting'], ['vps', 'Cloud VPS']] as const).map(([k, label]) => (
                <button key={k} type="button" role="tab" aria-selected={infra === k} onClick={() => {
                  setInfra(k);
                  const first = INFRA_PLANS.find((p) => p.kind === k);
                  if (first) { setPlanId(first.id); setYears(1); }
                }}>{label}</button>
              ))}
            </div>

            {infra !== 'none' && (
              <>
                <div className="est-plans">
                  {availablePlans.map((p) => {
                    const on = p.id === planId;
                    return (
                      <button key={p.id} type="button" aria-pressed={on} onClick={() => { setPlanId(p.id); setYears(Math.min(years, p.terms[p.terms.length - 1])); }} className={`est-plan ${on ? 'is-on' : ''}`}>
                        <span className="est-plan__name">{p.name}</span>
                        <strong>{M2(p.monthlyUsd, p.monthlyBdt)}<i>/mo</i></strong>
                        <p className="text-[11px] text-red font-mono mt-1">{M(p.monthlyUsd * 12, p.monthlyBdt * 12)}/yr prepaid</p>
                        <ul>{p.specs.map((s) => <li key={s}>{s}</li>)}</ul>
                      </button>
                    );
                  })}
                </div>

                <div className="est-terms">
                  <span className="est-label">Prepaid term · billed annually (like Hostinger):</span>
                  <div className="est-term-chips">
                    {termList.map((y) => (
                      <button key={y} type="button" aria-pressed={years === y} onClick={() => setYears(y)} className={years === y ? 'is-on' : ''}>
                        {y} {y === 1 ? 'year' : 'years'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="est-modes">
                  {([
                    [
                      'managed',
                      'Managed hosting',
                      'We arrange the Hostinger plan at its published price, connect your domain, set up SSL and DNS, deploy the site, and track renewals during the selected prepaid term.',
                      `+${M(MANAGED_SERVICE_FEE_USD[infra], MANAGED_SERVICE_FEE_BDT[infra])} one-time setup & term management`,
                    ],
                    [
                      'direct',
                      'Buy directly from Hostinger',
                      directHostingCopy,
                      `+${M(DIRECT_DEPLOY_FEE_USD[infra], DIRECT_DEPLOY_FEE_BDT[infra])} technical deployment`,
                    ],
                  ] as const).map(([k, title, desc, feeLabel]) => (
                    <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)} className={`est-mode ${mode === k ? 'is-on' : ''}`}>
                      <span className="est-check">{mode === k && <Check size={11} strokeWidth={3} />}</span>
                      <span>
                        <strong>{title}</strong>
                        <em className="block text-xs text-mut mt-1">{desc}</em>
                        <span className="block text-xs font-mono font-bold text-red mt-1.5">{feeLabel}</span>
                      </span>
                    </button>
                  ))}
                </div>

                {mode === 'direct' && (
                  <div className="mt-3 p-3 rounded-[10px] border border-line-3 bg-paper-2 flex items-center justify-between gap-3 text-xs">
                    <span>
                      {partnerLinkActive
                        ? 'Use our tracked partner link. Your price is unchanged; the studio may earn a referral commission.'
                        : 'View Hostinger’s official plan details and checkout terms.'}
                    </span>
                    <a
                      href={infra === 'vps' ? HOSTINGER_VPS_URL : HOSTINGER_AFFILIATE_URL}
                      target="_blank"
                      rel={partnerLinkActive ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}
                      className="text-red font-bold hover:underline inline-flex items-center gap-1 shrink-0"
                    >
                      {partnerLinkActive ? 'Partner link' : 'View plans'} <ExternalLink size={12} />
                    </a>
                  </div>
                )}

                <p className="est-note est-note--deploy">
                  <Rocket size={13} aria-hidden />
                  {mode === 'managed'
              ? `The studio arranges the server at Hostinger’s published price (${M(totals.serverAnnualUsd, totals.serverAnnualBdt)} for ${years} yr). The separate setup and term-management fee is ${M(totals.serviceFeeUsd, totals.serviceFeeBdt)}.`
                    : `You pay Hostinger directly for the server (${M(totals.serverAnnualUsd, totals.serverAnnualBdt)} for ${years} yr). Deployment is a separate ${M(totals.serviceFeeUsd, totals.serviceFeeBdt)} service.`}
                </p>
              </>
            )}
          </Step>

          {/* 4 — after launch */}
          <Step n="04" title="After launch care" hint="optional">
            <div className="est-care">
              {CARE_PLANS.map((c, i) => (
                <button key={c.name} type="button" aria-pressed={care === i} onClick={() => setCare(i)} className={`est-care__plan ${care === i ? 'is-on' : ''}`}>
                  <span className="est-check">{care === i && <Check size={11} strokeWidth={3} />}</span>
                  <span><strong>{c.name}</strong><em>{c.desc}</em></span>
                  <b>{c.usd === 0 ? 'Free ($0)' : M(c.usd, c.bdt) + '/mo'}</b>
                </button>
              ))}
              <button type="button" aria-pressed={email} onClick={() => setEmail(!email)} className={`est-addon ${email ? 'is-on' : ''}`}>
                <span className="est-check">{email && <Check size={11} strokeWidth={3} />}</span>
                <span className="est-addon__name"><Mail size={12} aria-hidden /> Business email (@yourdomain)</span>
                <span className="est-addon__price">+$6/mo</span>
              </button>
            </div>
          </Step>
        </div>

        {/* summary */}
        <aside className="est-summary" id="estimate-summary">
          <div className="est-summary__head">
            <span className="t-label">Your project estimate</span>
            <strong>{typeData.label} · {activeTier.name}</strong>
          </div>

          <dl className="est-summary__rows">
            <div>
              <dt>Build sprint <small>50% to start · 50% after preview</small></dt>
              <dd>{M(totals.build, totals.buildBdt)}</dd>
            </div>
            {infra !== 'none' && (
              <>
                <div>
                  <dt>{plan.name} <small>Hostinger server · {years} {years === 1 ? 'yr' : 'yrs'}</small></dt>
                  <dd>{M(totals.serverAnnualUsd, totals.serverAnnualBdt)}</dd>
                </div>
                <div>
                  <dt>
                    {mode === 'managed' ? 'Setup & annual management' : 'Setup & deployment'}
                    <small>Setup fee</small>
                  </dt>
                  <dd>{M(totals.serviceFeeUsd, totals.serviceFeeBdt)}</dd>
                </div>
              </>
            )}
            <div>
              <dt>Care plan{email ? ' + email' : ''} <small>after launch</small></dt>
              <dd>{totals.monthlyUsd === 0 ? 'Free ($0)' : `${M(totals.monthlyUsd, totals.monthlyBdt)}/mo`}</dd>
            </div>
          </dl>

          <div className="est-summary__due">
            <div>
              <span>Due to start sprint</span>
              <strong>{M(totals.upfrontUsd, totals.upfrontBdt)}</strong>
            </div>
            <div>
              <span>Balance after preview</span>
              <strong>{M(totals.balanceUsd, totals.balanceBdt)}</strong>
            </div>
            {infra !== 'none' && (
              <div className="est-summary__monthly">
              <span>Hostinger plan rate</span>
                <strong>{M2(plan.monthlyUsd, plan.monthlyBdt)}/mo <i>billed annually</i></strong>
              </div>
            )}
          </div>

          <ul className="est-summary__assure">
            <li><ShieldCheck size={13} /> 50% starts the sprint — 50% only after live staging review</li>
            <li><Check size={13} /> Fixed quote in writing before any code begins</li>
            <li><Check size={13} /> You own 100% of the code, repo, and accounts</li>
          </ul>

          <div className="est-summary__actions">
            <button type="button" className="btn-primary w-full justify-between" onClick={send}>
              Send this estimate <span className="btn-primary__arrow"><ArrowUpRight size={14} /></span>
            </button>
            <div className="est-summary__alt">
              <a href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(whatsappText())}`} target="_blank" rel="noopener noreferrer">
                WhatsApp <ArrowUpRight size={12} />
              </a>
              <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Project estimate inquiry')}&body=${encodeURIComponent(whatsappText())}`}>
                Email <ArrowUpRight size={12} />
              </a>
              {mode === 'direct' && infra !== 'none' && (
                <a href={infra === 'vps' ? HOSTINGER_VPS_URL : HOSTINGER_AFFILIATE_URL} target="_blank" rel={partnerLinkActive ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}>
                  Hostinger <ArrowUpRight size={12} />
                </a>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* mobile sticky action bar */}
      <div className="est-bar">
        <div><span>Due to start sprint</span><strong>{M(totals.upfrontUsd, totals.upfrontBdt)}</strong></div>
        <button type="button" className="btn-primary" onClick={send}>Send estimate <ArrowUpRight size={14} /></button>
      </div>
    </div>
  );
}
