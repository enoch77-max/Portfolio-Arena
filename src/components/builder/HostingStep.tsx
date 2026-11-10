import { Check, ChevronDown } from 'lucide-react';
import { Doodle } from '../ui/Doodle';
import {
  DIRECT_FEE_BDT, DIRECT_FEE_USD,
  HOST_PLANS,
  MANAGED_FEE_BDT, MANAGED_FEE_USD,
  money,
  type HostingKind, type PurchaseMode,
} from '../../data/builder';
import type { Currency } from '../../types';

const KINDS: { id: HostingKind; label: string; note: string; icon: 'key' | 'box' | 'bolt'; tone: 'blue' | 'mint' | 'coral' }[] = [
  { id: 'none', label: 'I have hosting', note: 'You deploy to my own server', icon: 'key', tone: 'blue' },
  { id: 'shared', label: 'Web hosting', note: 'Best for sites & stores', icon: 'box', tone: 'mint' },
  { id: 'vps', label: 'Cloud VPS', note: 'Best for apps & APIs', icon: 'bolt', tone: 'coral' },
];

/**
 * STEP 04 — Server & terms, organised like a professional hosting picker:
 * three selection cards, then a plan dropdown and a term dropdown — no screen
 * full of year buttons. Prices pass through at Hostinger's published rate.
 */
export default function HostingStep({
  currency,
  kind,
  planId,
  years,
  mode,
  onKind,
  onPlan,
  onYears,
  onMode,
}: {
  currency: Currency;
  kind: HostingKind;
  planId: string;
  years: number;
  mode: PurchaseMode;
  onKind: (k: HostingKind) => void;
  onPlan: (id: string) => void;
  onYears: (years: number) => void;
  onMode: (m: PurchaseMode) => void;
}) {
  const plans = HOST_PLANS.filter((p) => p.kind === kind);
  const plan = plans.find((p) => p.id === planId) ?? plans[0];
  const annualUsd = plan ? plan.monthlyUsd * 12 * years : 0;
  const annualBdt = plan ? plan.monthlyBdt * 12 * years : 0;
  const feeUsd = kind === 'none' ? 0 : (mode === 'managed' ? MANAGED_FEE_USD : DIRECT_FEE_USD)[kind as 'shared' | 'vps'];
  const feeBdt = kind === 'none' ? 0 : (mode === 'managed' ? MANAGED_FEE_BDT : DIRECT_FEE_BDT)[kind as 'shared' | 'vps'];

  return (
    <div className="bd-host">
      <div className="bd-host__kinds" role="radiogroup" aria-label="Server option">
        {KINDS.map((k) => {
          const on = k.id === kind;
          return (
            <button key={k.id} type="button" role="radio" aria-checked={on} onClick={() => onKind(k.id)} className={`bd-host__kind tone-${k.tone} ${on ? 'is-on' : ''}`}>
              <Doodle name={k.icon} tone={k.tone} size={22} />
              <span>
                <strong>{k.label}</strong>
                <small>{k.note}</small>
              </span>
              <span className="bd-kind__check" aria-hidden>{on && <Check size={13} strokeWidth={3.2} />}</span>
            </button>
          );
        })}
      </div>

      {kind !== 'none' && plan && (
        <div className="bd-host__config">
          <div className="bd-selects">
            <label className="bd-select">
              Plan
              <span className="bd-select__box">
                <select value={plan.id} onChange={(e) => onPlan(e.target.value)}>
                  {plans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {money(p.monthlyUsd, p.monthlyBdt, currency)}/mo
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} aria-hidden />
              </span>
              <small>{plan.specs}</small>
            </label>

            <label className="bd-select">
              Prepaid term
              <span className="bd-select__box">
                <select value={years} onChange={(e) => onYears(Number(e.target.value))}>
                  {plan.terms.map((y) => (
                    <option key={y} value={y}>{y} {y === 1 ? 'year' : 'years'}</option>
                  ))}
                </select>
                <ChevronDown size={14} aria-hidden />
              </span>
              <small>billed annually, like Hostinger</small>
            </label>
          </div>

          <div className="bd-modes" role="radiogroup" aria-label="Who arranges it">
            {([
              ['managed', 'We arrange it', `Everything set up for you + ${money(MANAGED_FEE_USD[kind], MANAGED_FEE_BDT[kind], currency)} one-time`],
              ['direct', 'You buy direct', `You pay Hostinger yourself + ${money(DIRECT_FEE_USD[kind], DIRECT_FEE_BDT[kind], currency)} deployment`],
            ] as const).map(([k, label, note]) => {
              const on = mode === k;
              return (
                <button key={k} type="button" role="radio" aria-checked={on} onClick={() => onMode(k)} className={`bd-mode ${on ? 'is-on' : ''}`}>
                  <strong>{label}</strong>
                  <small>{note}</small>
                </button>
              );
            })}
          </div>

          <div className="bd-host__total">
            <span>
              {money(annualUsd, annualBdt, currency)} for {years} {years === 1 ? 'year' : 'years'}
              <small>· {money(plan.monthlyUsd, plan.monthlyBdt, currency)}/mo at provider rate · zero markup</small>
            </span>
            <strong>+ {money(feeUsd, feeBdt, currency)} setup</strong>
          </div>
        </div>
      )}
    </div>
  );
}
