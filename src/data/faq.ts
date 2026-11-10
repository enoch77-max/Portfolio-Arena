import type { DoodleName, Tone } from '../components/ui/Doodle';

/**
 * `a` is the short on-page answer. `long` is the complete answer used in the
 * FAQPage structured data, where search engines and AI answer engines quote
 * from — more specific text there earns more featured-snippet and citation
 * opportunities without lengthening the page.
 */
export const FAQ_ITEMS: { q: string; a: string; long: string; icon: DoodleName; tone: Tone }[] = [
  {
    q: 'Why so affordable?',
    a: 'You work directly with the builder: no account managers, no hand-offs. Testing and docs are still included.',
    long: 'You work directly with the engineer who builds your project, so there are no account managers or agency hand-offs in the price. Modern tooling speeds up production, while design review, testing and documentation are still included. The starting price covers a focused first release, not a template reskin.',
    icon: 'coin',
    tone: 'yellow',
  },
  {
    q: 'How does 50/50 work?',
    a: '50% starts the build. 50% is due after you approve the live preview. Extra scope is quoted first.',
    long: 'Scope and a fixed quote are agreed in writing first. 50% is paid to start the build and reserves your slot; the remaining 50% is due only after you review the working preview on a live staging link. Any additional scope is quoted separately before it begins.',
    icon: 'wallet',
    tone: 'blue',
  },
  {
    q: 'What can the AI do?',
    a: 'Answer FAQs, qualify leads, read documents, draft replies and book slots. One clear workflow, human-reviewed.',
    long: 'Our AI services answer customer questions from your approved content, summarise and qualify enquiries, extract fields from documents, draft replies, generate editable catalogue copy and translations, and book calendar slots. Each is configured around one clear workflow with a human review step — not sold as an autonomous replacement for your team.',
    icon: 'ai',
    tone: 'lilac',
  },
  {
    q: 'Any hidden fees?',
    a: 'None. Hosting, domains and AI usage stay in your own accounts at provider prices.',
    long: 'No. Hosting, domains, AI usage and payment-provider fees stay in your own accounts and are billed by those providers at their published rates, with no markup from us. We flag expected running costs before the build; your package price covers the agreed setup work.',
    icon: 'shield',
    tone: 'mint',
  },
  {
    q: 'Do I own everything?',
    a: 'Yes. Source code, docs and accounts are handed over after final payment.',
    long: 'Yes. After final payment you receive the full source repository, deployment details, automation workflows and documentation. Provider accounts (hosting, domain, AI, payments) remain in your name wherever the service allows it.',
    icon: 'key',
    tone: 'coral',
  },
  {
    q: 'What after launch?',
    a: 'Bugs fixed free for 30 days. Optional care after that. New features are quoted before they start.',
    long: 'Defects within the agreed scope are fixed free for 30 days. After that you can manage everything yourself or choose an optional care plan (Shield from $20/month, Growth from $60/month). New features are always scoped and priced separately, so there are no surprise charges.',
    icon: 'rocket',
    tone: 'red',
  },
];
