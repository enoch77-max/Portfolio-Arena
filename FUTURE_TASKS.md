# Rymthos Dev — Future Tasks & Unfinished Roadmap

This document tracks all upcoming milestones, architectural enhancements, and domain/infrastructure tasks for **Rymthos Dev**.

---

## Priority 1: Domain & Production Deployment (Upcoming this month)

- [x] **Domain Acquisition**:
  - `rymthos.dev` acquired and owned.
- [x] **Markdown for Agents & Content Negotiation**:
  - Implemented HTTP content negotiation for `Accept: text/markdown` across Cloudflare Edge (`functions/_middleware.ts`), Vite dev/preview server, and static endpoints.
  - Deployed `llms.txt`, `llms-full.txt`, `index.md`, and `services.md` adhering to Cloudflare Markdown for Agents & llmstxt.org standards.
- [x] **Link Response Headers for Agent Discovery (RFC 8288 & RFC 9727)**:
  - Added HTTP Link headers to homepage and API responses with registered relation types: `api-catalog`, `service-desc`, `service-doc`, and `describedby`.
  - Published `/.well-known/api-catalog` in RFC 9727 Linkset format and OpenAPI 3.1 descriptors.

- [ ] **Custom Domain Binding & SSL**:
  - Bind `rymthos.dev` and `www.rymthos.dev` to Cloudflare Pages (or hosting provider) with automatic SSL/TLS.
  - Set DNS CNAME/A records.
- [ ] **Branded Email Routing**:
  - Configure Cloudflare Email Routing or Google Workspace for `contact@rymthos.dev` / `billal@rymthos.dev`.
  - Add SPF, DKIM, and DMARC DNS records for 100% email deliverability.

---

## Priority 2: Telephony & Communication Upgrades

- [ ] **Activate Bangladesh Direct Cellular Calling Line**:
  - Currently, `+880 1400 788 738` is active on **WhatsApp only**; direct cellular calls route to the Saudi line `+966 57 187 6846`.
  - Once the Bangladesh SIM cellular calling package is activated, update `src/lib/lead.ts` to enable direct dial on both numbers.

---

## Priority 3: Telegram Bot Expansion (`@rymthosbot`)

- [ ] **Interactive Commands**:
  - Implement `/leads` to query the latest 5 inquiries directly from Telegram.
  - Implement `/audit <domain>` to trigger an instant on-demand audit from within Telegram chat.
  - Implement `/stats` for daily pipeline volume and conversion rates.

---

## Priority 4: Showcase Projects Strategic Roadmap

### 1. 100ToolCrate (`100toolcrate.com`)

- **Current State**: Live tooling platform with 100+ browser tools.
- **Next Steps**:
  - Add missing OpenGraph image card (`og:image`) for viral sharing on LinkedIn/Twitter.
  - Implement lightweight client-side favorites and recent tools history (localStorage).
  - Add a "Suggest a Tool" feature to capture developer leads.
  - Monetization & Pro tier: API access for batch file conversions and PDF tools.

### 2. Salah Companion (`github.com/enoch77-max/Salah_Companion`)

- **Current State**: Open-source Flutter app with zero trackers and zero ads.
- **Next Steps**:
  - Prepare Google Play Store & Apple App Store listings (screenshots, localized descriptions).
  - Add interactive widget preview or demo video recording in the portfolio showcase.
  - Position it as the benchmark case study for zero-knowledge privacy architecture and Flutter cross-platform mastery.

### 3. Commerce Engine (In Progress)

- **Current State**: Headless storefront with Stripe checkout and PostgreSQL inventory.
- **Next Steps**:
  - Deploy a live interactive staging demo so prospective e-commerce clients can experience the sub-second checkout flow live.
  - Connect with bKash/Nagad mock gateway for Bangladesh prospective clients.

### 4. Pulse Analytics (In Progress)

- **Current State**: Real-time BI dashboard with role-based access.
- **Next Steps**:
  - Deploy a sandbox demo dashboard with interactive charts, dark mode toggle, and dummy metrics.

---

## Priority 5: Proof Assets, Live Demos & Video Walkthrough Roadmap (Real-World Evidence)

Tracked items to capture and embed into portfolio case studies for maximum client trust and AI search validation:

### 1. Native Android (Kotlin & Jetpack Compose) Demonstration

- [ ] **Fluid 60fps & Offline Resilience Video**:
  - Screen record a representative Kotlin/Compose app demonstrating instant launch (<80ms), buttery Material 3 animations, and airplane-mode offline Room DB CRUD queries without crashes.
- [ ] **Google Play Closed Testing & Pre-Launch Proof**:
  - Export screenshot proof from Google Play Console verifying 14-day closed testing completion, 0 crash rate, and clean Android Vitals benchmarks.

### 2. Salah Companion (Flutter & Dart) Showcase

- [ ] **Zero-Network Astronomical Calculation Video**:
  - Screen record offline prayer time computation across international coordinates, fluid Qibla compass gyro movement, and live network traffic inspector verifying 0 outbound tracking requests.
- [ ] **Dual-Platform Store Assets**:
  - Produce high-resolution phone (6.7" & 5.5") and tablet screenshots formatted for App Store and Google Play distribution.

### 3. Cloud Restaurant POS & ESC/POS Thermal Printing Demonstration

- [ ] **Real Physical Hardware Video**:
  - Record a short, compelling video: waiter taps "Send Order" on an ordinary mobile phone browser -> thermal printer immediately feeds and cuts kitchen ticket over local WiFi in under 1 second.
- [ ] **5-Minute Client Setup Tutorial Video**:
  - Illustrated unboxing and browser pairing walkthrough for non-technical restaurant owners.

### 4. High-Performance Web & 100ToolCrate Benchmarks

- [ ] **Google PageSpeed 95+ Verified PDF Audits**:
  - Export and link official Lighthouse / PageSpeed reports verifying sub-1.2s First Contentful Paint and 100% SEO scores.
- [ ] **Instant Client-Side Tool Screen Capture**:
  - Capture fast-paced video showing heavy file formatting and hash calculations running purely in-browser with zero server round-trips.

### 5. Adversarial Security & Database Hardening Reports

- [ ] **Sanitized Strix Local Penetration Audit Report**:
  - Publish a sample public red-team security audit report showing 0 P0/P1 vulnerabilities, strict PostgreSQL RLS policies, and sanitized API boundaries.
- [ ] **High-Concurrency Telemetry Graphs**:
  - Benchmark charts demonstrating sub-5ms Redis query caching and PgBouncer pool stability under synthetic load.
