// FRONTEND CONFIG — public values only. Every secret lives server-side in
// Supabase Edge Functions (backend/supabase/functions), injected via Supabase Secrets.

// Web3Forms is public by design — their service expects the key in the form.
export const WEB3FORMS_KEY = '01a40913-71e3-4eec-aff1-d9c54abb9e68';

// Phone & WhatsApp configuration:
// - Bangladesh number (+880 1400 788 738): Active on WhatsApp only (direct cellular line currently offline).
// - Saudi Arabia number (+966 57 187 6846): Active for direct phone calls and active on WhatsApp.
export const WA_NUMBER = '8801400788738'; // Primary WhatsApp
export const EMAIL = 'contact@rymthos.dev';

/**
 * Backend endpoint pointing to the Supabase `lead-pipeline` Edge Function.
 * Configured at build time via VITE_LEAD_API. Template placeholders
 * (e.g. "your-project-ref.supabase.co") are treated as "not configured" so the
 * contact form never fires a doomed request at a non-existent host before
 * falling back to Web3Forms.
 */
const PLACEHOLDER = /your-project-ref|your_|example\.com/i;

function resolveEndpoint(value: string | undefined): string {
  const url = (value || '').trim();
  if (!url || PLACEHOLDER.test(url)) return '';
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? url : '';
  } catch {
    return '';
  }
}

export const API_ENDPOINT: string = resolveEndpoint(import.meta.env.VITE_LEAD_API);
