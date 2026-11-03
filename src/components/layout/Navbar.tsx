import { useEffect, useState } from 'react';
import type { Currency } from '../../types';

/**
 * NAVBAR
 * Matches the reference: a light bar with a single hairline underneath, the
 * wordmark at left, quiet mono links in the middle, a red "Let's talk" CTA with
 * an underline at right. Collapses to a full-screen sheet on mobile.
 */
const links = [
  { label: 'Selected work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'The approach', href: '#approach' },
  { label: 'About', href: '#about' },
];

const sheetLinks = [
  ...links,
  { label: 'Pricing', href: '#pricing' },
  { label: 'Care plans', href: '#care' },
  { label: 'Good questions', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({
  currency = 'USD',
  onToggleCurrency,
  onNavigateServices,
  onNavigateHome,
  isServicesPage = false,
}: {
  currency?: Currency;
  onToggleCurrency?: (c: Currency) => void;
  onOpenCalc?: () => void;
  onNavigateServices?: () => void;
  onNavigateHome?: (anchor?: string) => void;
  isServicesPage?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    if (href === '/services') {
      onNavigateServices?.();
      return;
    }
    if (isServicesPage) {
      onNavigateHome?.(href);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`nav-drop sticky top-0 z-[80] w-full border-b transition-colors duration-300 ${
          scrolled
            ? 'border-line bg-paper/92 backdrop-blur-md'
            : 'border-line bg-paper'
        }`}
      >
        <div className="shell">
          <div className="flex h-[68px] items-center justify-between gap-6 lg:h-[76px]">
            {/* wordmark */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                if (isServicesPage) onNavigateHome?.('#home');
                else go('#home');
              }}
              className="flex shrink-0 items-start gap-0.5"
              aria-label="Rymthos Dev — home"
            >
              <span className="font-display text-[1.28rem] leading-none font-extrabold tracking-[-0.035em] text-ink">
                RYMTHOS
              </span>
              <span className="flex items-start">
                <span className="mt-[1px] font-mono text-[7px] leading-none text-mut-2">®</span>
                <span className="mt-[4px] font-mono text-[9px] leading-none tracking-[0.12em] text-mut">
                  DEV
                </span>
              </span>
            </a>

            {/* desktop links */}
            <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.href);
                  }}
                  className="text-[0.9375rem] font-medium tracking-[-0.01em] text-ink/80 transition-colors hover:text-ink"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            {/* right cluster */}
            <div className="flex items-center gap-5">
              {onToggleCurrency && (
                <div className="hidden items-center gap-1 font-mono text-[10px] tracking-[0.1em] sm:flex">
                  <button
                    onClick={() => onToggleCurrency('USD')}
                    className={`px-1 py-0.5 uppercase transition-colors ${
                      currency === 'USD' ? 'text-ink' : 'text-mut-2 hover:text-mut'
                    }`}
                  >
                    USD
                  </button>
                  <span className="text-line-3">/</span>
                  <button
                    onClick={() => onToggleCurrency('BDT')}
                    className={`px-1 py-0.5 uppercase transition-colors ${
                      currency === 'BDT' ? 'text-ink' : 'text-mut-2 hover:text-mut'
                    }`}
                  >
                    BDT
                  </button>
                </div>
              )}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  go('#contact');
                }}
                className="group hidden items-center gap-2 pb-1 text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink transition-colors hover:text-red sm:inline-flex"
                style={{ borderBottom: '1.5px solid currentColor' }}
              >
                Let&apos;s talk
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="square"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                >
                  <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                </svg>
              </a>

              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] border border-line-2 transition-colors hover:border-ink md:hidden"
              >
                <span className="h-px w-4 bg-ink" />
                <span className="h-px w-4 bg-ink" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* mobile sheet */}
      {open && (
        <div className="fixed inset-0 z-[90] flex flex-col bg-paper">
          <div className="shell">
            <div className="flex h-[68px] items-center justify-between border-b border-line">
              <span className="font-display text-[1.28rem] leading-none font-extrabold tracking-[-0.05em]">
                RYMTHOS
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center border border-line-2"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden>
                  <path d="M3 3l10 10M13 3L3 13" />
                </svg>
              </button>
            </div>
          </div>
          <nav className="shell flex flex-1 flex-col justify-center gap-1" aria-label="Mobile">
            {sheetLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
                className="border-b border-line py-4 font-display text-3xl font-bold tracking-[-0.03em] text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="shell pb-10">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                go('#contact');
              }}
              className="btn-primary w-full justify-between"
            >
              Let&apos;s talk
              <span className="btn-primary__arrow">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" aria-hidden>
                  <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
