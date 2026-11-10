import { useState } from 'react';
import { ArrowUpRight, Check, Cloud, Server, ExternalLink } from 'lucide-react';
import type { Currency } from '../../types';
import {
  DIRECT_DEPLOY_FEE_BDT,
  DIRECT_DEPLOY_FEE_USD,
  HOSTINGER_AFFILIATE_URL,
  HOSTINGER_WEB_PARTNER_ACTIVE,
  HOSTINGER_VPS_PARTNER_ACTIVE,
  HOSTINGER_VPS_URL,
  INFRA_PLANS,
  MANAGED_SERVICE_FEE_BDT,
  MANAGED_SERVICE_FEE_USD,
  money,
  money2,
  type InfraKind,
} from '../../data/estimate';

export default function HostingBlock({
  currency,
  onEstimate,
}: {
  currency: Currency;
  onEstimate?: () => void;
}) {
  const [kind, setKind] = useState<InfraKind>('shared');
  const plans = INFRA_PLANS.filter((p) => p.kind === kind);
  const M = (usd: number, bdt: number) => money(Math.round(usd), Math.round(bdt), currency);
  const M2 = (usd: number, bdt: number) => money2(usd, bdt, currency);

  const partnerActive = kind === 'vps' ? HOSTINGER_VPS_PARTNER_ACTIVE : HOSTINGER_WEB_PARTNER_ACTIVE;
  const managedFee = (k: InfraKind) => M(MANAGED_SERVICE_FEE_USD[k], MANAGED_SERVICE_FEE_BDT[k]);
  const directFee = (k: InfraKind) => M(DIRECT_DEPLOY_FEE_USD[k], DIRECT_DEPLOY_FEE_BDT[k]);

  return (
    <section className="hosting-section" aria-label="Hosting, VPS and server setup">
      <div className="hosting-section__head">
        <div>
          <span className="pill pill-ink">Hostinger Infrastructure</span>
          <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-ink">
            Fast, reliable hosting at the provider’s own price.
          </h3>
          <p className="mt-2 text-sm text-mut max-w-2xl leading-relaxed">
            The Hostinger plan is passed through at its published price. We handle domain setup, SSL, DNS and deployment.
          </p>
        </div>
        {onEstimate && (
          <button type="button" className="btn-small btn-small--dark shrink-0" onClick={onEstimate}>
            Price it in the builder <ArrowUpRight size={14} aria-hidden />
          </button>
        )}
      </div>

      {/* Kind selector tabs */}
      <div className="flex flex-wrap items-center gap-2 mt-6">
        <button
          type="button"
          onClick={() => setKind('shared')}
          className={`flex items-center gap-2 px-4 py-2 rounded-[10px] border-2 font-mono text-xs font-bold transition-all ${
            kind === 'shared'
              ? 'border-ink bg-ink text-white shadow-[3px_3px_0_0_#e33225]'
              : 'border-line-3 bg-white text-ink hover:border-ink'
          }`}
        >
          <Cloud size={15} /> Web Hosting (Websites &amp; Stores)
        </button>
        <button
          type="button"
          onClick={() => setKind('vps')}
          className={`flex items-center gap-2 px-4 py-2 rounded-[10px] border-2 font-mono text-xs font-bold transition-all ${
            kind === 'vps'
              ? 'border-ink bg-ink text-white shadow-[3px_3px_0_0_#e33225]'
              : 'border-line-3 bg-white text-ink hover:border-ink'
          }`}
        >
          <Server size={15} /> Cloud VPS (Custom Web Apps &amp; APIs)
        </button>
      </div>

      {/* Plan Cards Grid */}
      <div className="grid gap-4 mt-5 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((p) => {
          const annualTotal = p.monthlyUsd * 12;
          const annualTotalBdt = p.monthlyBdt * 12;
          return (
            <article key={p.id} className="relative flex flex-col justify-between p-5 rounded-[14px] border-2 border-ink bg-white shadow-[4px_4px_0_0_#181818]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold text-red uppercase tracking-wider">{p.tag}</span>
                  <span className="text-[10px] font-mono text-mut">1–{p.terms[p.terms.length - 1]} yr terms</span>
                </div>
                <h4 className="mt-2 font-display text-lg font-bold text-ink">{p.name}</h4>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <strong className="font-display text-3xl font-extrabold text-ink">{M2(p.monthlyUsd, p.monthlyBdt)}</strong>
                  <span className="text-xs text-mut">/month equiv.</span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-red font-semibold">
                  {M(annualTotal, annualTotalBdt)}/year (billed annually upfront)
                </p>
                <p className="mt-2 text-xs text-mut leading-relaxed">{p.bestFor}</p>

                <ul className="mt-4 space-y-1.5 border-t border-line pt-3">
                  {p.specs.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-ink">
                      <Check size={13} className="text-red shrink-0 mt-0.5" aria-hidden />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-3 border-t border-line flex items-center justify-between gap-2">
                <a
                  href={kind === 'vps' ? HOSTINGER_VPS_URL : HOSTINGER_AFFILIATE_URL}
                  target="_blank"
                  rel={partnerActive ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}
                  className="text-xs font-semibold text-ink hover:text-red inline-flex items-center gap-1"
                >
                  View on Hostinger <ExternalLink size={12} />
                </a>
                {onEstimate && (
                  <button
                    type="button"
                    onClick={onEstimate}
                    className="text-xs font-bold text-red hover:underline"
                  >
                    Configure in builder →
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Two Clear Choices Comparison Box */}
      <div className="mt-8 p-6 rounded-[16px] border-2 border-ink bg-paper-2 shadow-[5px_5px_0_0_#e33225]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="pill pill-red">Two Setup Options</span>
            <h4 className="mt-2 font-display text-xl sm:text-2xl font-bold text-ink">
              Choose the setup style that fits you best:
            </h4>
          </div>
          <span className="text-xs font-mono text-mut">Exact Hostinger rate · Zero markup</span>
        </div>

        <div className="grid gap-5 mt-5 md:grid-cols-2">
          {/* Choice A: studio-managed setup */}
          <div className="p-5 rounded-[12px] border-2 border-ink bg-white shadow-[3px_3px_0_0_#181818] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red text-white text-xs font-bold">A</span>
                <strong className="font-display text-base font-bold text-ink">Have the studio handle setup &amp; renewals</strong>
              </div>
              <span className="mt-1.5 inline-block text-[11px] font-mono text-red font-semibold">Recommended for total peace of mind</span>
              
              <p className="mt-3 text-xs leading-relaxed text-mut">
                <strong>One setup, handled for you.</strong> We arrange the selected Hostinger plan at its published price, connect your domain, configure SSL and DNS, deploy the site, and track renewal dates for the prepaid term.
              </p>
              <p className="mt-2 text-xs text-ink font-semibold">
                The server plan is billed at cost. A separate service fee covers setup and management for the selected term.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-line flex items-baseline justify-between text-xs">
              <span className="text-mut">Setup &amp; term management:</span>
              <strong className="font-mono text-sm text-red font-bold">+{managedFee(kind)} one-time</strong>
            </div>
          </div>

          {/* Choice B: customer-managed account */}
          <div className="p-5 rounded-[12px] border-2 border-line-3 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white text-xs font-bold">B</span>
                <strong className="font-display text-base font-bold text-ink">Buy directly from Hostinger</strong>
              </div>
              <span className="mt-1.5 inline-block text-[11px] font-mono text-mut font-semibold">Direct account control</span>
              
              <p className="mt-3 text-xs leading-relaxed text-mut">
                {partnerActive
                  ? 'You purchase in your own Hostinger account at the displayed price. We may earn a referral commission if you use our partner link, at no extra cost. We handle deployment for the listed setup fee.'
                  : 'You purchase in your own Hostinger account at the displayed price. Your account and billing stay in your name. We handle deployment for the listed setup fee.'}
              </p>
              <p className="mt-2 text-xs text-ink font-semibold">
                You manage your own billing renewals directly with Hostinger.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-line flex items-baseline justify-between text-xs">
              <span className="text-mut">Technical deployment:</span>
              <strong className="font-mono text-sm text-ink font-bold">+{directFee(kind)} one-time</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
