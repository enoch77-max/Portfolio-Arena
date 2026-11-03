import { useState } from 'react';
import SectionHead from '../ui/SectionHead';

/**
 * GOOD QUESTIONS — the FAQ from the reference: a left column with the heading
 * and a short lede, and a right column of hairline-separated questions that
 * expand with a red +/− toggle.
 */
const QA = [
  {
    q: 'How much will my project cost?',
    a: 'Every project starts from a published floor: $179 for a brand website, $349 for a mobile app, $349 for AI systems, $449 for e-commerce. You get a fixed quote after we agree the scope — never an open-ended hourly bill.',
  },
  {
    q: 'How quickly can we launch?',
    a: 'Most websites ship in 7–14 days and mobile apps in 7–21 days. Complex systems run longer. The timeline is part of the quote, and you follow progress on a live staging link from week one.',
  },
  {
    q: 'Who will I actually work with?',
    a: 'Me — Billal. I design, build, and deploy your product. There is no account manager, no hand-off to a junior team, and no relay race between departments.',
  },
  {
    q: 'Will I own the source code?',
    a: 'Yes. The repository is transferred to you at handover, along with documentation and a walkthrough. Nothing is locked to my hosting or my tooling.',
  },
  {
    q: 'What happens after launch?',
    a: 'You get 30 days of free defect fixes, then an optional care plan covering updates, security patches, and small changes. If it changes what the product is, it becomes on-demand work quoted before we start.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="sec">
      <div className="shell">
        <SectionHead index="05" label="Good questions" aside="The practical details, without the fine print." />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="t-h2">
              Before
              <br />
              we <span className="text-red">begin.</span>
            </h2>
            <p className="t-body mt-6 max-w-[30ch] text-[0.9375rem]">
              The practical details, without the fine print.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-line">
              {QA.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.q} className="border-b border-line">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center gap-4 py-5 text-left"
                    >
                      <span className="flex-1 font-display text-[1.0625rem] leading-snug font-semibold tracking-[-0.02em] text-ink lg:text-[1.15rem]">
                        {item.q}
                      </span>
                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center transition-colors ${
                          isOpen ? 'text-red' : 'text-ink/60 group-hover:text-red'
                        }`}
                        aria-hidden
                      >
                        <svg width="15" height="15" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.7" fill="none">
                          <path d="M2 8h12" />
                          {!isOpen && <path d="M8 2v12" />}
                        </svg>
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="t-body max-w-[52ch] pb-6 text-[0.9375rem]">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
