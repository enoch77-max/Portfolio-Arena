import { useEffect, useState } from 'react';
import type { Currency } from '../../types';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Offers', href: '#offers' },
  { label: 'AI studio', href: '#ai-studio' },
  { label: 'Process', href: '#approach' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'About', href: '#about' },
];

const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
  </svg>
);

export default function Navbar({
  currency = 'USD',
  onToggleCurrency,
  onOpenCalc,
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
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.1, 0.4] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isServicesPage]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    if (isServicesPage) onNavigateHome?.(href);
    else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="shell site-header__inner">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              if (isServicesPage) onNavigateHome?.('#home');
              else go('#home');
            }}
            className="brand"
            aria-label="Rymthos Dev — home"
          >
            <span className="brand__mark" aria-hidden>R</span>
            <span>RYMTHOS<span className="brand__dev">DEV</span></span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={active === l.href.slice(1) ? 'location' : undefined}
                className={active === l.href.slice(1) ? 'is-active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            {onToggleCurrency && (
              <div className="currency-switch" aria-label="Currency">
                {(['USD', 'BDT'] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={currency === c}
                    onClick={() => onToggleCurrency(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                go('#contact');
              }}
              className="header-cta"
            >
              Start a project <Arrow />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="menu-button"
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Site navigation" className="mobile-sheet">
          <div className="shell mobile-sheet__top">
            <span className="brand"><span className="brand__mark" aria-hidden>R</span>RYMTHOS</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="menu-button">
              <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden><path d="M3 3l10 10M13 3L3 13" /></svg>
            </button>
          </div>
          <nav className="shell mobile-sheet__nav" aria-label="Mobile">
            {links.map((l, i) => (
              <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); go(l.href); }}>
                <span className="mobile-sheet__number">0{i + 1}</span>{l.label}<Arrow />
              </a>
            ))}
            <a href="/services" onClick={(e) => { e.preventDefault(); setOpen(false); onNavigateServices?.(); }}>
              <span className="mobile-sheet__number">08</span>All services<Arrow />
            </a>
          </nav>
          <div className="shell mobile-sheet__footer">
            {onOpenCalc && <button type="button" className="text-link" onClick={() => { setOpen(false); onOpenCalc(); }}>Open project calculator <Arrow /></button>}
            <a href="#contact" onClick={(e) => { e.preventDefault(); go('#contact'); }} className="btn-primary w-full justify-between">
              Start a project <span className="btn-primary__arrow"><Arrow /></span>
            </a>
            <p>Reply within one business day · No obligation</p>
          </div>
        </div>
      )}
    </>
  );
}
