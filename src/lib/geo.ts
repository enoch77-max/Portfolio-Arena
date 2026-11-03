/**
 * Fast, privacy-friendly geo and locale detection for Bangladesh visitors.
 * Synchronous client-side heuristics (Timezone & Language) execute with 0ms latency.
 */

export function detectIsBangladesh(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const saved = localStorage.getItem('rymthos_currency');
    if (saved === 'BDT') return true;
    if (saved === 'USD') return false;
  } catch {
    // Ignore localStorage errors
  }

  // 1. Timezone detection (100% reliable for devices in Bangladesh: Asia/Dhaka)
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === 'Asia/Dhaka') return true;
  } catch {
    // Ignore timezone errors
  }

  // 2. Language detection
  try {
    const languages = navigator.languages || [navigator.language];
    for (const l of languages) {
      if (!l) continue;
      const lower = l.toLowerCase();
      if (lower === 'bn' || lower.startsWith('bn-') || lower.includes('bd')) {
        return true;
      }
    }
  } catch {
    // Ignore language errors
  }

  return false;
}

/**
 * Async non-blocking country lookup fallback for edge cases.
 * Only calls when currency has not been explicitly chosen by user.
 */
export async function checkRemoteIsBangladesh(): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  try {
    const controller = new AbortController();
    // Short timeout: this is a nice-to-have currency guess, never worth stalling
    // the UI. In sandboxed/offline previews the request fails fast and we keep USD.
    const timeout = setTimeout(() => controller.abort(), 1200);
    const res = await fetch('https://api.country.is', {
      signal: controller.signal,
      // Third-party geo guess: never attach cookies or credentials.
      credentials: 'omit',
    });
    clearTimeout(timeout);
    if (!res.ok) return false;
    const data = await res.json();
    return data?.country === 'BD';
  } catch {
    return false;
  }
}
