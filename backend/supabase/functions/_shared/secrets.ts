// Server-side Edge Function secrets
// All secrets must be injected via Supabase Edge Secrets (supabase secrets set KEY=VALUE).
// NEVER commit real keys or hardcode fallback credentials here!

export const SECRETS = {
  OPENROUTER_API_KEY: Deno.env.get("OPENROUTER_API_KEY") || "",
  OPENROUTER_MODEL:
    Deno.env.get("OPENROUTER_MODEL") ||
    "deepseek/deepseek-v4-flash-0731",
  TELEGRAM_BOT_TOKEN: Deno.env.get("TELEGRAM_BOT_TOKEN") || "",
  TELEGRAM_CHAT_ID: Deno.env.get("TELEGRAM_CHAT_ID") || "",
  GMAIL_APP_USER: Deno.env.get("GMAIL_APP_USER") || "",
  GMAIL_APP_PASSWORD: Deno.env.get("GMAIL_APP_PASSWORD") || "",
  TELEGRAM_WEBHOOK_SECRET: Deno.env.get("TELEGRAM_WEBHOOK_SECRET") || "",
  RESEND_API_KEY: Deno.env.get("RESEND_API_KEY") || "",
};
