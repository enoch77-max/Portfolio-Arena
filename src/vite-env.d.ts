/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LEAD_API?: string;
  readonly VITE_AUDIT_API?: string;
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  /** Optional Hostinger partner links shown in the estimator / services page. */
  readonly VITE_HOSTINGER_WEB?: string;
  readonly VITE_HOSTINGER_VPS?: string;
  readonly VITE_GOOGLE_SITE_VERIFICATION?: string;
  readonly VITE_BING_SITE_VERIFICATION?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
