export type ServiceCategory =
  | 'All'
  | 'Web & SaaS'
  | 'E-Commerce & POS'
  | 'Mobile Apps'
  | 'AI & Autonomous Systems'
  | 'Backend & Cloud'
  | 'Security & Audits';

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
  turnkeyGuide?: {
    badge: string;
    headline: string;
    summary: string;
    steps: {
      step: string;
      title: string;
      detail: string;
    }[];
    hardwareRecommendation: string;
  };
  addons: ServiceAddon[];
}

export const serviceCategories: ServiceCategory[] = [
  'All',
  'Web & SaaS',
  'E-Commerce & POS',
  'Mobile Apps',
  'AI & Autonomous Systems',
  'Backend & Cloud',
  'Security & Audits',
];

export const allServices: ServiceItem[] = [
  {
    id: 'android-native',
    code: 'SVC-01',
    category: 'Mobile Apps',
    title: 'Native Android Apps (Kotlin & Jetpack Compose)',
    tag: 'ANDROID KOTLIN',
    shortDesc:
      'Pure Kotlin and Jetpack Compose. Fast, memory-efficient, offline-first with Room database, and engineered to ace Google Play requirements.',
    fullDesc:
      'When you need serious Android performance, clunky cross-platform wrappers just don’t cut it. We write native Android apps in pure Kotlin using modern Jetpack Compose. Your app opens instantly, stays buttery-smooth at 60fps, and doesn’t chew through user batteries. We set up reliable background workers with WorkManager, offline Room databases so your app never crashes offline, and guide you through Google Play Store approval, including the 14-day closed testing gauntlet.',
    startingPrice: { usd: 399, bdt: 44990 },
    timeline: '10–21 days',
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'Room Database',
      'Coroutines',
      'WorkManager',
      'Material 3',
    ],
    deliverables: [
      'Production-ready signed Android App Bundle (AAB) & APK',
      'Fluid Material 3 Jetpack Compose UI (60fps guaranteed)',
      'Offline-first local caching with Room database & Flow',
      'Google Play submission & 14-day closed testing setup',
    ],
    addons: [
      {
        id: 'addon-and-room-offline',
        code: 'ADD-A01',
        name: 'Offline-First Room DB & Conflict Sync Engine',
        tag: 'OFFLINE POWER',
        desc: 'Rock-solid local SQLite caching with Room. Users can create, edit, and search content completely offline; changes sync seamlessly when connection returns.',
        price: { usd: 129, bdt: 14000 },
        impactMetric: 'Sub-80ms Instant Startup & 100% Offline Resilience',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-and-play-testing',
        code: 'ADD-A02',
        name: 'Google Play 14-Day Closed Testing & Policy Shield',
        tag: 'STORE SUCCESS',
        desc: 'Complete enrollment, privacy manifests, policy disclosures, and tester onboarding to fulfill Google Play’s strict 14-day testing mandate with zero rejections.',
        price: { usd: 119, bdt: 13000 },
        impactMetric: '100% Pass Rate for Google Play Production Access',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-and-hardware',
        code: 'ADD-A03',
        name: 'CameraX, Bluetooth & Sensor Deep Integration',
        tag: 'HARDWARE LINK',
        desc: 'High-speed hardware camera pipelines, Bluetooth LE device scanning, NFC tags, or background GPS location tracking with zero battery leak.',
        price: { usd: 139, bdt: 15000 },
        impactMetric: 'Direct Hardware Control with 0% Battery Waste',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-and-biometrics',
        code: 'ADD-A04',
        name: 'BiometricPrompt & Encrypted Keystore Auth',
        tag: 'BANK GRADE',
        desc: 'Fingerprint and Face Unlock tied to Android Keystore hardware-backed encryption keys for bank-level user authentication.',
        price: { usd: 89, bdt: 9500 },
        impactMetric: '1-Tap Frictionless Security',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-and-play-billing',
        code: 'ADD-A05',
        name: 'Google Play Billing & Subscriptions Engine',
        tag: 'IN-APP REVENUE',
        desc: 'Native Google Play Billing 7.0 integration with one-time purchases, subscriptions, free trial grace periods, and server-side receipt validation.',
        price: { usd: 149, bdt: 16000 },
        impactMetric: 'Seamless Native App In-App Monetization',
        deliveryTime: '+2 days',
      },
    ],
  },
  {
    id: 'flutter-mobile',
    code: 'SVC-02',
    category: 'Mobile Apps',
    title: 'Cross-Platform Mobile Apps (Flutter & Dart)',
    tag: 'FLUTTER',
    shortDesc:
      'One unified codebase for both iOS and Android. Silky 60fps animations, offline SQLite caching, and turnkey store publishing.',
    fullDesc:
      'Want to launch on both Apple App Store and Google Play without paying for two separate engineering teams? We build cross-platform mobile apps in Flutter and Dart that look, feel, and respond like true native software. No laggy webviews, no clunky compromises. We build offline-first SQLite local caching, push notification infrastructure, and smooth custom widgets so your MVP ships fast and scales cleanly.',
    startingPrice: { usd: 349, bdt: 39990 },
    timeline: '7–21 days',
    stack: ['Flutter', 'Dart', 'Riverpod', 'SQLite', 'Firebase', 'REST APIs'],
    deliverables: [
      'Production-ready iOS and Android binaries from one codebase',
      'Smooth 60fps custom design system and micro-animations',
      'Offline-first local database caching with SQLite',
      'Full App Store and Google Play Store submission package',
    ],
    addons: [
      {
        id: 'addon-flt-offline-sync',
        code: 'ADD-F01',
        name: 'Offline-First SQLite & Background Reconciliation',
        tag: 'FAST LAUNCH',
        desc: 'Local database architecture ensuring sub-100ms app launch and full offline search capability with automatic server reconciliation.',
        price: { usd: 119, bdt: 13000 },
        impactMetric: 'Sub-100ms Instant Startup & Offline Freedom',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-flt-push-notifications',
        code: 'ADD-F02',
        name: 'Push Notification Hub & Deep Link Routing',
        tag: 'USER RETENTION',
        desc: 'FCM integration with deep links, audience tags, and interactive action buttons to bring users straight back to specific app screens.',
        price: { usd: 89, bdt: 9500 },
        impactMetric: '2.8x Higher Monthly Retention Rate',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-flt-store-fast-track',
        code: 'ADD-F03',
        name: 'Apple App Store & Play Store Fast-Track Kit',
        tag: 'ZERO REJECTIONS',
        desc: 'Pixel-perfect screenshots across 6.7” and 5.5” displays, required iOS privacy manifests, and rejection-proof app submissions.',
        price: { usd: 129, bdt: 14000 },
        impactMetric: 'Guaranteed Store Approval Without Delays',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-flt-inapp-purchases',
        code: 'ADD-F04',
        name: 'Universal In-App Purchases & Paywalls',
        tag: 'SUBSCRIPTIONS',
        desc: 'RevenueCat integration handling both Apple StoreKit and Google Play Billing paywalls, restore-purchases logic, and receipt checks.',
        price: { usd: 149, bdt: 16000 },
        impactMetric: 'Turnkey Dual-Platform Monetization',
        deliveryTime: '+2 days',
      },
    ],
  },
  {
    id: 'web-saas',
    code: 'SVC-03',
    category: 'Web & SaaS',
    title: 'Custom Web Apps & Brand Hubs',
    tag: 'WEB',
    shortDesc:
      'Bespoke web applications, marketing sites, and brand hubs. Engineered for sub-second load times and high conversions.',
    fullDesc:
      'Hand-crafted web applications and high-conversion marketing engines built with React, Next.js, and TypeScript. No template bloat, no unneeded dependencies. Fully accessible, SEO-structured from day one, and tuned to score 95+ on Google PageSpeed.',
    startingPrice: { usd: 179, bdt: 19990 },
    timeline: '7–14 days',
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
    deliverables: [
      'Sub-second first-contentful paint (<1.2s)',
      '100% semantic HTML & JSON-LD SEO schema',
      'Fluid responsiveness for all screen sizes',
      'Clean Git repository with complete ownership',
    ],
    addons: [
      {
        id: 'addon-web-multilingual',
        code: 'ADD-W01',
        name: 'AI Dynamic Localization & Multi-Language Engine',
        tag: 'GLOBAL REACH',
        desc: 'Automated, context-aware translation into Arabic, Bengali, Spanish, and French with zero layout shifting or RTL breakage.',
        price: { usd: 129, bdt: 14000 },
        impactMetric: '+45% International Conversion',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-web-cms',
        code: 'ADD-W02',
        name: 'Headless CMS & Visual Editor Setup',
        tag: 'CONTENT OPS',
        desc: 'Sanity or Strapi headless CMS connection enabling non-technical staff to publish blog posts, case studies, and banners.',
        price: { usd: 149, bdt: 16000 },
        impactMetric: 'Zero Developer Dependency for Updates',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-web-seo-rich',
        code: 'ADD-W03',
        name: 'Advanced Technical SEO & Rich Snippets',
        tag: 'SEARCH RANKINGS',
        desc: 'Comprehensive JSON-LD schema (Organization, FAQ, Breadcrumbs), automated dynamic OpenGraph image generator, and Google Search Console indexing.',
        price: { usd: 99, bdt: 11000 },
        impactMetric: '3x Click-Through Rate on Google',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-web-lead-bot',
        code: 'ADD-W04',
        name: 'Instant Telegram & WhatsApp Lead Dispatcher',
        tag: 'INSTANT ALERTS',
        desc: 'Custom webhooks that format incoming form submissions and push actionable alert cards to your private Telegram group in <500ms.',
        price: { usd: 79, bdt: 8500 },
        impactMetric: 'Sub-60s Inbound Lead Response Time',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-web-3d',
        code: 'ADD-W05',
        name: 'Interactive 3D & 60fps Micro-Animation Suite',
        tag: 'PREMIUM BRANDING',
        desc: 'Hardware-accelerated Three.js or Framer Motion interactive widgets that captivate enterprise visitors without battery lag.',
        price: { usd: 149, bdt: 16000 },
        impactMetric: '+2.4x Time on Page',
        deliveryTime: '+3 days',
      },
    ],
  },
  {
    id: 'ecommerce',
    code: 'SVC-04',
    category: 'E-Commerce & POS',
    title: 'Headless E-Commerce & Storefronts',
    tag: 'SHOP',
    shortDesc:
      'Online stores built to sell: tokenized checkouts, live inventory, automated order flows, and a custom merchant admin dashboard.',
    fullDesc:
      'High-velocity commerce engines combining Next.js with PostgreSQL and Stripe. Supports credit cards, Apple Pay, Google Pay, PayPal, plus local Bangladeshi rails (bKash & Nagad) with zero third-party platform percentage cuts.',
    startingPrice: { usd: 449, bdt: 49990 },
    timeline: '10–14 days',
    stack: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind', 'Redis'],
    deliverables: [
      'Sub-second tokenized checkout with zero cart dropoff',
      'Role-based merchant admin panel for stock & sales',
      'Automated PDF invoice generation and tax calculation',
      'Real-time inventory decrementing with race-condition locks',
    ],
    addons: [
      {
        id: 'addon-ecom-ai-catalog',
        code: 'ADD-E01',
        name: 'AI Smart Catalog & Product Copywriter',
        tag: 'AI COMMERCE',
        desc: 'Upload product supplier photos; AI instantly writes SEO meta titles, compelling sales copy, feature bullets, and category tags.',
        price: { usd: 99, bdt: 11000 },
        impactMetric: 'Upload 500 Products in Hours, Not Weeks',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-ecom-whatsapp',
        code: 'ADD-E02',
        name: 'WhatsApp & SMS Automated Tracking Alerts',
        tag: 'CUSTOMER CARE',
        desc: 'Automated order status messages (Order Placed, Dispatched, Out for Delivery) sent straight to customer WhatsApp & SMS with tracking links.',
        price: { usd: 79, bdt: 8500 },
        impactMetric: '-70% Where-is-my-order Support Tickets',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-ecom-courier',
        code: 'ADD-E03',
        name: 'Courier Automated API Dispatch Engine',
        tag: 'LOGISTICS',
        desc: '1-click shipping dispatch connecting directly with Pathao, Steadfast, RedX, DHL, or FedEx APIs to generate tracking numbers & print barcodes.',
        price: { usd: 89, bdt: 9500 },
        impactMetric: 'Save 2 Hours of Daily Manual Entry',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-ecom-recovery',
        code: 'ADD-E04',
        name: 'Smart Abandoned Cart Recovery (Email + WhatsApp)',
        tag: 'REVENUE BOOST',
        desc: 'Multi-stage recovery sequences with dynamic single-use discount codes triggered 1 hour and 24 hours after an uncompleted checkout.',
        price: { usd: 119, bdt: 13000 },
        impactMetric: 'Recovers 12–22% of Abandoned Checkouts',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-ecom-geopricing',
        code: 'ADD-E05',
        name: 'Multi-Currency Geo-Pricing & Local Gateway Router',
        tag: 'GLOBAL COMMERCE',
        desc: 'Auto-detects visitor country: displays BDT with bKash/Nagad for Bangladesh, and USD/EUR with Stripe/PayPal for international buyers.',
        price: { usd: 129, bdt: 14000 },
        impactMetric: 'Zero Payment Friction Globally',
        deliveryTime: '+2 days',
      },
    ],
  },
  {
    id: 'restaurant-pos',
    code: 'SVC-05',
    category: 'E-Commerce & POS',
    title: 'Cloud Restaurant & Retail POS + Auto-Token Kit',
    tag: 'TURNKEY POS',
    shortDesc:
      'Wireless waiter ordering on any phone/tablet + automatic kitchen token thermal printing. Shipped with a 5-min zero-cabling self-setup guide.',
    fullDesc:
      'A practical, 100% cloud-based restaurant software suite that eliminates expensive legacy POS boxes. Waiters take orders from table-side on any mobile browser (PWA). Orders sync instantly (<50ms) to a kitchen display tablet and fire automatic print commands to standard ESC/POS thermal printers over local WiFi/LAN. Client purchases an affordable $45 standard printer from Amazon/Daraz via our pre-tested link; Rymthos delivers the pre-configured software, print bridge, and 5-minute setup guide.',
    startingPrice: { usd: 499, bdt: 54990 },
    timeline: '7–12 days',
    stack: ['Next.js / PWA', 'WebSockets', 'Supabase Realtime', 'ESC/POS', 'WebBluetooth'],
    deliverables: [
      'Hosted Waiter Mobile Web App (runs on any phone, zero App Store friction)',
      'Cashier Counter Web POS with fast split-bill & receipt options',
      'Plug-and-play ESC/POS network & Bluetooth print bridge software',
      'Curated hardware compatibility links (client buys standard $45 printer directly)',
      'Illustrated 5-minute client self-setup guide & video tutorial',
    ],
    turnkeyGuide: {
      badge: '100% REMOTE SETUP · ZERO CABLING TEAM NEEDED',
      headline: 'How your client sets it up in 5 minutes with our guide:',
      summary:
        'You never need to hire an on-site cabling crew. Modern web standards (WebBluetooth, WebUSB, and local WiFi ESC/POS TCP sockets) allow any restaurant owner to plug in a standard $45 thermal printer and go live.',
      steps: [
        {
          step: '01',
          title: 'Unbox Any Standard ESC/POS Thermal Printer',
          detail:
            'Client buys any standard 58mm/80mm thermal printer (e.g. Xprinter, Epson, Sunmi, or MUNBYN — $40–$75 on Amazon/Daraz). Plug into power and connect to WiFi or plug one cable into their router.',
        },
        {
          step: '02',
          title: 'Open the Cloud POS URL on Any Device',
          detail:
            'The owner opens their private URL on their counter tablet, phone, or laptop. The system automatically detects printers on the local network or pairs via 1-click Bluetooth.',
        },
        {
          step: '03',
          title: 'Waiters Take Orders → Kitchen Automatically Prints',
          detail:
            'Waiters log into their waiter link on their own phones. Whenever they tap "Send Order", the kitchen thermal printer immediately cuts a ticket with table number, modifiers, and time stamp.',
        },
      ],
      hardwareRecommendation:
        'Recommended Printers: Xprinter XP-N160II (Network/LAN) or Sunmi V2 / MP58 (Bluetooth Handheld). 100% plug-and-play compatible.',
    },
    addons: [
      {
        id: 'addon-pos-kds',
        code: 'ADD-P01',
        name: 'Wireless Kitchen Display System (KDS) Screen Mode',
        tag: 'PAPERLESS KITCHEN',
        desc: 'Mount any cheap Android tablet or TV in the kitchen. Orders appear in color-coded cards with chime sounds and cook-time bump timers.',
        price: { usd: 129, bdt: 14000 },
        impactMetric: 'Zero Lost Kitchen Tickets & Paper Waste',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-pos-qr-menu',
        code: 'ADD-P02',
        name: 'Contactless QR Table Ordering & Digital Menu',
        tag: 'SELF-ORDERING',
        desc: 'Customers scan a table QR sticker on their phone, customize dishes, and submit orders directly to kitchen without waiting for waiters.',
        price: { usd: 149, bdt: 16000 },
        impactMetric: '+30% Faster Table Turnover Rate',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-pos-printer-bridge',
        code: 'ADD-P03',
        name: 'Zero-Config Cloud Thermal Print Bridge Software',
        tag: 'AUTO-PRINT',
        desc: 'Pre-configured lightweight micro-agent that runs on background counter PC/tablet to auto-print online web orders without popup print dialogs.',
        price: { usd: 99, bdt: 11000 },
        impactMetric: '100% Autonomous Hands-Free Ticket Printing',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-pos-recipe-stock',
        code: 'ADD-P04',
        name: 'Live Recipe & Raw Ingredient Depletion Tracker',
        tag: 'COST CONTROL',
        desc: 'Every burger or beverage ordered automatically deducts corresponding buns, meat, and syrup grams from stock with low-inventory SMS alerts.',
        price: { usd: 139, bdt: 15000 },
        impactMetric: 'Cuts Restaurant Food Waste & Pilferage by 18%',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-pos-offline-sync',
        code: 'ADD-P05',
        name: 'Offline-First Resilience Sync Engine',
        tag: 'ZERO DOWNTIME',
        desc: 'If restaurant internet drops, waiters keep taking orders and tickets print locally; data automatically reconciles to cloud when WiFi returns.',
        price: { usd: 159, bdt: 17500 },
        impactMetric: 'Zero Halts in Service During Internet Outages',
        deliveryTime: '+3 days',
      },
    ],
  },
  {
    id: 'ai-voice-agents',
    code: 'SVC-06',
    category: 'AI & Autonomous Systems',
    title: 'Autonomous AI Voice Agents & Phone Receptionists',
    tag: 'VOICE AI',
    shortDesc:
      'Natural conversational voice AI connected to your telephone line. Answers calls in <600ms, qualifies leads, and books appointments 24/7.',
    fullDesc:
      'Never miss a revenue-generating phone lead again. We engineer low-latency conversational voice agents that answer your business phone line, handle inquiries, negotiate booking slots, and collect customer details with human-grade clarity. Configured directly on your own Twilio/Vapi account (you fund your own carrier balance at cost with zero developer markup). Rymthos builds the conversation engine, calendar sync webhooks, and strict guardrails.',
    startingPrice: { usd: 599, bdt: 69990 },
    timeline: '7–12 days',
    stack: ['Twilio', 'Vapi', 'ElevenLabs', 'Node.js', 'FastAPI'],
    deliverables: [
      'Telephony webhook & conversational state machine setup on your own account',
      'Ultra-low latency conversational pipeline (<600ms speech-to-speech)',
      'Deterministic knowledge base trained on your verified pricing & FAQs',
      'Google Calendar / CRM webhook booking integration',
      'Zero monthly carrier markup or hidden per-minute agency fees',
    ],
    addons: [
      {
        id: 'addon-voice-calendar',
        code: 'ADD-V01',
        name: 'Live Google Calendar & Cal.com Booking Sync',
        tag: 'AUTOMATED BOOKING',
        desc: 'Agent checks real-time calendar availability during phone conversation, locks the chosen slot, and sends calendar invites to both parties.',
        price: { usd: 119, bdt: 13000 },
        impactMetric: 'Zero Human Effort to Book Consultations',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-voice-multilingual',
        code: 'ADD-V02',
        name: 'Multi-Language & Regional Dialect Adaptation',
        tag: 'LOCALIZED SPEECH',
        desc: 'Enables fluid speech in English, Arabic, Bengali, or Spanish with native accents and natural conversational pauses.',
        price: { usd: 139, bdt: 15000 },
        impactMetric: 'Serve Diverse Global Clienteles Flawlessly',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-voice-transfer',
        code: 'ADD-V03',
        name: 'Live Human Call Forwarding & VIP Escalation',
        tag: 'HUMAN TAKEOVER',
        desc: 'Intelligently detects high-value enterprise callers or distressed clients and executes a warm SIP transfer to a manager’s personal phone.',
        price: { usd: 99, bdt: 11000 },
        impactMetric: 'Never Lose a VIP Prospect to a Bot',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-voice-crm-sync',
        code: 'ADD-V04',
        name: 'Call Transcript Summaries Pushed to CRM & Telegram',
        tag: 'INSTANT CRM',
        desc: 'Extracts caller intent, contact info, and budget into clean JSON, immediately notifying your sales team on Telegram & HubSpot.',
        price: { usd: 79, bdt: 8500 },
        impactMetric: '100% Inbound Call Visibility for Sales Teams',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-voice-afterhours',
        code: 'ADD-V05',
        name: 'After-Hours Emergency Answering & Dispatch Bot',
        tag: '24/7 COVERAGE',
        desc: 'Handles after-hours emergency calls for medical, HVAC, legal, or IT services, triggering SMS wake-up alerts for on-call engineers.',
        price: { usd: 89, bdt: 9500 },
        impactMetric: 'Capture 100% of Nighttime & Weekend Emergencies',
        deliveryTime: '+1 day',
      },
    ],
  },
  {
    id: 'ai-rag-brain',
    code: 'SVC-07',
    category: 'AI & Autonomous Systems',
    title: 'Private Enterprise AI Knowledge Hub & Secure RAG',
    tag: 'PRIVATE RAG',
    shortDesc:
      'Private internal company brain. Ingests SOPs, manuals, and contracts with strict Row-Level Security (RLS) and zero data leaks.',
    fullDesc:
      'Stop employees from wasting hours searching internal folders and chat histories. We deploy private retrieval-augmented generation (RAG) engines powered by Supabase pgvector and Claude 3.5. Queries are answered with exact document page citations. With strict PostgreSQL Row-Level Security, an intern will never receive answers derived from confidential executive files.',
    startingPrice: { usd: 899, bdt: 99990 },
    timeline: '10–14 days',
    stack: ['Supabase pgvector', 'Next.js', 'Claude 3.5 Sonnet', 'LangChain', 'TypeScript'],
    deliverables: [
      'Private vector search engine hosted on isolated database infrastructure',
      'Interactive chat & search UI with real-time streaming responses',
      'Exact page citation previews and source snippet highlighting',
      'Zero model training on your private intellectual property',
    ],
    addons: [
      {
        id: 'addon-rag-rls-vault',
        code: 'ADD-R01',
        name: 'Role-Based Document Vault & RLS Permissions',
        tag: 'ZERO LEAKS',
        desc: 'Cryptographically enforced database policies ensuring sales, engineering, and executives only retrieve documents within their clearance level.',
        price: { usd: 179, bdt: 19500 },
        impactMetric: '100% Compliance with Enterprise Data Security',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-rag-citation-viewer',
        code: 'ADD-R02',
        name: 'Interactive PDF Page Citation & Snippet Highlighting',
        tag: 'AUDITABLE TRUTH',
        desc: 'Every answer features a clickable badge opening the exact page of the underlying PDF with the source sentence highlighted in yellow.',
        price: { usd: 129, bdt: 14000 },
        impactMetric: 'Zero Hallucinations & 100% Verifiable Citations',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-rag-multi-format',
        code: 'ADD-R03',
        name: 'Automated Sync (Google Drive, Notion, Slack)',
        tag: 'AUTO SYNC',
        desc: 'Background webhooks that re-chunk and update vector embeddings the moment a team member edits a Notion page or Google Doc.',
        price: { usd: 149, bdt: 16000 },
        impactMetric: 'Always Up-to-Date Without Manual Re-Uploading',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-rag-guardrails',
        code: 'ADD-R04',
        name: 'Anti-Hallucination & Prompt Injection Guardrails',
        tag: 'HARDENED AI',
        desc: 'Rigorous mathematical certainty filters that force the bot to respond "Information not found in verified documents" rather than guessing.',
        price: { usd: 119, bdt: 13000 },
        impactMetric: 'Eliminates False Answers and Prompt Hijacking',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-rag-slack-teams',
        code: 'ADD-R05',
        name: 'Internal Slack & Microsoft Teams Bot Integration',
        tag: 'TEAM CHAT',
        desc: 'Enables employees to @mention the internal knowledge bot inside Slack or Teams channels to instantly pull answers into conversations.',
        price: { usd: 139, bdt: 15000 },
        impactMetric: 'Saves 35+ Team Search Hours Every Month',
        deliveryTime: '+2 days',
      },
    ],
  },
  {
    id: 'ai-document-ocr',
    code: 'SVC-08',
    category: 'AI & Autonomous Systems',
    title: 'Intelligent Document Processing (IDP) & OCR Pipelines',
    tag: 'DOC AI',
    shortDesc:
      'Multimodal vision pipelines extracting 100% structured JSON from messy invoices, receipts, and handwritten forms into your database.',
    fullDesc:
      'Manual data entry is slow and error-prone. We build automated document ingestion pipelines using multimodal vision AI (Claude 3.5 Sonnet Vision & Gemini 2.0 Flash) with strict Zod/Pydantic validation. Parse complex tables, handwriting, and non-standard invoices directly into clean PostgreSQL records or ERP platforms.',
    startingPrice: { usd: 699, bdt: 79990 },
    timeline: '7–12 days',
    stack: ['Claude 3.5 Vision', 'Gemini 2.0 Flash', 'Python / Node.js', 'PostgreSQL', 'Docker'],
    deliverables: [
      'Multi-page PDF and image parsing pipeline with 99%+ accuracy',
      'Strict Zod schema enforcement (guaranteed structured JSON output)',
      'Admin document review queue with side-by-side verification preview',
      'REST API and webhook endpoints for automated system integration',
    ],
    addons: [
      {
        id: 'addon-idp-erp',
        code: 'ADD-D01',
        name: 'Automated Accounting & ERP Sync (QuickBooks, Xero)',
        tag: 'ERP INTEGRATION',
        desc: 'Direct synchronization pushing extracted invoice line-items, tax sums, and vendor accounts straight into QuickBooks, Xero, or ERPNext.',
        price: { usd: 169, bdt: 18500 },
        impactMetric: 'Eliminates 95% of Accounting Data Entry',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-idp-handwriting',
        code: 'ADD-D02',
        name: 'Handwritten Form & Signature Recognition Engine',
        tag: 'HANDWRITING',
        desc: 'Specialized vision prompts tuned for doctor prescriptions, physical delivery dockets, and handwritten paper receipts.',
        price: { usd: 179, bdt: 19500 },
        impactMetric: 'Digitize Paper Archives in Minutes',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-idp-email-hook',
        code: 'ADD-D03',
        name: 'Inbound Email & Cloud Storage Drop-Zone Webhook',
        tag: 'AUTO INGEST',
        desc: 'Suppliers email PDF attachments to your designated address (e.g. invoices@yourbrand.com); the pipeline triggers and parses automatically.',
        price: { usd: 119, bdt: 13000 },
        impactMetric: 'Zero Manual File Dragging or Downloading',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-idp-fraud-audit',
        code: 'ADD-D04',
        name: 'Discrepancy & Fraud Detection Anomaly Flagging',
        tag: 'RISK CONTROL',
        desc: 'Mathematical reconciliation checks line-item sums against totals, flags duplicate invoice numbers, and highlights changed bank account details.',
        price: { usd: 139, bdt: 15000 },
        impactMetric: 'Prevents False Payments & Overbilling Scams',
        deliveryTime: '+2 days',
      },
    ],
  },
  {
    id: 'ai-workflows',
    code: 'SVC-09',
    category: 'AI & Autonomous Systems',
    title: 'Autonomous Agentic Workflows & CRM Orchestration',
    tag: 'AGENTS',
    shortDesc:
      'Self-hosted agentic automation linking web forms, WhatsApp, CRMs, and email. Automates lead research and client proposals.',
    fullDesc:
      'Replace brittle Zapier connections with high-performance, self-hosted n8n or custom agentic architectures. Whenever a lead arrives, autonomous agents research the prospect’s domain, detect their business model, draft hyper-personalized proposals, and notify your sales team with 1-click approve buttons.',
    startingPrice: { usd: 549, bdt: 59990 },
    timeline: '7–10 days',
    stack: ['n8n (Docker)', 'Python', 'LangGraph', 'Telegram Bot API', 'PostgreSQL'],
    deliverables: [
      'Self-hosted unmetered automation infrastructure on your own VPS',
      'Deterministic error-handling with automated retry queues',
      'Secure credential vault with encrypted API secret storage',
      'Telegram & Slack interactive operational command dashboards',
    ],
    addons: [
      {
        id: 'addon-agnt-vps',
        code: 'ADD-AG01',
        name: 'Self-Hosted Docker n8n Infrastructure Setup',
        tag: 'UNMETERED OPS',
        desc: 'Hardened self-hosted n8n instance with SSL, automated database backups, and zero monthly task-limit subscription fees.',
        price: { usd: 129, bdt: 14000 },
        impactMetric: 'Saves $200+/mo in Third-Party SaaS Fees',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-agnt-enrich',
        code: 'ADD-AG02',
        name: 'Lead Domain Auto-Scraper & Value-Prop Drafter',
        tag: 'PROSPECTING',
        desc: 'Scrapes the incoming prospect’s website, identifies their tech stack and pain points, and drafts a custom-tailored sales pitch.',
        price: { usd: 139, bdt: 15000 },
        impactMetric: 'Send 1-to-1 Researched Pitches in 3 Minutes',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-agnt-telegram-bot',
        code: 'ADD-AG03',
        name: 'Interactive Telegram Sales Command Bot',
        tag: 'MOBILE CONTROL',
        desc: 'Run commands like /leads, /stats, or approve proposals directly from your Telegram mobile chat without logging into clunky CRMs.',
        price: { usd: 119, bdt: 13000 },
        impactMetric: 'Manage Entire Pipeline From Your Pocket',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-agnt-whatsapp-bot',
        code: 'ADD-AG04',
        name: 'Two-Way WhatsApp Cloud Bot with Human Takeover',
        tag: 'CHAT OPS',
        desc: 'Qualifies customers on WhatsApp, answers pricing questions, and alerts human managers the moment a live customer requests human help.',
        price: { usd: 149, bdt: 16000 },
        impactMetric: 'Sub-30s WhatsApp Customer Response Rate',
        deliveryTime: '+2 days',
      },
    ],
  },
  {
    id: 'backend-cloud',
    code: 'SVC-10',
    category: 'Backend & Cloud',
    title: 'Full-Stack SaaS & Scalable Backend Architectures',
    tag: 'SYSTEMS',
    shortDesc:
      'Production backends, PostgreSQL/Supabase database architecture, custom REST & GraphQL APIs, and connection pooling.',
    fullDesc:
      'Backend infrastructure engineered for massive concurrency and fault tolerance. We design relational schemas, enforce database constraints, implement Redis semantic caching, and configure connection pooling (PgBouncer) so your application never buckles during viral traffic spikes.',
    startingPrice: { usd: 799, bdt: 89990 },
    timeline: '10–18 days',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Redis', 'Docker'],
    deliverables: [
      'Normalized relational PostgreSQL schema with optimal indexes',
      'Type-safe REST or GraphQL API endpoints validated with Zod',
      'PgBouncer connection pooling configured for high concurrency',
      'Docker Compose deployment recipes for 1-click cloud launching',
    ],
    addons: [
      {
        id: 'addon-back-rls',
        code: 'ADD-B01',
        name: 'PostgreSQL Row-Level Security (RLS) Multi-Tenant Setup',
        tag: 'DATA ISOLATION',
        desc: 'Enforces mathematically verified tenant separation at the database engine level, preventing any cross-tenant data leaks.',
        price: { usd: 149, bdt: 16000 },
        impactMetric: 'Enterprise Multi-Tenant Security Clearance',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-back-redis',
        code: 'ADD-B02',
        name: 'Redis High-Speed Caching & Rate Limiting Engine',
        tag: 'BURST DEFENSE',
        desc: 'Sub-5ms query response caching, sliding-window rate limiters, and DDoS protection for sensitive authentication endpoints.',
        price: { usd: 89, bdt: 9500 },
        impactMetric: '-80% Database Load During Traffic Spikes',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-back-cdn-pipeline',
        code: 'ADD-B03',
        name: 'Cloudflare R2 / S3 Automated Media Pipeline',
        tag: 'MEDIA SPEED',
        desc: 'Direct-to-S3 signed URL uploads, automatic WebP background compression, and global edge delivery with zero egress fees.',
        price: { usd: 99, bdt: 11000 },
        impactMetric: 'Save 90% on Cloud Storage & Bandwidth Bills',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-back-api-gateway',
        code: 'ADD-B04',
        name: 'Developer API Gateway & Webhook Subscriptions',
        tag: 'PLATFORM API',
        desc: 'Allows third-party partners to generate API keys, access documented endpoints, and receive cryptographic webhook notifications.',
        price: { usd: 139, bdt: 15000 },
        impactMetric: 'Turn Your SaaS Into an Extensible Platform',
        deliveryTime: '+2 days',
      },
    ],
  },
  {
    id: 'security-rescue',
    code: 'SVC-11',
    category: 'Security & Audits',
    title: 'Enterprise Security Hardening & Zero-Downtime Migration',
    tag: 'RESCUE',
    shortDesc:
      'Local penetration audits, secret leak remediation, and rescue migration from bloated, insecure WordPress/PHP to modern Next.js.',
    fullDesc:
      'Burned by unreliable dev agencies or inheriting vulnerable legacy code? We perform adversarial local static application security testing (SAST), purge exposed API secrets, patch SQL injection/XSS flaws, and migrate your database to modern, lightning-fast Next.js architecture with zero SEO loss.',
    startingPrice: { usd: 399, bdt: 44990 },
    timeline: '4–10 days',
    stack: ['Next.js', 'PostgreSQL', 'Docker', 'Cloudflare WAF', 'Strix CLI'],
    deliverables: [
      'Comprehensive penetration & vulnerability audit report',
      'Remediation of all high-severity P0/P1 security exposures',
      'Zero-downtime database extraction and migration scripts',
      '100% URL redirection mapping to preserve Google SEO rankings',
    ],
    addons: [
      {
        id: 'addon-sec-sast-audit',
        code: 'ADD-S01',
        name: 'SAST Code Audit & Penetration Vulnerability Report',
        tag: 'RED TEAM',
        desc: 'Adversarial code analysis inspecting AST, dependencies, authentication headers, and RLS policies with ready-to-merge fix PRs.',
        price: { usd: 199, bdt: 22000 },
        impactMetric: 'Audit-Ready Report for Investors & Compliance',
        deliveryTime: '+2 days',
      },
      {
        id: 'addon-sec-migration',
        code: 'ADD-S02',
        name: 'Legacy WordPress/PHP to Next.js Data Migration',
        tag: 'CLEAN REBUILD',
        desc: 'Extracts legacy MySQL tables, posts, media files, and user accounts, migrating them into clean Next.js + PostgreSQL with zero downtime.',
        price: { usd: 299, bdt: 33000 },
        impactMetric: '10x Speed Jump & 100% SEO Rank Preservation',
        deliveryTime: '+3 days',
      },
      {
        id: 'addon-sec-waf',
        code: 'ADD-S03',
        name: 'Cloudflare Enterprise WAF, DDoS & Bot Shield',
        tag: 'EDGE DEFENSE',
        desc: 'Advanced edge proxy hardening: custom firewall rules, bot challenge thresholds, SSL/TLS 1.3 strict mode, and country rate limiting.',
        price: { usd: 119, bdt: 13000 },
        impactMetric: 'Blocks 99.9% of Malicious Scrapers & Attacks',
        deliveryTime: '+1 day',
      },
      {
        id: 'addon-sec-backups',
        code: 'ADD-S04',
        name: 'Automated Daily Database Backups & Recovery Script',
        tag: 'DISASTER PROOF',
        desc: 'Encrypted daily cold backups replicated to geo-redundant off-site cloud storage with tested 1-command restoration script.',
        price: { usd: 79, bdt: 8500 },
        impactMetric: 'Guaranteed 15-Minute Recovery Time Objective (RTO)',
        deliveryTime: '+1 day',
      },
    ],
  },
];
