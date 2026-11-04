import { useState } from 'react';
import SectionHead from '../ui/SectionHead';
import SectionTitle from '../ui/SectionTitle';
import { allServices } from '../../data/servicesData';
import type { Currency } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';

const CAPABILITIES = [
  {
    n: '01',
    title: 'Custom websites, landing pages & brand hubs',
    serviceIds: ['web-saas'],
    formType: 'Website',
    blurb:
      'High-converting marketing sites, portfolios, restaurant/clinic booking sites, and business hubs built from scratch.',
    deliver:
      'Custom responsive design, smooth micro-animations, lead capture forms, on-page SEO schema, and full Git repository handover.',
    stack: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    n: '02',
    title: 'AI chatbots, knowledge assistants & WhatsApp bots',
    serviceIds: ['ai-chatbot-concierge'],
    formType: 'AI System',
    blurb:
      '24/7 branded AI assistants trained on your pages, PDFs, and FAQs that qualify visitors and hand off warm leads.',
    deliver:
      'Custom web widget or WhatsApp responder, strict factual guardrails, lead capture, and instant notifications to your phone.',
    stack: ['OpenAI', 'Claude', 'Vector Search', 'WhatsApp Cloud'],
  },
  {
    n: '03',
    title: 'AI workflow, lead triage & content automation',
    serviceIds: ['ai-workflows'],
    formType: 'AI System',
    blurb:
      'Eliminate manual copy-pasting between forms, emails, PDFs, spreadsheets, and your CRM.',
    deliver:
      'Automated n8n/Make pipelines, AI lead research & reply drafting, PDF/invoice data extraction, and Telegram approval alerts.',
    stack: ['n8n / Make', 'OpenAI / Claude', 'Google Sheets & Notion', 'Telegram API'],
  },
  {
    n: '04',
    title: 'AI voice receptionists & appointment booking',
    serviceIds: ['ai-voice-agents'],
    formType: 'AI System',
    blurb:
      'Natural-sounding 24/7 voice agents that answer calls, check live calendar availability, and book appointments.',
    deliver:
      'Custom voice persona & call script, Google Calendar / Cal.com live sync, and instant call transcript summaries.',
    stack: ['Vapi', 'ElevenLabs', 'Twilio', 'Cal.com / Google Calendar'],
  },
  {
    n: '05',
    title: 'E-commerce storefronts & cloud retail POS',
    serviceIds: ['ecommerce'],
    formType: 'E-Commerce',
    blurb:
      'Storefronts that process real payments and dispatch orders from day one — with zero platform commission cuts.',
    deliver:
      'Stripe/PayPal or bKash/Nagad/COD checkout, product & order dashboard, coupon engine, and optional AI catalog copywriter.',
    stack: ['Next.js', 'Supabase / PostgreSQL', 'Stripe', 'bKash & Nagad'],
  },
  {
    n: '06',
    title: 'Cross-platform mobile apps & web app MVPs',
    serviceIds: ['flutter-mobile', 'website-revamp'],
    formType: 'Mobile App',
    blurb:
      'Focused Flutter mobile apps (Android & iOS) and full-stack web MVPs built around your core user workflow.',
    deliver:
      'Scoped core screens, user auth, cloud database, offline storage, live staging build, and store submission guidance.',
    stack: ['Flutter', 'React / Next.js', 'Supabase', 'SQLite Offline'],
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
  onNavigateServices,
}: {
  currency?: Currency;
  onContact?: (payload?: FormBriefPayload | string) => void;
  onNavigateServices?: () => void;
}) {
  const [open, setOpen] = useState(0);

  return (
    <section id="capabilities" className="band-ink sec">
      <div className="shell">
        <SectionHead index="04" label="Capabilities" aside="One partner. Clear scope." />

        <SectionTitle
          className="mt-12 mb-14"
          lead="From interface"
          accent="to AI automation."
          lede="Start with the problem worth solving. We agree a focused scope, one written price, and a clear timeline before the build begins."
        />

        <div className="border-t border-paper/15">
          {CAPABILITIES.map((cap, i) => {
            const isOpen = open === i;
            const price = priceFor(cap.serviceIds, currency);
            const timeline = timelineFor(cap.serviceIds);
            return (
              <div key={cap.n} className="border-b border-paper/15">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-5 py-6 text-left lg:gap-8 lg:py-7"
                >
                  <span className="t-label w-7 shrink-0 text-paper/40 tabular">{cap.n}</span>
                  <span
                    className={`t-h3 flex-1 transition-colors ${
                      isOpen ? 'text-paper' : 'text-paper/85 group-hover:text-paper'
                    }`}
                  >
                    {cap.title}
                  </span>
                  <span className="t-label hidden shrink-0 text-paper/55 sm:block">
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

                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-8 pb-9 lg:grid-cols-12 lg:gap-10 lg:pl-[3.25rem]">
                      <p className="t-body text-[0.9375rem] text-paper/65 lg:col-span-4">
                        {cap.blurb}
                      </p>
                      <div className="lg:col-span-5">
                        <p className="t-label mb-2 text-paper/40">What you get</p>
                        <p className="t-body text-[0.9375rem] text-paper/85">{cap.deliver}</p>
                      </div>
                      <div className="lg:col-span-3">
                        {timeline && (
                          <>
                            <p className="t-label mb-2 text-paper/40">Typical sprint</p>
                            <p className="font-display text-lg font-semibold tracking-[-0.02em] text-paper">
                              {timeline}
                            </p>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            onContact?.({
                              type: cap.formType,
                              budget: '$200–$500',
                              message: `Hello Rymthos team — I'd like to discuss "${cap.title}" (${price ?? 'custom scope'}). My project goal is: `,
                            })
                          }
                          className="t-label group mt-5 inline-flex items-center gap-2 border-b border-paper/40 pb-1 text-paper transition-colors hover:border-red hover:text-red"
                        >
                          Discuss this scope
                          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                            <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                          </svg>
                        </button>
                      </div>
                      <div className="lg:col-span-12">
                        <p className="t-label text-paper/40">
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

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="t-label text-paper/45 normal-case">
            Starting prices in {currency}. 50% deposit starts the sprint; 50% only after you test the live staging link.
          </p>
          {onNavigateServices && (
            <button
              type="button"
              onClick={onNavigateServices}
              className="pill pill-paper cursor-pointer transition-transform hover:-translate-y-0.5"
            >
              Browse all services &amp; add-ons ↗
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
