import { getLandingPage, LANDING_PAGES, landingPageToMarkdown } from './landingPages.ts';
/**
 * Authoritative Markdown representations of Rymthos Dev for AI agents and crawlers.
 * Shared by Vite, the SSG build and Node --experimental-strip-types scripts.
 */

export const ESTIMATED_ORIGINAL_HTML_TOKENS = 267425;

export const LINK_HEADER_VALUE =
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json", ' +
  '</.well-known/api-catalog>; rel="service-desc"; type="application/linkset+json", ' +
  '</llms.txt>; rel="service-doc"; type="text/plain", ' +
  '</index.md>; rel="describedby"; type="text/markdown"';

export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

export const HOME_MARKDOWN = `---
title: Rymthos Dev — Websites, Apps & Practical AI Workflows
description: Rymthos Dev builds focused websites, apps, online stores, and practical AI workflows with clear scope, milestone billing, and full code ownership.
image: https://rymthos.dev/og-image.jpg
url: https://rymthos.dev/
---

# Rymthos Dev — We Build Software That Delivers

An independent digital product and AI automation studio founded by **Md. Billal Hossain**. The studio plans, designs, and builds custom websites, AI assistants and workflow automations, e-commerce storefronts, and cross-platform mobile apps. Each project has a written scope, a reviewable staging link, and a documented handover.

Modern development tools and AI-assisted workflows keep delivery efficient. Clients work with the studio throughout the project, without agency hand-offs or surprise hourly billing. Specialist collaborators can join when the agreed scope calls for them.

---

## Why Clients Choose the Studio

- **Direct Studio Communication**: One accountable team manages communication from the first scope discussion through launch handover.
- **50/50 Milestone Protection**: 50% starts your build sprint; the remaining 50% is paid only after you review and approve the working product on a live staging link.
- **Practical AI Integration**: Ready-to-use AI chatbots, knowledge assistants, voice receptionists, lead qualification pipelines, and content/catalog automation powered by OpenAI, Claude, ElevenLabs, Vapi, and n8n.
- **Global & Local Payment Rails**: Support for Stripe, PayPal, Apple Pay, and Google Pay alongside Bangladeshi payment gateways (bKash, Nagad, Rocket, SSLCommerz).
- **100% Code & Asset Ownership**: Full Git repository, deployment configuration, and provider credentials handed over to your accounts upon completion.

---

## Core Services & Starting Packages

### 1. Custom Websites & Brand Hubs (SVC-01)
- **Starting Price**: $180 USD / ৳20,000 BDT
- **Timeline**: 5–10 days
- **Technology Stack**: React 19, Next.js, TypeScript, Tailwind CSS
- **Deliverables**: Custom responsive design, conversion-focused layout, lead capture forms, on-page SEO metadata, and full source code handover.

### 2. AI Chatbots, Knowledge Assistants & Support Agents (SVC-02)
- **Starting Price**: $200 USD / ৳23,000 BDT
- **Timeline**: 4–7 days
- **Technology Stack**: OpenAI, Claude, Supabase Vector, WhatsApp / Website Widget
- **Deliverables**: Custom AI assistant trained on your FAQs, documents, and pricing; 24/7 instant visitor Q&A; lead capture and seamless human handoff to WhatsApp or email.

### 3. AI Workflow, Lead & Content Automation (SVC-03)
- **Starting Price**: $250 USD / ৳28,000 BDT
- **Timeline**: 5–10 days
- **Technology Stack**: n8n, Make, OpenAI / Claude APIs, Google Sheets, Notion, Telegram, CRM Webhooks
- **Deliverables**: Automated inbound lead qualification, instant Telegram/WhatsApp summaries, AI product copy/catalog generation, and document/invoice extraction into structured sheets or databases.

### 4. AI Voice Receptionist & Booking Assistant (SVC-04)
- **Starting Price**: $350 USD / ৳40,000 BDT
- **Timeline**: 7–10 days
- **Technology Stack**: Vapi, ElevenLabs, Twilio, Cal.com / Google Calendar
- **Deliverables**: 24/7 inbound voice assistant that answers common questions, qualifies callers, checks real-time calendar slots, books appointments, and sends instant call summaries.

### 5. E-Commerce Storefronts & Booking Platforms (SVC-05)
- **Starting Price**: $450 USD / ৳50,000 BDT
- **Timeline**: 10–14 days
- **Technology Stack**: Next.js, PostgreSQL / Supabase, Stripe, bKash, Nagad, Tailwind CSS
- **Deliverables**: Custom storefront, product catalog & inventory dashboard, checkout with global or local payment rails, courier dispatch workflow, and discount codes.

### 6. Cross-Platform Mobile Apps & Web App MVPs (SVC-06)
- **Starting Price**: $350 USD / ৳40,000 BDT
- **Timeline**: 10–21 days
- **Technology Stack**: Flutter, React / Next.js, Supabase, PostgreSQL, SQLite
- **Deliverables**: Scoped MVP built around your core user workflow, authentication, database integration, offline-ready mobile screens, and store submission guidance.

---

## Selected Live Products

- **100ToolCrate** (\`https://100toolcrate.com\`): A live web platform featuring 100+ browser-based utilities for creators and developers — instant execution, zero tracking scripts, and clean responsive UX.
- **Salah Companion** (\`https://github.com/enoch77-max/Salah_Companion\`): Open-source Flutter mobile application with offline prayer calculations, Qibla compass, Quran reader, and dhikr counter, published on Google Play.

---

## Founder & Contact Channels

- **Founder**: Md. Billal Hossain
- **Email**: \`contact@rymthos.dev\`
- **Primary WhatsApp (Bangladesh)**: \`+880 1400 788 738\`
- **Direct Phone / WhatsApp (Saudi Arabia)**: \`+966 57 187 6846\`
- **Website**: \`https://rymthos.dev\`

\`\`\`json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Rymthos Dev",
  "url": "https://rymthos.dev",
  "founder": {
    "@type": "Person",
    "name": "Md. Billal Hossain"
  },
  "description": "Custom websites, AI assistants & workflow automation, e-commerce stores, and mobile apps.",
  "email": "contact@rymthos.dev",
  "telephone": "+966571876846",
  "areaServed": "Worldwide",
  "priceRange": "$180 - $1600"
}
\`\`\`
`;

