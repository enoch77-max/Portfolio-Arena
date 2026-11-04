import type { Offer } from '../../data/offers';

/**
 * Miniature, CSS-only website mockups — one per website type.
 * Pure DOM + transforms, no images, so they cost nothing to load and stay
 * crisp at any size. Their micro-animations only run on the active card
 * (`.offer-card.is-active .om-anim`), keeping the deck cheap to render.
 */
export default function OfferMock({ offer }: { offer: Offer }) {
  const { accent, surface, fg, bg } = offer;
  const ink = '#181818';
  const style = {
    '--om-accent': accent,
    '--om-surface': surface,
    '--om-fg': fg,
    '--om-bg': bg,
    '--om-ink': ink,
  } as React.CSSProperties;

  return (
    <div className="om" style={style} aria-hidden>
      {/* browser chrome */}
      <div className="om-chrome">
        <span className="om-dot" />
        <span className="om-dot" />
        <span className="om-dot" />
        <span className="om-url">{urlFor(offer.mock)}</span>
      </div>
      <div className="om-body">{renderMock(offer.mock)}</div>
    </div>
  );
}

function urlFor(m: Offer['mock']) {
  return {
    landing: 'launch.yourbrand.com',
    portfolio: 'yourname.studio',
    store: 'shop.yourbrand.com',
    saas: 'app.yourproduct.io',
    restaurant: 'eat.yourplace.com',
    corporate: 'yourcompany.com',
    blog: 'read.yourmag.com',
    realestate: 'homes.yourcity.com',
  }[m];
}

const Bar = ({ w, h = 5, o = 1, c }: { w: string; h?: number; o?: number; c?: string }) => (
  <span
    className="block rounded-full"
    style={{ width: w, height: h, opacity: o, background: c ?? 'currentColor' }}
  />
);

