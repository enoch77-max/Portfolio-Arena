import { ArrowUpRight } from 'lucide-react';
import type { LegalDoc } from '../../types';

export interface SendForm {
  name: string;
  email: string;
  note: string;
}

/**
 * STEP 06 — Who is this project for? Name, email and an optional note are
 * all we ask; everything chosen in the builder is attached automatically.
 */
export default function SendStep({
  form,
  recap,
  sending,
  honeypot,
  onHoneypot,
  onChange,
  onSubmit,
  onOpenLegal,
}: {
  form: SendForm;
  recap: [string, string][];
  sending: boolean;
  honeypot: string;
  onHoneypot: (v: string) => void;
  onChange: (patch: Partial<SendForm>) => void;
  onSubmit: () => void;
  onOpenLegal?: (doc: LegalDoc) => void;
}) {
  return (
    <form
      id="bd-send-form"
      className="bd-send"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <dl className="bd-send__recap" aria-label="Your project so far">
        {recap.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="bd-send__fields">
        <label>
          Your name
          <input
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="Full name"
          />
        </label>
        <label>
          Email for the written quote
          <input
            required
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => onChange({ email: e.target.value })}
            placeholder="you@example.com"
          />
        </label>
        <label className="bd-send__wide">
          Anything we should know? <span>(optional)</span>
          <textarea
            rows={3}
            value={form.note}
            onChange={(e) => onChange({ note: e.target.value })}
            placeholder="Deadline, reference sites, must-have features…"
          />
        </label>
        <div className="hp-field" aria-hidden="true">
          <label>
            Company
            <input type="text" name="company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => onHoneypot(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="bd-send__submit">
        <button type="submit" className="btn-primary" disabled={sending}>
          {sending ? 'Sending…' : 'Send my project'}
          <span className="btn-primary__arrow"><ArrowUpRight size={14} aria-hidden /></span>
        </button>
        <p>
          No payment now. You get a written scope and fixed quote first
          {onOpenLegal && (
            <>
              {' · '}
              <button type="button" onClick={() => onOpenLegal('terms')}>Terms</button>
              {' & '}
              <button type="button" onClick={() => onOpenLegal('privacy')}>Privacy</button>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