export const SERVICES_MARKDOWN = `---
title: Complete Services Catalog — Rymthos Dev
description: Compare starting prices, delivery windows, inclusions, and optional upgrades for websites, apps, online stores, and AI workflow pilots.
url: https://rymthos.dev/services
---

# Rymthos Dev — Complete Engineering Services Catalog

Browse product packages, AI services, deliverables, timelines, and optional add-ons. Every project starts with a written scope and fixed quote, with 50/50 milestone billing.

---

## 1. Websites, Brand Hubs & Landing Pages

### High-Converting Websites & Brand Hubs (Code: SVC-01)
- **Starting Price**: $180 USD / ৳20,000 BDT (Landing Page) · $350 USD / ৳40,000 BDT (Multi-Page Business Site)
- **Timeline**: 5–14 days
- **Tech Stack**: React 19, Next.js, TypeScript, Tailwind CSS
- **Summary**: Custom-designed websites built for speed, clarity, and visitor conversion. Ideal for startups, personal brands, agencies, clinics, restaurants, and growing companies.
- **Core Deliverables**:
  - Custom mobile-first UI design with smooth micro-interactions
  - Clear lead capture forms, WhatsApp/booking triggers, and analytics setup
  - Semantic HTML, OpenGraph social cards, and JSON-LD SEO schema
  - Full Git repository ownership and deployment setup
- **Popular Add-Ons**:
  - Easy CMS / Blog Editor Setup (+$130 USD / +৳14,000 BDT)
  - Multi-Language Localization (+$100 USD / +৳11,000 BDT)
  - Instant Telegram & WhatsApp Lead Alert Bot (+$70 USD / +৳7,500 BDT)

---

## 2. Practical AI Services & Workflow Automation

### AI Website Chatbot & Knowledge Assistant (Code: SVC-02)
- **Starting Price**: $200 USD / ৳23,000 BDT
- **Timeline**: 4–7 days
- **Tech Stack**: OpenAI / Claude API, Vector Knowledge Base, Web Widget / WhatsApp Cloud API
- **Summary**: A branded AI assistant trained on your business pages, PDFs, pricing, and FAQs. Answers visitor questions 24/7, qualifies leads, and routes warm prospects straight to your WhatsApp, calendar, or inbox.
- **Core Deliverables**:
  - Custom chat widget matched to your brand aesthetic
  - Knowledge ingestion from your approved website pages, docs, and FAQs
  - Strict guardrails so the assistant sticks to your facts and hands off when unsure
  - Lead capture + instant WhatsApp/email notification

### AI Workflow, Lead & Operations Autopilot (Code: SVC-03)
- **Starting Price**: $250 USD / ৳28,000 BDT
- **Timeline**: 5–10 days
- **Tech Stack**: n8n, Make, OpenAI / Claude, Google Sheets, Notion, Airtable, Telegram
- **Summary**: Eliminate repetitive copy-pasting and slow lead follow-ups. We connect your forms, inbox, spreadsheets, and chat tools with AI steps that classify inquiries, draft replies, extract data from PDFs/invoices, and update your tracker automatically.
- **Core Deliverables**:
  - End-to-end automated pipeline connecting 2–4 of your daily tools
  - AI classification, summarization, or draft generation with human approval buttons
  - Error alerts and clean handover documentation

### AI Voice Receptionist & Booking Agent (Code: SVC-04)
- **Starting Price**: $350 USD / ৳40,000 BDT
- **Timeline**: 7–10 days
- **Tech Stack**: Vapi, ElevenLabs, Twilio, Cal.com, Google Calendar
- **Summary**: A natural-sounding voice assistant for your phone line or website that answers common questions, checks your real-time calendar availability, books appointments, and sends a tidy summary to your phone.
- **Core Deliverables**:
  - Custom voice persona and call script tailored to your business
  - Real-time calendar availability check & booking confirmation
  - Call transcript and lead summary sent to Telegram, WhatsApp, or email

---

## 3. E-Commerce, POS & Booking Systems

### E-Commerce Storefronts & Order Engines (Code: SVC-05)
- **Starting Price**: $450 USD / ৳50,000 BDT
- **Timeline**: 10–14 days
- **Tech Stack**: Next.js, PostgreSQL / Supabase, Stripe, PayPal, bKash, Nagad
- **Summary**: Clean, fast online stores that take real payments and make order management effortless — with zero monthly platform commission cuts.
- **Core Deliverables**:
  - Product catalog, variant selector, cart, and mobile-optimized checkout
  - Stripe/PayPal or bKash/Nagad/COD payment integration
  - Admin dashboard for orders, stock, discounts, and courier dispatch
  - Optional AI product description & SEO copywriter add-on

---

## 4. Mobile & Web App MVPs

### Focused Web Apps & Cross-Platform Mobile MVPs (Code: SVC-06)
- **Starting Price**: $350 USD / ৳40,000 BDT (Android / Web MVP) · $800 USD / ৳90,000 BDT (Dual iOS + Android)
- **Timeline**: 10–21 days
- **Tech Stack**: Flutter, React, Next.js, Supabase, PostgreSQL, SQLite
- **Summary**: Turn your product concept into a clean, working MVP you can put in front of real users and investors without spending six months in development.
- **Core Deliverables**:
  - Scoped core user journey, authentication, and cloud database
  - Offline-capable mobile screens (Flutter) or responsive web dashboard
  - Live staging preview link for milestone review and full source handover

---

## How to Start

- **Email**: \`contact@rymthos.dev\`
- **WhatsApp**: \`+880 1400 788 738\` or \`+966 57 187 6846\`
- **Website**: \`https://rymthos.dev/#contact\`
`;

