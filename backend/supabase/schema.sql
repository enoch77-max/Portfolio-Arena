-- ============================================================
-- RYMTHOS DEV — SUPABASE PRODUCTION DATABASE SCHEMA
-- ============================================================
-- Execute in your Supabase Project -> SQL Editor
-- ============================================================

-- 1. Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Leads Table (Client Project Inquiries & Converted Audits)
CREATE TABLE IF NOT EXISTS public.leads (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  name           TEXT NOT NULL,
  email          TEXT NOT NULL,
  project_type   TEXT DEFAULT 'Website',
  budget         TEXT,
  message        TEXT NOT NULL,
  source         TEXT DEFAULT 'contact_form', -- 'contact_form' | 'audit_conversion' | 'calculator'
  status         TEXT DEFAULT 'new',          -- 'new' | 'reviewed' | 'contacted' | 'archived'
  ai_score       INT,                         -- Deal quality / seriousness (1-10)
  ai_urgency     TEXT,                        -- 'low' | 'medium' | 'high'
  ai_summary     TEXT,                        -- One crisp summary line for the founder
  ai_draft_reply TEXT,                        -- Personalized reply draft
  client_country TEXT,                        -- Geo-detected or self-selected
  metadata       JSONB DEFAULT '{}'::jsonb
);

-- 3. Audit Reports Table (Real-Time Website Debugger & Diagnostic Records)
CREATE TABLE IF NOT EXISTS public.audit_reports (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at           TIMESTAMPTZ DEFAULT NOW(),
  url                  TEXT NOT NULL,
  domain               TEXT NOT NULL,
  site_type            TEXT,                   -- 'ecommerce' | 'clinic/dental' | 'services' | 'restaurant' | 'saas' | 'portfolio'
  health_score         INT NOT NULL,            -- Overall score (0 - 100)
  critical_issues      JSONB DEFAULT '[]'::jsonb,
  warnings             JSONB DEFAULT '[]'::jsonb,
  passed_checks        JSONB DEFAULT '[]'::jsonb,
  business_impact      TEXT,                   -- Revenue/conversion leakage explanation (with Banglish clarity for BD)
  estimated_recovery   TEXT,                   -- Projected improvement (e.g. "+35% orders")
  tech_stack_detected  TEXT[],
  lead_id              UUID REFERENCES public.leads(id) ON DELETE SET NULL,
  ip_hash              TEXT,                   -- Anonymized IP hash for rate limiting
  visitor_token        TEXT,                   -- Anonymous client-side token for browser rate limiting
  technical_fingerprint TEXT                   -- Smart cache fingerprint (hash of title, server, and detected stack)
);

-- Indexes for lightning queries in Supabase Table Editor
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads (status);
CREATE INDEX IF NOT EXISTS idx_leads_email ON public.leads (email);
CREATE INDEX IF NOT EXISTS idx_audit_reports_created_at ON public.audit_reports (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_reports_domain ON public.audit_reports (domain);
CREATE INDEX IF NOT EXISTS idx_audit_reports_ip_hash ON public.audit_reports (ip_hash);
CREATE INDEX IF NOT EXISTS idx_audit_reports_visitor_token ON public.audit_reports (visitor_token);
CREATE INDEX IF NOT EXISTS idx_audit_reports_technical_fingerprint ON public.audit_reports (technical_fingerprint);

-- ============================================================
-- 4. ROW LEVEL SECURITY (RLS) LOCKDOWN
-- ============================================================
-- Deny-by-default on public reads to guarantee zero client data leaks.
-- Public anon users CANNOT select or read any leads or audits.
-- Service role key (used by Supabase Edge Functions) bypasses RLS safely.

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_reports ENABLE ROW LEVEL SECURITY;

-- Deny all public read/select access
CREATE POLICY "Deny public select on leads" 
  ON public.leads 
  FOR SELECT 
  TO anon 
  USING (false);

CREATE POLICY "Deny public select on audit_reports" 
  ON public.audit_reports 
  FOR SELECT 
  TO anon 
  USING (false);

-- Allow Edge Functions and authenticated founder to insert and read
CREATE POLICY "Allow service role full access on leads"
  ON public.leads
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow service role full access on audit_reports"
  ON public.audit_reports
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ============================================================
-- 5. App Beta Testers & Multi-Track Release Distribution
-- ============================================================

CREATE TABLE IF NOT EXISTS public.app_testers (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  email          TEXT UNIQUE NOT NULL,
  name           TEXT,
  status         TEXT DEFAULT 'active', -- 'active' | 'inactive' | 'unsubscribed'
  role           TEXT DEFAULT 'external_tester', -- 'founder' | 'internal_tester' | 'external_tester'
  last_invited_at TIMESTAMPTZ,
  notes          TEXT
);

CREATE TABLE IF NOT EXISTS public.app_release_tracks (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at         TIMESTAMPTZ DEFAULT NOW(),
  updated_at         TIMESTAMPTZ DEFAULT NOW(),
  app_name           TEXT NOT NULL DEFAULT 'Salah Companion',
  package_name       TEXT DEFAULT 'com.rymthos.salahcompanion',
  internal_test_link TEXT NOT NULL DEFAULT 'https://play.google.com/apps/internaltest/4701323272964099692',
  closed_test_link   TEXT DEFAULT 'https://play.google.com/apps/testing/com.rymthos.salahcompanion',
  playstore_link     TEXT DEFAULT 'https://play.google.com/store/apps/details?id=com.rymthos.salahcompanion',
  description        TEXT DEFAULT 'High-precision offline prayer calculations, timely adhan alarms, and battery efficiency.',
  is_active          BOOLEAN DEFAULT true,
  metadata           JSONB DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS public.tester_email_logs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  recipient_email TEXT NOT NULL,
  subject         TEXT NOT NULL,
  track_included  TEXT DEFAULT 'all_3_tracks',
  status          TEXT DEFAULT 'pending', -- 'sent' | 'failed'
  message_id      TEXT,
  error_details   TEXT,
  sent_by         TEXT DEFAULT 'telegram_bot'
);

ALTER TABLE public.app_testers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_release_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tester_email_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Deny public select on app_testers" ON public.app_testers FOR SELECT TO anon USING (false);
CREATE POLICY "Deny public select on app_release_tracks" ON public.app_release_tracks FOR SELECT TO anon USING (false);
CREATE POLICY "Deny public select on tester_email_logs" ON public.tester_email_logs FOR SELECT TO anon USING (false);

CREATE POLICY "Allow service role full access on app_testers" ON public.app_testers FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Allow service role full access on app_release_tracks" ON public.app_release_tracks FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Allow service role full access on tester_email_logs" ON public.tester_email_logs FOR ALL TO service_role USING (true) WITH CHECK (true);

