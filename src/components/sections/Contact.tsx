import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Mail } from 'lucide-react';
import type { LegalDoc } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';
import { WEB3FORMS_KEY, WA_NUMBER, EMAIL, API_ENDPOINT } from '../../lib/lead';
import SectionHead from '../ui/SectionHead';

const TYPES = ['Website', 'AI System', 'E-Commerce', 'Mobile App', 'Web App', 'Other'];
const BUDGETS = ['Not sure yet', 'Under $200', '$200–$500', '$500–$1,000', '$1,000–$2,500', '$2,500+'];

export default function Contact({
  onOpenLegal,
  initialBrief,
  onClearBrief,
  onOpenCalculator,
}: {
  onOpenLegal: (doc: LegalDoc) => void;
  initialBrief?: FormBriefPayload | null;
  onClearBrief?: () => void;
  onOpenCalculator?: () => void;
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'delivered' | 'fallback'>('idle');
  const [hp, setHp] = useState('');
  const [form, setForm] = useState({ name: '', email: '', type: 'Website', budget: 'Not sure yet', message: '' });

  useEffect(() => {
    if (!initialBrief) return;
    setForm((current) => ({
      ...current,
      type: initialBrief.type || current.type,
      budget: initialBrief.budget || current.budget,
      message: initialBrief.message || current.message,
    }));
    setStatus('idle');
  }, [initialBrief]);

  const whatsappText = () => [
    'Hello Rymthos team,', '',
    `Name: ${form.name || 'Not provided'}`,
    `Email: ${form.email || 'Not provided'}`,
    `Project: ${form.type}`,
    `Budget: ${form.budget}`, '',
    form.message,
  ].join('\n');

  const openWhatsApp = () => window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(whatsappText())}`, '_blank', 'noopener,noreferrer');
  const openEmail = () => {
    const body = whatsappText();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry: ${form.type}`)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (hp) { setStatus('delivered'); return; }
    setStatus('sending');
    let delivered = false;

    if (API_ENDPOINT) {
      try {
        const response = await fetch(API_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, kind: 'project' }) });
        if (response.ok) delivered = true;
      } catch { /* try the independent inbox below */ }
    }
    if (WEB3FORMS_KEY) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: `Project enquiry: ${form.type} (${form.name})`, from_name: form.name, email: form.email, project_type: form.type, budget: form.budget, message: form.message }),
        });
        if (response.ok) delivered = true;
      } catch { /* offer the manual channel below */ }
    }
    if (delivered) setStatus('delivered');
    else { openWhatsApp(); setStatus('fallback'); }
  };

  return (
    <section id="contact" className="sec contact-section">
      <div className="shell">
        <SectionHead index="09" label="Contact" aside="A rough idea is enough." />
        <div className="contact-grid" data-reveal>
          <div className="contact-intro">
            <h2 className="t-display">Let’s <span className="text-red">talk.</span></h2>
            <p>Tell us what you are planning to build. No technical specification is needed; a rough description is plenty. You’ll get a practical scope and fixed quote within one business day.</p>
            <div className="contact-expectations">
              <div><span>01</span><p><strong>Scope in writing</strong>Deliverables and timeline confirmed before any code begins</p></div>
              <div><span>02</span><p><strong>50/50 milestone</strong>50% starts the sprint; 50% only after you test the working preview</p></div>
              <div><span>03</span><p><strong>100% code ownership</strong>Complete source code, repository, and accounts handed over to you</p></div>
            </div>
            <div className="contact-direct">
              <span className="t-label">Prefer a direct channel?</span>
              <a href={`mailto:${EMAIL}`}><Mail size={14} />{EMAIL}</a>
              <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp (+{WA_NUMBER}) <ArrowUpRight size={13} /></a>
            </div>
          </div>

          <div className="contact-form-wrap">
            {status === 'delivered' || status === 'fallback' ? (
              <div className="form-success" role="status">
                <span><Check size={24} /></span>
                <h3>{status === 'delivered' ? 'Brief received.' : 'Your brief is ready.'}</h3>
                <p>{status === 'delivered' ? 'Thanks — your note is in our project inbox. Expect a reply within one business day.' : 'WhatsApp opened with your project details. Tap send there to deliver your brief.'}</p>
                {status === 'fallback' && <button type="button" className="btn-small btn-small--red" onClick={openWhatsApp}>Open WhatsApp again <ArrowUpRight size={14} /></button>}
                <div><button type="button" className="text-link" onClick={openEmail}>Send by email instead</button><button type="button" className="text-link" onClick={() => setStatus('idle')}>Write another</button></div>
              </div>
            ) : (
              <form onSubmit={submit} className="contact-form">
                {initialBrief && (
                  <div className="loaded-brief">
                    <span><Check size={13} />{initialBrief.estimate ? `${initialBrief.estimate.planName} · ${initialBrief.estimate.buildTotalFormatted}` : `${initialBrief.type} package loaded`}</span>
                    <div>{onOpenCalculator && <button type="button" onClick={onOpenCalculator}>Estimator</button>}{onClearBrief && <button type="button" onClick={() => { onClearBrief(); setForm((current) => ({ ...current, message: '' })); }}>Clear</button>}</div>
                  </div>
                )}
                <div className="form-row">
                  <label>Name<input required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
                  <label>Email<input required type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
                </div>
                <div className="form-row">
                  <label>Project type<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>{TYPES.map((type) => <option key={type}>{type}</option>)}</select></label>
                  <label>Budget <span>(optional)</span><select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}>{BUDGETS.map((budget) => <option key={budget}>{budget}</option>)}</select></label>
                </div>
                <label>What are you building?<textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="The problem, the goal, and any deadline you have." /></label>
                <input type="text" name="company" value={hp} onChange={(e) => setHp(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <div className="form-submit">
                  <button type="submit" disabled={status === 'sending'} className="btn-primary">{status === 'sending' ? 'Sending…' : 'Send project brief'}<span className="btn-primary__arrow"><ArrowUpRight size={14} /></span></button>
                  <button type="button" onClick={openWhatsApp} className="text-link">Use WhatsApp <ArrowUpRight size={13} /></button>
                </div>
                <p className="form-terms">By sending, you agree to the <button type="button" onClick={() => onOpenLegal('terms')}>terms</button> and <button type="button" onClick={() => onOpenLegal('privacy')}>privacy policy</button>. Your details are only used to respond to this enquiry.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
