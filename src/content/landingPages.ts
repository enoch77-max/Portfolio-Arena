export type LandingKind = 'service' | 'guide' | 'case-study';

export interface LandingSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface LandingPage {
  path: string;
  kind: LandingKind;
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  intro: string;
  facts: [string, string][];
  sections: LandingSection[];
  faqs: [string, string][];
  related: { path: string; label: string }[];
  price?: { usd: number; bdt: number; label: string; note: string };
  formType?: string;
  external?: { href: string; label: string }[];
}

/**
 * Search-intent pages. Every entry is hand-written for a distinct query and
 * links onward to a real service, guide or public product. No generated city
 * pages, spun copy, invented ratings or unverifiable performance claims.
 */
export const LANDING_PAGES: LandingPage[] = [
  {
    path: '/services/website-development',
    kind: 'service',
    metaTitle: 'Custom Website Development from $180 | Rymthos Dev',
    description:
      'Custom website development for businesses, portfolios and booking sites. Mobile-first design, on-page SEO, contact forms and full code ownership from $180.',
    eyebrow: 'Website development',
    title: 'A website built around your business — not a template.',
    intro:
      'Rymthos Dev designs and develops fast, responsive websites for founders, service businesses and growing teams. You get a clear scope, a fixed quote and the source code when the work is done.',
    facts: [['From', '$180'], ['Typical build', '5–14 days'], ['Ownership', '100% yours']],
    price: { usd: 180, bdt: 20000, label: 'Launch Page', note: 'A focused site with up to five sections. Larger scopes are quoted before work starts.' },
    formType: 'Website',
    sections: [
      {
        title: 'What the website development service includes',
        paragraphs: [
          'The work starts with your customers and the action you want them to take. That might be an enquiry, a WhatsApp message, a booking or a purchase. The page structure, copy hierarchy and calls to action are designed around that goal.',
        ],
        bullets: [
          'Custom mobile-first design rather than a prebuilt theme',
          'Responsive development for phones, tablets and desktops',
          'Contact form or WhatsApp enquiry flow',
          'Semantic headings, page titles, descriptions and social sharing tags',
          'Basic technical SEO, sitemap and structured data',
          'Deployment, documentation and source-repository handover',
        ],
      },
      {
        title: 'Choose the smallest scope that solves the problem',
        table: {
          head: ['Package', 'Starting price', 'Best for'],
          rows: [
            ['Launch Page', '$180 / ৳20,000', 'Landing page, personal brand or focused campaign'],
            ['Business Hub', '$350 / ৳40,000', 'Company website, CMS, blog and lead capture'],
            ['Online Store', '$450 / ৳50,000', 'Catalogue, cart, checkout and order workflow'],
          ],
        },
        paragraphs: [
          'These are starting points, not a checkout price. Page count, integrations, content preparation and custom workflows affect the final quote. Optional add-ons such as multilingual content, booking sync and a visual CMS are priced separately so you only pay for what you need.',
        ],
      },
      {
        title: 'Designed to be found and easy to use',
        paragraphs: [
          'A good business website needs more than a polished hero. Pages are built with meaningful headings, readable body copy, descriptive image text and crawlable internal links. Performance work avoids heavy frameworks and effects where they do not help the visitor.',
          'Search visibility still depends on useful content, indexing and authority over time. We provide the technical foundation and explain what to publish next; we do not promise a particular Google position.',
        ],
      },
      {
        title: 'A clear process with a preview before final payment',
        bullets: [
          'Scope: deliverables, timeline and price agreed in writing',
          'Deposit: 50% reserves the build slot',
          'Preview: test the working site on a live staging link',
          'Handover: pay the balance, then receive code, accounts and documentation',
        ],
      },
    ],
    faqs: [
      ['How much does a custom website cost?', 'A focused Launch Page starts at $180, a Business Hub at $350 and an online store at $450. Your final fixed quote depends on the agreed pages, content and integrations.'],
      ['Will my website work on mobile?', 'Yes. Layouts are designed and tested for small screens first, then expanded for larger screens. Navigation, forms and calls to action are built for touch use.'],
      ['Can I update the website myself?', 'Yes. A visual CMS or blog editor can be added when content editing is part of the scope. You also receive the source code and documentation.'],
      ['Do you use WordPress or page builders?', 'The default approach is custom React and TypeScript development. A different platform can be discussed when it is a better fit for your editing or operational needs.'],
    ],
    related: [
      { path: '/guides/website-cost', label: 'Website cost guide' },
      { path: '/services/ecommerce-development', label: 'E-commerce development' },
      { path: '/work/100toolcrate', label: 'Web platform case study' },
    ],
  },
  {
    path: '/services/flutter-app-development',
    kind: 'service',
    metaTitle: 'Flutter App Development for Android & iOS | Rymthos Dev',
    description:
      'Flutter app development for Android and iOS from one codebase. Offline-first MVPs, authentication, API integration and store-submission guidance from $350.',
    eyebrow: 'Flutter app development',
    title: 'One Flutter codebase. A focused app for Android and iOS.',
    intro:
      'We build practical Flutter apps for founders who need a working first release without maintaining two separate native codebases. Scope stays focused on one clear user journey, with offline behaviour and store handover planned from the start.',
    facts: [['From', '$350'], ['Typical MVP', '10–21 days'], ['Platforms', 'Android + iOS']],
    price: { usd: 350, bdt: 40000, label: 'Mobile MVP', note: 'Up to ten agreed screens with core data, authentication and offline basics.' },
    formType: 'Mobile App',
    sections: [
      {
        title: 'When Flutter is a good fit',
        paragraphs: [
          'Flutter is useful when the same product needs to reach Android and iOS with a shared interface and business logic. It suits booking apps, field tools, membership apps, catalogues and product MVPs where speed of iteration matters.',
          'Highly specialised platform features may still need native code. We identify those requirements during scope rather than promising that every feature is automatically cross-platform.',
        ],
      },
      {
        title: 'What your app development package can include',
        bullets: [
          'Flutter and Dart application with a documented project structure',
          'Responsive interface and reusable components',
          'Authentication, roles and remote API integration where required',
          'Local persistence for offline reading and drafts',
          'Push notifications, maps or payments as separately scoped integrations',
          'Debug and release builds with store-submission guidance',
        ],
      },
      {
        title: 'Starting scopes and realistic boundaries',
        table: {
          head: ['Scope', 'Starting price', 'Typical use'],
          rows: [
            ['Mobile MVP', '$350 / ৳40,000', 'One focused journey and up to ten screens'],
            ['Dual Mobile', '$800 / ৳90,000', 'Broader iOS + Android release and store support'],
          ],
        },
        paragraphs: [
          'Backend development, complex real-time features, custom design systems and third-party licences can change the price and timeline. Apple and Google developer accounts belong to you; their fees and review decisions are outside the package.',
        ],
      },
      {
        title: 'Proof: an offline-first Flutter product',
        paragraphs: [
          'Salah Companion demonstrates local prayer-time calculations, Qibla tools, a Tasbih counter and home-screen widgets without requiring an account or remote user tracking. Its public repository lets you inspect the approach before discussing your own app.',
        ],
      },
    ],
    faqs: [
      ['How much does Flutter app development cost?', 'A focused Flutter MVP starts at $350. A broader dual-platform release starts at $800. Integrations, backend work and the number of finished user journeys determine the final quote.'],
      ['Can one Flutter app run on Android and iOS?', 'Yes. Most interface and business logic can be shared. Some device capabilities require platform-specific implementation and testing on real hardware.'],
      ['Will you publish the app for me?', 'Store-submission guidance and release-build preparation can be included. The developer accounts remain yours, and Apple or Google makes the final review decision.'],
      ['Can the app work offline?', 'Yes, when offline behaviour is part of scope. Local storage can keep selected content and actions available, then synchronise when a connection returns.'],
    ],
    related: [
      { path: '/guides/flutter-app-cost', label: 'Flutter app cost guide' },
      { path: '/work/salah-companion', label: 'Salah Companion case study' },
      { path: '/services/website-development', label: 'Website development' },
    ],
  },
  {
    path: '/services/ai-automation',
    kind: 'service',
    metaTitle: 'AI Chatbot & Workflow Automation Services | Rymthos Dev',
    description:
      'Practical AI chatbots, lead automation, document processing and voice booking from $200. Human approval, your provider accounts and no AI-usage markup.',
    eyebrow: 'AI automation',
    title: 'AI that removes a repetitive task — with a human still in control.',
    intro:
      'Rymthos Dev builds focused AI chatbots and workflow automations for enquiries, documents, bookings and catalogue content. The goal is a measurable reduction in manual work, not an AI feature added for its own sake.',
    facts: [['From', '$200'], ['Typical pilot', '4–10 days'], ['AI markup', 'None']],
    price: { usd: 200, bdt: 23000, label: 'AI Concierge', note: 'A website or WhatsApp assistant grounded in your approved business content.' },
    formType: 'AI System',
    sections: [
      {
        title: 'Choose a workflow, not a vague “AI transformation”',
        paragraphs: [
          'A useful pilot starts with a repeated input and a clear output: respond to a price question, qualify a lead, extract an invoice field, draft a reply or offer an available appointment. That makes success easy to review before expanding the system.',
        ],
        table: {
          head: ['Service', 'Starting price', 'What it handles'],
          rows: [
            ['AI Concierge', '$200', 'Approved-answer website or WhatsApp chat'],
            ['AI Autopilot', '$250', 'Lead routing, document extraction and reply drafts'],
            ['AI Receptionist', '$350', 'Call handling, appointment booking and summaries'],
            ['Catalog & localisation', '$200', 'Product copy, SEO fields and reviewed translations'],
          ],
        },
      },
      {
        title: 'What the build includes',
        bullets: [
          'A documented workflow with inputs, outputs and failure paths',
          'Knowledge preparation from your approved FAQs, prices and documents',
          'Test cases for normal questions, unclear requests and escalation',
          'Integration with the tools you already use where practical',
          'Human approval before important actions or outbound messages',
          'Setup in your own AI, automation and communication accounts',
        ],
      },
      {
        title: 'Guardrails and ongoing costs',
        paragraphs: [
          'AI output can be wrong, so factual answers are constrained to supplied content where possible and uncertain requests are handed to a person. High-impact actions remain reviewable rather than silently autonomous.',
          'Model usage, telephony, automation-platform and hosting charges are paid by you directly to the providers. Rymthos Dev does not add a markup to that usage. Expected operating costs are identified before the build.',
        ],
      },
      {
        title: 'What we do not claim',
        paragraphs: [
          'No responsible team can promise perfect answers, zero errors or full replacement of every staff role. The deliverable is a bounded, testable assistant for a specific task, with clear escalation and an owner who can review it.',
        ],
      },
    ],
    faqs: [
      ['How much does an AI chatbot cost?', 'A focused website or WhatsApp concierge starts at $200 for setup. Provider usage is separate and billed to your own account at the provider’s rate.'],
      ['Can the chatbot answer using our documents?', 'Yes. Approved FAQs, price sheets and documents can supply the knowledge. The setup includes test cases and a handoff when the content does not support a reliable answer.'],
      ['Will AI replace our staff?', 'The intended use is reducing repetitive work, not removing accountability. Sensitive or ambiguous requests can be routed to your team with the conversation context attached.'],
      ['Which automation tools do you use?', 'The choice depends on the workflow. Typical builds use OpenAI or Claude, n8n or Make, Sheets or Notion, and Vapi or ElevenLabs for voice. Your existing tools are considered first.'],
    ],
    related: [
      { path: '/services/website-development', label: 'Add AI to a business website' },
      { path: '/services/flutter-app-development', label: 'Flutter app development' },
      { path: '/services', label: 'All AI services and add-ons' },
    ],
  },
  {
    path: '/services/ecommerce-development',
    kind: 'service',
    metaTitle: 'E-Commerce Website Development from $450 | Rymthos Dev',
    description:
      'Custom e-commerce development with catalogue, checkout, order admin, Stripe or bKash/Nagad payments and courier integrations. Full store ownership from $450.',
    eyebrow: 'E-commerce development',
    title: 'An online store you own — from product page to dispatch.',
    intro:
      'We build focused e-commerce websites for brands that need a clean buying journey and practical order operations. Your catalogue, checkout, payment accounts and customer data stay under your control.',
    facts: [['From', '$450'], ['Typical build', '10–14 days'], ['Platform cut', 'No marketplace lock-in']],
    price: { usd: 450, bdt: 50000, label: 'Starter Store', note: 'Catalogue, cart, checkout and a core order-management workflow.' },
    formType: 'E-Commerce',
    sections: [
      {
        title: 'Storefront and operations in one scope',
        paragraphs: [
          'A store is more than a grid of products. The build considers product discovery, mobile checkout, order notifications, stock updates and the work your team performs after payment. Those operational details are scoped alongside the visual design.',
        ],
        bullets: [
          'Product catalogue with categories, variants and search where required',
          'Responsive cart and checkout flow',
          'Stripe, PayPal, bKash, Nagad or cash-on-delivery options by market',
          'Order and inventory administration',
          'WhatsApp or Telegram order alerts',
          'Courier API dispatch integration as an optional add-on',
        ],
      },
      {
        title: 'Store packages and optional additions',
        table: {
          head: ['Scope', 'Starting price', 'Includes'],
          rows: [
            ['Starter Store', '$450 / ৳50,000', 'Catalogue, checkout and order administration'],
            ['Store + AI Catalogue', '$600 / ৳68,000', 'Store setup plus reviewed product-copy generation'],
          ],
        },
        paragraphs: [
          'Payment processing, shipping, hosting, domains and third-party app charges are paid directly to those providers. Rates and availability vary by country, so the appropriate payment and courier options are confirmed before development.',
        ],
      },
      {
        title: 'Built for a small catalogue first',
        paragraphs: [
          'The first release should make your real products easy to buy and your real orders easy to fulfil. Complex recommendations, loyalty programmes and multi-warehouse logic are only worth adding when the business needs them. This keeps cost and maintenance proportionate to the store.',
        ],
      },
      {
        title: 'Content preparation matters',
        paragraphs: [
          'Clear product names, photographs, sizes, prices, delivery terms and return policies have more impact than another visual effect. We can turn structured product notes into editable draft copy, but you review factual claims before anything is published.',
        ],
      },
    ],
    faqs: [
      ['How much does e-commerce website development cost?', 'A Starter Store begins at $450 and a store with AI-assisted catalogue content begins at $600. Custom operations and integrations are quoted separately.'],
      ['Can you integrate bKash or Nagad?', 'Yes, subject to your merchant eligibility and the provider’s integration requirements. Stripe, PayPal and cash on delivery can also be considered by market.'],
      ['Do you charge a percentage of sales?', 'No sales percentage is charged by Rymthos Dev. Your payment processor, courier and other providers charge their own fees directly.'],
      ['Can customers track orders?', 'Order notifications and dispatch integrations can be included in scope. The exact customer-facing tracking experience depends on the selected courier and order workflow.'],
    ],
    related: [
      { path: '/guides/website-cost', label: 'Website and store cost guide' },
      { path: '/services/ai-automation', label: 'AI catalogue and order automation' },
      { path: '/services/website-development', label: 'Business website development' },
    ],
  },
  {
    path: '/guides/flutter-app-cost',
    kind: 'guide',
    metaTitle: 'Flutter App Development Cost in 2026: Pricing Guide | Rymthos Dev',
    description:
      'A practical Flutter app cost guide: MVP and dual-platform starting prices, the features that change cost, provider fees and how to reduce your first-release budget.',
    eyebrow: 'Cost guide · Flutter',
    title: 'What does Flutter app development cost?',
    intro:
      'A focused Flutter MVP at Rymthos Dev starts at $350, while a broader dual-platform release starts at $800. The honest answer for any custom app is that the finished user journeys, backend and integrations determine the price — not the number of screens alone.',
    facts: [['Focused MVP', 'From $350'], ['Dual-platform', 'From $800'], ['Payment', '50% + 50%']],
    sections: [
      {
        title: 'Flutter app pricing at a glance',
        table: {
          head: ['Item', 'Starting price', 'What changes it'],
          rows: [
            ['Mobile MVP', '$350 / ৳40,000', 'Up to ten screens and one core journey'],
            ['Dual Mobile release', '$800 / ৳90,000', 'Broader feature set and store support'],
            ['Calendar booking sync', '+$100', 'Provider, availability rules and time zones'],
            ['Payment integration', '+$80', 'Gateway, market and refund requirements'],
            ['Multi-language support', '+$100', 'Number of languages and supplied translations'],
          ],
        },
        paragraphs: [
          'Add-on prices are starting points for this studio, not an industry average. A fixed quote follows a written scope so you know what is included before paying a deposit.',
        ],
      },
      {
        title: 'The six decisions that affect app cost most',
        bullets: [
          'User journeys: one complete task costs less than several loosely defined modules',
          'Backend: local-only data is simpler than accounts, roles and a remote database',
          'Offline behaviour: reading cached content is simpler than conflict-free offline editing',
          'Integrations: payments, maps, push, analytics and third-party APIs each add test cases',
          'Design: adapting a clear system is faster than creating many bespoke screen states',
          'Release: device testing, store assets and review fixes need time beyond feature coding',
        ],
      },
      {
        title: 'Costs outside development',
        paragraphs: [
          'Apple and Google developer accounts, backend hosting, push or map services, paid APIs and SMS providers are separate from the build fee. Keep these accounts in your own name so pricing and renewal stay transparent.',
          'Budget for maintenance as well. Operating-system updates, dependency changes and store-policy updates can require work after launch. Defects in the agreed scope are covered for 30 days; new features are quoted separately.',
        ],
      },
      {
        title: 'How to reduce the first-release budget',
        paragraphs: [
          'Write down the single action a successful user should complete, then remove anything that does not support it. Launch with a small set of polished screens, manual admin where automation is not yet essential, and a short list of supported devices. Real usage will produce a better second-phase scope than guessing every feature up front.',
        ],
      },
    ],
    faqs: [
      ['Is Flutter cheaper than building two native apps?', 'Sharing interface and business logic usually reduces duplicated work. Platform-specific features still need native implementation and testing, so the saving depends on the product.'],
      ['Does the starting price include publishing?', 'Release-build preparation and store-submission guidance can be included by scope. Developer-account fees and store approval remain with you and the stores.'],
      ['Can I start with Android only?', 'Yes. A focused first release can target one platform and expand later. Keeping that decision in the written scope avoids paying for release work you do not need yet.'],
      ['Is a fixed quote possible?', 'Yes, once screens, user journeys, integrations and acceptance criteria are agreed. Changes outside that scope are quoted separately before implementation.'],
    ],
    related: [
      { path: '/services/flutter-app-development', label: 'Flutter development service' },
      { path: '/work/salah-companion', label: 'Inspect a Flutter case study' },
      { path: '/guides/website-cost', label: 'Website cost guide' },
    ],
  },
  {
    path: '/guides/website-cost',
    kind: 'guide',
    metaTitle: 'Website Development Cost: Packages, Hosting & Add-Ons | Rymthos Dev',
    description:
      'Understand website development cost: package prices, hosting terms, optional add-ons and the scope decisions that change your quote. Transparent USD and BDT examples.',
    eyebrow: 'Cost guide · Websites',
    title: 'Website development cost, broken into understandable parts.',
    intro:
      'A custom Launch Page starts at $180, a Business Hub at $350 and an online store at $450. Build price is only one part of the budget: hosting, domain, content and integrations should be visible before you commit.',
    facts: [['Websites', 'From $180'], ['Stores', 'From $450'], ['Hosting markup', 'None']],
    sections: [
      {
        title: 'Build prices by website type',
        table: {
          head: ['Website type', 'Starting price', 'Typical timeline'],
          rows: [
            ['Landing page or personal brand', '$180 / ৳20,000', '5–7 days'],
            ['Business website with CMS', '$350 / ৳40,000', '8–14 days'],
            ['E-commerce store', '$450 / ৳50,000', '10–14 days'],
            ['Focused web app MVP', '$500 / ৳55,000', '10–18 days'],
          ],
        },
      },
      {
        title: 'Common add-ons and what they are for',
        table: {
          head: ['Add-on', 'Starting price', 'Use it when'],
          rows: [
            ['Visual blog / CMS editor', '+$130', 'You need to edit pages and articles without code'],
            ['Multi-language switcher', '+$100', 'You have reviewed content in more than one language'],
            ['Calendar booking sync', '+$100', 'Visitors should request available appointment slots'],
            ['Payment gateway integration', '+$80', 'The site needs online payment'],
            ['AI website concierge', '+$150', 'Routine questions should be answered from approved content'],
          ],
        },
      },
      {
        title: 'Hosting, domains and provider costs',
        paragraphs: [
          'Hosting is separate from the build. The estimator compares shared web hosting and VPS options using the provider’s published monthly-equivalent rate, with annual prepayment shown explicitly. Studio setup or deployment is listed as its own fee.',
          'You can buy hosting in your own account or ask the studio to arrange it at the published rate. Domains, SSL, email and AI usage should also be itemised rather than hidden inside a monthly package.',
        ],
      },
      {
        title: 'Why two quotes for the same number of pages can differ',
        paragraphs: [
          'Page count does not describe content readiness, custom design, conditional forms, user accounts, data migration, third-party integrations or testing. A five-page website with a booking and payment workflow can require more engineering than a larger brochure site.',
          'Ask for deliverables and acceptance criteria, not only a price. A useful quote states what will be built, which content you supply, what providers cost extra and how revisions and handover work.',
        ],
      },
    ],
    faqs: [
      ['What is the cheapest useful business website?', 'A focused landing page with a clear offer, contact route, mobile layout and basic search setup is usually the smallest useful release. It starts at $180 here.'],
      ['Is hosting included in the website price?', 'No. Hosting and provider renewals are shown separately so you can compare options and keep the accounts in your name. Setup or deployment is a separate, stated service fee.'],
      ['Can I add features later?', 'Yes. Start with the smallest complete release, then add CMS, booking, payments or AI when there is a clear need. New work is quoted before it starts.'],
      ['Are there monthly fees?', 'A care plan is optional. You may still have provider costs for hosting, domain, email or APIs. Self-managed handover has no required studio subscription.'],
    ],
    related: [
      { path: '/services/website-development', label: 'Website development service' },
      { path: '/services/ecommerce-development', label: 'E-commerce development' },
      { path: '/services', label: 'Configure hosting and add-ons' },
    ],
  },
  {
    path: '/work/100toolcrate',
    kind: 'case-study',
    metaTitle: '100ToolCrate Case Study: 100+ Browser Tools | Rymthos Dev',
    description:
      'How 100ToolCrate delivers more than 100 free developer, designer and student utilities in the browser, with no signup and no file upload requirement.',
    eyebrow: 'Case study · Web platform',
    title: '100ToolCrate: useful browser tools without the usual friction.',
    intro:
      '100ToolCrate is a live web platform offering more than 100 free online tools for developers, designers and students. The product brief is simple: solve a small task quickly, without an account, advertising clutter or an unnecessary upload step.',
    facts: [['Status', 'Live'], ['Utilities', '100+'], ['Stack', 'React + TypeScript']],
    external: [{ href: 'https://100toolcrate.com', label: 'Open 100ToolCrate' }],
    sections: [
      {
        title: 'The product problem',
        paragraphs: [
          'Many simple utility tasks — formatting JSON, converting a value or generating an asset — are wrapped in signup walls, heavy pages and distracting advertising. 100ToolCrate organises those tasks into one consistent interface so visitors can get an answer and leave.',
        ],
      },
      {
        title: 'The implementation approach',
        bullets: [
          'Client-side processing for tasks that do not require a server',
          'A shared interface pattern across many different utilities',
          'React and TypeScript for reusable, type-safe tool modules',
          'Tailwind-based responsive layouts for desktop and mobile',
          'Search and direct navigation to help visitors find a specific tool',
        ],
      },
      {
        title: 'Privacy by architecture',
        paragraphs: [
          'When a calculation or conversion runs locally, the input does not need to be sent to a remote processing service. That is a stronger privacy position than simply promising not to retain an uploaded file. The live product can be tested directly to see the behaviour for each tool.',
        ],
      },
      {
        title: 'What this project demonstrates',
        paragraphs: [
          'The challenge is not one complex screen; it is maintaining clarity and consistency across a large catalogue. This case study is relevant to dashboard, directory and multi-tool products where reusable modules and discoverability matter more than visual novelty.',
        ],
      },
    ],
    faqs: [
      ['Is 100ToolCrate free to use?', 'The live product describes its utilities as free online tools. Specific capabilities can be tested directly on the site.'],
      ['Does every tool process files locally?', 'The architectural goal is client-side processing where a server is unnecessary. Review the behaviour of the particular tool you plan to use.'],
    ],
    related: [
      { path: '/work/salah-companion', label: 'Salah Companion case study' },
      { path: '/services/website-development', label: 'Web platform development' },
    ],
  },
  {
    path: '/work/salah-companion',
    kind: 'case-study',
    metaTitle: 'Salah Companion Flutter Case Study | Rymthos Dev',
    description:
      'A technical case study of Salah Companion: offline prayer times, Qibla compass, Tasbih counter and Android widgets built with Flutter, with publicly inspectable source.',
    eyebrow: 'Case study · Flutter',
    title: 'Salah Companion: offline utility with privacy built in.',
    intro:
      'Salah Companion is a Flutter application for prayer times, Qibla direction, Tasbih counting and daily reflections. Its public repository makes the implementation available for inspection, including the offline and privacy decisions behind the product.',
    facts: [['Framework', 'Flutter'], ['Data', 'Offline-first'], ['Source', 'Public repository']],
    external: [
      { href: 'https://github.com/enoch77-max/Salah_Companion', label: 'Inspect the source' },
      { href: 'https://play.google.com/store/apps/details?id=com.rymthos.salahcompanion', label: 'View on Google Play' },
    ],
    sections: [
      {
        title: 'Features visible in the product',
        bullets: [
          'Astronomical prayer-time calculations with method and madhab settings',
          'Qibla compass using device sensors and geomagnetic correction',
          'Interactive Tasbih counter with targets and haptic feedback',
          'Duas and daily reflections from Quranic verses and hadith',
          'Android home-screen widgets in 2×2 and 4×2 sizes',
        ],
      },
      {
        title: 'Why offline-first matters here',
        paragraphs: [
          'A prayer utility should remain useful with a weak connection and should not require identity to calculate a time or direction. Local calculation and storage avoid a remote account requirement and reduce the amount of personal information the app needs to handle.',
        ],
      },
      {
        title: 'Engineering lessons for client apps',
        paragraphs: [
          'Small utilities still contain difficult edge cases: location permissions, sensor availability, calculation methods, time zones and background widget updates. Treating those cases as product requirements rather than afterthoughts is what makes the app dependable.',
          'For a client MVP, the same approach means deciding early which data must work offline, which device features are optional and how the app behaves when permission is denied.',
        ],
      },
      {
        title: 'Source and licence',
        paragraphs: [
          'The repository uses the PolyForm Noncommercial License 1.0.0. It permits inspection and specified non-commercial uses; it is source-available rather than an unrestricted commercial licence. Commercial use requires permission from the copyright holder.',
        ],
      },
    ],
    faqs: [
      ['Is Salah Companion open source?', 'The source is publicly inspectable under the PolyForm Noncommercial License. That licence restricts commercial exploitation, so “source-available” is the more precise description.'],
      ['Does the app need an account?', 'No account is required for its core offline utility, according to the public project description.'],
      ['Can I review the code before hiring you?', 'Yes. The public repository is linked from this page specifically so technical buyers can inspect real work.'],
    ],
    related: [
      { path: '/services/flutter-app-development', label: 'Flutter app development' },
      { path: '/guides/flutter-app-cost', label: 'Flutter app cost guide' },
      { path: '/work/100toolcrate', label: '100ToolCrate case study' },
    ],
  },
];

