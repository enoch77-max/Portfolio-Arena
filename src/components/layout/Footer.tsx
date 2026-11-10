import { Link } from 'react-router-dom';
import { EMAIL, WA_NUMBER } from '../../lib/lead';
import type { LegalDoc } from '../../types';

/**
 * FOOTER — light, single hairline above, wordmark left and quiet links right.
 * Matches the reference's closing bar.
 */
export default function Footer({
  onOpenLegal,
  onNavigateServices,
  onNavigateHome,
  onNavigateBuilder,
}: {
  onOpenLegal: (d: LegalDoc) => void;
  onNavigateServices?: () => void;
  onNavigateHome?: (anchor?: string) => void;
  onNavigateBuilder?: () => void;
}) {
  const go = (href: string) => (e: React.MouseEvent) => {
    if (href === '/services') {
      if (onNavigateServices) {
        e.preventDefault();
        onNavigateServices();
      }
      return;
    }
    if (href === '/builder') {
      if (onNavigateBuilder) {
        e.preventDefault();
        onNavigateBuilder();
      }
      return;
    }
    e.preventDefault();
    if (onNavigateHome) {
      onNavigateHome(href);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line bg-paper">
      <div className="shell">
        <div className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <a href="#home" onClick={go('#home')} className="flex items-baseline gap-0.5">
            <span className="font-display text-[1.15rem] leading-none font-extrabold tracking-[-0.045em] text-ink">
              RYMTHOS
            </span>
            <span className="mt-[1px] font-mono text-[9px] leading-none tracking-[0.08em] text-mut">
              ®DEV
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="t-label text-mut-2">© {new Date().getFullYear()} Rymthos Dev</span>
            <a
              href="https://github.com/enoch77-max"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[0.8125rem] text-mut transition-colors hover:text-ink"
            >
              GitHub
              <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" aria-hidden>
                <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
              </svg>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-1.5 text-[0.8125rem] text-mut transition-colors hover:text-ink"
            >
              Email
              <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" aria-hidden>
                <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
              </svg>
            </a>
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[0.8125rem] text-mut transition-colors hover:text-ink"
            >
              WhatsApp
              <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" aria-hidden>
                <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
              </svg>
            </a>
            <a
              href="#home"
              onClick={go('#home')}
              className="group inline-flex items-center gap-1.5 text-[0.8125rem] text-ink transition-colors hover:text-red"
            >
              Back to top
              <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden>
                <path d="M8 14V4M4 8l4-4 4 4" />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line py-4">
          <a href="/services" onClick={go('/services')} className="t-label text-mut-2 transition-colors hover:text-ink">
            Services &amp; add-ons
          </a>
          <a href="#pricing" onClick={go('#pricing')} className="t-label text-mut-2 transition-colors hover:text-ink">
            Pricing
          </a>
          <a href="/builder" onClick={go('/builder')} className="t-label text-mut-2 transition-colors hover:text-ink">
            Project builder
          </a>
          <a href="#faq" onClick={go('#faq')} className="t-label text-mut-2 transition-colors hover:text-ink">
            FAQ
          </a>
          <Link to="/guides/website-cost" className="t-label text-mut-2 transition-colors hover:text-ink">Website costs</Link>
          <Link to="/guides/flutter-app-cost" className="t-label text-mut-2 transition-colors hover:text-ink">App costs</Link>
          <button onClick={() => onOpenLegal('terms')} className="t-label text-mut-2 transition-colors hover:text-ink">
            Terms
          </button>
          <button onClick={() => onOpenLegal('privacy')} className="t-label text-mut-2 transition-colors hover:text-ink">
            Privacy
          </button>
        </div>
      </div>
    </footer>
  );
}
