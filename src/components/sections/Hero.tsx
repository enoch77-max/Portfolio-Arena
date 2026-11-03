import { useCurrency } from '../../hooks';
import type { Currency } from '../../types';

/**
 * HERO
 * Built in the reference's visual language: a saturated field of ghost type,
 * a sticker pill, oversized Bricolage display, a black offset CTA, and three
 * die-cut sticker cards that each show one real product the way that product
 * would show itself.
 */
export default function Hero({
  currency,
  onNavigate,
}: {
  currency?: Currency;
  onNavigate?: (anchor: string) => void;
}) {
  const { currency: cur } = useCurrency();
  const active = currency ?? cur;

  const go = (anchor: string) => {
    if (onNavigate) {
      onNavigate(anchor);
      return;
    }
    document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative w-full pt-6 lg:pt-8">
      <div className="shell">
        {/* ---- index strip ---- */}
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-4">
          <span className="t-label flex items-center gap-2 text-mut">
            <span className="h-2 w-2 shrink-0 bg-red" aria-hidden />
            Independent design &amp; engineering
          </span>
          <span className="t-label hidden text-mut-2 sm:block">Bangladesh &nbsp;/&nbsp; Worldwide</span>
        </div>
      </div>

      {/* ---- the sticker field ---- */}
      <div className="relative overflow-hidden pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* ghost type behind everything, as in the reference */}
        <div aria-hidden className="pointer-events-none absolute inset-0 select-none">
          <span className="absolute -top-2 left-[-2%] font-display text-[15vw] leading-none font-extrabold text-ink/[0.05]">
            $BUILD
          </span>
          <span className="absolute top-[38%] right-[-3%] font-display text-[15vw] leading-none font-extrabold text-ink/[0.05]">
            $SHIP
          </span>
          <span className="absolute bottom-[2%] left-[2%] font-display text-[10vw] leading-none font-extrabold text-red/[0.07]">
            +4.21%
          </span>
          <Sparkle className="absolute top-[18%] left-[16%] h-8 w-8 text-ink/[0.08]" />
          <Sparkle className="absolute top-[9%] right-[24%] h-6 w-6 text-red/[0.12]" />
          <Sparkle className="absolute bottom-[16%] right-[9%] h-7 w-7 text-ink/[0.08]" />
        </div>

        <div className="shell relative">
          <div className="flex flex-col items-center text-center">
            <span className="pill pill-red mb-7 lg:mb-9">Independent studio · est. 2024</span>

            <h1 className="t-display text-[clamp(2.9rem,9.6vw,7.4rem)]">
              <span className="clip-mask block">
                <span className="clip-line block" style={{ '--d': '0.05s' } as React.CSSProperties}>
                  Not just built.
                </span>
              </span>
              <span className="clip-mask block">
                <span
                  className="clip-line block text-red"
                  style={{ '--d': '0.15s' } as React.CSSProperties}
                >
                  Built to work.
                </span>
              </span>
            </h1>

            <p
              className="rise hero-lede mt-7 text-[1.0625rem] leading-[1.6] lg:mt-8 lg:text-[1.1875rem]"
              style={{ '--d': '0.25s' } as React.CSSProperties}
            >
              Custom websites, mobile apps, and the systems behind them. One engineering partner.
              From the first idea to a product you own.
            </p>

            <div
              className="rise mt-8 flex flex-col items-center gap-5 sm:flex-row sm:gap-6 lg:mt-10"
              style={{ '--d': '0.35s' } as React.CSSProperties}
            >
              <button onClick={() => go('#work')} className="btn-primary group">
                See the work
                <span className="btn-primary__arrow">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden>
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </span>
              </button>
              <button onClick={() => go('#contact')} className="btn-ghost group">
                Tell me what you&apos;re building
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                  <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ---- three sticker cards ---- */}
      <div className="shell">
        <div className="grid gap-7 pb-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <StickerCard tilt="-1.6deg" delay="0.45s" label="01 / Web" href="#work">
            <ToolCrateCard />
          </StickerCard>

          <StickerCard tilt="1.4deg" delay="0.55s" label="02 / Mobile" href="#work" lift>
            <SalahCard />
          </StickerCard>

          <StickerCard tilt="-1.2deg" delay="0.65s" label="03 / Systems" href="#work">
            <SystemsCard />
          </StickerCard>
        </div>
      </div>

      {/* ---- footer strip ---- */}
      <div className="shell">
        <div className="flex items-center justify-between gap-6 border-t border-line py-4">
          <span className="t-label hidden text-mut-2 sm:block">Design with intent. Engineer with care.</span>
          <button
            onClick={() => go('#work')}
            className="t-label group ml-auto flex items-center gap-2 whitespace-nowrap text-mut-2 transition-colors hover:text-ink"
          >
            Scroll to inspect
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden>
              <path d="M8 2v11M4 9l4 4 4-4" />
            </svg>
          </button>
        </div>
      </div>
      <span className="sr-only">{active}</span>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

/** A die-cut sticker card: paper panel, ink outline, hard offset shadow. */
function StickerCard({
  children,
  label,
  href,
  tilt,
  delay,
  lift,
}: {
  children: React.ReactNode;
  label: string;
  href: string;
  tilt: string;
  delay: string;
  lift?: boolean;
}) {
  return (
    <a
      href={href}
      className={`rise group block ${lift ? 'lg:-mt-6' : 'lg:mt-1'}`}
      style={{ '--d': delay } as React.CSSProperties}
    >
      <div
        className="stick-lg relative flex h-full flex-col overflow-hidden rounded-[18px] bg-white transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
        style={{ transform: `rotate(${tilt})` }}
      >
        {/* sticker header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b-2 border-ink px-4 py-2.5">
          <span className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-ink uppercase">
            {label}
          </span>
          <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-red text-white transition-transform duration-300 group-hover:rotate-45">
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" aria-hidden>
              <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
            </svg>
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden [container-type:inline-size]">{children}</div>
      </div>
    </a>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 0c.5 6.2 5.3 11 11.5 11.5C17.3 12 12.5 16.8 12 23c-.5-6.2-5.3-11-11.5-11.5C6.7 11 11.5 6.2 12 0z" />
    </svg>
  );
}

/* ---------------------------------------------------------------- cards --- */

/** 01 — a creator profile card, the way the reference opens. */
function ToolCrateCard() {
  return (
    <div className="relative flex h-full flex-col items-center bg-red px-4 pt-5 pb-4 text-center">
      {/* app mark, sticker style */}
      <div className="stick grid h-14 w-14 place-items-center rounded-[16px] bg-white">
        <span className="font-display text-[19px] leading-none font-extrabold text-ink">100</span>
      </div>

      <p className="mt-3 font-display text-[24px] leading-none font-extrabold tracking-[-0.03em] text-white">
        100ToolCrate
      </p>
      <span className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-white/80">
        100toolcrate.com
      </span>

      {/* stat row, as the reference sets profile stats */}
      <div className="mt-4 grid w-full grid-cols-3 divide-x-2 divide-ink border-y-2 border-ink py-2.5">
        {[
          ['100+', 'Tools'],
          ['0', 'Signups'],
          ['1', 'Platform'],
        ].map(([n, l]) => (
          <div key={l}>
            <p className="font-display text-[17px] leading-none font-extrabold text-white">{n}</p>
            <p className="mt-1 font-mono text-[8.5px] tracking-[0.12em] text-white/70 uppercase">{l}</p>
          </div>
        ))}
      </div>

      <p className="mt-4 font-display text-[15px] leading-[1.25] font-bold tracking-[-0.02em] text-white">
        Less searching.
        <br />
        More doing.
      </p>

      <span className="stick mt-4 rounded-full bg-white px-4 py-1.5 font-mono text-[9.5px] font-bold tracking-[0.14em] text-ink uppercase">
        Live product ↗
      </span>
    </div>
  );
}

/** 02 — a ticker drop card: the reference's signature feed item. */
function SalahCard() {
  return (
    <div className="relative flex h-full flex-col bg-paper-2 px-4 pt-4 pb-4">
      {/* ticker slab */}
      <div className="stick relative rounded-[12px] bg-ink px-3 py-2.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-display text-[19px] leading-none font-extrabold tracking-[-0.02em] text-white">
              Salah Companion
            </p>
            <p className="mt-1 font-mono text-[9.5px] tracking-[0.1em] text-white/60">
              Flutter · open source
            </p>
          </div>
          <span className="pill pill-red shrink-0">Free</span>
        </div>

        <div className="mt-2.5 flex items-end justify-between">
          <p className="font-display text-[34px] leading-none font-extrabold tracking-[-0.04em] text-red">
            05:12
          </p>
          <p className="pb-1 font-mono text-[9px] tracking-[0.1em] text-white/50 uppercase">
            Fajr · today
          </p>
        </div>
      </div>

      {/* post body */}
      <div className="mt-3.5 flex items-start gap-2.5">
        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-white font-mono text-[9px] font-bold text-ink">
          B
        </span>
        <div className="min-w-0">
          <p className="font-display text-[12.5px] leading-tight font-bold text-ink">
            Billal Hossain
            <span className="ml-1.5 font-mono text-[9px] font-normal text-mut">2h</span>
          </p>
          <p className="mt-1 text-[11.5px] leading-[1.45] text-mut">
            Prayer times, Qibla, a Quran reader, and a dhikr counter — offline first.
          </p>
        </div>
      </div>

      {/* next prayers — fills the card and is the actual product's job */}
      <div className="mt-3 divide-y divide-line border-y-2 border-ink">
        {[
          ['Fajr', '05:12'],
          ['Dhuhr', '12:04'],
          ['Asr', '15:20'],
        ].map(([n, t], i) => (
          <div key={n} className="flex items-center justify-between py-[7px]">
            <span className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full border-2 border-ink ${i === 0 ? 'bg-red' : 'bg-white'}`}
              />
              <span className="font-mono text-[10px] tracking-[0.12em] text-ink uppercase">{n}</span>
            </span>
            <span
              className={`font-display text-[13px] font-bold tracking-[-0.01em] ${
                i === 0 ? 'text-red' : 'text-ink'
              }`}
            >
              {t}
            </span>
          </div>
        ))}
      </div>

      {/* footer action */}
      <div className="mt-auto flex items-center justify-between border-t-2 border-ink pt-2.5">
        <span className="font-mono text-[9.5px] tracking-[0.1em] text-mut uppercase">Public repo</span>
        <span className="font-mono text-[9.5px] font-bold tracking-[0.1em] text-red uppercase">
          Inspect ↗
        </span>
      </div>
    </div>
  );
}

/** 03 — a leaderboard card: the reference's ranked list, as an architecture. */
function SystemsCard() {
  const rows = [
    ['01', 'Application', 'React'],
    ['02', 'API layer', 'Node'],
    ['03', 'Data', 'Postgres'],
    ['04', 'Deploy', 'CI/CD'],
  ];
  return (
    <div className="relative flex h-full flex-col bg-ink px-4 pt-4 pb-4">
      <div className="flex items-center justify-between">
        <p className="font-display text-[17px] leading-none font-extrabold tracking-[-0.02em] text-white">
          Under the hood
        </p>
        <span className="pill pill-paper py-1 text-[8.5px]">Built</span>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col gap-2">
        {rows.map(([n, name, tech], i) => (
          <div
            key={name}
            className={`flex items-center gap-2.5 rounded-[10px] border-2 px-2.5 py-2 ${
              i === 1 ? 'border-white bg-red text-white' : 'border-white/25 text-white'
            }`}
          >
            <span className={`font-mono text-[9px] ${i === 1 ? 'text-white/80' : 'text-white/40'}`}>
              {n}
            </span>
            <span className="flex-1 font-display text-[12.5px] font-bold tracking-[-0.01em]">
              {name}
            </span>
            <span className="font-mono text-[8.5px] tracking-[0.1em] uppercase opacity-70">{tech}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between border-t-2 border-white/20 pt-2.5">
        <span className="font-mono text-[9px] tracking-[0.12em] text-white/45 uppercase">
          Postgres · RLS
        </span>
        <span className="font-mono text-[9px] tracking-[0.12em] text-white/45 uppercase">99.9% up</span>
      </div>
    </div>
  );
}
