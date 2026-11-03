import { useState } from 'react';
import { EMAIL, WA_NUMBER } from '../../lib/lead';

/**
 * YOUR NEXT CHAPTER — the full-bleed red band from the reference.
 * Big display statement, an oversized arrow, a supporting line, then the
 * solid ink WhatsApp button and the email with a copy affordance.
 */
export default function CtaBand() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — the address is visible anyway */
    }
  };

  return (
    <section id="contact-cta" className="bg-red text-white">
      <div className="shell py-16 lg:py-24">
        <div className="flex items-baseline justify-between gap-6 border-b border-white/25 pb-4">
          <span className="pill bg-white text-[#E33225] shadow-[3px_3px_0_0_#181818]">06 / Your next chapter</span>
          <span className="t-label hidden text-white/60 sm:block">
            Let&apos;s build something that matters.
          </span>
        </div>

        <div className="mt-12 flex flex-col gap-10 lg:mt-16 lg:flex-row lg:items-start lg:justify-between">
          <h2 className="t-display text-[clamp(2.3rem,6.4vw,4.9rem)] uppercase">
            Good idea.
            <br />
            Let&apos;s <span className="text-ink">build it.</span>
          </h2>
          <svg
            width="120"
            height="120"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="square"
            className="hidden shrink-0 text-white lg:block"
            aria-hidden
          >
            <path d="M12 88L88 12M88 12H38M88 12v50" />
          </svg>
        </div>

        <div className="mt-14 grid gap-10 border-t border-white/25 pt-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-display text-[1.375rem] leading-[1.35] font-semibold tracking-[-0.025em] text-white">
              Tell me what you&apos;re thinking. We&apos;ll work out the right next step together.
            </p>
            <div className="mt-6 space-y-1.5">
              <p className="t-label text-white/70">Free 30-minute strategy conversation.</p>
              <p className="t-label text-white/70">No deposit. No obligation.</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ink group w-full max-w-[420px]"
            >
              Let&apos;s talk on WhatsApp
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
              </svg>
            </a>

            <div className="mt-7 flex items-center justify-between gap-4 border-b border-white/30 pb-3">
              <a href={`mailto:${EMAIL}`} className="text-[1.0625rem] font-medium tracking-[-0.01em] text-white">
                {EMAIL}
              </a>
              <button
                onClick={copy}
                aria-label="Copy email address"
                className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-white/70 uppercase transition-colors hover:text-white"
              >
                {copied ? (
                  'Copied'
                ) : (
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                    <rect x="5.5" y="5.5" width="8" height="9" />
                    <path d="M10.5 3.5v-1h-8v9h1" />
                  </svg>
                )}
              </button>
            </div>
            <p className="t-label mt-4 text-white/60 normal-case">
              A rough idea, your goal, and a timeline are a great start.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
