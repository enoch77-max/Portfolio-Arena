import { Check } from 'lucide-react';
import { Doodle } from '../ui/Doodle';
import { CARE_PLANS, careAnnualSave, money } from '../../data/builder';
import type { Currency } from '../../types';

/**
 * STEP 05 — Care after launch, with an honest annual discount:
 * pay yearly and save 30%. Monthly/annual toggle changes every plan's price.
 */
export default function CareStep({
  currency,
  planId,
  annual,
  onPlan,
  onBilling,
}: {
  currency: Currency;
  planId: string;
  annual: boolean;
  onPlan: (id: string) => void;
  onBilling: (annual: boolean) => void;
}) {
  return (
    <div className="bd-care">
      <div className="bd-care__billing" role="radiogroup" aria-label="Care billing">
        {([
          [false, 'Monthly'],
          [true, 'Annual · save 30%'],
        ] as const).map(([isAnnual, label]) => (
          <button
            key={label}
            type="button"
            role="radio"
            aria-checked={annual === isAnnual}
            onClick={() => onBilling(isAnnual)}
            className={annual === isAnnual ? 'is-on' : ''}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="bd-care__plans" role="radiogroup" aria-label="Care plan">
        {CARE_PLANS.map((plan) => {
          const on = plan.id === planId;
          const priceUsd = annual ? plan.annualUsd : plan.monthlyUsd;
          const priceBdt = annual ? plan.annualBdt : plan.monthlyBdt;
          const crossedUsd = annual ? plan.monthlyUsd * 12 : priceUsd;
          const save = careAnnualSave(plan);
          return (
            <button
              key={plan.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onPlan(plan.id)}
              className={`bd-care__plan tone-${plan.tone} ${on ? 'is-on' : ''}`}
            >
              <span className="bd-care__top">
                <Doodle name={plan.id === 'self' ? 'key' : plan.id === 'shield' ? 'shield' : 'rocket'} tone={plan.tone} size={22} />
                <strong>{plan.name}</strong>
                <span className="bd-kind__check" aria-hidden>{on && <Check size={13} strokeWidth={3.2} />}</span>
              </span>
              <ul>
                {plan.lines.map((line) => (
                  <li key={line}><Check size={12} strokeWidth={2.4} aria-hidden />{line}</li>
                ))}
              </ul>
              <span className="bd-care__price">
                {plan.monthlyUsd === 0 ? (
                  <strong>Free</strong>
                ) : annual ? (
                  <>
                    <s>{money(crossedUsd, plan.monthlyBdt * 12, currency)}</s>
                    <strong>{money(priceUsd, priceBdt, currency)}/yr</strong>
                    <em>save {save}%</em>
                  </>
                ) : (
                  <strong>{money(priceUsd, priceBdt, currency)}/mo</strong>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
