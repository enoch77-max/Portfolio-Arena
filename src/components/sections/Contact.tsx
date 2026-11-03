import { useState, useEffect } from 'react';
import { Check, Mail } from 'lucide-react';
import type { LegalDoc } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';

import { WEB3FORMS_KEY, WA_NUMBER, EMAIL, API_ENDPOINT } from '../../lib/lead';

interface ContactProps {
  onOpenLegal: (d: LegalDoc) => void;
  initialBrief?: FormBriefPayload | null;
  onClearBrief?: () => void;
  onOpenCalculator?: () => void;
}

export default function Contact({
  onOpenLegal,
  initialBrief,
  onClearBrief,
  onOpenCalculator,
}: ContactProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [via, setVia] = useState<'inbox' | 'whatsapp'>('inbox');
  const [agree, setAgree] = useState(false);
  const [hp, setHp] = useState(''); // honeypot: humans never see or fill this
  const [form, setForm] = useState({
    name: '',
    email: '',
    type: 'Website',
    budget: '$200–$500',
    message: '',
  });

  useEffect(() => {
    if (initialBrief) {
      setForm((prev) => ({
        ...prev,
        type: initialBrief.type || prev.type,
        budget: initialBrief.budget || prev.budget,
        message: initialBrief.message || prev.message,
      }));
    }
  }, [initialBrief]);

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const custom = e as CustomEvent<{ message?: string; type?: string; budget?: string }>;
      if (custom.detail) {
        setForm((prev) => ({
          ...prev,
          message: custom.detail.message || prev.message,
          type: custom.detail.type || prev.type,
          budget: custom.detail.budget || prev.budget,
        }));
      }
    };
    window.addEventListener('prefill-brief', onPrefill);
    return () => window.removeEventListener('prefill-brief', onPrefill);
  }, []);

  // WhatsApp reads like the client typing from their own phone — chatty, first person.
  const waBrief = () =>
    [
      `Hi Rymthos Dev,`,
      ``,
      `My name is ${form.name || 'a client'} (${form.email || 'Email provided on request'}).`,
      ``,
      `I'd like to build: ${form.type}`,
      `My budget range: ${form.budget}`,
      ``,
      `Project Brief / Details:`,
      form.message,
      ``,
      `Looking forward to hearing from you.`,
    ].join('\n');

  // Email is more formal — proper subject, signature, and contact details.
  const emailBrief = () => ({
    subject: `Project inquiry: ${form.type}${form.name ? ` — ${form.name}` : ''} | Rymthos Dev`,
    body: [
      `Hi Rymthos Dev,`,
      ``,
      `I'm reaching out regarding a ${form.type.toLowerCase()} project.`,
      form.name ? `Name: ${form.name}` : '',
      form.email ? `Email: ${form.email}` : '',
      `Budget range: ${form.budget}`,
      ``,
      `Project Brief / Specifications:`,
      form.message,
      ``,
      `Best regards,`,
      form.name || 'Client',
    ].filter(Boolean).join('\n'),
  });

  const openWhatsApp = () =>
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waBrief())}`, '_blank');

  const openEmail = () => {
    const { subject, body } = emailBrief();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Bot filled the hidden field — silently "succeed" without sending anything.
    if (hp) {
      setVia('inbox');
      setStatus('sent');
      return;
    }
    setStatus('sending');

    // Every channel is tried independently; the lead is never lost.
    let delivered = false;

    // 1) Your backend pipeline (DB + AI + Telegram + client ack) when deployed.
    if (API_ENDPOINT) {
      try {
        const res = await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, kind: 'project' }),
        });
        if (res.ok) delivered = true;
      } catch {
        /* offline host or backend down: keep going */
      }
    }

    // 2) Web3Forms inbox copy, regardless of backend state.
    if (WEB3FORMS_KEY) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Project inquiry: ${form.type} (${form.name})`,
            from_name: form.name,
            email: form.email,
            project_type: form.type,
            budget: form.budget,
            message: form.message,
          }),
        });
        if (res.ok) delivered = true;
      } catch {
        /* same: keep going */
      }
    }

    if (delivered) {
      setVia('inbox');
    } else {
      // 3) Last resort, always available: the composed brief in WhatsApp.
      openWhatsApp();
      setVia('whatsapp');
    }
    setStatus('sent');
  };

  const fieldCls =
    'w-full bg-white border border-line-2 px-3.5 py-3 text-ink text-[0.9375rem] outline-none transition-colors placeholder:text-mut-2 focus:border-ink';
  const labelCls = 't-label mb-2 block text-ink';

  return (
    <section id="contact" className="border-t border-line bg-paper pt-16 lg:pt-24">
      <div className="shell">
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-4">
          <span className="t-label text-red">01 / Contact</span>
          <span className="t-label hidden text-mut-2 sm:block">Tell me what you&apos;re building.</span>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* left: statement + direct channels */}
          <div className="lg:col-span-5">
            <h2 className="t-display text-[clamp(2.6rem,5.6vw,4.25rem)]">
              Let&apos;s <span className="text-red">talk.</span>
            </h2>
            <p className="t-body mt-6 max-w-[36ch] text-[0.9375rem]">
              Whether you have a fully scoped brief or just a rough idea, send the details below. I
              read every message myself and reply within one business day.
            </p>

            <div className="mt-10 border-t border-line pt-6">
              <p className="t-label text-mut-2">Direct</p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-2 block font-display text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-red"
              >
                {EMAIL}
              </a>
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-2 pb-1 font-semibold text-ink transition-colors hover:text-red"
                style={{ borderBottom: '1.5px solid currentColor' }}
              >
                WhatsApp
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                  <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                </svg>
              </a>
            </div>

            <div className="mt-8 border-l-2 border-red pl-4">
              <p className="t-label text-mut-2">What happens next</p>
              <p className="t-body mt-1.5 text-[0.875rem]">
                Scope and a fixed quote within 48 hours. Currently booking the next sprint.
              </p>
            </div>
          </div>

          {/* right: the form, framed like the reference */}
          <div className="lg:col-span-7">
            <div className="relative">
              
              <div className="relative rounded-[18px] border-[2.5px] border-ink bg-white p-6 shadow-[9px_9px_0_0_var(--color-ink)] sm:p-8 lg:p-10">
                {status === 'sent' ? (
                  <div className="py-8 text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center border border-ink bg-red text-white">
                      <Check className="h-6 w-6" strokeWidth={2.5} />
                    </span>
                    <h3 className="t-display mt-6 text-[1.75rem]">Brief delivered.</h3>
                    <p className="t-body mx-auto mt-3 max-w-sm text-[0.9375rem]">
                      {via === 'inbox'
                        ? 'It\u2019s on its way to my inbox now. Expect a reply within 24 hours, usually much sooner.'
                        : 'Your message just opened in WhatsApp, composed and ready to send. Expect a reply within 24 hours.'}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
                      <button onClick={openEmail} className="btn-ghost">
                        Prefer email? Send it there
                      </button>
                      <button
                        onClick={() => setStatus('idle')}
                        className="t-label text-mut transition-colors hover:text-ink"
                      >
                        Write another
                      </button>
                    </div>
                  </div>
                ) : status === 'error' ? (
                  <div className="py-8 text-center">
                    <h3 className="t-display text-[1.75rem]">Couldn&apos;t send.</h3>
                    <p className="t-body mx-auto mt-3 max-w-sm text-[0.9375rem]">
                      No worries. Send the same brief directly:
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
                      <button onClick={openWhatsApp} className="btn-primary">
                        Send via WhatsApp
                        <span className="btn-primary__arrow">
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" aria-hidden>
                            <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                          </svg>
                        </span>
                      </button>
                      <button onClick={openEmail} className="btn-ghost">
                        Send via Email
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-6">
                    {initialBrief?.estimate && (
                      <div className="rounded-xl border-2 border-red bg-red/5 p-4 sm:p-5 text-ink">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-red/20 pb-3">
                          <div className="flex items-center gap-2">
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red text-white text-[11px] font-bold">
                              ✓
                            </span>
                            <span className="text-xs font-bold tracking-wide uppercase text-red">
                              Captured from Calculator
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            {onOpenCalculator && (
                              <button
                                type="button"
                                onClick={onOpenCalculator}
                                className="text-xs font-semibold text-ink underline transition-colors hover:text-red"
                              >
                                Edit in Calculator
                              </button>
                            )}
                            {onClearBrief && (
                              <button
                                type="button"
                                onClick={() => {
                                  onClearBrief();
                                  setForm((prev) => ({ ...prev, message: '' }));
                                }}
                                className="text-xs text-mut transition-colors hover:text-ink"
                              >
                                Clear
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                          <div>
                            <div className="text-[11px] font-semibold text-mut uppercase tracking-wider">
                              Service Selected:
                            </div>
                            <div className="text-base font-bold text-ink">
                              {initialBrief.estimate.typeLabel} &middot; {initialBrief.estimate.planName}
                            </div>
                            {initialBrief.estimate.addonsCount > 0 && (
                              <div className="mt-1 text-xs text-mut">
                                Includes {initialBrief.estimate.addonsCount} add-on{initialBrief.estimate.addonsCount > 1 ? 's' : ''} ({initialBrief.estimate.addonsNames.slice(0, 2).join(', ')}{initialBrief.estimate.addonsNames.length > 2 ? '…' : ''})
                              </div>
                            )}
                          </div>
                          <div className="sm:text-right">
                            <div className="text-[11px] font-semibold text-mut uppercase tracking-wider">
                              Estimated Investment:
                            </div>
                            <div className="text-base font-bold text-red">
                              Build: {initialBrief.estimate.buildTotalFormatted}
                            </div>
                            <div className="text-xs font-medium text-ink">
                              Running: {initialBrief.estimate.runningTotalFormatted}
                            </div>
                          </div>
                        </div>

                        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-red/20 pt-3 text-xs">
                          <span className="text-mut">
                            Configured specifications are prefilled below.
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={openWhatsApp}
                              className="group flex items-center gap-1.5 rounded border border-ink bg-white px-2.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)] transition-transform hover:-translate-y-0.5"
                            >
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                              </svg>
                              WhatsApp
                            </button>
                            <button
                              type="button"
                              onClick={openEmail}
                              className="group flex items-center gap-1.5 rounded border border-ink bg-white px-2.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)] transition-transform hover:-translate-y-0.5"
                            >
                              <Mail className="h-3 w-3 text-red" />
                              Email
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                    <div>
                      <label htmlFor="name" className={labelCls}>
                        Name
                      </label>
                      <input
                        id="name"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={fieldCls}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelCls}>
                        Email
                      </label>
                      <input
                        id="email"
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={fieldCls}
                        placeholder="you@example.com"
                      />
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="project-type" className={labelCls}>
                          Project type
                        </label>
                        <select
                          id="project-type"
                          value={form.type}
                          onChange={(e) => setForm({ ...form, type: e.target.value })}
                          className={`${fieldCls} cursor-pointer appearance-none`}
                        >
                          {['Website', 'E-Commerce', 'Mobile App', 'Web App', 'AI System', 'Other'].map(
                            (o) => (
                              <option key={o}>{o}</option>
                            )
                          )}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="budget" className={labelCls}>
                          Budget
                        </label>
                        <select
                          id="budget"
                          value={form.budget}
                          onChange={(e) => setForm({ ...form, budget: e.target.value })}
                          className={`${fieldCls} cursor-pointer appearance-none`}
                        >
                          {['Under $200', '$200–$500', '$500–$1,000', '$1,000–$2,500', '$2,500+'].map(
                            (o) => (
                              <option key={o}>{o}</option>
                            )
                          )}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className={labelCls}>
                        Message
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className={`${fieldCls} resize-none`}
                        placeholder="Tell me about your project, your goal, and your timeline."
                      />
                    </div>

                    {/* honeypot — invisible to people, irresistible to bots */}
                    <input
                      type="text"
                      name="company"
                      value={hp}
                      onChange={(e) => setHp(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    <label className="group flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        required
                        checked={agree}
                        onChange={(e) => setAgree(e.target.checked)}
                        className="sr-only"
                      />
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                          agree ? 'border-red bg-red' : 'border-line-3 group-hover:border-ink'
                        }`}
                      >
                        {agree && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                      </span>
                      <span className="text-[0.8125rem] leading-relaxed text-mut">
                        I&apos;ve read and agree to the{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegal('terms')}
                          className="link-red text-ink"
                        >
                          Terms &amp; Conditions
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegal('privacy')}
                          className="link-red text-ink"
                        >
                          Privacy Policy
                        </button>
                        .
                      </span>
                    </label>

                    <div className="flex flex-col gap-3 pt-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="submit"
                          disabled={status === 'sending'}
                          className="btn-primary disabled:opacity-60"
                        >
                          {status === 'sending' ? 'Sending…' : 'Send message'}
                          <span className="btn-primary__arrow">
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" aria-hidden>
                              <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                            </svg>
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={openWhatsApp}
                          className="inline-flex items-center gap-2 border border-ink bg-card px-4 py-3 text-xs font-bold text-ink transition-all hover:bg-ink hover:text-white"
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                          </svg>
                          Send via WhatsApp
                        </button>
                        <button
                          type="button"
                          onClick={openEmail}
                          className="inline-flex items-center gap-2 border border-ink bg-card px-4 py-3 text-xs font-bold text-ink transition-all hover:border-red hover:text-red"
                        >
                          <Mail className="h-3.5 w-3.5 text-red" />
                          Send via Email
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 text-[11px] text-mut">
                        <span>Direct Email: <a href={`mailto:${EMAIL}`} className="font-semibold text-ink hover:text-red">{EMAIL}</a></span>
                        <span>&middot;</span>
                        <span>Direct WhatsApp: <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-red">+{WA_NUMBER}</a></span>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
