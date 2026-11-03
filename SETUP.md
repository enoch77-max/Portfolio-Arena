# Rymthos Dev — Production Deployment Guide (Supabase + Modern Edge)

Everything is pre-built, hardened, and ready to deploy. As someone building with AI, you don't need to write any code — just follow these simple account steps.

```
project/
├── src/                          ← Frontend (React 19 + Tailwind v4 + Vite singlefile)
│   ├── components/
│   │   ├── AuditBand.tsx         ← "Beast Machine" Live Diagnostics Terminal
│   │   ├── Contact.tsx           ← Lead Intake Form with honeypot & auto-fill
│   │   └── ...
│   └── lib/lead.ts               ← Frontend config (public endpoints only)
├── backend/
│   └── supabase/
│       ├── schema.sql            ← PostgreSQL database tables with strict RLS
│       └── functions/
│           ├── lead-pipeline/    ← AI lead scoring, Telegram push, HTML ack email
│           └── web-audit/        ← Real-time website scanner & DeepSeek audit
├── planning/                     ← Architecture & design specs
├── .env.example                  ← Secrets template (never committed to git)
└── SETUP.md                      ← This guide
```

---

## Security Architecture & Data Flow

- **Zero Frontend Secrets**: No API keys, passwords, or service role tokens are bundled into the website.
- **Strict Row Level Security (RLS)**: The `leads` and `audit_reports` tables deny all anonymous public reads and writes by default. Only the backend functions running with the server-side service role key can access records.
- **Fail-Safe Client Resilience**:
  - The Web Auditor runs intelligent heuristics right in the client if the backend is offline or warming up.
  - The Contact form attempts your backend pipeline first, then Web3Forms, and gracefully falls back to pre-composed WhatsApp. A lead is never lost.

---

## Step 1 — Create Your Free Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free account.
2. Click **New Project**, choose a project name (e.g. `rymthos-backend`), and set a secure database password.
3. Once the project finishes provisioning (takes ~1 minute), go to **Project Settings** → **API**.
4. Note down your:
   - **Project URL** (e.g., `https://abcdefghijklm.supabase.co`)
   - **service_role (secret) key** (keep this confidential!)

---

## Step 2 — Run Database Schema (1 Click)

1. In your Supabase dashboard, click **SQL Editor** on the left menu.
2. Click **New query**.
3. Open `backend/supabase/schema.sql` from this codebase, copy all the SQL text, paste it into the editor, and click **Run**.
4. You will see two tables created with strict Row Level Security enabled:
   - `leads`: stores client submissions, AI triage scores, and replies.
   - `audit_reports`: stores analyzed website diagnostic telemetry.

---

## Step 3 — Deploy Supabase Edge Functions

You can deploy the functions using the official Supabase CLI from your terminal:

```bash
# 1. Login to Supabase CLI
npx supabase login

# 2. Link to your project
npx supabase link --project-ref your-project-ref

# 3. Set your server-side secrets
npx supabase secrets set OPENROUTER_API_KEY=sk-or-v1_your_key_here
npx supabase secrets set OPENROUTER_MODEL=deepseek/deepseek-v4-flash
npx supabase secrets set TELEGRAM_BOT_TOKEN=your_bot_token
npx supabase secrets set TELEGRAM_CHAT_ID=your_chat_id
npx supabase secrets set GMAIL_APP_USER=rymthos.dev@gmail.com
npx supabase secrets set GMAIL_APP_PASSWORD=xxxx_xxxx_xxxx_xxxx

# 4. Deploy both Edge Functions
npx supabase functions deploy lead-pipeline --no-verify-jwt
npx supabase functions deploy web-audit --no-verify-jwt
```

Your endpoints will be live at:

- `https://<your-project-ref>.supabase.co/functions/v1/lead-pipeline`
- `https://<your-project-ref>.supabase.co/functions/v1/web-audit`

---

## Step 4 — Point the Frontend to Your Backend

When deploying your frontend (to Vercel, Netlify, Cloudflare Pages, or InsForge):

Set the following environment variables in your hosting dashboard:

```env
VITE_LEAD_API=https://<your-project-ref>.supabase.co/functions/v1/lead-pipeline
VITE_AUDIT_API=https://<your-project-ref>.supabase.co/functions/v1/web-audit
```

To build locally for production:

```bash
npm run build
```

This produces a single standalone file at `dist/index.html` (via `vite-plugin-singlefile`) which can be deployed anywhere or opened directly.

---

## Step 5 — Verify Live Operation

