import { Check } from 'lucide-react';
import { BUILDER_ADDONS, listPrice, listPriceBdt, money, savePct, type BuildKind } from '../../data/builder';
import type { Currency } from '../../types';

/**
 * STEP 03 — Add-ons filtered to the chosen project type.
 * Each card shows the real price beside a crossed-out launch price.
 */
export default function AddonsStep({
  kind,
  currency,
  picked,
  onToggle,
}: {
  kind: BuildKind;
  currency: Currency;
  picked: string[];
  onToggle: (id: string) => void;
}) {
  const list = BUILDER_ADDONS.filter((a) => a.kinds.includes(kind));
  if (!list.length) return null;

  return (
    <div className="bd-addons">
      {list.map((a) => {
        const on = picked.includes(a.id);
        const lp = listPrice(a.usd);
        return (
          <button
            key={a.id}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(a.id)}
            className={`bd-addon ${on ? 'is-on' : ''}`}
          >
            <span className="bd-addon__tick" aria-hidden>{on && <Check size={12} strokeWidth={3.2} />}</span>
            <span className="bd-addon__copy">
              <strong>{a.name}</strong>
              <small>{a.note}</small>
            </span>
            <span className="bd-addon__price">
              <s>{money(lp, listPriceBdt(a.bdt), currency)}</s>
              <strong>+{money(a.usd, a.bdt, currency)}</strong>
              <em>−{savePct(lp, a.usd)}%</em>
            </span>
          </button>
        );
      })}
    </div>
  );
}
