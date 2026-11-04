export type ServiceCategory =
  | 'All'
  | 'AI & Automation'
  | 'Web & SaaS'
  | 'E-Commerce & POS'
  | 'Mobile Apps'
  | 'Redesign & Speed';

export interface ServiceAddon {
  id: string;
  code: string;
  name: string;
  tag: string;
  desc: string;
  price: {
    usd: number;
    bdt: number;
  };
  impactMetric: string;
  deliveryTime: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  category: Exclude<ServiceCategory, 'All'>;
  title: string;
  tag: string;
  shortDesc: string;
  fullDesc: string;
  startingPrice: {
    usd: number;
    bdt: number;
  };
  timeline: string;
  stack: string[];
  deliverables: string[];
  addons: ServiceAddon[];
}

export const serviceCategories: ServiceCategory[] = [
  'All',
  'AI & Automation',
  'Web & SaaS',
  'E-Commerce & POS',
  'Mobile Apps',
  'Redesign & Speed',
];

export const allServices: ServiceItem[] = [
  {
    id: 'web-saas',
    code: 'SVC-01',
    category: 'Web & SaaS',
    title: 'Custom Websites, Brand Hubs & Landing Pages',
    tag: 'WEB STUDIO',
    shortDesc:
      'Bespoke websites, landing pages, and brand hubs designed from scratch for fast load times, clear positioning, and visitor conversion.',
    fullDesc:
      'We design and build custom React, Next.js, and Tailwind websites around your brand and goals. Each page is mobile-first, uses clear search and social metadata, and is handed over with its source code.',
    startingPrice: { usd: 180, bdt: 20000 },
    timeline: '5–12 days',
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    deliverables: [
      'Custom responsive design tailored to your brand & audience',
      'Lead capture forms, WhatsApp/booking triggers & analytics',
      'On-page SEO metadata, OpenGraph social cards & sitemap',
      'Full Git repository handover with 30 days of defect support',
    ],
    addons: [
      {
        id: 'addon-web-cms',
        code: 'ADD-W01',
        name: 'Easy Visual Blog & Content Editor (CMS)',
        tag: 'SELF-EDIT',
        desc: 'Clean dashboard so you or your team can publish articles, update prices, and swap photos without touching code.',
        price: { usd: 130, bdt: 14000 },
        impactMetric: 'Update Content Anytime in 60 Seconds',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-web-multilingual',
        code: 'ADD-W02',
        name: 'AI Bilingual / Multi-Language Switcher',
        tag: 'GLOBAL REACH',
        desc: 'Context-aware English + Bengali, Arabic, or Spanish language toggle with clean typography and localized SEO tags.',
        price: { usd: 100, bdt: 11000 },
        impactMetric: 'Reach Local & International Buyers Together',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-web-lead-bot',
        code: 'ADD-W03',
        name: 'Instant Telegram & WhatsApp Lead Alert Webhook',
        tag: 'FAST FOLLOW-UP',
        desc: 'Formats every contact form submission into an actionable summary card and sends it straight to your phone in seconds.',
        price: { usd: 70, bdt: 7500 },
        impactMetric: 'Reply to New Leads While They Are Still on Your Site',
        deliveryTime: '+1 day',
      },
    ],
  },
  {
    id: 'ai-chatbot-concierge',
    code: 'SVC-02',
    category: 'AI & Automation',
    title: 'AI Website Concierge & Knowledge Assistant',
    tag: 'AI CHATBOT',
    shortDesc:
      'A branded 24/7 AI chat assistant trained on your website, PDFs, pricing, and FAQs — answers visitors, captures leads, and hands off to WhatsApp.',
    fullDesc:
      'We configure an AI assistant around your approved service information, pricing, and FAQs using OpenAI or Claude. It can answer routine questions, collect enquiry details, and route conversations to your business when a person needs to follow up.',
    startingPrice: { usd: 200, bdt: 23000 },
    timeline: '4–7 days',
    stack: ['OpenAI API', 'Claude', 'Supabase Vector', 'React Widget', 'WhatsApp Handoff'],
    deliverables: [
      'Custom-styled chat widget matched to your website palette',
      'Knowledge base trained on your approved pages, PDFs & FAQs',
      'Guardrails so the assistant sticks to your facts & never invents prices',
      'Lead capture + 1-click escalation to your WhatsApp or email',
    ],
    addons: [
      {
        id: 'addon-ai-whatsapp',
        code: 'ADD-AI01',
        name: 'Two-Way WhatsApp Business Auto-Responder',
        tag: 'WHATSAPP AI',
        desc: 'Connects the same knowledge assistant to your WhatsApp Business number with instant human takeover whenever you step in.',
        price: { usd: 130, bdt: 14000 },
        impactMetric: '24/7 Instant Replies on Your #1 Chat Channel',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-ai-doc-sync',
        code: 'ADD-AI02',
        name: 'PDF, Notion & Google Docs Knowledge Sync',
        tag: 'KNOWLEDGE HUB',
        desc: 'Upload brochures, menus, policy PDFs, or Notion pages so your AI assistant can cite exact answers for customers or staff.',
        price: { usd: 100, bdt: 11000 },
        impactMetric: 'Answers Grounded in Your Own Documents',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-ai-lead-digest',
        code: 'ADD-AI03',
        name: 'Daily AI Conversation & Lead Summary Digest',
        tag: 'SALES INSIGHT',
        desc: 'Automatically summarizes every visitor chat, highlights buying intent, and pushes hot leads to your Telegram or Google Sheet.',
        price: { usd: 70, bdt: 7500 },
        impactMetric: 'Zero Missed Buying Signals',
        deliveryTime: '+1 day',
      },
    ],
  },
  {
    id: 'ai-workflows',
    code: 'SVC-03',
    category: 'AI & Automation',
    title: 'AI Workflow, Lead Triage & Content Automation',
    tag: 'AI AUTOPILOT',
    shortDesc:
      'Automate repetitive business busywork: AI lead research, personalized follow-up drafts, PDF/invoice data extraction, and CRM/Sheets sync.',
    fullDesc:
      'We connect forms, email, spreadsheets, and chat tools with n8n, Make, and AI APIs. When a lead, order, or document arrives, the workflow can extract key fields, draft a response, update a tracker, and request human approval before an important action.',
    startingPrice: { usd: 250, bdt: 28000 },
    timeline: '5–10 days',
    stack: ['n8n / Make', 'OpenAI / Claude', 'Google Sheets & Notion', 'Telegram Bot', 'Webhooks'],
    deliverables: [
      'End-to-end automated workflow connecting 2–4 of your daily tools',
      'AI prompt pipeline tuned and tested on your real sample data',
      'Human-in-the-loop review step before important emails or actions fire',
      'Clear walkthrough video & handover on your own accounts',
    ],
    addons: [
      {
        id: 'addon-wf-ocr',
        code: 'ADD-WF01',
        name: 'AI Invoice, Receipt & PDF Data Extractor',
        tag: 'DOC PARSER',
        desc: 'Send PDFs or photos of invoices/forms via email or Telegram; AI extracts line items and totals cleanly into Google Sheets or your database.',
        price: { usd: 130, bdt: 14000 },
        impactMetric: 'Eliminates Manual Data Entry',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-wf-content',
        code: 'ADD-WF02',
        name: 'Automated SEO Blog & Social Content Pipeline',
        tag: 'CONTENT ENGINE',
        desc: 'Turns a rough topic, voice note, or product link into structured SEO articles and social posts ready for your review.',
        price: { usd: 120, bdt: 13000 },
        impactMetric: 'Publish Consistent Content in Minutes',
        deliveryTime: '+2 days',
      },
    ],
  },
  {
    id: 'ai-voice-agents',
    code: 'SVC-04',
    category: 'AI & Automation',
    title: 'AI Voice Receptionist & Appointment Booking Agent',
    tag: 'VOICE AI',
    shortDesc:
      'A natural-sounding 24/7 voice assistant that answers calls, handles common questions, checks calendar availability, and books appointments.',
    fullDesc:
      'Ideal for clinics, salons, restaurants, agencies, and real estate teams that miss calls during busy hours or after closing. Built with Vapi, ElevenLabs, and Cal.com/Google Calendar on your own accounts, the voice assistant greets callers naturally, answers FAQs from your approved script, locks in appointment slots, and sends you an instant call transcript and summary.',
    startingPrice: { usd: 350, bdt: 40000 },
    timeline: '7–10 days',
    stack: ['Vapi', 'ElevenLabs Voice', 'Twilio', 'Cal.com / Google Calendar', 'Webhooks'],
    deliverables: [
      'Natural voice persona & conversation script tailored to your business',
      'Real-time Google Calendar or Cal.com booking integration',
      'Instant WhatsApp/Telegram call summary & transcript after every call',
      'Configured on your own provider accounts with zero agency markup',
    ],
    addons: [
      {
        id: 'addon-voice-transfer',
        code: 'ADD-V01',
        name: 'Live Human Call Transfer & Urgent SMS Alert',
        tag: 'HUMAN HANDOFF',
        desc: 'Detects urgent callers or VIP requests and forwards the call directly to your mobile number or triggers an instant SMS alert.',
        price: { usd: 90, bdt: 9500 },
        impactMetric: 'Smooth handoff to your staff when requested',
        deliveryTime: '+1 day',
      },
    ],
  },
  {
    id: 'ecommerce',
    code: 'SVC-05',
    category: 'E-Commerce & POS',
    title: 'E-Commerce Storefronts & Cloud Retail POS',
    tag: 'COMMERCE',
    shortDesc:
      'Fast online stores and restaurant/retail ordering systems with Stripe/PayPal or bKash/Nagad checkout, inventory tracking, and courier dispatch.',
    fullDesc:
      'Launch a custom online store or table/counter ordering system that you own 100% — without paying monthly percentage cuts to third-party platforms. Supports international cards (Stripe, PayPal, Apple Pay) and Bangladeshi payment rails (bKash, Nagad, SSLCommerz, Cash on Delivery), complete with an easy admin dashboard for products, orders, discounts, and courier booking.',
    startingPrice: { usd: 450, bdt: 50000 },
    timeline: '10–14 days',
    stack: ['Next.js', 'Supabase / PostgreSQL', 'Stripe', 'bKash & Nagad', 'Tailwind CSS'],
    deliverables: [
      'Mobile-first storefront with fast product search, filters & cart',
      'Checkout configured for Stripe/PayPal or bKash/Nagad + COD',
      'Merchant admin dashboard for products, inventory, coupons & orders',
      'Order confirmation notifications & invoice printing',
    ],
    addons: [
      {
        id: 'addon-ecom-ai-catalog',
        code: 'ADD-E01',
        name: 'AI Product Description & SEO Tag Generator',
        tag: 'AI CATALOG',
        desc: 'Upload product photos and basic notes; AI generates persuasive descriptions, bullet points, and SEO meta tags inside your admin panel.',
        price: { usd: 100, bdt: 11000 },
        impactMetric: 'Launch Hundreds of Products Without Writer Bottlenecks',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-ecom-courier',
        code: 'ADD-E02',
        name: '1-Click Courier Dispatch & WhatsApp Order Tracking',
        tag: 'LOGISTICS',
        desc: 'Send approved orders to Pathao, Steadfast, RedX, or DHL and automatically notify buyers on WhatsApp when their parcel ships.',
        price: { usd: 90, bdt: 9500 },
        impactMetric: 'Fewer "Where Is My Order?" Messages',
        deliveryTime: '+2 days',
      },
    ],
  },
  {
    id: 'flutter-mobile',
    code: 'SVC-06',
    category: 'Mobile Apps',
    title: 'Cross-Platform Mobile Apps & Web App MVPs',
    tag: 'APP MVP',
    shortDesc:
      'Focused Flutter mobile apps (Android & iOS) and full-stack web app MVPs built around your core user workflow.',
    fullDesc:
      'We build focused Flutter MVPs for mobile or React and Supabase MVPs for the web. The starting scope is organized around the core screens, user access, data, and features needed to put an early version in front of users.',
    startingPrice: { usd: 350, bdt: 40000 },
    timeline: '10–21 days',
    stack: ['Flutter', 'Dart', 'React / Next.js', 'Supabase Auth & DB', 'SQLite Offline'],
    deliverables: [
      'Scoped core screens & user flows with smooth 60fps UI',
      'User authentication, cloud database & offline local storage',
      'Testable APK / TestFlight or live web staging link during the sprint',
      'Full source code repository + Google Play / App Store submission guidance',
    ],
    addons: [
      {
        id: 'addon-flt-push',
        code: 'ADD-M01',
        name: 'Push Notifications & In-App Announcements',
        tag: 'RETENTION',
        desc: 'Send targeted push notifications and alerts to bring users back to key screens.',
        price: { usd: 80, bdt: 8500 },
        impactMetric: 'Keep Users Engaged After Download',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-flt-ai',
        code: 'ADD-M02',
        name: 'In-App AI Assistant / Smart Summarizer Feature',
        tag: 'AI FEATURE',
        desc: 'Embed an OpenAI/Claude-powered feature directly inside your app (chat coach, smart scanner, or note summarizer).',
        price: { usd: 130, bdt: 14000 },
        impactMetric: 'Ship a Standout AI Feature From Day One',
        deliveryTime: '+2 days',
      },
    ],
  },
  {
    id: 'website-revamp',
    code: 'SVC-07',
    category: 'Redesign & Speed',
    title: 'Website Redesign, Speed Tune-Up & AI Upgrade',
    tag: 'REVAMP',
    shortDesc:
      'Transform an outdated, slow, or clunky website into a fast, modern, high-trust digital experience — while keeping your existing domain and SEO.',
    fullDesc:
      'If a site looks dated on mobile or is difficult to navigate, we can refresh its interface and improve the page structure. Existing URLs are reviewed before changes; migration and redirects are scoped to help protect search visibility. AI chat or WhatsApp enquiries can be added where they fit.',
    startingPrice: { usd: 230, bdt: 25000 },
    timeline: '5–10 days',
    stack: ['React / Next.js', 'Tailwind CSS', 'SEO Redirect Map', 'Performance Tuning'],
    deliverables: [
      'Complete UI/UX refresh with mobile-first responsive layouts',
      'Asset & font optimization for fast, snappy page loads',
      'URL redirect mapping to protect your existing Google rankings',
      'Upgraded contact / booking flow + 30 days post-launch support',
    ],
    addons: [
      {
        id: 'addon-rev-audit',
        code: 'ADD-R01',
        name: 'Conversion Copy Polish & AI FAQ Assistant Bundle',
        tag: 'CONVERSION',
        desc: 'Sharpens your headlines and calls-to-action, plus adds an AI FAQ assistant to answer visitor objections on the spot.',
        price: { usd: 120, bdt: 13000 },
        impactMetric: 'Turn More Existing Traffic Into Inquiries',
        deliveryTime: '+2 days',
      },
    ],
  },
];
