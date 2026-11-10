import { useEffect, useRef } from 'react';
import SectionHead from '../ui/SectionHead';
import SectionTitle from '../ui/SectionTitle';
import { Doodle, Tile, type DoodleName, type Tone } from '../ui/Doodle';

const steps: { n: string; icon: DoodleName; tone: Tone; title: string; line: string; tag: string }[] = [
  { n: '01', icon: 'doc', tone: 'blue', title: 'Scope', line: 'Deliverables, timeline and a fixed price — in writing.', tag: 'Quote within 24h' },
  { n: '02', icon: 'wallet', tone: 'yellow', title: 'Deposit', line: '50% reserves your build slot. No hourly surprises.', tag: 'No hidden fees' },
  { n: '03', icon: 'eye', tone: 'mint', title: 'Preview', line: 'Test the working build on a live staging link.', tag: 'Before the balance' },
  { n: '04', icon: 'box', tone: 'coral', title: 'Handover', line: 'Repository, accounts and a guide become yours.', tag: '30 days of fixes' },
];

/**
 * THE PROCESS — a rail that draws itself as you scroll.
 *
 * The progress line is a single transform (scaleX) driven by scroll position,
 * so it costs one compositor update per frame and nothing on layout/paint.
 * Each step "switches on" when the line reaches it. Scroll-linked, so it
 * plays forwards and backwards with the reader instead of on a timer.
 */
export default function Approach({ onContact }: { onContact?: () => void }) {
  const railRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(rail.children) as HTMLElement[];
    if (reduce) {
      rail.style.setProperty('--p', '1');
      items.forEach((el) => el.classList.add('is-lit'));
      return;
    }
    let raf = 0;
    let lit = -1;
    const tick = () => {
      raf = 0;
      const r = rail.getBoundingClientRect();
      // 0 when the rail enters the lower third of the viewport, 1 when it passes the upper third.
      const start = window.innerHeight * 0.82;
      const end = window.innerHeight * 0.38;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      rail.style.setProperty('--p', p.toFixed(3));
      const n = Math.min(items.length, Math.floor(p * items.length + 0.35));
      if (n !== lit) {
        items.forEach((el, i) => el.classList.toggle('is-lit', i < n));
        lit = n;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="approach" className="sec process-section">
      <div className="shell">
        <SectionHead index="04" label="The process" aside="Clear steps. Buyer protection." />
        <SectionTitle
          className="section-intro"
          lead="Four steps."
          accent="No surprises."
          lede="You see the scope before work starts and the product before the final payment."
        />

        <ol ref={railRef} className="rail" aria-label="How a project runs">
          {steps.map((step) => (
            <li key={step.n} className={`rail__step tone-${step.tone}`}>
              <div className="rail__node">
                <Tile name={step.icon} tone={step.tone} size={48} />
                <span className="rail__n">{step.n}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.line}</p>
              <small><Doodle name="check" tone={step.tone} size={14} />{step.tag}</small>
            </li>
          ))}
        </ol>

        <div className="payment-panel" data-reveal>
          <div className="payment-panel__copy">
            <span className="pill pill-paper"><Doodle name="shield" tone="mint" size={14} /> Milestone protection</span>
            <h3>See it working <span>before you pay the balance.</span></h3>
          </div>
          <div className="payment-split" aria-label="Payment schedule">
            <div><strong>50%</strong><span>to start the build</span></div>
            <div><strong>50%</strong><span>after preview approval</span></div>
          </div>
          {onContact && (
            <button type="button" onClick={onContact} className="text-link text-link--light">
              Start a project <span aria-hidden>↗</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
