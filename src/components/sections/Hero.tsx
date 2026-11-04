import type { Currency } from '../../types';

const Arrow = ({ down = false }: { down?: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    {down ? <path d="M8 2v11M4 9l4 4 4-4" /> : <path d="M3 8h10M9 4l4 4-4 4" />}
  </svg>
);

const Spark = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12 0c.5 6.2 5.3 11 11.5 11.5C17.3 12 12.5 16.8 12 23c-.5-6.2-5.3-11-11.5-11.5C6.7 11 11.5 6.2 12 0z" />
  </svg>
);

export default function Hero({
  currency = 'USD',
  onNavigate,
}: {
  currency?: Currency;
  onNavigate?: (anchor: string) => void;
  onOpenCalc?: () => void;
}) {
  const go = (anchor: string) => {
    if (onNavigate) onNavigate(anchor);
    else document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-aurora" aria-hidden><span /><span /><span /></div>
      <div className="hero-grid" aria-hidden />
      <div className="hero-ghost" aria-hidden>
        <span className="parallax-slow">$BUILD</span>
        <span className="parallax-fast">$SHIP</span>
        <Spark className="hero-spark hero-spark--one" />
        <Spark className="hero-spark hero-spark--two" />
      </div>

      <div className="shell hero__inner">
        <div className="hero__eyebrow rise">
          <span className="status-dot" aria-hidden />
          Independent product &amp; AI studio
          <span className="hero__location">Bangladesh · Worldwide</span>
        </div>

        <div className="hero__copy">
          <span className="pill pill-red rise" style={{ '--d': '.05s' } as React.CSSProperties}>
            Accepting focused projects
          </span>
          <h1 className="t-display hero__title" aria-label="Not just built. Built to work.">
            <SplitLine text="Not just built." delay={0.08} />
            <SplitLine text="Built to work." delay={0.34} className="text-red" />
          </h1>
          <p className="hero__lede rise" style={{ '--d': '.24s' } as React.CSSProperties}>
            Websites, AI assistants and apps — designed around your business,
            with clear pricing and full ownership.
          </p>
          <div className="hero__actions rise" style={{ '--d': '.32s' } as React.CSSProperties}>
            <button type="button" onClick={() => go('#offers')} className="btn-primary">
              Explore website offers <span className="btn-primary__arrow"><Arrow /></span>
            </button>
            <button type="button" onClick={() => go('#work')} className="text-link">
              See real products <Arrow down />
            </button>
          </div>
          <p className="hero__micro rise" style={{ '--d': '.38s' } as React.CSSProperties}>
            Fixed scope · Live preview before final payment · Reply in one business day
          </p>
        </div>

        <div className="hero-showcase" aria-label="Product capabilities">
          <ProductCard label="Web platform" tilt="-1.2deg" onClick={() => go('#work')}>
            <div className="mini-site mini-site--red">
              <div className="mini-site__brand"><span className="mini-site__logo">100</span><strong>100ToolCrate</strong><span>LIVE</span></div>
              <p>One useful tool. Right when you need it.</p>
              <div className="mini-site__tools">
                {['JSON', 'Image', 'QR', 'Calc'].map((tool, i) => <span key={tool} className={i === 0 ? 'is-selected' : ''}>{tool}</span>)}
              </div>
              <div className="mini-site__search">Search 100+ browser tools <span>↗</span></div>
            </div>
          </ProductCard>

          <ProductCard label="Mobile app" tilt="1.1deg" onClick={() => go('#work')}>
            <div className="mini-phone">
              <div className="mini-phone__top"><span>9:41</span><span>Salah Companion</span><span className="mini-phone__live">LIVE</span></div>
              <div className="mini-phone__hero"><span>Next prayer</span><strong>05:12</strong><small>Fajr · Dhaka</small></div>
              <div className="mini-phone__rows">
                {[['Dhuhr', '12:04'], ['Asr', '15:20'], ['Maghrib', '17:46']].map(([name, time], i) => (
                  <div key={name}><span><i className={i === 0 ? 'is-next' : ''} />{name}</span><strong>{time}</strong></div>
                ))}
              </div>
              <div className="mini-phone__footer">Offline first · No trackers</div>
            </div>
          </ProductCard>

          <ProductCard label="AI automation" tilt="-.8deg" onClick={() => go('#ai-studio')}>
            <div className="mini-ai">
              <div className="mini-ai__head"><strong>AI workflow</strong><span>{currency === 'USD' ? 'FROM $200' : 'FROM ৳23,000'}</span></div>
              <div className="mini-ai__flow">
                <div><span>01</span><strong>New enquiry</strong><small>Website / WhatsApp</small></div>
                <i aria-hidden />
                <div className="is-active"><span>02</span><strong>AI assistant</strong><small>Answer + qualify</small></div>
                <i aria-hidden />
                <div><span>03</span><strong>Your phone</strong><small>Summary + handoff</small></div>
              </div>
              <div className="mini-ai__message"><span className="status-dot" />Lead captured · Human in control</div>
            </div>
          </ProductCard>
        </div>
        <p className="hero__swipe">Swipe to explore <Arrow /></p>

        <dl className="hero-proof" data-reveal>
          {[
            ['5–14 days', 'Typical first release'],
            ['50 / 50', 'Start / preview approval'],
            ['100%', 'Code and account ownership'],
            ['30 days', 'Post-launch defect support'],
          ].map(([value, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>

      <div className="tech-line" aria-label="Tools and platforms">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <div className="marquee__track" key={copy} aria-hidden={copy === 1}>
              {['React', 'Next.js', 'Flutter', 'OpenAI', 'Claude', 'n8n', 'Supabase', 'Stripe', 'bKash'].map((tech) => (
                <span key={tech}><Spark className="tech-line__spark" />{tech}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ children, label, tilt, onClick }: { children: React.ReactNode; label: string; tilt: string; onClick: () => void }) {
  return (
    <button type="button" className="product-card rise" data-tilt onClick={onClick} style={{ '--tilt': tilt } as React.CSSProperties}>
      <span className="product-card__label">{label}<span>Explore <Arrow /></span></span>
      <span className="product-card__body">{children}</span>
    </button>
  );
}

function SplitLine({ text, delay, className = '' }: { text: string; delay: number; className?: string }) {
  let index = 0;
  return (
    <span className={`block ${className}`} aria-hidden style={{ '--d': `${delay}s` } as React.CSSProperties}>
      {text.split(' ').map((word, wi, words) => (
        <span className="inline-block whitespace-nowrap" key={word}>
          {Array.from(word).map((char) => <span className="split-char" style={{ '--ci': index++ } as React.CSSProperties} key={index}>{char}</span>)}
          {wi < words.length - 1 ? '\u00a0' : null}
        </span>
      ))}
    </span>
  );
}
