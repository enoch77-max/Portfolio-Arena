import { useState } from 'react';
import SectionHead from '../ui/SectionHead';
import SectionTitle from '../ui/SectionTitle';
import { allServices } from '../../data/servicesData';
import type { Currency } from '../../types';

/**
 * CAPABILITIES
 * The dark band from the reference: numbered rows, a starting price and a
 * +/− toggle at the right, expanding to reveal the scope, stack and CTA.
 * Data comes straight from servicesData so prices stay authoritative.
 */
const ORDER = [
  ['web-saas'],
  'svc-mobile-flutter',
  'svc-android',
  'svc-ecom-headless',
  'svc-pos',
  ['ai-voice-agents'],
  ['backend-cloud'],
  ['security-rescue'],
];

/** The four headline capabilities shown in the accordion, mapped to services. */
const CAPABILITIES = [
  {
    n: '01',
    title: 'Websites & web applications',
    serviceIds: ['web-saas'],
    blurb:
      'A distinctive brand website, a practical business platform, or your next SaaS product.',
    deliver:
      'Custom interface design, responsive development, core user flows, and launch handover.',
    stack: ['React', 'TypeScript', 'Full-stack development'],
  },
  {
    n: '02',
    title: 'Mobile app engineering',
    serviceIds: ['flutter-mobile', 'android-native'],
    blurb: 'Native performance on Android, or one Flutter codebase for both stores.',
    deliver:
      'Material 3 interface, offline-first storage, push notifications, and store submission handled end to end.',
    stack: ['Flutter', 'Kotlin', 'React Native'],
  },
  {
    n: '03',
    title: 'Backend & cloud systems',
    serviceIds: ['backend-cloud'],
    blurb: 'The database, APIs and infrastructure your product runs on.',
    deliver:
      'Schema design, row-level security, REST and GraphQL APIs, payment webhooks, and deployment pipelines.',
    stack: ['PostgreSQL', 'Node.js', 'Supabase'],
  },
  {
    n: '04',
    title: 'E-commerce & retail POS',
    serviceIds: ['ecommerce', 'restaurant-pos'],
    blurb: 'Storefronts that take real money and dispatch real orders.',
    deliver:
      'Checkout, inventory, courier integrations, discount engine, and an admin dashboard you actually enjoy using.',
    stack: ['Stripe', 'bKash', 'Pathao API'],
  },
  {
    n: '05',
    title: 'AI systems & integrations',
    serviceIds: ['ai-voice-agents'],
    blurb: 'Voice agents, private knowledge hubs, and document pipelines.',
    deliver:
      'Retrieval pipelines grounded in your own data, telephony integration, and human-in-the-loop review.',
    stack: ['OpenAI', 'LangChain', 'Vector search'],
  },
  {
    n: '06',
    title: 'Codebase rescue & modernization',
    serviceIds: ['security-rescue'],
    blurb: 'For the site or app that has stopped being an asset.',
    deliver:
      'Audit, security hardening, dependency rescue, and a migration plan with zero downtime.',
    stack: ['Audits', 'Migration', 'Hardening'],
  },
];

function priceFor(serviceIds: string[], currency: Currency) {
  const match = allServices.filter((s) => serviceIds.includes(s.id));
  if (!match.length) return null;
  const min = match.reduce(
    (acc, s) => Math.min(acc, currency === 'USD' ? s.startingPrice.usd : s.startingPrice.bdt),
    Number.POSITIVE_INFINITY
  );
  return currency === 'USD' ? `From $${min}` : `From ৳${min.toLocaleString()}`;
}

function timelineFor(serviceIds: string[]) {
  const match = allServices.filter((s) => serviceIds.includes(s.id));
  return match[0]?.timeline ?? null;
}

export default function Capabilities({
  currency = 'USD',
  onContact,
}: {
  currency?: Currency;
  onContact?: () => void;
}) {
  const [open, setOpen] = useState(0);

  return (
    <section id="capabilities" className="band-ink sec">
      <div className="shell">
        <SectionHead index="02" label="Capabilities" aside="One partner. The whole product." />

        <SectionTitle
          className="mt-12 mb-14"
          lead="From interface"
          accent="to infrastructure."
          lede="Start with the problem. We'll choose the right tools. Custom design and engineering, with a clear scope and a fixed quote before the build."
        />

        <div className="border-t border-paper/15">
          {CAPABILITIES.map((cap, i) => {
            const isOpen = open === i;
            const price = priceFor(cap.serviceIds, currency);
            const timeline = timelineFor(cap.serviceIds);
            return (
              <div key={cap.n} className="border-b border-paper/15">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-5 py-6 text-left lg:gap-8 lg:py-7"
                >
                  <span className="t-label w-7 shrink-0 text-paper/40 tabular">{cap.n}</span>
                  <span
                    className={`t-h3 flex-1 transition-colors ${isOpen ? 'text-paper' : 'text-paper/85 group-hover:text-paper'}`}
                  >
                    {cap.title}
                  </span>
                  <span className="t-label hidden shrink-0 text-paper/45 sm:block">
                    {price ?? 'Let’s scope it'}
                  </span>
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center transition-colors ${
                      isOpen ? 'text-red' : 'text-paper/50 group-hover:text-red'
                    }`}
                    aria-hidden
                  >
                    <svg width="15" height="15" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.7" fill="none">
                      <path d="M2 8h12" />
                      {!isOpen && <path d="M8 2v12" />}
                    </svg>
                  </span>
                </button>

                {/* expanded detail */}
                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-8 pb-9 lg:grid-cols-12 lg:gap-10 lg:pl-[3.25rem]">
                      <p className="t-body text-[0.9375rem] text-paper/62 lg:col-span-4">
                        {cap.blurb}
                      </p>
                      <div className="lg:col-span-5">
                        <p className="t-label mb-2 text-paper/40">What you get</p>
                        <p className="t-body text-[0.9375rem] text-paper/80">{cap.deliver}</p>
                      </div>
                      <div className="lg:col-span-3">
                        {timeline && (
                          <>
                            <p className="t-label mb-2 text-paper/40">Typical timeline</p>
                            <p className="font-display text-lg font-semibold tracking-[-0.02em] text-paper">
                              {timeline}
                            </p>
                          </>
                        )}
                        <button
                          onClick={onContact}
                          className="t-label group mt-5 inline-flex items-center gap-2 border-b border-paper/40 pb-1 text-paper transition-colors hover:border-paper"
                        >
                          Discuss your scope
                          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                            <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                          </svg>
                        </button>
                      </div>
                      <div className="lg:col-span-12">
                        <p className="t-label text-paper/35">
                          {cap.stack.join(' / ').toUpperCase()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="t-label mt-6 text-paper/35 normal-case">
          Starting prices in {currency}. Final price and timeline depend on your agreed scope. No
          checkout, no surprise commitment.
        </p>
      </div>
    </section>
  );
}

export { ORDER };
