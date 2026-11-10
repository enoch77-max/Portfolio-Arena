import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import type { Currency, LegalDoc } from '../../types';
import { EMAIL, WA_NUMBER } from '../../lib/lead';
import { deliverBrief } from '../../lib/sendBrief';
import TypeStep from '../builder/TypeStep';
import QuestionsStep from '../builder/QuestionsStep';
import AddonsStep from '../builder/AddonsStep';
import HostingStep from '../builder/HostingStep';
import CareStep from '../builder/CareStep';
import SendStep, { type SendForm } from '../builder/SendStep';
import EstimateSheet, { type SheetGroup } from '../builder/EstimateSheet';
import { Tile, type DoodleName, type Tone } from '../ui/Doodle';
import {
  BUILD_KINDS, BUILDER_ADDONS, CARE_PLANS, HOST_PLANS, SCOPE_QUESTIONS,
  MANAGED_FEE_USD, MANAGED_FEE_BDT, DIRECT_FEE_USD, DIRECT_FEE_BDT,
  agencyBuild, agencyBuildBdt, budgetForUsd, listPrice, listPriceBdt, money,
  type BuildKind, type HostingKind, type PurchaseMode,
} from '../../data/builder';

const CONTACT_TYPE: Record<BuildKind, string> = {
  website: 'Website',
  ai: 'AI System',
  store: 'E-Commerce',
  mobile: 'Mobile App',
  webapp: 'Web App',
  other: 'Other',
};

const KIND_SYNONYMS: Record<string, BuildKind> = {
  website: 'website', site: 'website', landing: 'website', portfolio: 'website',
  ai: 'ai', automation: 'ai',
  store: 'store', ecommerce: 'store', 'e-commerce': 'store',
  mobile: 'mobile', app: 'mobile',
  webapp: 'webapp', 'web-app': 'webapp', saas: 'webapp',
  other: 'other',
};

/** ?kind=store&tier=starter (also accepts ?type= and a #hash). */
function readPreselect(search: string, hash: string): { kind?: BuildKind; tierId: string } {
  const q = new URLSearchParams(search);
  const raw = (q.get('kind') || q.get('type') || hash.replace('#', '')).toLowerCase();
  return { kind: KIND_SYNONYMS[raw], tierId: q.get('tier') || q.get('plan') || '' };
}

const STEPS: { label: string; title: string; hint: string; tone: Tone }[] = [
  { label: 'Project', title: 'What are you building?', hint: 'One choice. Everything else adapts to it.', tone: 'blue' },
  { label: 'Details', title: 'A few quick answers', hint: 'Three taps, so your brief makes sense when it lands.', tone: 'lilac' },
  { label: 'Add-ons', title: 'Power-ups', hint: 'Optional. Only what fits this kind of project.', tone: 'yellow' },
  { label: 'Hosting', title: 'Where does it live?', hint: 'Your own server, or hosting at the provider’s price with zero markup.', tone: 'coral' },
  { label: 'Care', title: 'After launch', hint: 'Optional. Pay yearly and save 30%.', tone: 'mint' },
  { label: 'Send', title: 'Send your project', hint: 'You get a written scope and fixed quote within one business day.', tone: 'red' },
];
const LAST = STEPS.length - 1;

const PROMISES: [string, DoodleName, Tone][] = [
  ['Fixed quote in writing', 'doc', 'blue'],
  ['50% to start · 50% after preview', 'wallet', 'yellow'],
  ['You own the code', 'key', 'mint'],
];

