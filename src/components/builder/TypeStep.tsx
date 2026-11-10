import { Check } from 'lucide-react';
import { Doodle } from '../ui/Doodle';
import {
  BUILD_KINDS,
  listPrice, listPriceBdt, money, savePct,
  type BuildKind,
} from '../../data/builder';
import type { Currency } from '../../types';

/**
 * STEP 01 — What are you building?
 * One elegant card per project type: icon, name, outcome, from-price on the
 * right, and a filled dot on selection. Picking a type reveals its packages
 * (or a description field for "Other") — nothing else is on screen yet.
 */
export default function TypeStep({
  currency,
  kind,
  tierId,
  otherNote,
  onKind,
  onTier,
  onOtherNote,
}: {
  currency: Currency;
  kind: BuildKind;
  tierId: string;
  otherNote: string;
  onKind: (k: BuildKind) => void;
  onTier: (id: string) => void;
  onOtherNote: (v: string) => void;
}) {
  const active = BUILD_KINDS.find((k) => k.id === kind) ?? BUILD_KINDS[0];

  return (
    <>
      <div className="bd-kinds" role="radiogroup" aria-label="Project type">
        {BUILD_KINDS.map((k) => {
          const on = k.id === kind;
          const from = k.tiers[0];
          return (
            <button
              key={k.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onKind(k.id)}
              className={`bd-kind tone-${k.tone} ${on ? 'is-on' : ''}`}
            >
              <span className="bd-kind__ico"><Doodle name={k.icon} tone={k.tone} size={26} /></span>
              <span className="bd-kind__copy">
                <strong>{k.label}</strong>
                <small>{k.line}</small>
              </span>
              {from && (
                <span className="bd-kind__from">
                  from {money(from.usd, from.bdt, currency)}
                </span>
              )}
              <span className="bd-kind__check" aria-hidden>{on && <Check size={13} strokeWidth={3.2} />}</span>
            </button>
          );
        })}
      </div>

      {active.id === 'other' ? (
        <label className="bd-other">
          Describe your project
          <textarea
            rows={4}
            value={otherNote}
            onChange={(e) => onOtherNote(e.target.value)}
            placeholder="What it is, who uses it, and the one thing it must do really well."
          />
        </label>
      ) : (
        <div className="bd-tiers" role="radiogroup" aria-label={`${active.label} packages`}>
          {active.tiers.map((t) => {
            const on = t.id === tierId;
            const lp = listPrice(t.usd);
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onTier(t.id)}
                className={`bd-tier ${on ? 'is-on' : ''}`}
              >
                <span className="bd-tier__head">
                  <strong>{t.name}</strong>
                  <span className="bd-tier__days">{t.days}</span>
                </span>
                <ul>
                  {t.lines.map((line) => (
                    <li key={line}><Check size={13} strokeWidth={2.4} aria-hidden />{line}</li>
                  ))}
                </ul>
                <span className="bd-tier__price">
                  <s>{money(lp, listPriceBdt(t.bdt), currency)}</s>
                  <strong>{money(t.usd, t.bdt, currency)}</strong>
                  <em>save {savePct(lp, t.usd)}%</em>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