export const LANDING_PAGE_PATHS = LANDING_PAGES.map((page) => page.path);

export function getLandingPage(pathname: string) {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  return LANDING_PAGES.find((page) => page.path === normalized);
}

/** Plain-text counterpart used by content negotiation and static .md artifacts. */
export function landingPageToMarkdown(page: LandingPage) {
  const parts = [
    `# ${page.title}`,
    '',
    `> ${page.description}`,
    '',
    `URL: https://rymthos.dev${page.path}`,
    `Type: ${page.kind}`,
    '',
    page.intro,
  ];
  if (page.price) {
    parts.push('', `## Starting scope`, '', `${page.price.label}: $${page.price.usd} USD / ৳${page.price.bdt.toLocaleString('en-US')} BDT. ${page.price.note}`);
  }
  for (const section of page.sections) {
    parts.push('', `## ${section.title}`);
    if (section.paragraphs) parts.push(...section.paragraphs);
    if (section.bullets) parts.push(...section.bullets.map((bullet) => `- ${bullet}`));
    if (section.table) {
      parts.push(`| ${section.table.head.join(' | ')} |`, `| ${section.table.head.map(() => '---').join(' | ')} |`);
      parts.push(...section.table.rows.map((row) => `| ${row.join(' | ')} |`));
    }
  }
  parts.push('', '## Frequently asked questions');
  for (const [question, answer] of page.faqs) parts.push('', `### ${question}`, '', answer);
  if (page.external?.length) {
    parts.push('', '## Public references', ...page.external.map((link) => `- [${link.label}](${link.href})`));
  }
  parts.push('', '## Related resources', ...page.related.map((link) => `- [${link.label}](https://rymthos.dev${link.path})`));
  parts.push('', 'Contact: contact@rymthos.dev · WhatsApp: +880 1400 788 738');
  return parts.join('\n');
}