export default function BuilderPage({
  currency,
  onBackHome,
  onOpenLegal,
}: {
  currency: Currency;
  onBackHome: () => void;
  onOpenLegal?: (doc: LegalDoc) => void;
}) {
  const location = useLocation();

  const [kind, setKind] = useState<BuildKind>('website');
  const [tierId, setTierId] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [otherNote, setOtherNote] = useState('');
  const [addons, setAddons] = useState<string[]>([]);
  const [hostKind, setHostKind] = useState<HostingKind>('none');
  const [planId, setPlanId] = useState('business');
  const [years, setYears] = useState(1);
  const [mode, setMode] = useState<PurchaseMode>('managed');
  const [careId, setCareId] = useState('self');
  const [careAnnual, setCareAnnual] = useState(true);

  const [active, setActive] = useState(0);
  const [reached, setReached] = useState(0);
  const [form, setForm] = useState<SendForm>({ name: '', email: '', note: '' });
  const [hp, setHp] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');

  // Apply a deep-linked package after mount (keeps server and client markup identical).
  useEffect(() => {
    const pre = readPreselect(location.search, location.hash);
    if (!pre.kind) return;
    setKind(pre.kind);
    setTierId(pre.tierId);
    setAnswers({});
    setAddons([]);
  }, [location.search, location.hash]);

  const kindDef = BUILD_KINDS.find((k) => k.id === kind) ?? BUILD_KINDS[0];
  const tier = kindDef.tiers.find((t) => t.id === tierId) ?? kindDef.tiers[0];
  const pickedAddons = useMemo(() => BUILDER_ADDONS.filter((a) => addons.includes(a.id) && a.kinds.includes(kind)), [addons, kind]);
  const kindPlans = HOST_PLANS.filter((p) => p.kind === hostKind);
  const hostPlan = hostKind === 'none' ? undefined : kindPlans.find((p) => p.id === planId) ?? kindPlans[0];
  const carePlan = CARE_PLANS.find((c) => c.id === careId) ?? CARE_PLANS[0];
  const M = (usd: number, bdt: number) => money(usd, bdt, currency);

  /* ------------------------------- navigation ------------------------------- */
  const goTo = (i: number) => {
    setActive(i);
    setReached((r) => Math.max(r, i));
  };
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const id = requestAnimationFrame(() =>
      document.getElementById(`bd-anchor-${active}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    );
    return () => cancelAnimationFrame(id);
  }, [active]);

  /* -------------------------------- selection ------------------------------- */
  const pickKind = (k: BuildKind) => {
    if (k === kind) return;
    setKind(k);
    setTierId('');
    setAnswers({});
  };
  const pickHostKind = (k: HostingKind) => {
    setHostKind(k);
    const first = HOST_PLANS.find((p) => p.kind === k);
    if (first) {
      setPlanId(first.id);
      setYears(1);
    }
  };
  const pickPlan = (id: string) => {
    const p = HOST_PLANS.find((x) => x.id === id);
    setPlanId(id);
    if (p && !p.terms.includes(years)) setYears(p.terms[0]);
  };

  /* --------------------------------- pricing -------------------------------- */
  const t = useMemo(() => {
    const build = tier?.usd ?? 0;
    const buildBdt = tier?.bdt ?? 0;
    const addUsd = pickedAddons.reduce((s, a) => s + a.usd, 0);
    const addBdt = pickedAddons.reduce((s, a) => s + a.bdt, 0);
    const project = build + addUsd;
    const projectBdt = buildBdt + addBdt;

    const feeTable = mode === 'managed' ? [MANAGED_FEE_USD, MANAGED_FEE_BDT] : [DIRECT_FEE_USD, DIRECT_FEE_BDT];
    const feeUsd = hostPlan ? feeTable[0][hostPlan.kind] : 0;
    const feeBdt = hostPlan ? feeTable[1][hostPlan.kind] : 0;
    const hostUsd = hostPlan ? hostPlan.monthlyUsd * 12 * years : 0;
    const hostBdt = hostPlan ? hostPlan.monthlyBdt * 12 * years : 0;
    const viaStudio = hostPlan && mode === 'managed';
    const hostInTotal = viaStudio ? hostUsd : 0;
    const hostInTotalBdt = viaStudio ? hostBdt : 0;

    const total = project + feeUsd + hostInTotal;
    const totalBdt = projectBdt + feeBdt + hostInTotalBdt;
    const list = (tier ? listPrice(build) : 0) + pickedAddons.reduce((s, a) => s + listPrice(a.usd), 0) + feeUsd + hostInTotal;
    const listBdt = (tier ? listPriceBdt(buildBdt) : 0) + pickedAddons.reduce((s, a) => s + listPriceBdt(a.bdt), 0) + feeBdt + hostInTotalBdt;

    const half = Math.round(project / 2);
    const halfBdt = Math.round(projectBdt / 2);
    return {
      build, buildBdt, project, projectBdt, feeUsd, feeBdt, hostUsd, hostBdt,
      total, totalBdt, list, listBdt,
      save: Math.max(0, list - total), saveBdt: Math.max(0, listBdt - totalBdt),
      due: half + feeUsd + hostInTotal, dueBdt: halfBdt + feeBdt + hostInTotalBdt,
      balance: project - half, balanceBdt: projectBdt - halfBdt,
      care: careAnnual ? carePlan.annualUsd : carePlan.monthlyUsd,
      careBdt: careAnnual ? carePlan.annualBdt : carePlan.monthlyBdt,
    };
  }, [tier, pickedAddons, hostPlan, years, mode, carePlan, careAnnual]);

  const hostLabel = hostPlan ? `${hostPlan.name} ${hostPlan.kind === 'vps' ? '' : 'hosting'}`.trim() : '';
  const careUnit = careAnnual ? '/yr' : '/mo';
  const totalText = t.total > 0 ? M(t.total, t.totalBdt) : 'Custom quote';

  /* ---------------------------------- brief --------------------------------- */
  const briefMessage = () => {
    const qs = SCOPE_QUESTIONS[kind];
    const answered = qs.filter((q) => answers[q.id]).map((q) => `• ${q.label}: ${answers[q.id]}`);
    return [
      `PROJECT: ${kindDef.label}${tier ? ` — ${tier.name} (${M(t.build, t.buildBdt)}, ${tier.days})` : ' — custom scope'}`,
      kind === 'other' && otherNote ? `Description: ${otherNote}` : '',
      answered.length ? `Scope:\n${answered.join('\n')}` : '',
      pickedAddons.length ? `Add-ons:\n${pickedAddons.map((a) => `• ${a.name} (+${M(a.usd, a.bdt)})`).join('\n')}` : 'Add-ons: none',
      hostPlan
        ? `Hosting: ${hostLabel}, ${years} yr — ${M(t.hostUsd, t.hostBdt)} at provider rate (${mode === 'managed' ? 'arranged by the studio' : 'bought directly by me'}) + ${M(t.feeUsd, t.feeBdt)} ${mode === 'managed' ? 'setup' : 'deployment'}`
        : 'Hosting: I have my own',
      `Care: ${carePlan.name}${carePlan.monthlyUsd > 0 ? ` — ${M(t.care, t.careBdt)}${careUnit}` : ' (free)'}`,
      '',
      `One-time total: ${totalText}${t.save > 0 ? ` (list ${M(t.list, t.listBdt)}, saving ${M(t.save, t.saveBdt)})` : ''}`,
      t.total > 0 ? `Due to start: ${M(t.due, t.dueBdt)} · After preview approval: ${M(t.balance, t.balanceBdt)}` : '',
      form.note ? `\nNote: ${form.note}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const whatsapp = () =>
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hello Rymthos — here is the project I configured on your site:\n\n${briefMessage()}`)}`,
      '_blank',
      'noopener,noreferrer'
    );
  const email = () => {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project: ${kindDef.label}`)}&body=${encodeURIComponent(briefMessage())}`;
  };

  const submit = async () => {
    if (status === 'sending') return;
    if (hp) {
      setStatus('sent');
      return;
    }
    setStatus('sending');
    const delivered = await deliverBrief({
      name: form.name,
      email: form.email,
      type: CONTACT_TYPE[kind],
      budget: budgetForUsd(t.project),
      message: briefMessage(),
    });
    if (delivered) setStatus('sent');
    else {
      whatsapp();
      setStatus('fallback');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* --------------------------- collapsed summaries --------------------------- */
  const answeredCount = SCOPE_QUESTIONS[kind].filter((q) => answers[q.id]).length;
  const summaries = [
    tier ? `${kindDef.label} · ${tier.name} · ${M(t.build, t.buildBdt)}` : `${kindDef.label} · custom scope`,
    SCOPE_QUESTIONS[kind].length ? `${answeredCount} of ${SCOPE_QUESTIONS[kind].length} answered` : 'Described in your note',
    pickedAddons.length ? `${pickedAddons.length} selected · +${M(pickedAddons.reduce((s, a) => s + a.usd, 0), pickedAddons.reduce((s, a) => s + a.bdt, 0))}` : 'None added',
    hostPlan ? `${hostLabel} · ${years} yr · ${mode === 'managed' ? 'managed' : 'direct'}` : 'My own hosting',
    carePlan.monthlyUsd > 0 ? `${carePlan.name} · ${M(t.care, t.careBdt)}${careUnit}` : 'Self-serve · free',
    '',
  ];

  /* ------------------------------- price sheet ------------------------------ */
  const groups: SheetGroup[] = [];
  {
    const projectLines = [];
    if (tier) projectLines.push({ label: tier.name, detail: `${kindDef.label} · ${tier.days}`, price: M(t.build, t.buildBdt) });
    else projectLines.push({ label: 'Custom project', detail: 'Quoted after we read your brief', price: 'Quote' });
    pickedAddons.forEach((a) => projectLines.push({ label: a.name, detail: 'Add-on · one-time', price: `+${M(a.usd, a.bdt)}` }));
    groups.push({ title: 'Project', lines: projectLines });
    if (hostPlan) {
      groups.push({
        title: 'Hosting',
        lines: [
          {
            label: hostLabel,
            detail: `${years} ${years === 1 ? 'year' : 'years'} prepaid · ${mode === 'managed' ? 'provider rate, no markup' : 'you pay Hostinger directly'}`,
            price: mode === 'managed' ? M(t.hostUsd, t.hostBdt) : `${M(t.hostUsd, t.hostBdt)}*`,
          },
          { label: mode === 'managed' ? 'Setup & renewal tracking' : 'Deployment', detail: 'One-time', price: M(t.feeUsd, t.feeBdt) },
        ],
      });
    }
    if (carePlan.monthlyUsd > 0) {
      groups.push({
        title: 'After launch',
        lines: [{ label: carePlan.name, detail: careAnnual ? 'Billed yearly · 30% off' : 'Billed monthly · cancel anytime', price: `${M(t.care, t.careBdt)}${careUnit}` }],
      });
    }
    if (t.total > 0) {
      const schedule = [
        { label: 'Due to start', detail: hostPlan && mode === 'managed' ? '50% of the project + hosting & setup' : '50% of the project', price: M(t.due, t.dueBdt), strong: true },
        { label: 'After you approve the preview', detail: 'Remaining 50%', price: M(t.balance, t.balanceBdt) },
      ];
      if (hostPlan && mode === 'direct') schedule.push({ label: '* Paid to Hostinger', detail: 'In your own account, not to us', price: M(t.hostUsd, t.hostBdt) });
      groups.push({ title: 'When you pay', lines: schedule });
    }
  }

  const agencyUsd = agencyBuild(t.project);
  const compare =
    t.project > 0
      ? { agency: `≈ ${M(agencyUsd, agencyBuildBdt(t.projectBdt))}`, yours: M(t.project, t.projectBdt), pct: Math.round((1 - t.project / agencyUsd) * 100) }
      : undefined;

  const sheetNote = [
    t.total > 0 ? `${M(t.due, t.dueBdt)} to start` : '',
    carePlan.monthlyUsd > 0 ? `+ ${M(t.care, t.careBdt)}${careUnit} care` : '',
  ]
    .filter(Boolean)
    .join(' · ');

  /* --------------------------------- success -------------------------------- */
  if (status === 'sent' || status === 'fallback') {
    return (
      <div className="bd-page">
        <div className="bd-wrap bd-done">
          <span className="bd-done__icon"><Check size={26} strokeWidth={3} aria-hidden /></span>
          <h1 className="t-display">{status === 'sent' ? 'Project received.' : 'Almost there.'}</h1>
          <p className="t-body">
            {status === 'sent'
              ? `Thanks${form.name ? `, ${form.name.split(' ')[0]}` : ''}. Your project is in our inbox — expect a written scope and fixed quote within one business day.`
              : 'WhatsApp opened with your project filled in. Tap send there and it reaches us instantly.'}
          </p>
          <dl className="bd-send__recap">
            <div><dt>Project</dt><dd>{summaries[0]}</dd></div>
            <div><dt>One-time total</dt><dd>{totalText}</dd></div>
            {t.total > 0 && <div><dt>Due to start</dt><dd>{M(t.due, t.dueBdt)}</dd></div>}
          </dl>
          <ol className="bd-done__next">
            <li><b>1</b>We read your brief and confirm the scope in writing.</li>
            <li><b>2</b>You approve the fixed quote. No payment before that.</li>
            <li><b>3</b>50% starts the build. The rest is due after you test the preview.</li>
          </ol>
          <div className="bd-done__actions">
            <button type="button" className="btn-small btn-small--dark" onClick={onBackHome}>
              <ArrowLeft size={14} aria-hidden /> Back to home
            </button>
            <button type="button" className="text-link" onClick={whatsapp}>
              {status === 'sent' ? 'Also message on WhatsApp' : 'Open WhatsApp again'} <ArrowUpRight size={13} aria-hidden />
            </button>
            <button type="button" className="text-link" onClick={() => setStatus('idle')}>Edit project</button>
          </div>
        </div>
      </div>
    );
  }

  const stepBody = (i: number) => {
    switch (i) {
      case 0:
        return <TypeStep currency={currency} kind={kind} tierId={tier?.id ?? ''} otherNote={otherNote} onKind={pickKind} onTier={setTierId} onOtherNote={setOtherNote} />;
      case 1:
        return SCOPE_QUESTIONS[kind].length ? (
          <QuestionsStep kind={kind} answers={answers} onAnswer={(id, v) => setAnswers((p) => ({ ...p, [id]: v }))} />
        ) : (
          <p className="bd-hint">Your description in step 1 covers this. Add anything else in the note on the last step.</p>
        );
      case 2:
        return BUILDER_ADDONS.some((a) => a.kinds.includes(kind)) ? (
          <AddonsStep kind={kind} currency={currency} picked={addons} onToggle={(id) => setAddons((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))} />
        ) : (
          <p className="bd-hint">Custom projects are scoped individually — we will suggest useful extras in your quote.</p>
        );
      case 3:
        return <HostingStep currency={currency} kind={hostKind} planId={hostPlan?.id ?? planId} years={years} mode={mode} onKind={pickHostKind} onPlan={pickPlan} onYears={setYears} onMode={setMode} />;
      case 4:
        return <CareStep currency={currency} planId={careId} annual={careAnnual} onPlan={setCareId} onBilling={setCareAnnual} />;
      default:
        return (
          <SendStep
            form={form}
            recap={[
              ['Project', summaries[0]],
              ['One-time total', totalText],
              ...(t.total > 0 ? ([['Due to start', M(t.due, t.dueBdt)]] as [string, string][]) : []),
            ]}
            sending={status === 'sending'}
            honeypot={hp}
            onHoneypot={setHp}
            onChange={(patch) => setForm((f) => ({ ...f, ...patch }))}
            onSubmit={submit}
            onOpenLegal={onOpenLegal}
          />
        );
    }
  };

  return (
    <div className="bd-page">
      <div className="bd-wrap">
        <div className="bd-top">
          <button type="button" onClick={onBackHome} className="text-link">
            <ArrowLeft size={14} aria-hidden /> Back to home
          </button>
          <span className="bd-top__badge">Launch pricing · about 26% off</span>
        </div>

        <header className="bd-intro">
          <div>
            <h1 className="t-display">Build your <span className="text-red">project.</span></h1>
            <p>Six short steps. The price updates as you choose — then send it to us in one tap.</p>
          </div>
          <ul className="bd-intro__promises">
            {PROMISES.map(([label, icon, tone]) => (
              <li key={label}><Tile name={icon} tone={tone} size={30} />{label}</li>
            ))}
          </ul>
        </header>
      </div>

      <nav className="bd-prog" aria-label="Builder steps">
        <div className="bd-wrap bd-prog__inner">
          {STEPS.map((s, i) => {
            const done = i < active && i <= reached;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === active ? 'step' : undefined}
                className={`${i === active ? 'is-active' : ''} ${done ? 'is-done' : ''}`}
              >
                <i>{done ? <Check size={11} strokeWidth={3.4} aria-hidden /> : i + 1}</i>
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="bd-wrap bd-cards">
        {STEPS.map((s, i) => {
          const open = i === active;
          const done = !open && i <= reached && i !== LAST;
          return (
            <section key={s.label} className={`bd-card tone-${s.tone} ${open ? 'is-open' : ''} ${done ? 'is-done' : ''}`} aria-label={s.title}>
              <span id={`bd-anchor-${i}`} className="bd-card__anchor" aria-hidden />
              <button type="button" className="bd-card__head" aria-expanded={open} onClick={() => !open && goTo(i)}>
                <span className="bd-card__n">{done ? <Check size={14} strokeWidth={3.2} aria-hidden /> : String(i + 1).padStart(2, '0')}</span>
                <span className="bd-card__titles">
                  <strong>{open ? s.title : s.label}</strong>
                  <small>{open ? s.hint : i <= reached ? summaries[i] : s.hint}</small>
                </span>
                {!open && <span className="bd-card__edit">{i <= reached && i !== LAST ? 'Edit' : 'Open'}</span>}
              </button>

              {open && (
                <div className="bd-card__body">
                  {stepBody(i)}
                  {i < LAST && (
                    <div className="bd-card__foot">
                      {i > 0 && (
                        <button type="button" className="text-link" onClick={() => goTo(i - 1)}>
                          <ArrowLeft size={13} aria-hidden /> Back
                        </button>
                      )}
                      <button type="button" className="bd-next" onClick={() => goTo(i + 1)}>
                        Continue to {STEPS[i + 1].label.toLowerCase()} <ArrowRight size={15} aria-hidden />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <EstimateSheet
        groups={groups}
        totalLabel="One-time total"
        total={totalText}
        crossed={t.save > 0 ? M(t.list, t.listBdt) : undefined}
        savings={t.save > 0 ? `save ${M(t.save, t.saveBdt)}` : undefined}
        note={sheetNote || undefined}
        compare={compare}
        primaryLabel={active === LAST ? (status === 'sending' ? 'Sending…' : 'Send my project') : 'Review & send'}
        onPrimary={() => {
          if (active === LAST) (document.getElementById('bd-send-form') as HTMLFormElement | null)?.requestSubmit();
          else goTo(LAST);
        }}
        onWhatsApp={whatsapp}
        onEmail={email}
      />
    </div>
  );
}
