import { EMAIL } from '../../lib/lead';

/**
 * ABOUT / THE PERSON BEHIND THE PRODUCT
 * Photo on the left with a red offset block behind it; the statement, two
 * paragraphs, and two underlined actions on the right. Matches the reference.
 */
export default function About() {
  return (
    <section id="about" className="sec border-y border-line bg-paper-2">
      <div className="shell">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* portrait */}
          <div className="mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:col-span-5 lg:max-w-none">
            <div className="relative">
              <span aria-hidden className="absolute inset-0 translate-x-[10px] translate-y-[10px] rounded-[2px] bg-red" />
              <div className="relative overflow-hidden rounded-[2px] border-[2.5px] border-ink bg-ink">
                <img
                  src="/photo.jpg"
                  alt="Md. Billal Hossain, founder of Rymthos Dev"
                  width={640}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[4/5] w-full object-cover object-[50%_18%] grayscale contrast-[1.05]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-ink/85 px-5 py-3 backdrop-blur-sm">
                  <p className="t-label text-paper/75">Md. Billal Hossain / Founder</p>
                </div>
              </div>
            </div>
          </div>

          {/* copy */}
          <div className="lg:col-span-7">
            <p className="t-label text-red">04 / The person behind the product</p>
            <h2 className="t-h2 mt-6">
              A direct line.
              <br />
              Not a <span className="text-red">relay race.</span>
            </h2>

            <p className="mt-7 font-display text-[1.125rem] leading-[1.45] font-semibold tracking-[-0.02em] text-ink lg:text-[1.25rem]">
              Hi, I&apos;m Billal. I design the experience, write the code, and see it through.
            </p>

            <div className="mt-4 space-y-4">
              <p className="t-body text-[0.9375rem]">
                I started Rymthos Dev to build custom digital products for founders who want a
                thoughtful engineering partner—not another layer of middlemen.
              </p>
              <p className="t-body text-[0.9375rem]">
                Based in Bangladesh, working with clients worldwide. From brand websites to mobile
                apps and full-stack systems, you work directly with me from discovery to handover.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="https://github.com/enoch77-max"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 pb-1.5 font-semibold tracking-[-0.01em] text-ink transition-colors hover:text-red"
                style={{ borderBottom: '1.5px solid currentColor' }}
              >
                Explore my GitHub
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                  <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                </svg>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-2 pb-1.5 font-semibold tracking-[-0.01em] text-ink transition-colors hover:text-red"
                style={{ borderBottom: '1.5px solid currentColor' }}
              >
                Let&apos;s meet
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                  <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
