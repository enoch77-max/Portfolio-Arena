import { useState } from 'react';
import { MessageSquareText, Workflow, PhoneCall, Languages, Check, ArrowUpRight } from 'lucide-react';
import SectionHead from '../ui/SectionHead';
import SectionTitle from '../ui/SectionTitle';
import type { Currency } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';

const services = [
  {
    id: 'chat',
    short: 'AI chat',
    name: 'Website & WhatsApp concierge',
    icon: MessageSquareText,
    usd: 200,
    bdt: 23000,
    days: '4–7 days',
    summary: 'Answers routine questions from approved content and routes serious enquiries to your business.',
    tools: ['OpenAI / Claude', 'Your FAQs', 'Web / WhatsApp'],
    includes: ['Brand-matched chat experience', 'Knowledge setup and test cases', 'Lead capture and handoff to your team'],
    examples: [
      { tab: 'Price question', input: 'How much is a business website, and when do I pay?', output: 'A Business Hub starts at $350. The first 50% starts the build; the rest is due after you review the live preview. Would you like a scope estimate?', result: 'Answer grounded in the supplied price sheet' },
      { tab: 'Human handoff', input: 'This is urgent. Can someone from your team help?', output: 'Of course. I have sent your details and launch date to the project inbox. Choose WhatsApp or email and someone will pick it up personally.', result: 'Request routed to a real person, with full context' },
    ],
  },
  {
    id: 'workflow',
    short: 'Workflow',
    name: 'Lead & document automation',
    icon: Workflow,
    usd: 250,
    bdt: 28000,
    days: '5–10 days',
    summary: 'Moves repetitive admin between your forms, inbox, spreadsheets and chat tools.',
    tools: ['n8n / Make', 'AI extraction', 'Sheets / Notion'],
    includes: ['Two to four connected tools', 'AI summaries and reply drafts', 'Approval step before key actions'],
    examples: [
      { tab: 'New lead', input: 'Sarah needs a clinic website with appointment booking. Budget: $350–$600.', output: 'Category: Clinic + booking\nFit: Strong\nSuggested scope: Booking Website\nNext: Review the drafted reply and send.', result: 'Logged to Sheets with an approval-ready reply' },
      { tab: 'Invoice', input: 'INV-2048.pdf — supplier, four items, VAT and due date.', output: 'Vendor: Apex Packaging\nTotal: $1,420\nMath check: Passed\nStatus: Added to the finance tracker.', result: 'Structured data extracted for review' },
    ],
  },
  {
    id: 'voice',
    short: 'Voice booking',
    name: 'AI receptionist & scheduler',
    icon: PhoneCall,
    usd: 350,
    bdt: 40000,
    days: '7–10 days',
    summary: 'Handles routine calls and calendar booking, with escalation when a person is needed.',
    tools: ['Vapi', 'ElevenLabs', 'Cal.com / Calendar'],
    includes: ['Call script and voice setup', 'Calendar availability and booking', 'Call summary sent to your phone'],
    examples: [
      { tab: 'Clinic call', input: 'Do you have a dental cleaning slot on Thursday afternoon?', output: 'Thursday at 3:30 PM is available. I can reserve it now and send your confirmation by SMS. Shall I book it?', result: 'Slot held only after caller confirmation' },
      { tab: 'Restaurant', input: 'A quiet table for six tomorrow at 8 PM. Is parking available?', output: 'Parking is available behind the restaurant. I can request a quieter table for six at 8 PM and notify the floor manager.', result: 'Reservation request and note sent to staff' },
    ],
  },
  {
    id: 'content',
    short: 'Content',
    name: 'Catalog, SEO & localization',
    icon: Languages,
    usd: 200,
    bdt: 23000,
    days: '4–7 days',
    summary: 'Turns product notes or existing copy into editable catalog content and translations.',
    tools: ['AI vision', 'SEO fields', 'BN / AR / EN'],
    includes: ['Reusable brand and tone guidelines', 'Product copy and SEO field generation', 'Review-before-publish workflow'],
    examples: [
      { tab: 'Product copy', input: 'Leather weekender, brass zips, fits a 16-inch laptop. Price: ৳6,500.', output: 'Heritage Leather Weekender\nFull-grain leather · 16-inch laptop sleeve · Brass hardware\nSEO title and product fields prepared for review.', result: 'Editable listing draft — never auto-published' },
      { tab: 'Bengali', input: 'Order before 4 PM for same-day dispatch in Dhaka.', output: 'বিকেল ৪টার মধ্যে অর্ডার করলে ঢাকা শহরের ভেতরে সেম-ডে কুরিয়ার ডেলিভারি।', result: 'Localized for review using your terminology' },
    ],
  },
] as const;