function renderMock(m: Offer['mock']) {
  switch (m) {
    case 'landing':
      return (
        <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center text-[var(--om-ink)]">
          <span className="rounded-full border border-current px-2 py-[1px] font-mono text-[7px] tracking-[0.15em] uppercase">
            New · v2.0
          </span>
          <span className="font-display text-[17px] leading-[0.95] font-extrabold tracking-[-0.03em]">
            A clearer way
            <br />
            <span style={{ color: 'var(--om-bg)' }}>to get started.</span>
          </span>
          <Bar w="62%" h={4} o={0.25} />
          <span
            className="om-anim om-pulse mt-1 rounded-md px-3 py-1 font-mono text-[8px] font-bold tracking-[0.12em] text-white uppercase"
            style={{ background: 'var(--om-bg)' }}
          >
            Get early access →
          </span>
          <div className="mt-1 flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-5 w-10 rounded border border-current/20 bg-black/[0.04]" />
            ))}
          </div>
        </div>
      );
    case 'portfolio':
      return (
        <div className="grid h-full grid-cols-3 grid-rows-2 gap-1.5 p-2.5">
          <div className="col-span-2 row-span-2 flex flex-col justify-end rounded-md bg-[var(--om-accent)] p-2 text-white">
            <span className="font-display text-[15px] leading-none font-extrabold tracking-[-0.03em]">
              Selected
              <br />
              work ’25
            </span>
          </div>
          <div className="om-anim om-float rounded-md bg-[#3a3a3a]" />
          <div className="om-anim om-float-2 rounded-md bg-[#fafafa]" />
        </div>
      );
    case 'store':
      return (
        <div className="flex h-full flex-col gap-1.5 p-2.5 text-[var(--om-ink)]">
          <div className="flex items-center justify-between">
            <Bar w="34%" h={5} o={0.8} />
            <span className="om-anim om-cart relative grid h-4 w-4 place-items-center rounded bg-[var(--om-ink)] text-[7px] font-bold text-white">
              3
            </span>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-1.5">
            {['#ffcf3a', '#e33225', '#181818'].map((c, i) => (
              <div key={c} className="flex flex-col gap-1 rounded-md border border-black/10 p-1">
                <span
                  className={`flex-1 rounded ${i === 1 ? 'om-anim om-pop' : ''}`}
                  style={{ background: c, opacity: 0.9 }}
                />
                <Bar w="80%" h={3} o={0.5} />
                <span className="font-mono text-[7px] font-bold">${[25, 40, 20][i]}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'saas':
      return (
        <div className="flex h-full gap-1.5 p-2 text-[var(--om-ink)]">
          <div className="flex w-[22%] flex-col gap-1.5 rounded-md bg-[#f2f2f2] p-1.5">
            <span className="h-2.5 w-2.5 rounded bg-[#2b44ff]" />
            {[70, 55, 80, 45].map((w, i) => (
              <Bar key={i} w={`${w}%`} h={3} o={i === 0 ? 0.8 : 0.3} />
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-1.5">
            <div className="grid grid-cols-3 gap-1">
              {['Activity', 'Tasks', 'Updates'].map((v) => (
                <div key={v} className="rounded-md border border-black/10 px-1 py-1">
                  <span className="block truncate font-mono text-[7px] font-bold">{v}</span>
                  <Bar w="60%" h={2} o={0.3} />
                </div>
              ))}
            </div>
            <div className="flex flex-1 items-end gap-[3px] rounded-md border border-black/10 p-1.5">
              {[35, 55, 40, 70, 52, 85, 64, 92].map((h, i) => (
                <span
                  key={i}
                  className="om-anim om-bar flex-1 origin-bottom rounded-t-[2px]"
                  style={{
                    height: `${h}%`,
                    background: i === 7 ? '#2b44ff' : 'rgba(43,68,255,.28)',
                    animationDelay: `${i * 70}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      );
    case 'restaurant':
      return (
        <div className="flex h-full flex-col gap-1.5 p-2.5 text-[#1d4a40]">
          <div className="flex items-baseline justify-between">
            <span className="font-display text-[13px] font-extrabold italic tracking-[-0.02em]">Tonight’s menu</span>
            <span className="rounded-full bg-[#1d4a40] px-1.5 py-[1px] font-mono text-[6.5px] text-[#ffcf3a] uppercase">
              Book
            </span>
          </div>
          {[
            ['Smoked biryani', '14'],
            ['Charcoal kebab', '11'],
            ['Mango lassi', '4'],
          ].map(([d, p], i) => (
            <div
              key={d}
              className="om-anim om-slide flex items-center gap-1.5 border-b border-dashed border-[#1d4a40]/25 pb-1"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: ['#ffcf3a', '#e33225', '#ff8a5b'][i] }} />
              <span className="flex-1 truncate text-[8.5px] font-semibold">{d}</span>
              <span className="font-mono text-[8px] font-bold">${p}</span>
            </div>
          ))}
        </div>
      );
    case 'corporate':
      return (
        <div className="flex h-full flex-col text-[var(--om-ink)]">
          <div className="flex flex-1 flex-col justify-center gap-1.5 bg-[#2b44ff] px-3 text-white">
            <span className="font-display text-[13px] leading-[1] font-extrabold tracking-[-0.02em]">
              Built around your work.
              <br />
              Made clear from day one.
            </span>
            <Bar w="55%" h={3} o={0.5} c="#fff" />
          </div>
          <div className="flex items-center justify-around gap-2 px-2 py-2">
            {['AX', 'NORD', 'Kite', 'VOLT'].map((l, i) => (
              <span
                key={l}
                className="om-anim om-fade font-display text-[9px] font-extrabold tracking-[-0.02em] opacity-40"
                style={{ animationDelay: `${i * 300}ms` }}
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      );
    case 'blog':
      return (
        <div className="grid h-full grid-cols-5 gap-2 p-2.5 text-[var(--om-ink)]">
          <div className="col-span-3 flex flex-col gap-1">
            <span className="om-anim om-float aspect-[16/9] w-full rounded-md bg-[#c9b8ff]" />
            <span className="font-display text-[11px] leading-[1.05] font-extrabold tracking-[-0.02em]">
              The quiet return of slow software
            </span>
            <Bar w="90%" h={2.5} o={0.25} />
            <Bar w="70%" h={2.5} o={0.25} />
          </div>
          <div className="col-span-2 flex flex-col gap-1.5 border-l border-black/10 pl-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col gap-0.5">
                <span className="font-mono text-[6.5px] tracking-[0.1em] uppercase opacity-50">0{i + 1}</span>
                <Bar w="100%" h={3} o={0.55} />
                <Bar w="65%" h={3} o={0.25} />
              </div>
            ))}
          </div>
        </div>
      );
    case 'realestate':
      return (
        <div className="relative h-full overflow-hidden">
          {/* map grid */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(24,24,24,.07) 1px, transparent 1px) 0 0 / 18px 18px, linear-gradient(rgba(24,24,24,.07) 1px, transparent 1px) 0 0 / 18px 18px, #fff7f2',
            }}
          />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 110" preserveAspectRatio="none">
            <path d="M0 80 C 50 60, 80 95, 130 55 S 190 40, 200 30" stroke="#ff8a5b" strokeWidth="5" fill="none" opacity=".5" />
          </svg>
          {[
            [22, 30],
            [58, 58],
            [78, 26],
          ].map(([l, t], i) => (
            <span key={i} className="absolute" style={{ left: `${l}%`, top: `${t}%` }}>
              <span className="om-anim om-ping absolute -inset-1.5 rounded-full bg-[#181818]/25" style={{ animationDelay: `${i * 400}ms` }} />
              <span className="relative block rounded-full border-2 border-white bg-[#181818] px-1.5 py-[1px] font-mono text-[7px] font-bold text-white">
                {['New', 'View', 'Tour'][i]}
              </span>
            </span>
          ))}
          <div className="absolute right-2 bottom-2 left-2 flex items-center gap-1.5 rounded-md border border-black/10 bg-white p-1.5 shadow-sm">
            <span className="h-5 w-7 rounded bg-[#ff8a5b]" />
            <span className="flex flex-1 flex-col gap-1">
              <Bar w="70%" h={3} o={0.7} c="#181818" />
              <Bar w="45%" h={2.5} o={0.3} c="#181818" />
            </span>
          </div>
        </div>
      );
  }
}