const LANDING_RESOURCES = LANDING_PAGES.map(
  (page) => `- [${page.metaTitle}](https://rymthos.dev${page.path}) — ${page.description} [Markdown](https://rymthos.dev${page.path}.md)`
).join('\n');

const LANDING_FULL_MARKDOWN = LANDING_PAGES.map((page) => `\n\n---\n\n${landingPageToMarkdown(page)}`).join('');

export const LLMS_TXT = `# Rymthos Dev
> Web development, Flutter mobile app and AI automation studio. Custom websites from $180, e-commerce from $450, mobile/web app MVPs from $350, AI chatbots and workflow automation from $200. Based in Bangladesh, serving clients worldwide; English, Bengali and Arabic.

Direct studio communication, transparent fixed-scope pricing, 50/50 milestone protection, and full source-code ownership.

## Documentation & Machine-Readable Resources

- [Home Page Overview](https://rymthos.dev/index.md): Studio positioning, services, pricing tiers, and contact channels.
- [Services Catalog](https://rymthos.dev/services.md): Full breakdown of web, AI automation, e-commerce, and app MVP packages in USD and BDT.
- [Full Context Document](https://rymthos.dev/llms-full.txt): Consolidated text documentation for AI agents.
- [Content Index](https://rymthos.dev/.well-known/content-index.json): Machine-readable index of service, guide and case-study pages.
- [RSS Feed](https://rymthos.dev/feed.xml): New service guides and case studies.
- [Press & Citation Kit](https://rymthos.dev/press-kit.md): Verified studio facts and public project references.

## Core Capabilities

- **Custom Websites & Landing Pages**: High-converting marketing sites, portfolios, restaurant/booking sites, and corporate hubs ($180–$350 USD).
- **AI Chatbots & Knowledge Assistants**: Website and WhatsApp AI assistants trained on business docs and FAQs ($200+ USD).
- **AI Workflows & Content Automation**: Automated lead triage, CRM/Sheets sync, PDF/invoice extraction, and AI catalog copywriting ($250+ USD).
- **AI Voice & Booking Receptionists**: 24/7 inbound voice assistants with live calendar booking ($350+ USD).
- **E-Commerce & POS**: Storefronts with Stripe/PayPal and bKash/Nagad checkout ($450+ USD).
- **Mobile & Web App MVPs**: Flutter mobile apps and React/Supabase web apps ($350–$800+ USD).

## Service Pages, Cost Guides & Case Studies

${LANDING_RESOURCES}

## Contact Information

- **Founder**: Md. Billal Hossain
- **Email**: contact@rymthos.dev
- **WhatsApp**: +880 1400 788 738 / +966 57 187 6846
- **Website**: https://rymthos.dev
`;