export default function AiStudio({
  currency,
  onContact,
  onNavigateServices,
}: {
  currency: Currency;
  onContact: (payload: FormBriefPayload) => void;
  onNavigateServices?: () => void;
}) {
  const [active, setActive] = useState(0);
  const [example, setExample] = useState(0);
  const service = services[active];
  const demo = service.examples[example];
  const price = currency === 'USD' ? `$${service.usd}` : `৳${service.bdt.toLocaleString('en-US')}`;

  return (
    <section id="ai-studio" className="sec ai-section">
      <div className="shell">
        <SectionHead index="03" label="Practical AI studio" aside="Useful automation. Clear boundaries." />
        <SectionTitle
          className="section-intro"
          lead="Less repetitive work."
          accent="More time for business."
          lede="Focused AI integrations for enquiries, admin, booking and content. Your business keeps control of accounts and approvals."
        />

        <div className="ai-tabs" role="tablist" aria-label="AI service types" data-reveal>
          {services.map((item, i) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={active === i}
                key={item.id}
                onClick={() => { setActive(i); setExample(0); }}
              >
                <Icon size={17} strokeWidth={1.8} aria-hidden />
                <span>{item.short}</span>
                <small>{currency === 'USD' ? `$${item.usd}` : `৳${item.bdt.toLocaleString('en-US')}`}</small>
              </button>
            );
          })}
        </div>

        <div className="ai-workbench" data-reveal>
          <div className="ai-workbench__top">
            <div><span className="status-dot" />EXAMPLE WORKFLOW</div>
            <span>{service.days} · from {price}</span>
          </div>

          <div className="ai-workbench__grid">
            <div className="ai-demo">
              <div className="ai-demo__heading">
                <div><span>0{active + 1}</span><h3>{service.name}</h3></div>
                <div className="example-switch" aria-label="Example scenarios">
                  {service.examples.map((item, i) => <button type="button" className={example === i ? 'is-active' : ''} onClick={() => setExample(i)} key={item.tab}>{item.tab}</button>)}
                </div>
              </div>
              <div className="chat-row chat-row--input"><span>INPUT</span><p>{demo.input}</p></div>
              <div className="ai-process" aria-label="Workflow stages">
                <span>Receive</span><i /><span>AI assists</span><i /><span>Review</span>
              </div>
              <div className="chat-row chat-row--output"><span>OUTPUT</span><p>{demo.output}</p></div>
              <p className="demo-result"><Check size={13} aria-hidden />{demo.result}</p>
              <p className="preview-note">Illustrative workflow, not a live AI call.</p>
            </div>

            <aside className="ai-scope">
              <p>{service.summary}</p>
              <ul>
                {service.includes.map((item) => <li key={item}><Check size={14} aria-hidden />{item}</li>)}
              </ul>
              <div className="tool-chips">{service.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
              <div className="ai-scope__footer">
                <div><small>Starting from</small><strong>{price}</strong></div>
                <button type="button" className="btn-small btn-small--red" onClick={() => onContact({ type: 'AI System', budget: service.usd < 200 ? 'Under $200' : '$200–$500', message: `Hello Rymthos team — I'm interested in the ${service.name} starting scope (from ${price}). The repetitive task I want to improve is: ` })}>
                  Discuss this workflow <ArrowUpRight size={14} aria-hidden />
                </button>
              </div>
            </aside>
          </div>
        </div>

        <div className="ai-assurances" data-reveal>
          <span><strong>Your accounts</strong>Provider logins stay with you</span>
          <span><strong>Human approval</strong>Important actions stay reviewable</span>
          <span><strong>No AI markup</strong>Usage billed by the provider</span>
          {onNavigateServices && <button type="button" className="text-link" onClick={onNavigateServices}>All services & add-ons <ArrowUpRight size={13} /></button>}
        </div>
      </div>
    </section>
  );
}