1. **Test the Live Auditor**:
   - Go to your site, scroll to the **Live System Diagnostics** section.
   - Enter a test website (e.g., `mystorebd.com`).
   - Watch the animated HUD inspect the domain and render the complete score, revenue impact analysis, Banglish insight, and 1-click CTA.
2. **Test the Contact Form**:
   - Fill out the inquiry form.
   - Check your Telegram for the instant instant alert with AI score and summary.
   - Check the `leads` table in Supabase to confirm the record was safely stored.

---

## Step 6 — Markdown Content Negotiation for AI Agents (Agent-Ready)

Rymthos Dev implements the official **Markdown for Agents** specification and **llmstxt.org** standards:

1. **How It Works**:
   - **Browsers**: Receive the rich, interactive 60fps singlefile HTML application.
   - **AI Agents & Crawlers**: When sending `Accept: text/markdown`, the server returns a clean, structured Markdown representation with YAML frontmatter, token metrics (`x-markdown-tokens`), and JSON-LD structured data.
   - **Cache Safety**: Edge responses include `Vary: Accept` ensuring CDN caches never cross-serve HTML and Markdown.

2. **Cloudflare Deployment (Zero-Config)**:
   - When deploying to **Cloudflare Pages**, the included `functions/_middleware.ts` runs at the Cloudflare Edge automatically on every request — no paid plan or dashboard configuration required!
   - **Optional (Cloudflare Pro/Business Zones)**: If your domain is proxied through a Cloudflare Pro/Business plan, you can also toggle "Markdown for Agents" directly under **AI Crawl Control** in your Cloudflare dashboard.

3. **Machine-Readable Endpoints**:
   - `https://rymthos.dev/llms.txt`: Standard LLM site index and capabilities directory.
   - `https://rymthos.dev/llms-full.txt`: Consolidated complete context document.
   - `https://rymthos.dev/index.md`: Pure Markdown representation of the home page.
   - `https://rymthos.dev/services.md`: Complete engineering services directory in Markdown.

4. **Validation**:
   - **Local / CLI Test**:
     ```bash
     curl -i -H "Accept: text/markdown" https://rymthos.dev/
     ```
   - **Agent Scanner Check**:
     ```bash
     curl -X POST https://isitagentready.com/api/scan \
       -H "Content-Type: application/json" \
       -d '{"url": "https://rymthos.dev"}'
     ```
     Confirm `checks.contentAccessibility.markdownNegotiation.status` is `"pass"`.

---

## Step 7 — Implement Link Response Headers for Agent Discovery (RFC 8288 & RFC 9727)

Rymthos Dev advertises its machine-readable endpoints via standard HTTP `Link` response headers per **RFC 8288** (Web Linking) and **RFC 9727 Section 3** (The api-catalog Link Relation):

1. **Header Format**:

   ```http
   Link: </.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json", </api/openapi.json>; rel="service-desc"; type="application/json", </llms.txt>; rel="service-doc"; type="text/plain", </index.md>; rel="describedby"; type="text/markdown"
   ```

2. **Registered Relation Types Covered**:
   - `api-catalog`: Points to `/.well-known/api-catalog` (RFC 9727 Linkset API directory).
   - `service-desc`: Points to `/api/openapi.json` (OpenAPI 3.1 technical API description).
   - `service-doc`: Points to `/llms.txt` (RFC 8631 documentation for AI agents).
   - `describedby`: Points to `/index.md` (Pure Markdown representation of the page).

3. **Cloudflare Deployment Options**:
   - **Zero-Config (Cloudflare Pages)**: Handled automatically by `functions/_middleware.ts` for all homepage and API responses.
   - **Alternative (Cloudflare Transform Rules)**: If proxying another server, you can add this header at the Cloudflare edge:
     - In Cloudflare Dashboard → **Rules** → **Transform Rules** → **Modify Response Header**.
     - Set condition: When incoming request matches `http.request.uri.path eq "/"`.
     - Action: Set static header `Link` with the value above.

4. **Validation**:
   - **Inspect Response Headers via CLI**:
     ```bash
     curl -I https://rymthos.dev/
     ```
     Verify that the `Link:` header includes `rel="api-catalog"`, `rel="service-desc"`, `rel="service-doc"`, and `rel="describedby"`.
   - **Agent Scanner Check**:
     ```bash
     curl -X POST https://isitagentready.com/api/scan \
       -H "Content-Type: application/json" \
       -d '{"url": "https://rymthos.dev"}'
     ```
     Confirm `checks.discoverability.linkHeaders.status` is `"pass"`.
