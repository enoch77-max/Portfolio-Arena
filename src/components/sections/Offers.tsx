import { memo, useCallback, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion';
import SectionHead from '../ui/SectionHead';
import OfferMock from '../offers/OfferMock';
import { OFFERS, type Offer } from '../../data/offers';
import type { Currency } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';

/**
 * WEBSITE OFFERS — the "orbital deck".
 *
 * Every card is positioned from one continuous motion value (`progress`, a
 * float index). Cards ride a drooping 3D arc: they fan out, tilt in Z, swing
 * in Y and sink in depth the further they are from centre, and the whole deck
 * shears with drag velocity like a flicked hand of cards. The deck loops
 * infinitely (offsets wrap modulo N), snaps with spring physics, and none of
 * this re-renders React while moving — transforms come straight from
 * motion values.
 */
const N = OFFERS.length;
const SPRING = { type: 'spring' as const, stiffness: 170, damping: 26, mass: 0.85, restDelta: 0.0005 };

/** Shortest signed distance from the deck position to card i, wrapped. */
function wrapOffset(i: number, p: number) {
  let o = (i - p) % N;
  if (o > N / 2) o -= N;
  if (o < -N / 2) o += N;
  return o;
}

const fmt = (offer: Offer, c: Currency) =>
  c === 'USD' ? `$${offer.usd}` : `৳${offer.bdt.toLocaleString('en-US')}`;

function budgetFor(usd: number) {
  if (usd < 200) return 'Under $200';
  if (usd <= 500) return '$200–$500';
  return '$500–$1,000';
}

export default function Offers({
  currency,
  onContact,
}: {
  currency: Currency;
  onContact: (payload: FormBriefPayload) => void;
}) {
  const progress = useMotionValue(0);
  const velocity = useVelocity(progress);
  // Drag/fling velocity -> smoothed lean (rotation only: no skew, no text re-rasterising).
  const shear = useSpring(useTransform(velocity, [-10, 0, 10], [3.5, 0, -3.5], { clamp: true }), {
    stiffness: 260,
    damping: 30,
  });
  const ghostX = useTransform(progress, (p) => `${-p * 6}%`);

  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [hovering, setHovering] = useState(false);
  const spacing = useRef(300);
  const stageRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const drag = useRef<{ x: number; p: number; t: number; lastX: number; v: number; moved: boolean } | null>(null);
  const anim = useRef<ReturnType<typeof animate> | null>(null);
  const samples = useRef<{ x: number; t: number }[]>([]);

  // Keep the counter/dots in sync without re-rendering every frame.
  useEffect(
    () =>
      progress.on('change', (p) => {
        const idx = ((Math.round(p) % N) + N) % N;
        setActive((a) => (a === idx ? a : idx));
      }),
    [progress]
  );

  const goTo = useCallback(
    (target: number) => {
      anim.current?.stop();
      anim.current = animate(progress, target, SPRING);
    },
    [progress]
  );

  /** Move by `delta` cards from the current resting target. */
  const step = useCallback(
    (delta: number) => goTo(Math.round(progress.get()) + delta),
    [goTo, progress]
  );

  /** Jump to card i via the shortest wrapped path. */
  const goToIndex = useCallback(
    (i: number) => {
      const p = progress.get();
      goTo(p + wrapOffset(i, p));
    },
    [goTo, progress]
  );

  // Responsive spacing — re-emit progress so every card re-computes.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      spacing.current = Math.max(170, Math.min(340, w * (w < 640 ? 0.62 : 0.27)));
      progress.set(progress.get() + 1e-6);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [progress]);

  // Autoplay only while visible, not hovered/dragged, tab visible, motion allowed.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!inView || hovering) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden && !drag.current) step(1);
    }, 4200);
    return () => window.clearInterval(id);
  }, [inView, hovering, step]);

  /* ------------------------------ pointer drag ------------------------------ */
  // Move/up are tracked on window for the life of a drag, so releasing the
  // pointer anywhere (outside the stage, over another card) always settles.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    anim.current?.stop();
    drag.current = { x: e.clientX, p: progress.get(), t: performance.now(), lastX: e.clientX, v: 0, moved: false };
    startY.current = e.clientY;
    samples.current = [{ x: e.clientX, t: performance.now() }];
    const move = (ev: PointerEvent) => onPointerMove(ev);
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      onPointerUp();
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      const dy = e.clientY - startY.current;
      // A mostly vertical gesture is a page scroll: release the deck.
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        drag.current = null;
        return;
      }
      if (Math.abs(dx) > 6) {
        d.moved = true;
        stageRef.current?.classList.add('is-dragging');
      }
    }
    if (!d.moved) return;
    const now = performance.now();
    samples.current.push({ x: e.clientX, t: now });
    if (samples.current.length > 12) samples.current.shift();
    d.t = now;
    d.lastX = e.clientX;
    progress.set(d.p - dx / spacing.current);
  };
  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || !d.moved) return;
    // Frame-rate independent release velocity: distance over the last ~100ms
    // of samples; zero if the pointer paused before letting go.
    const now = performance.now();
    const pts = samples.current;
    samples.current = [];
    const last = pts[pts.length - 1];
    if (last && now - last.t < 120) {
      let ref = pts.find((s) => last.t - s.t <= 110) ?? pts[0];
      if (ref === last && pts.length > 1) ref = pts[pts.length - 2];
      const dt = Math.max(16, last.t - ref.t);
      d.v = (last.x - ref.x) / dt;
    } else d.v = 0;
    // Project the fling: velocity (px/ms) -> extra cards, capped.
    const fling = Math.max(-2.5, Math.min(2.5, (-d.v * 260) / spacing.current));
    goTo(Math.round(progress.get() + fling));
  };
  const onClickCapture = (e: React.MouseEvent) => {
    // Swallow the click that ends a drag so links don't fire mid-swipe.
    if (dragJustEnded.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  const dragJustEnded = useRef(false);
  const startY = useRef(0);
  const onPointerUp = () => {
    stageRef.current?.classList.remove('is-dragging');
    dragJustEnded.current = !!drag.current?.moved;
    endDrag();
    window.setTimeout(() => (dragJustEnded.current = false), 0);
  };

  // Horizontal wheel / trackpad swipe.
  const wheelAcc = useRef(0);
  const wheelTimer = useRef<number | undefined>(undefined);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return;
      e.preventDefault();
      anim.current?.stop();
      wheelAcc.current += dx;
      progress.set(progress.get() + dx / (spacing.current * 1.4));
      window.clearTimeout(wheelTimer.current);
      wheelTimer.current = window.setTimeout(() => {
        wheelAcc.current = 0;
        goTo(Math.round(progress.get()));
      }, 120);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [goTo, progress]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  const start = (o: Offer) =>
    onContact({
      type: o.formType,
      budget: budgetFor(o.usd),
      message: `Hello Rymthos team — I'm interested in the "${o.name}" starting scope (from ${fmt(o, currency)}, ${o.days}). My project goal is: `,
    });

  const startRef = useRef(start);
  startRef.current = start;
  const startOffer = useCallback((o: Offer) => startRef.current(o), []);

  const current = OFFERS[active];

  return (
    <section
      id="offers"
      ref={sectionRef}
      className="offers-sec relative overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Website offers"
    >
      {/* giant ghost type that drifts with the deck */}
      <motion.div
        aria-hidden
        style={{ x: ghostX }}
        className="pointer-events-none absolute top-[38%] left-0 font-display text-[22vw] leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap text-ink/[0.045] select-none"
      >
        LANDING · PORTFOLIO · STORE · SAAS · RESTAURANT · CORPORATE · BLOG · LISTINGS ·
      </motion.div>

      <div className="shell relative pt-20 lg:pt-28">
        <SectionHead index="02" label="Website offers" aside="A few clear ways to begin." />

        <div className="section-intro grid items-end gap-8 md:grid-cols-12 md:gap-12">
          <h2 className="t-h2 md:col-span-7" data-reveal="lines">
            <span className="block">Websites by business type.</span>
            <span className="block text-red">Built around your goals.</span>
          </h2>
          <p className="t-body max-w-[38ch] text-[0.9375rem] md:col-span-5" data-reveal>
            Swipe through eight starting points. Each direction is adapted to your content,
            brand and scope — never dropped in as a generic template.
          </p>
        </div>
      </div>

      {/* ------------------------------- the deck ------------------------------- */}
      <div
        ref={stageRef}
        className="offer-stage relative mt-6 select-none"
        tabIndex={0}
        role="group"
        aria-label={`Offer ${active + 1} of ${N}: ${current.name}. Use left and right arrow keys to browse.`}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        {OFFERS.map((o, i) => (
          <DeckCard
            key={o.id}
            i={i}
            offer={o}
            progress={progress}
            shear={shear}
            spacing={spacing}
            isActive={i === active}
            currency={currency}
            onSelect={goToIndex}
            onStart={startOffer}
          />
        ))}
      </div>

      {/* ------------------------------- controls ------------------------------- */}
      <div className="shell relative pb-20 lg:pb-28">
        <div className="mx-auto flex max-w-[760px] items-center justify-between gap-5">
          <button onClick={() => step(-1)} className="deck-btn" aria-label="Previous offer">
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden>
              <path d="M13 8H3M7 4L3 8l4 4" />
            </svg>
          </button>

          <div className="flex flex-1 flex-col items-center gap-3">
            <div className="flex items-baseline gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-ink uppercase" aria-live="polite">
              <span className="relative inline-block h-[1.25em] w-[2ch] overflow-hidden">
                <span key={active} className="deck-count absolute inset-0 text-red">
                  {String(active + 1).padStart(2, '0')}
                </span>
              </span>
              <span className="text-mut-2">/ {String(N).padStart(2, '0')}</span>
              <span className="ml-2 hidden text-mut sm:inline">— {current.name}</span>
            </div>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose offer">
              {OFFERS.map((o, i) => (
                <button
                  key={o.id}
                  role="tab"
                  aria-selected={i === active}
                  aria-label={o.name}
                  onClick={() => goToIndex(i)}
                  className="deck-dot"
                  data-active={i === active || undefined}
                  style={{ '--dot': o.bg } as React.CSSProperties}
                />
              ))}
            </div>
          </div>

          <button onClick={() => step(1)} className="deck-btn" aria-label="Next offer">
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
        </div>
        <p className="t-label mt-5 text-center text-mut-2">
          <span className="hidden md:inline">Drag · Shift + scroll · Arrow keys</span>
          <span className="md:hidden">Swipe to explore · Starting prices shown</span>
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

const DeckCard = memo(function DeckCard({
  i,
  offer,
  progress,
  shear,
  spacing,
  isActive,
  currency,
  onSelect,
  onStart,
}: {
  i: number;
  offer: Offer;
  progress: MotionValue<number>;
  shear: MotionValue<number>;
  spacing: React.MutableRefObject<number>;
  isActive: boolean;
  currency: Currency;
  onSelect: (i: number) => void;
  onStart: (o: Offer) => void;
}) {
  // 2D-only, compositor-friendly transform. Depth is faked with scale + y +
  // z-order, so cards never intersect in 3D space (the cause of the tearing).
  const transform = useTransform([progress, shear], ([p, s]: number[]) => {
    const o = wrapOffset(i, p);
    const a = Math.abs(o);
    const S = spacing.current;
    const x = Math.sign(o) * (a <= 1 ? a * S : S + (a - 1) * S * 0.55);
    const y = Math.pow(a, 1.35) * 22;
    const rz = o * 4.5 + s;
    const sc = 1 - Math.min(a, 3) * 0.075;
    return `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rz.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
  });
  const opacity = useTransform(progress, (p) => {
    const a = Math.abs(wrapOffset(i, p));
    return a > 2.9 ? 0 : 1 - Math.max(0, a - 1.9);
  });
  const zIndex = useTransform(progress, (p) => 100 - Math.round(Math.abs(wrapOffset(i, p)) * 10));
  const veil = useTransform(progress, (p) => Math.min(0.38, Math.abs(wrapOffset(i, p)) * 0.19));
  const onSelectThis = () => onSelect(i);
  const onStartThis = () => onStart(offer);

  return (
    <motion.article
      className={`offer-card ${isActive ? 'is-active' : ''}`}
      style={
        {
          transform,
          opacity,
          zIndex,
          '--c-bg': offer.bg,
          '--c-fg': offer.fg,
          '--c-accent': offer.accent,
        } as unknown as React.CSSProperties
      }
      aria-hidden={!isActive}
      onClick={() => !isActive && onSelectThis()}
    >
      <div className="offer-card__inner">

        <header className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase opacity-80">
            {offer.n} / Website
          </span>
          {offer.badge ? (
            <span className="offer-badge">{offer.badge}</span>
          ) : (
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase opacity-60">{offer.days}</span>
          )}
        </header>

        <div className="mt-4">
          <OfferMock offer={offer} />
        </div>

        <h3 className="mt-5 font-display text-[clamp(1.45rem,2.2vw,1.85rem)] leading-[0.98] font-extrabold tracking-[-0.035em]">
          {offer.name}
        </h3>
        <p className="mt-2 text-[0.92rem] leading-snug font-medium opacity-80">{offer.tagline}</p>

        <ul className="mt-4 grid gap-1.5 text-[0.8125rem]">
          {offer.features.map((f, k) => (
            <li key={f} className="offer-feat flex items-center gap-2" style={{ '--k': k } as React.CSSProperties}>
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[var(--c-fg)] text-[var(--c-bg)]">
                <svg width="8" height="8" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                  <path d="M3 8.5l3.2 3L13 4.5" />
                </svg>
              </span>
              {f}
            </li>
          ))}
        </ul>

        <footer className="mt-auto flex items-end justify-between gap-3 border-t-2 border-current/15 pt-4">
          <div>
            <p className="font-mono text-[9.5px] tracking-[0.16em] uppercase opacity-60">From</p>
            <p className="font-display text-[1.9rem] leading-none font-extrabold tracking-[-0.04em] tabular">
              {fmt(offer, currency)}
            </p>
            <p className="mt-1 font-mono text-[9.5px] tracking-[0.12em] uppercase opacity-60">{offer.bestFor}</p>
          </div>
          <button
            type="button"
            tabIndex={isActive ? 0 : -1}
            onClick={(e) => {
              e.stopPropagation();
              if (isActive) onStartThis();
              else onSelectThis();
            }}
            className="offer-cta"
          >
            Start this
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden>
              <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
            </svg>
          </button>
        </footer>
      </div>
      <motion.span className="offer-card__veil" style={{ opacity: veil }} aria-hidden />
    </motion.article>
  );
});