export const LLMS_FULL_TXT = `# Rymthos Dev — Complete LLM Context Document
=============================================

Website: https://rymthos.dev
Founder: Md. Billal Hossain
Primary Contact: contact@rymthos.dev | WhatsApp: +880 1400 788 738 / +966 57 187 6846

---

${HOME_MARKDOWN}

---

${SERVICES_MARKDOWN}
${LANDING_FULL_MARKDOWN}
`;

export function getMarkdownRepresentation(path: string): {
  markdown: string;
  tokens: number;
} {
  const cleanPath = path.toLowerCase().split('?')[0].replace(/\/$/, '') || '/';

  const landing = getLandingPage(cleanPath.endsWith('.md') ? cleanPath.slice(0, -3) : cleanPath);
  if (landing) {
    const md = landingPageToMarkdown(landing);
    return { markdown: md, tokens: estimateTokens(md) };
  }

  if (cleanPath === '/services' || cleanPath === '/services.md') {
    const md = SERVICES_MARKDOWN.trim();
    return { markdown: md, tokens: estimateTokens(md) };
  }

  if (cleanPath === '/llms.txt') {
    const md = LLMS_TXT.trim();
    return { markdown: md, tokens: estimateTokens(md) };
  }

  if (cleanPath === '/llms-full.txt') {
    const md = LLMS_FULL_TXT.trim();
    return { markdown: md, tokens: estimateTokens(md) };
  }

  const md = HOME_MARKDOWN.trim();
  return { markdown: md, tokens: estimateTokens(md) };
}
