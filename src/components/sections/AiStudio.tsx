import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Doodle, Tile, type DoodleName, type Tone } from '../ui/Doodle';
import SectionHead from '../ui/SectionHead';
import SectionTitle from '../ui/SectionTitle';
import type { Currency } from '../../types';
import { AI_STUDIO_TO_TIER } from '../../data/builder';

type Svc = {
  id: string; short: string; name: string; icon: DoodleName; tone: Tone; usd: number; bdt: number; days: string;
  summary: string; tools: string[]; includes: [string, DoodleName][];
  examples: { tab: string; input: string; output: string; result: string }[];
};

const services: Svc[] = [
  {
    id: 'chat', short: 'Chat', name: 'Website & WhatsApp concierge', icon: 'chat', tone: 'blue', usd: 200, bdt: 23000, days: '4–7 days',
    summary: 'Answers routine questions. Hands real leads to you.',
    tools: ['OpenAI / Claude', 'Your FAQs', 'Web / WhatsApp'],
    includes: [['Branded chat', 'chat'], ['Tested answers', 'check'], ['Lead handoff', 'bolt']],
    examples: [
      { tab: 'Price', input: 'Price of a business site?', output: 'Business Hub starts at $350. 50% to start, 50% after preview.', result: 'Answers from your price sheet' },
      { tab: 'Handoff', input: 'Urgent. Can a human help?', output: 'Done. Your team has the details. WhatsApp or email?', result: 'Routed to a real person' },
    ],
  },
  {
    id: 'workflow', short: 'Flow', name: 'Lead & document automation', icon: 'bolt', tone: 'yellow', usd: 250, bdt: 28000, days: '5–10 days',
    summary: 'Moves repetitive admin between your tools.',
    tools: ['n8n / Make', 'AI extraction', 'Sheets / Notion'],
    includes: [['2–4 tools linked', 'layers'], ['Draft replies', 'mail'], ['Approval step', 'shield']],
    examples: [
      { tab: 'Lead', input: 'Sarah wants a clinic site with booking. $350–600.', output: 'Type: Clinic + booking\nFit: Strong\nNext: send drafted reply', result: 'Logged + reply drafted' },
      { tab: 'Invoice', input: 'INV-2048.pdf', output: 'Vendor: Apex Packaging\nTotal: $1,420\nMath: ✓ passed', result: 'Fields extracted for review' },
    ],
  },
  {
    id: 'voice', short: 'Voice', name: 'AI receptionist & scheduler', icon: 'mic', tone: 'coral', usd: 350, bdt: 40000, days: '7–10 days',
    summary: 'Takes calls and books slots. Escalates to a person.',
    tools: ['Vapi', 'ElevenLabs', 'Cal.com / Calendar'],
    includes: [['Call script + voice', 'mic'], ['Live booking', 'calendar'], ['Summary to phone', 'phone']],
    examples: [
      { tab: 'Clinic', input: 'Cleaning slot Thursday afternoon?', output: 'Thu 3:30 PM is free. Book it?', result: 'Held only after confirmation' },
      { tab: 'Restaurant', input: 'Table for six, 8 PM. Parking?', output: 'Parking is behind. Table for six requested.', result: 'Staff notified' },
    ],
  },
  {
    id: 'content', short: 'Content', name: 'Catalog, SEO & localization', icon: 'globe', tone: 'mint', usd: 200, bdt: 23000, days: '4–7 days',
    summary: 'Turns notes into product copy and translations.',
    tools: ['AI vision', 'SEO fields', 'BN / AR / EN'],
    includes: [['Brand tone guide', 'pencil'], ['Copy + SEO fields', 'tag'], ['Review before publish', 'eye']],
    examples: [
      { tab: 'Copy', input: 'Leather weekender, brass zips. ৳6,500', output: 'Heritage Leather Weekender\nFull-grain · 16″ laptop sleeve', result: 'Editable draft, never auto-published' },
      { tab: 'Bengali', input: 'Order by 4 PM for same-day Dhaka dispatch.', output: 'বিকেল ৪টার মধ্যে অর্ডার করলে ঢাকায় সেম-ডে ডেলিভারি।', result: 'Localized for review' },
    ],
  },
];

export default function AiStudio({
  currency,
  onStart,
  onNavigateServices,
}: {
  currency: Currency;
  onStart: (tier: string) => void;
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
        <SectionHead index="03" label="Practical AI studio" aside="Useful automation. Clear limits." />
        <SectionTitle
          className="section-intro"
          lead="Less repetitive work."
          accent="Same control."
          lede="AI chatbots, workflow automation and voice agents for enquiries, admin, bookings and content. Accounts and approvals stay with you."
        />

        <div className="ai-tabs" role="tablist" aria-label="AI service types" data-reveal>
          {services.map((item, i) => (
            <button
              type="button"
              role="tab"
              aria-selected={active === i}
              key={item.id}
              onClick={() => { setActive(i); setExample(0); }}
            >
              <Doodle name={item.icon} tone={item.tone} size={24} />
              <span>{item.short}</span>
              <small>{currency === 'USD' ? `$${item.usd}` : `৳${item.bdt.toLocaleString('en-US')}`}</small>
            </button>
          ))}
        </div>

        <div className="ai-workbench" data-reveal>
          <div className="ai-workbench__top">
            <div><span className="status-dot" />EXAMPLE</div>
            <span>{service.days} · from {price}</span>
          </div>

          <div className="ai-workbench__grid">
            <div className="ai-demo">
              <div className="ai-demo__heading">
                <div><Tile name={service.icon} tone={service.tone} size={36} /><h3>{service.name}</h3></div>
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
              <p className="preview-note">Illustrative example — not a live AI call.</p>
            </div>

            <aside className="ai-scope">
              <p>{service.summary}</p>
              <ul>
                {service.includes.map(([item, icon]) => <li key={item}><Doodle name={icon} tone={service.tone} size={18} />{item}</li>)}
              </ul>
              <div className="tool-chips">{service.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
              <div className="ai-scope__footer">
                <div><small>From</small><strong>{price}</strong></div>
                <button type="button" className="btn-small btn-small--red" onClick={() => onStart(AI_STUDIO_TO_TIER[service.id] ?? 'concierge')}>
                  Price this workflow <ArrowUpRight size={14} aria-hidden />
                </button>
              </div>
            </aside>
          </div>
        </div>

        <div className="ai-assurances" data-reveal>
          <span><Tile name="key" tone="blue" size={22} />Accounts stay yours</span>
          <span><Tile name="eye" tone="mint" size={22} />You approve actions</span>
          <span><Tile name="coin" tone="yellow" size={22} />No AI markup</span>
          <><Link to="/services/ai-automation" className="text-link">AI service guide <ArrowUpRight size={13} /></Link>{onNavigateServices && <button type="button" className="text-link" onClick={onNavigateServices}>All services <ArrowUpRight size={13} /></button>}</>
        </div>
      </div>
    </section>
  );
}
