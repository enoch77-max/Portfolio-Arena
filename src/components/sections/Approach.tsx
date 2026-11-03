import SectionHead from '../ui/SectionHead';
import SectionTitle from '../ui/SectionTitle';

/**
 * THE APPROACH
 * Left: a tall bordered promise card with hard offset shadow and the
 * "Your product. Your code. Your control." statement. Right: four numbered
 * steps separated by hairlines. Exactly the reference structure.
 */
const STEPS = [
  {
    n: '01',
    title: 'Understand before building.',
    body: 'We talk about your business, customers, and the problem worth solving.',
    meta: 'A shared goal & agreed scope',
  },
  {
    n: '02',
    title: 'Make the plan tangible.',
    body: 'Requirements, a fixed quote, and a custom design you can review before development.',
    meta: 'Requirements & design sign-off',
  },
  {
    n: '03',
    title: 'Build. Show. Refine.',
    body: 'Follow progress through a live staging link. Review the real product, not just status reports.',
    meta: 'Working software & milestone reviews',
  },
  {
    n: '04',
    title: 'Launch with ownership.',
    body: 'Testing, deployment, repository transfer, and a walkthrough. Plus 30 days of defect fixes after launch.',
    meta: 'Source code, documentation & handover',
  },
];

const PROMISES = [
  'Direct access to the person building it',
  'Scope and quote agreed before code',
  'Source code and repository ownership',
  '30 days of post-launch defect fixes',
];

export default function Approach({ onContact }: { onContact?: () => void }) {
  return (
    <section id="approach" className="sec">
      <div className="shell">
        <SectionHead
          index="03"
          label="The approach"
          aside="Clarity is part of the deliverable."
        />

        <SectionTitle
          className="mt-12 mb-14"
          lead="No black box."
          accent="No guesswork."
          lede="You shouldn't have to wonder what's happening to your project. Here's what working together actually looks like."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* promise card */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="relative rounded-[18px] border-[2.5px] border-ink bg-paper-2 p-8 shadow-[9px_9px_0_0_var(--color-ink)] lg:p-10">
                <p className="t-label text-mut">The partnership standard</p>
                <p className="mt-8 font-display text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.05] font-extrabold tracking-[-0.04em] text-ink">
                  Your
                  <br />
                  product.
                  <br />
                  Your
                  <br />
                  code.
                  <br />
                  <span className="text-red">
                    Your
                    <br />
                    control.
                  </span>
                </p>
                <p className="t-body mt-7 text-[0.9375rem]">
                  Built from scratch for your requirements. Handed over without a lock-in.
                </p>
                <ul className="mt-7 space-y-2.5 border-t border-line-2 pt-6">
                  {PROMISES.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[0.875rem] text-ink">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="var(--color-red)"
                        strokeWidth="2.2"
                        strokeLinecap="square"
                        className="mt-[3px] shrink-0"
                        aria-hidden
                      >
                        <path d="M2.5 8.5l3.5 3.5 7.5-8" />
                      </svg>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={onContact}
                  className="group mt-8 inline-flex items-center gap-2 pb-1.5 text-[0.9375rem] font-semibold text-ink transition-colors hover:text-red"
                  style={{ borderBottom: '1.5px solid currentColor' }}
                >
                  Start with a conversation
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                    <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* steps */}
          <div className="lg:col-span-7">
            <div className="border-t border-line">
              {STEPS.map((s) => (
                <div key={s.n} className="border-b border-line py-6 first:border-t-0 lg:py-7">
                  <div className="flex items-baseline gap-5">
                    <span className="font-display text-[1.35rem] leading-none font-extrabold tracking-[-0.03em] text-red tabular">
                      {s.n}
                    </span>
                    <h3 className="t-h3 flex-1">{s.title}</h3>
                  </div>
                  <p className="t-body mt-3 max-w-[46ch] pl-0 text-[0.9375rem] sm:pl-[3.1rem]">
                    {s.body}
                  </p>
                  <p className="t-label mt-3 flex items-center gap-1.5 text-mut-2 sm:pl-[3.1rem]">
                    <svg width="9" height="9" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <path d="M4 12L12 4" />
                    </svg>
                    {s.meta.toUpperCase()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
