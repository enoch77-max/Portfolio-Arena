import { useEffect, useRef, useState } from 'react';
import type { Currency } from '../../types';
import { useBodyScrollLock, useFocusTrap } from '../../hooks';
import { Tile, type DoodleName, type Tone } from '../ui/Doodle';

const links: { label: string; href: string; icon: DoodleName; tone: Tone }[] = [
  { label: 'Work', href: '#work', icon: 'layers', tone: 'blue' },
  { label: 'Offers', href: '#offers', icon: 'tag', tone: 'yellow' },
  { label: 'AI studio', href: '#ai-studio', icon: 'ai', tone: 'lilac' },
  { label: 'Process', href: '#approach', icon: 'rocket', tone: 'coral' },
  { label: 'Pricing', href: '#pricing', icon: 'coin', tone: 'mint' },
  { label: 'Stack', href: '#stack', icon: 'layers', tone: 'green' },
  { label: 'About', href: '#about', icon: 'user', tone: 'green' },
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
  const sheetRef = useRef<HTMLDivElement>(null);
  useBodyScrollLock(open);
  useFocusTrap(open, sheetRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // Only observe sections that have a nav link; otherwise FAQ/contact would
    // "win" the intersection race and clear the highlight for no visible reason.
    const ids = new Set(links.map((l) => l.href.slice(1)));
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]')).filter((s) => ids.has(s.id));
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
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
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
            <button
              type="button"
              onClick={() => onOpenCalc?.()}
              className="header-cta"
            >
              Start a project <Arrow />
            </button>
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
        <div ref={sheetRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Site navigation" className="mobile-sheet outline-none">
          <div className="shell mobile-sheet__top">
            <span className="brand"><span className="brand__mark" aria-hidden>R</span>RYMTHOS</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="menu-button">
              <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden><path d="M3 3l10 10M13 3L3 13" /></svg>
            </button>
          </div>
          <nav className="shell mobile-sheet__nav" aria-label="Mobile">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); go(l.href); }}>
                <Tile name={l.icon} tone={l.tone} size={38} />
                <span>{l.label}</span>
              </a>
            ))}
            <a href="/services" onClick={(e) => { e.preventDefault(); setOpen(false); onNavigateServices?.(); }}>
              <Tile name="menu" tone="blue" size={38} />
              <span>All services</span>
            </a>
          </nav>
          <div className="shell mobile-sheet__footer">
            {onOpenCalc && <button type="button" className="text-link" onClick={() => { setOpen(false); onOpenCalc(); }}>Project builder <Arrow /></button>}
            <button type="button" onClick={() => { setOpen(false); onOpenCalc?.(); }} className="btn-primary w-full justify-between">
              Start a project <span className="btn-primary__arrow"><Arrow /></span>
            </button>
            <p>Reply in 1 business day</p>
          </div>
        </div>
      )}
    </>
  );
}
