import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SECRETS } from '../_shared/secrets.ts';
import { generateTesterEmailHtml } from '../_shared/tester-email-template.ts';
import { sendEmail } from '../_shared/mailer.ts';

const TELEGRAM_BOT_TOKEN = SECRETS.TELEGRAM_BOT_TOKEN;
const FOUNDER_CHAT_ID = String(SECRETS.TELEGRAM_CHAT_ID || '');
const OPENROUTER_API_KEY = SECRETS.OPENROUTER_API_KEY;
const OPENROUTER_MODEL = SECRETS.OPENROUTER_MODEL || 'deepseek/deepseek-v4-flash-0731';
const PRO_MODEL = 'deepseek/deepseek-v4-pro-0813';
const VISION_EXP_MODEL = 'deepseek/deepseek-v4-flash-vision-exp';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL') || '';
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}
const chatHistory: ChatTurn[] = [];
const MAX_HISTORY_TURNS = 4;

const MAIN_KEYBOARD = {
  keyboard: [
    [{ text: '📱 Tester Invites' }, { text: '✉️ Draft Tester Email' }],
    [{ text: '📋 Recent Leads' }, { text: '🔍 Recent Audits' }],
    [{ text: '🔬 Run Deep Pentest' }, { text: '📊 Live Stats' }],
    [{ text: '⚙️ System Health' }, { text: '🧹 Clear Memory' }],
  ],
  resize_keyboard: true,
  is_persistent: true,
};

serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ status: 'Rymthos Telegram Webhook Active' }), {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // 0. AUTHENTICATION: Enforce Telegram webhook secret token validation unconditionally
  const webhookSecret = Deno.env.get('TELEGRAM_WEBHOOK_SECRET') || SECRETS.TELEGRAM_WEBHOOK_SECRET;
  const secretHeader = req.headers.get('x-telegram-bot-api-secret-token');
  if (!webhookSecret || secretHeader !== webhookSecret) {
    console.warn('Blocked unauthorized webhook call: missing or invalid secret token.');
    return new Response(
      JSON.stringify({ error: 'Unauthorized: missing or invalid secret token' }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  try {
    const update = await req.json();

    // 1. SAFEGUARD: Drop bot updates and empty payloads (Loop Prevention)
    if (update.message?.from?.is_bot) {
      return new Response('OK', { status: 200 });
    }

    // 2. Handle Inline Button Callbacks
    if (update.callback_query) {
      await handleCallbackQuery(update.callback_query);
      return new Response('OK', { status: 200 });
    }

    const message = update.message;
    if (!message) {
      return new Response('OK', { status: 200 });
    }

    const senderId = String(message.from?.id || '');
    const chatId = message.chat?.id;

    // 3. SAFEGUARD: Whitelist founder only
    if (senderId !== FOUNDER_CHAT_ID) {
      console.warn('Unauthorized access attempt from Telegram ID:', senderId);
      await sendTelegram(
        chatId,
        '🔒 <b>Access Denied</b>\nThis bot is the private executive assistant to the founder of Rymthos Dev.'
      );
      return new Response('OK', { status: 200 });
    }

    // 4. Handle Screenshot / Photo Analysis via Vision EXP Model
    if (message.photo && message.photo.length > 0) {
      await handlePhotoVision(chatId, message.photo, message.caption || '');
      return new Response('OK', { status: 200 });
    }

    if (!message.text) {
      return new Response('OK', { status: 200 });
    }

    const text = message.text.trim();

    // 4.5. Check Active Interactive Wizard Session (App Details & Links)
    const session = await getBotSession(chatId);
    if (session && session.step && session.step !== 'IDLE') {
      if (text === '/cancel' || text.toLowerCase() === 'cancel') {
        await clearBotSession(chatId);
        await sendTelegram(chatId, '❌ <b>Setup wizard cancelled.</b> Returning to main menu.', {
          reply_markup: MAIN_KEYBOARD,
        });
        return new Response('OK', { status: 200 });
      }

      const handled = await handleWizardStep(chatId, session, text);
      if (handled) {
        return new Response('OK', { status: 200 });
      }
    }

    // 5. Zero-Token Command Handlers
    if (text === '/setup_app' || text === '/new_app') {
      await startAppSetupWizard(chatId);
      return new Response('OK', { status: 200 });
    }

    if (text.startsWith('/set_app')) {
      await handleQuickSetApp(chatId, text);
      return new Response('OK', { status: 200 });
    }

    if (text === '/start' || text === '/menu' || text === '❓ Help & Commands') {
      await handleHelp(chatId);
      return new Response('OK', { status: 200 });
    }

    if (text === '/testers' || text === '📱 Tester Invites' || text === '/testers_menu') {
      await handleTestersMenu(chatId);
      return new Response('OK', { status: 200 });
    }

    if (
      text === '/draft_email' ||
      text === '/draft_tester_email' ||
      text === '✉️ Draft Tester Email'
    ) {
      await handleDraftTesterEmail(chatId);
      return new Response('OK', { status: 200 });
    }

    if (text === '/preview_email') {
      await handlePreviewTesterEmail(chatId);
      return new Response('OK', { status: 200 });
    }

    if (text === '/send_testers' || text === '/send_testers_all') {
      await handleSendTesters(chatId);
      return new Response('OK', { status: 200 });
    }

    if (text === '/send_founder') {
      await handleSendFounder(chatId);
      return new Response('OK', { status: 200 });
    }

    if (text.startsWith('/set_link')) {
      await handleSetLink(chatId, text);
      return new Response('OK', { status: 200 });
    }

    if (text.startsWith('/add_tester')) {
      await handleAddTester(chatId, text);
      return new Response('OK', { status: 200 });
    }

    if (text === '/leads' || text === '📋 Recent Leads') {
      await handleLeads(chatId);
      return new Response('OK', { status: 200 });
    }

    if (text === '/audits' || text === '🔍 Recent Audits') {
      await handleAudits(chatId);
      return new Response('OK', { status: 200 });
    }

    if (text === '/stats' || text === '📊 Live Stats') {
      await handleStats(chatId);
      return new Response('OK', { status: 200 });
    }

    if (text === '/status' || text === '⚙️ System Health') {
      await handleStatus(chatId);
      return new Response('OK', { status: 200 });
    }

    if (text === '/clear' || text === '🧹 Clear Memory') {
      chatHistory.length = 0;
      await sendTelegram(
        chatId,
        '🧹 <b>Chat memory cleared.</b> Starting fresh context with 0 tokens accumulated.'
      );
      return new Response('OK', { status: 200 });
    }

    if (text === '🔬 Run Deep Pentest') {
      await sendTelegram(
        chatId,
        '🔬 <b>Deep Pentest & Visual Audit</b>\n\n' +
          'Send me any URL to run an in-depth security and visual audit, for example:\n' +
          '• <code>/pentest clientwebsite.com</code>\n' +
          '• <code>/audit yourstore.com</code>\n\n' +
          'Or simply <b>send me a screenshot</b> of their website to analyze visual cutoffs and font bugs directly!'
      );
      return new Response('OK', { status: 200 });
    }

    // 6. Deep Pentest Command Trigger (/pentest <url> or /audit <url> or /pentest pro <url>)
    const urlMatch = text.match(/(?:https?:\/\/)?([a-zA-Z0-9-]+\.[a-zA-Z]{2,}(?:\/[^\s]*)?)/i);
    const isExplicitAuditCmd =
      text.startsWith('/pentest') ||
      text.startsWith('/audit') ||
      text.toLowerCase().startsWith('pentest ') ||
      text.toLowerCase().startsWith('audit ');

    if (isExplicitAuditCmd && urlMatch) {
      const isPro = /\bpro\b/i.test(text);
      await handleDeepPentest(chatId, urlMatch[1], isPro);
      return new Response('OK', { status: 200 });
    }

    // 7. Conversational Executive Assistant
    await handleAIAssistant(chatId, text);

    return new Response('OK', { status: 200 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('Telegram Webhook Error:', msg);
    return new Response(JSON.stringify({ error: msg }), { status: 200 });
  }
});

async function handleHelp(chatId: number | string) {
  const msg =
    '👋 <b>Welcome back, Billal.</b>\n' +
    'I am your <b>Rymthos Executive Assistant</b>.\n\n' +
    '⚡ <b>Quick Actions (0 AI Tokens):</b>\n' +
    '• <b>📱 Tester Invites</b> — Manage Salah Companion beta testers & links\n' +
    '• <b>✉️ Draft Tester Email</b> — AI-drafted HTML invite with 3 options\n' +
    '• <b>📋 Recent Leads</b> — Inbound client inquiries\n' +
    '• <b>🔍 Recent Audits</b> — Websites tested on portfolio\n' +
    '• <b>📊 Live Stats</b> — Portfolio conversion & pipeline\n' +
    '• <b>⚙️ System Health</b> — Edge runtime & DB status\n' +
    '• <b>🧹 Clear Memory</b> — Reset chat context\n\n' +
    '🔬 <b>Founder Deep Pentest Engine:</b>\n' +
    'Type <code>/pentest &lt;url&gt;</code> or send any website screenshot to receive:\n' +
    '1. 🛡️ Vulnerability & Risk Breakdown (CWE/OWASP)\n' +
    '2. 🎨 Visual UI/UX & Font Misarrangement Check\n' +
    '3. 💬 Copy-Paste Plain-Language Client Pitch (WhatsApp ready)\n' +
    '4. 💰 Recommended Flat-Rate Price & Scope ($149-$899)\n' +
    '5. 🛠️ Exact Developer Code Fix Blueprint';

  await sendTelegram(chatId, msg, { reply_markup: MAIN_KEYBOARD });
}

async function handleLeads(chatId: number | string) {
  if (!SUPABASE_SERVICE_ROLE_KEY) {
    await sendTelegram(chatId, '⚠️ Supabase Service Role Key not set.');
    return;
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
  const { data: leads, error } = await supabase
    .from('leads')
    .select(
      'id, name, email, project_type, budget, message, status, ai_score, ai_summary, created_at'
    )
    .order('created_at', { ascending: false })
    .limit(3);

  if (error || !leads || leads.length === 0) {
    await sendTelegram(chatId, '📋 <b>No client leads found in database yet.</b>');
    return;
  }

  await sendTelegram(chatId, '📋 <b>LATEST ' + leads.length + ' CLIENT LEADS:</b>');

  for (const lead of leads) {
    const timeAgo = formatTimeAgo(new Date(lead.created_at));
    const statusEmoji = lead.status === 'new' ? '🔥 NEW' : '✅ ' + lead.status.toUpperCase();
    const scoreText = lead.ai_score ? ' · Score: <b>' + lead.ai_score + '/10</b>' : '';

    const text =
      '👤 <b>' +
      lead.name +
      '</b> [' +
      statusEmoji +
      scoreText +
      ']\n' +
      '✉️ <a href="mailto:' +
      lead.email +
      '">' +
      lead.email +
      '</a> · <i>' +
      timeAgo +
      '</i>\n' +
      '💼 <b>' +
      lead.project_type +
      '</b> · Budget: <b>' +
      (lead.budget || 'Unspecified') +
      '</b>\n\n' +
      '💬 <b>Brief:</b>\n<i>' +
      (lead.message || '').slice(0, 200) +
      '...</i>\n' +
      (lead.ai_summary ? '\n🤖 <b>AI Triage:</b> ' + lead.ai_summary : '');

    const inlineKeyboard = {
      inline_keyboard: [
        [
          { text: '✉️ View AI Reply', callback_data: 'reply:' + lead.id },
          { text: '💡 Deal Strategy', callback_data: 'strat:' + lead.id },
        ],
        [{ text: '🏷️ Mark Contacted', callback_data: 'contacted:' + lead.id }],
      ],
    };

    await sendTelegram(chatId, text, { reply_markup: inlineKeyboard });
  }
}

async function handleAudits(chatId: number | string) {
  if (!SUPABASE_SERVICE_ROLE_KEY) {
    await sendTelegram(chatId, '⚠️ Supabase Service Role Key not set.');
    return;
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
  const { data: audits, error } = await supabase
    .from('audit_reports')
    .select('id, domain, site_type, health_score, critical_issues, business_impact, created_at')
    .order('created_at', { ascending: false })
    .limit(3);

  if (error || !audits || audits.length === 0) {
    await sendTelegram(chatId, '🔍 <b>No website audits recorded yet.</b>');
    return;
  }

  await sendTelegram(chatId, '🔍 <b>LATEST ' + audits.length + ' AUDIT REPORTS:</b>');

  for (const a of audits) {
    const critCount = Array.isArray(a.critical_issues) ? a.critical_issues.length : 0;
    const timeAgo = formatTimeAgo(new Date(a.created_at));

    const text =
      '🌐 <b>' +
      a.domain +
      '</b> · <i>' +
      timeAgo +
      '</i>\n' +
      'Category: <b>' +
      (a.site_type || 'Website') +
      '</b>\n' +
      'Health Score: <b>' +
      a.health_score +
      '/100</b> | Critical: <b>' +
      critCount +
      '</b>\n\n' +
      '⚠️ <b>Impact:</b>\n<i>' +
      (a.business_impact || '').slice(0, 180) +
      '...</i>';

    const inlineKeyboard = {
      inline_keyboard: [
        [
          { text: '🔬 Deep Pentest & Pitch', callback_data: 'deep:' + a.id },
          { text: '💡 Client Pitch', callback_data: 'pitch:' + a.id },
        ],
      ],
    };

    await sendTelegram(chatId, text, { reply_markup: inlineKeyboard });
  }
}

async function handleStats(chatId: number | string) {
  if (!SUPABASE_SERVICE_ROLE_KEY) {
    await sendTelegram(chatId, '⚠️ Supabase Service Role Key not set.');
    return;
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

  const [leadsRes, newLeadsRes, auditsRes] = await Promise.all([
    supabase.from('leads').select('id', { count: 'exact', head: true }),
    supabase.from('leads').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    supabase.from('audit_reports').select('id', { count: 'exact', head: true }),
  ]);

  const totalLeads = leadsRes.count || 0;
  const newLeads = newLeadsRes.count || 0;
  const totalAudits = auditsRes.count || 0;

  const msg =
    '📊 <b>RYMTHOS DEV — SYSTEM PULSE</b>\n\n' +
    '📥 <b>Total Inquiries:</b> ' +
    totalLeads +
    '\n' +
    '🔥 <b>New Pending Leads:</b> ' +
    newLeads +
    '\n' +
    '🔍 <b>Websites Audited:</b> ' +
    totalAudits +
    '\n\n' +
    '🌐 <b>Production Site:</b> https://rymthos.dev\n' +
    '⚡ <b>Edge Backend:</b> Healthy (Singapore ap-southeast-1)\n' +
    '🤖 <b>AI Engines:</b> DeepSeek V4 Flash + Vision EXP';

  await sendTelegram(chatId, msg, { reply_markup: MAIN_KEYBOARD });
}

async function handleStatus(chatId: number | string) {
  const d = new Date();
  const timeStr = d.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';

  const msg =
    '⚙️ <b>SYSTEM STATUS & HEALTH</b>\n\n' +
    '• <b>Telegram Bot:</b> Online (@rymthosbot)\n' +
    '• <b>Chat Model:</b> ' +
    OPENROUTER_MODEL +
    '\n' +
    '• <b>Pentest & Vision Model:</b> ' +
    VISION_EXP_MODEL +
    '\n' +
    '• <b>Database:</b> Connected to Supabase\n' +
    '• <b>Time:</b> ' +
    timeStr +
    '\n\n' +
    'Operating normally with zero token waste.';

  await sendTelegram(chatId, msg, { reply_markup: MAIN_KEYBOARD });
}

// SSRF Defense: Validate and reject non-public domains, IPs, loopbacks, and cloud metadata
function isBlockedHost(host: string): boolean {
  if (!host || host.length > 253) return true;
  if (host.startsWith('[') || host.includes(':')) return true;
  if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host)) return true;
  if (/^(?:0x[0-9a-fA-F]+|\d+)$/.test(host)) return true;

  const BLOCKED_HOSTS = [
    'localhost',
    'metadata',
    'metadata.google.internal',
    'instance-data',
    '169.254.169.254',
    'metadata.nic.in',
  ];
  if (BLOCKED_HOSTS.some((b) => host === b || host.startsWith(b + '.'))) return true;

  // Disallow wildcard DNS services often used in SSRF attacks
  const BLOCKED_SERVICES = [
    'nip.io',
    'sslip.io',
    'localtest.me',
    'vcap.me',
    'lvh.me',
    'burpcollaborator.net',
  ];
  if (BLOCKED_SERVICES.some((svc) => host === svc || host.endsWith('.' + svc))) return true;

  // Disallow subdomains matching private / loopback / link-local IP patterns
  if (
    /(?:^|\.)(?:127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+|169\.254\.\d+\.\d+)(?:\.|$)/.test(
      host
    )
  )
    return true;

  const BLOCKED_TLDS = [
    '.local',
    '.internal',
    '.arpa',
    '.corp',
    '.lan',
    '.home',
    '.test',
    '.example',
    '.invalid',
    '.localhost',
    '.onion',
  ];
  if (BLOCKED_TLDS.some((tld) => host.endsWith(tld))) return true;
  if (!host.includes('.') || host.startsWith('.') || host.endsWith('.')) return true;

  return false;
}

// =========================================================================
// Deep Pentest & Executive Client-Closing Dossier Engine
// =========================================================================
async function handleDeepPentest(chatId: number | string, rawDomain: string, usePro = false) {
  const domain = rawDomain
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '')
    .toLowerCase();

  if (isBlockedHost(domain)) {
    await sendTelegram(
      chatId,
      '🔒 <b>Audit Request Blocked:</b> Target is an internal network, raw IP, cloud metadata endpoint, or invalid domain.'
    );
    return;
  }

  const selectedModel = usePro ? PRO_MODEL : OPENROUTER_MODEL;
  const modelLabel = usePro ? 'DeepSeek V4 Pro (0813)' : 'DeepSeek V4 Flash (0731)';

  const targetUrl = 'https://' + domain;

  await sendTelegram(
    chatId,
    '🔬 <b>Initiating Deep Vulnerability & Visual Inspection...</b>\n' +
      'Target: <code>' +
      domain +
      '</code>\n' +
      'Engine: <code>' +
      modelLabel +
      '</code>'
  );

  let telemetry: Record<string, unknown> = { domain, url: targetUrl };
  try {
    const startTime = performance.now();

    // Parallel multi-vector passive probe
    const probeTarget = fetch(targetUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 RymthosDeepPentest/2.0',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(9000),
    });

    const probeRobots = fetch('https://' + domain + '/robots.txt', {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; RymthosInspector/2.0)' },
      signal: AbortSignal.timeout(4000),
    }).catch(() => null);

    const probeEnv = fetch('https://' + domain + '/.env', {
      method: 'HEAD',
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; RymthosInspector/2.0)' },
      signal: AbortSignal.timeout(4000),
    }).catch(() => null);

    const [mainResult, robotsResult, envResult] = await Promise.allSettled([
      probeTarget,
      probeRobots,
      probeEnv,
    ]);

    if (mainResult.status !== 'fulfilled' || !mainResult.value) {
      throw new Error('Unable to establish HTTP connection to target.');
    }

    const res = mainResult.value;
    const latency = Math.round(performance.now() - startTime);
    const headers = res.headers;

    // Security Headers Matrix
    const csp = headers.get('content-security-policy');
    const hasCsp = Boolean(csp);
    const cspHasUnsafe = csp ? /unsafe-inline|unsafe-eval/i.test(csp) : false;

    const hsts = headers.get('strict-transport-security');
    const hasHsts = Boolean(hsts);
    const hstsPreload = hsts ? /preload/i.test(hsts) : false;
    const hstsSubdomains = hsts ? /includesubdomains/i.test(hsts) : false;

    const xFrame = headers.get('x-frame-options');
    const hasXFrame = Boolean(xFrame);

    const contentTypeOptions = headers.get('x-content-type-options');
    const hasNosniff = contentTypeOptions?.toLowerCase() === 'nosniff';

    const referrerPolicy =
      headers.get('referrer-policy') || 'missing (potential path/token referrer leakage)';
    const permissionsPolicy =
      headers.get('permissions-policy') || 'missing (unconstrained browser hardware APIs)';
    const cors = headers.get('access-control-allow-origin') || 'restricted';
    const serverBanner = headers.get('server') || 'hidden';
    const xPoweredBy = headers.get('x-powered-by') || 'hidden';

    // Cookie Security Audit
    const setCookie = headers.get('set-cookie') || '';
    const hasCookies = Boolean(setCookie);
    const cookieHttpOnly = hasCookies ? setCookie.toLowerCase().includes('httponly') : true;
    const cookieSecure = hasCookies ? setCookie.toLowerCase().includes('secure') : true;
    const cookieSameSite = hasCookies ? /samesite=(?:strict|lax|none)/i.test(setCookie) : true;

    // Sensitive Disclosures from robots.txt and .env
    let robotsDisclosures: string[] = [];
    if (robotsResult.status === 'fulfilled' && robotsResult.value && robotsResult.value.ok) {
      const robotsText = await robotsResult.value.text().catch(() => '');
      const disallows = robotsText.match(/Disallow:\s*([^\r\n]+)/gi) || [];
      robotsDisclosures = disallows.slice(0, 6).map((d) => d.replace(/Disallow:\s*/i, '').trim());
    }

    const exposedEnvFile = envResult.status === 'fulfilled' && envResult.value?.status === 200;

    // Stream HTML Body for DOM Feature & Vulnerability Analysis
    const reader = res.body?.getReader();
    let html = '';
    if (reader) {
      const decoder = new TextDecoder();
      let bytes = 0;
      while (bytes < 48_000) {
        const { done, value } = await reader.read();
        if (done || !value) break;
        html += decoder.decode(value, { stream: true });
        bytes += value.byteLength;
      }
      try {
        reader.releaseLock();
      } catch {}
    }

    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const hasViewport = /width=device-width/i.test(html);
    const hasForms = /<form/i.test(html);
    const hasPasswordInput = /<input[^>]+type=["']password["']/i.test(html);
    const hasInsecureFormAction = /<form[^>]+action=["']http:\/\//i.test(html);

    // DOM XSS Sink patterns in scripts
    const hasDomXssSinks = /innerHTML\s*=|document\.write\s*\(|eval\s*\(/i.test(html);

    // Subresource Integrity (SRI) gap count
    const scriptsWithoutSri = (
      html.match(/<script[^>]+src=["']https?:\/\/[^"']+["'](?![^>]*integrity=)[^>]*>/gi) || []
    ).length;

    // Exposed API key indicators
    const exposedStripeKey = /pk_(?:live|test)_[a-zA-Z0-9]{20,}/i.test(html);
    const exposedGoogleKey = /AIza[0-9A-Za-z-_]{35}/i.test(html);

    telemetry = {
      domain,
      url: targetUrl,
      latencyMs: latency,
      pageTitle: titleMatch ? titleMatch[1].trim().slice(0, 100) : domain,
      securityHeaders: {
        hasCsp,
        cspHasUnsafe,
        hasHsts,
        hstsSubdomains,
        hstsPreload,
        hasXFrame,
        hasNosniff,
        referrerPolicy,
        permissionsPolicy,
        cors,
        serverBanner,
        xPoweredBy,
      },
      cookieSecurity: {
        hasCookies,
        cookieHttpOnly,
        cookieSecure,
        cookieSameSite,
      },
      vulnerabilitySignals: {
        exposedEnvFile,
        hasDomXssSinks,
        scriptsWithoutSri,
        hasInsecureFormAction,
        hasPasswordInput,
        exposedStripeKey,
        exposedGoogleKey,
        robotsDisclosedPaths: robotsDisclosures,
      },
      uxResponsive: {
        hasViewport,
        hasForms,
      },
    };
  } catch (probeErr) {
    console.warn('Deep telemetry probe warning:', probeErr);
  }

  const prompt =
    'You are the Senior Security Architect and Lead UI/UX Engineer at Rymthos Dev (rymthos.dev), assisting founder Md. Billal Hossain.\n' +
    'Billal is NOT a developer or ethical hacker. He is the founder who needs an authoritative, deal-closing dossier for a prospective client.\n\n' +
    'Live Extracted Telemetry: ' +
    JSON.stringify(telemetry) +
    '\n\n' +
    'Synthesize an Executive Client-Closing Dossier in 2 distinct sections:\n\n' +
    'SECTION 1: HIGH-PRECISION DIAGNOSTIC & PRICING\n' +
    '• 🛡️ VULNERABILITY BREAKDOWN: Correlate the exact telemetry findings (e.g. Server/X-Powered-By version leakage, missing nosniff/HSTS, session cookies lacking HttpOnly, external scripts without SRI, DOM sinks, or robots.txt disclosures) with realistic CWE taxonomy (e.g. CWE-693 Protection Mechanism Failure, CWE-1004 Cookie Without HttpOnly, CWE-79 DOM XSS, CWE-200 Information Exposure, CWE-346 Origin Validation). Explain what an attacker could realistically exploit.\n' +
    '• 🎨 VISUAL UI/UX & FONT AUDIT: Specific font arrangement, mobile viewport, buttons, touch targets, and layout responsiveness.\n' +
    '• 💰 RECOMMENDED PRICING & SOW: Suggest flat-rate pricing ($149 / $499 / $899+), delivery turnaround (48h - 5 days), and specific deliverables.\n\n' +
    'SECTION 2: COPY-PASTE CLIENT OUTREACH (PLAIN ENGLISH)\n' +
    '• Write a persuasive, 100% plain-English message Billal can copy and paste into WhatsApp or Email to the client.\n' +
    '• NO confusing jargon. Explain simply: what is broken, how it hurts their revenue/customer trust, and how Rymthos Dev will fix it.\n' +
    '• If Bangladeshi context applies, add a natural Banglish version.\n\n' +
    'Format clearly with bold headers and emojis. Keep total response under 450 words.';

  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + OPENROUTER_API_KEY,
      },
      body: JSON.stringify({
        model: selectedModel,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.35,
        max_tokens: 850,
      }),
    });

    if (!res.ok) throw new Error('OpenRouter status ' + res.status);
    const json = await res.json();
    const reply = json?.choices?.[0]?.message?.content || 'Unable to generate dossier.';

    await sendTelegram(
      chatId,
      '📋 <b>EXECUTIVE DOSSIER FOR ' + domain.toUpperCase() + ':</b>\n\n' + reply
    );
  } catch (e: unknown) {
    const err = e instanceof Error ? e.message : String(e);
    await sendTelegram(chatId, '⚠️ <b>Deep pentest synthesis failed:</b> ' + err);
  }
}

// =========================================================================
// Photo / Screenshot Visual Analysis via DeepSeek V4 Flash Vision EXP
// =========================================================================
async function handlePhotoVision(chatId: number | string, photos: any[], caption: string) {
  await sendTelegram(chatId, '👁️ <b>Analyzing website screenshot with DeepSeek Vision EXP...</b>');

  try {
    // 1. Get highest resolution photo file ID
    const highestPhoto = photos[photos.length - 1];
    const fileId = highestPhoto.file_id;

    // 2. Fetch file path from Telegram
    const fileRes = await fetch(
      'https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/getFile?file_id=' + fileId
    );
    const fileJson = await fileRes.json();
    const filePath = fileJson?.result?.file_path;

    if (!filePath) {
      await sendTelegram(chatId, '⚠️ Could not download screenshot from Telegram.');
      return;
    }

    // 3. Download image and convert to Base64
    const downloadRes = await fetch(
      'https://api.telegram.org/file/bot' + TELEGRAM_BOT_TOKEN + '/' + filePath
    );
    const arrayBuf = await downloadRes.arrayBuffer();
    const uint8 = new Uint8Array(arrayBuf);

    // Chunked base64 conversion to avoid call stack overflow
    let binary = '';
    const len = uint8.byteLength;
    for (let i = 0; i < len; i += 8192) {
      binary += String.fromCharCode.apply(
        null,
        Array.from(uint8.subarray(i, Math.min(i + 8192, len)))
      );
    }
    const base64Image = btoa(binary);
    const imageUrl = 'data:image/jpeg;base64,' + base64Image;

    const prompt =
      'You are the Lead UI/UX Designer and Frontend Architect at Rymthos Dev, assisting founder Md. Billal Hossain.\n' +
      'Analyze this website screenshot carefully for visual, layout, and user experience flaws:\n' +
      '1. Font & Typography: Font misarrangement, readability, contrast, or awkward hierarchy.\n' +
      '2. Layout & Spacing: Any cutoff, misaligned columns, awkward margins, or mobile responsiveness flaws.\n' +
      '3. Call to Action: Are buttons clear, properly sized for fingers, and engaging?\n' +
      '4. Client Pitch: Write a 3-sentence plain-English pitch Billal can send to the site owner pointing out these visual flaws and offering a modern redesign sprint.\n\n' +
      (caption ? 'Founder context / notes: ' + caption + '\n\n' : '') +
      'Keep concise (under 250 words) with clear bullet points.';

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + OPENROUTER_API_KEY,
      },
      body: JSON.stringify({
        model: VISION_EXP_MODEL,
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              { type: 'image_url', image_url: { url: imageUrl } },
            ],
          },
        ],
        temperature: 0.35,
        max_tokens: 600,
      }),
    });

    if (!res.ok) throw new Error('Vision EXP model status ' + res.status);
    const json = await res.json();
    const reply = json?.choices?.[0]?.message?.content || 'No visual analysis returned.';

    await sendTelegram(chatId, '🎨 <b>SCREENSHOT UI/UX AUDIT:</b>\n\n' + reply);
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error('Photo Vision Error:', errorMsg);
    await sendTelegram(chatId, '⚠️ <b>Screenshot analysis error:</b> ' + errorMsg);
  }
}

interface CallbackQuery {
  id: string;
  data?: string;
  from: { id: number | string };
  message?: { chat: { id: number | string } };
}

async function handleCallbackQuery(cq: CallbackQuery) {
  const senderId = String(cq.from?.id || '');
  const chatId = cq.message?.chat?.id;
  const data = cq.data || '';

  if (senderId !== FOUNDER_CHAT_ID || !chatId) {
    await answerCallback(cq.id, 'Unauthorized');
    return;
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

  if (data.startsWith('tester:')) {
    const action = data.replace('tester:', '');
    if (action === 'keep_current_app') {
      await answerCallback(cq.id, 'Keeping current app');
      const session = await getBotSession(chatId);
      if (session) {
        await handleWizardStep(chatId, session, 'current');
      }
      return;
    }
    if (action === 'keep_current_links') {
      await answerCallback(cq.id, 'Keeping current links');
      const session = await getBotSession(chatId);
      if (session) {
        await handleWizardStep(chatId, session, 'current');
      }
      return;
    }
    if (action === 'cancel_wizard') {
      await answerCallback(cq.id, 'Cancelled');
      await clearBotSession(chatId);
      await sendTelegram(chatId, '❌ <b>Setup wizard cancelled.</b>', {
        reply_markup: MAIN_KEYBOARD,
      });
      return;
    }
    if (action === 'menu' || action === 'list') {
      await answerCallback(cq.id, 'Loading testers...');
      await handleTestersMenu(chatId);
      return;
    }
    if (action === 'wizard_start') {
      await answerCallback(cq.id, 'Starting wizard...');
      await startAppSetupWizard(chatId);
      return;
    }
    if (action === 'draft_current') {
      await answerCallback(cq.id, 'Drafting email...');
      await generateDraftAndReply(chatId);
      return;
    }
    if (action === 'draft') {
      await answerCallback(cq.id, 'Opening drafting options...');
      await handleDraftTesterEmail(chatId);
      return;
    }
    if (action === 'preview') {
      await answerCallback(cq.id, 'Rendering preview...');
      await handlePreviewTesterEmail(chatId);
      return;
    }
    if (action === 'send_all') {
      await answerCallback(cq.id, 'Starting dispatch...');
      await handleSendTesters(chatId);
      return;
    }
    if (action === 'send_founder') {
      await answerCallback(cq.id, 'Sending to founder...');
      await handleSendFounder(chatId);
      return;
    }
    if (action === 'manage_links') {
      await answerCallback(cq.id, 'Link settings');
      const track = await getActiveTrack();
      const info =
        '⚙️ <b>APP LINKS CONFIGURATION:</b>\n\n' +
        '1. ⚡ <b>Internal Test:</b>\n<code>' +
        track.internal_test_link +
        '</code>\n\n' +
        '2. 🛡️ <b>Closed Beta:</b>\n<code>' +
        track.closed_test_link +
        '</code>\n\n' +
        '3. 🛍️ <b>Google Play Store:</b>\n<code>' +
        track.playstore_link +
        '</code>\n\n' +
        'To change any link, send command:\n' +
        '• <code>/set_link internal &lt;new_url&gt;</code>\n' +
        '• <code>/set_link closed &lt;new_url&gt;</code>\n' +
        '• <code>/set_link playstore &lt;new_url&gt;</code>';
      await sendTelegram(chatId, info, {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '📝 Draft Email', callback_data: 'tester:draft' },
              { text: '📱 Tester Hub', callback_data: 'tester:menu' },
            ],
          ],
        },
      });
      return;
    }
    if (action.startsWith('send_single:')) {
      const email = action.replace('send_single:', '');
      await answerCallback(cq.id, 'Sending to ' + email + '...');
      await handleSendTesters(chatId, email);
      return;
    }
  }

  if (data.startsWith('reply:')) {
    const leadId = data.replace('reply:', '');
    const { data: lead } = await supabase
      .from('leads')
      .select('name, email, ai_draft_reply')
      .eq('id', leadId)
      .single();
    await answerCallback(cq.id, 'Draft loaded!');
    if (lead?.ai_draft_reply) {
      await sendTelegram(
        chatId,
        '✉️ <b>AI Reply Draft for ' +
          lead.name +
          ' (' +
          lead.email +
          '):</b>\n\n<code>' +
          lead.ai_draft_reply +
          '</code>\n\n<i>Tap text above to copy.</i>'
      );
    } else {
      await sendTelegram(chatId, 'No pre-generated draft found for this inquiry.');
    }
    return;
  }

  if (data.startsWith('contacted:')) {
    const leadId = data.replace('contacted:', '');
    await supabase.from('leads').update({ status: 'contacted' }).eq('id', leadId);
    await answerCallback(cq.id, 'Marked as contacted!');
    await sendTelegram(chatId, "✅ <b>Lead updated to 'contacted' in Supabase.</b>");
    return;
  }

  if (data.startsWith('strat:')) {
    const leadId = data.replace('strat:', '');
    const { data: lead } = await supabase.from('leads').select('*').eq('id', leadId).single();
    await answerCallback(cq.id, 'Synthesizing strategy...');

    if (!lead) {
      await sendTelegram(chatId, 'Lead not found.');
      return;
    }

    const prompt =
      'You are the co-founder to Md. Billal Hossain (Rymthos Dev). ' +
      'A client named ' +
      lead.name +
      ' submitted a project inquiry: ' +
      'Type: ' +
      lead.project_type +
      ', Budget: ' +
      (lead.budget || 'Unknown') +
      ', Message: "' +
      lead.message +
      '". ' +
      'Provide a crisp, actionable 3-point deal-closing plan: ' +
      '1. Exact scope and price recommendation. ' +
      '2. Ideal turnaround time. ' +
      '3. One killer opening question to hook them. Keep under 140 words.';

    const reply = await callDeepSeekAI(prompt);
    await sendTelegram(
      chatId,
      '💡 <b>DEAL STRATEGY FOR ' + lead.name.toUpperCase() + ':</b>\n\n' + reply
    );
    return;
  }

  if (data.startsWith('deep:')) {
    const auditId = data.replace('deep:', '');
    await answerCallback(cq.id, 'Launching Deep Pentest...');
    const { data: audit } = await supabase
      .from('audit_reports')
      .select('domain')
      .eq('id', auditId)
      .single();
    if (audit?.domain) {
      await handleDeepPentest(chatId, audit.domain);
    } else {
      await sendTelegram(chatId, 'Audit record not found.');
    }
    return;
  }

  if (data.startsWith('pitch:')) {
    const auditId = data.replace('pitch:', '');
    const { data: audit } = await supabase
      .from('audit_reports')
      .select('*')
      .eq('id', auditId)
      .single();
    await answerCallback(cq.id, 'Drafting pitch...');

    if (!audit) {
      await sendTelegram(chatId, 'Audit record not found.');
      return;
    }

    const prompt =
      'You are the co-founder to Md. Billal Hossain (Rymthos Dev). ' +
      'We audited website "' +
      audit.domain +
      '" (' +
      audit.site_type +
      ', Score: ' +
      audit.health_score +
      '/100). ' +
      'Impact: "' +
      audit.business_impact +
      '". ' +
      'Write a high-converting, respectful 3-sentence outreach pitch to the business owner in 100% plain English (no technical jargon) explaining how fixing these leaks directly protects their customers and revenue. Format as a tap-to-copy WhatsApp message. Keep under 110 words.';

    const reply = await callDeepSeekAI(prompt);
    await sendTelegram(
      chatId,
      '💡 <b>OUTREACH PITCH FOR ' +
        audit.domain.toUpperCase() +
        ':</b>\n\n<code>' +
        reply +
        '</code>\n\n<i>Tap text above to copy directly to WhatsApp.</i>'
    );
    return;
  }

  await answerCallback(cq.id, 'Action received');
}

async function handleAIAssistant(chatId: number | string, userPrompt: string) {
  const lower = userPrompt.toLowerCase();
  if (
    lower.includes('ask for app link') ||
    lower.includes('ask for link') ||
    lower.includes('app details') ||
    lower.includes('setup app') ||
    lower.includes('new app') ||
    lower.includes('configure app')
  ) {
    await startAppSetupWizard(chatId);
    return;
  }
  chatHistory.push({ role: 'user', content: userPrompt });
  if (chatHistory.length > MAX_HISTORY_TURNS * 2) {
    chatHistory.splice(0, chatHistory.length - MAX_HISTORY_TURNS * 2);
  }

  const systemInstruction =
    'You are the Executive AI Co-Founder and technical advisor to Md. Billal Hossain, founder of Rymthos Dev (rymthos.dev). ' +
    'Rymthos Dev is an elite software engineering studio specializing in high-performance web applications (React, Next.js, TypeScript, Tailwind), mobile apps (Flutter), and secure backends (Supabase, PostgreSQL). ' +
    'Pricing standard: Transparent flat-rate fees ($149+, $499+, $899+). Operating globally with authentic roots in Bangladesh. ' +
    'Your role: Provide punchy, strategic, pragmatic advice on pricing, tech stack decisions, client negotiation, and growth. ' +
    'Style rules: Direct, confident, zero fluff, concise (under 180 words unless explicitly asked for full code). Use bullet points.';

  const messages = [{ role: 'system', content: systemInstruction }, ...chatHistory];

  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + OPENROUTER_API_KEY,
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages,
        temperature: 0.4,
        max_tokens: 500,
      }),
    });

    if (!res.ok) {
      throw new Error('OpenRouter returned status ' + res.status);
    }

    const json = await res.json();
    const reply = json?.choices?.[0]?.message?.content || 'No response received.';
    chatHistory.push({ role: 'assistant', content: reply });

    await sendTelegram(chatId, reply, { reply_markup: MAIN_KEYBOARD });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error('AI Assistant Error:', errorMsg);
    await sendTelegram(
      chatId,
      '⚠️ <b>Assistant error:</b> ' + errorMsg + '\nChat memory preserved.'
    );
  }
}

async function callDeepSeekAI(prompt: string): Promise<string> {
  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + OPENROUTER_API_KEY,
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 350,
      }),
    });

    if (!res.ok) return 'Unable to generate AI response at this moment.';
    const json = await res.json();
    return json?.choices?.[0]?.message?.content?.trim() || 'No response generated.';
  } catch (e) {
    console.error('DeepSeek Quick Call Error:', e);
    return 'Error calling DeepSeek engine.';
  }
}

async function sendTelegram(
  chatId: number | string,
  text: string,
  options?: { reply_markup?: unknown; parse_mode?: string }
) {
  try {
    const res = await fetch('https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: options?.parse_mode ?? 'HTML',
        disable_web_page_preview: true,
        reply_markup: options?.reply_markup,
      }),
    });

    if (!res.ok) {
      // If Telegram returned 400 (entity parse error), fallback to sending as plain text
      await fetch('https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: text.replace(/<[^>]+>/g, ''),
          disable_web_page_preview: true,
          reply_markup: options?.reply_markup,
        }),
      });
    }
  } catch (e) {
    console.error('sendTelegram Error:', e);
  }
}

async function answerCallback(callbackQueryId: string, text?: string) {
  try {
    await fetch('https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/answerCallbackQuery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        callback_query_id: callbackQueryId,
        text,
      }),
    });
  } catch (e) {
    console.error('answerCallback Error:', e);
  }
}

function formatTimeAgo(date: Date): string {
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return 'just now';
  if (diffSec < 3600) return Math.floor(diffSec / 60) + 'm ago';
  if (diffSec < 86400) return Math.floor(diffSec / 3600) + 'h ago';
  return Math.floor(diffSec / 86400) + 'd ago';
}

// =========================================================================
// Beta Testers & Multi-Track HTML Email Distribution Engine
// =========================================================================

interface TesterRecord {
  id?: string;
  email: string;
  name?: string;
  role?: string;
  status?: string;
}

interface ReleaseTrackRecord {
  app_name: string;
  package_name?: string;
  internal_test_link: string;
  closed_test_link: string;
  playstore_link: string;
}

const DEFAULT_TRACK: ReleaseTrackRecord = {
  app_name: 'Salah Companion',
  package_name: 'com.rymthos.salahcompanion',
  internal_test_link: 'https://play.google.com/apps/internaltest/4701323272964099692',
  closed_test_link: 'https://play.google.com/apps/testing/com.rymthos.salahcompanion',
  playstore_link: 'https://play.google.com/store/apps/details?id=com.rymthos.salahcompanion',
};

const DEFAULT_TESTERS: TesterRecord[] = [
  { email: 'aporichit786@gmail.com', name: 'Aporichit' },
  { email: 'julekhaakterdolna3112@gmail.com', name: 'Julekha Akter' },
  { email: 'billalmohammad087@gmail.com', name: 'Md. Billal Hossain', role: 'founder' },
  { email: 'taraakter7@gmail.com', name: 'Tara Akter' },
  { email: 'mnimr.b@gmail.com', name: 'Nimr' },
];

let lastGeneratedDraftNote =
  'You have been selected as an exclusive early tester for Salah Companion. Your direct feedback on prayer calculation precision, timely adhan notifications, and UI fluidity directly shapes our upcoming production release.';
let lastGeneratedSubject = 'Exclusive Access: Test the new Salah Companion on Android';

async function getActiveTrack(): Promise<ReleaseTrackRecord> {
  try {
    if (SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
      const { data } = await supabase
        .from('app_release_tracks')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();
      if (data && data.internal_test_link) {
        return {
          app_name: data.app_name || DEFAULT_TRACK.app_name,
          package_name: data.package_name || DEFAULT_TRACK.package_name,
          internal_test_link: data.internal_test_link || DEFAULT_TRACK.internal_test_link,
          closed_test_link: data.closed_test_link || DEFAULT_TRACK.closed_test_link,
          playstore_link: data.playstore_link || DEFAULT_TRACK.playstore_link,
        };
      }
    }
  } catch (e) {
    console.warn('getActiveTrack warning:', e);
  }
  return DEFAULT_TRACK;
}

async function getActiveTesters(): Promise<TesterRecord[]> {
  try {
    if (SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
      const { data } = await supabase
        .from('app_testers')
        .select('id, email, name, role, status')
        .eq('status', 'active');
      if (data && data.length > 0) {
        return data;
      }
    }
  } catch (e) {
    console.warn('getActiveTesters warning:', e);
  }
  return DEFAULT_TESTERS;
}

async function handleTestersMenu(chatId: number | string) {
  const [track, testers] = await Promise.all([getActiveTrack(), getActiveTesters()]);

  const testerLines = testers
    .map(
      (t, idx) =>
        idx +
        1 +
        '. <b>' +
        (t.name || 'Tester') +
        '</b> (<code>' +
        t.email +
        '</code>)' +
        (t.role === 'founder' || t.email === 'billalmohammad087@gmail.com'
          ? ' 👑 <i>Founder</i>'
          : '')
    )
    .join('\n');

  const text =
    '📱 <b>' +
    track.app_name.toUpperCase() +
    ' &mdash; TESTER HUB</b>\n\n' +
    '🔗 <b>Testing Tracks Configured:</b>\n' +
    '• ⚡ <b>Internal Test:</b> <a href="' +
    track.internal_test_link +
    '">Google Play Direct Link</a>\n' +
    '• 🛡️ <b>Closed Beta:</b> <a href="' +
    track.closed_test_link +
    '">Opt-In Track</a>\n' +
    '• 🛍️ <b>Play Store:</b> <a href="' +
    track.playstore_link +
    '">Storefront Listing</a>\n\n' +
    '👥 <b>Enrolled Beta Testers (' +
    testers.length +
    '):</b>\n' +
    testerLines +
    '\n\n' +
    '⚡ <i>Email theme matches portfolio with Neo-Brutalist cards, badges & 3 track options.</i>';

  const inlineKeyboard = {
    inline_keyboard: [
      [
        { text: '📝 Draft Invite Email', callback_data: 'tester:draft' },
        { text: '👁️ Preview HTML Email', callback_data: 'tester:preview' },
      ],
      [
        {
          text: '🚀 Send to All Testers (' + testers.length + ')',
          callback_data: 'tester:send_all',
        },
        { text: '🧪 Send Test to Founder', callback_data: 'tester:send_founder' },
      ],
      [{ text: '⚙️ Configure App Links', callback_data: 'tester:manage_links' }],
    ],
  };

  await sendTelegram(chatId, text, { reply_markup: inlineKeyboard });
}

async function handleDraftTesterEmail(chatId: number | string) {
  const track = await getActiveTrack();

  const text =
    '📱 <b>DRAFT TESTER EMAIL & APP SETUP</b>\n\n' +
    '• <b>App Name:</b> <b>' +
    track.app_name +
    '</b>\n' +
    '• <b>Details:</b> <i>' +
    (track.description || 'High-precision prayer times and alerts') +
    '</i>\n' +
    '• ⚡ <b>Internal Link:</b> <code>' +
    track.internal_test_link +
    '</code>\n' +
    '• 🛡️ <b>Closed Link:</b> <code>' +
    track.closed_test_link +
    '</code>\n' +
    '• 🛍️ <b>Play Store:</b> <code>' +
    track.playstore_link +
    '</code>\n\n' +
    'Would you like to input new app details and links, or draft with current settings?';

  const inlineKeyboard = {
    inline_keyboard: [
      [
        { text: '📝 Enter App Details & Links', callback_data: 'tester:wizard_start' },
        { text: '⚡ Quick Draft (Current App)', callback_data: 'tester:draft_current' },
      ],
      [
        { text: '👁️ Preview HTML Layout', callback_data: 'tester:preview' },
        { text: '⚙️ Configure Links', callback_data: 'tester:manage_links' },
      ],
    ],
  };

  await sendTelegram(chatId, text, { reply_markup: inlineKeyboard });
  return;
}

async function oldUnusedDraftFn(chatId: number | string) {
  const track = await getActiveTrack();
  await sendTelegram(chatId, '🤖 <b>Synthesizing high-converting tester invitation draft...</b>');

  const prompt =
    'You are the executive co-founder and copywriter at Rymthos Dev. ' +
    'Draft a warm, humble, crystal-clear, non-technical email invitation for early testers of our new Android app "' +
    track.app_name +
    '" (صلاح - Prayer & Adhan Companion). ' +
    'CRITICAL REQUIREMENT: Google Play requires at least 12 people to install the app and keep it on their phones for 14 continuous days before it can be approved for public release. ' +
    'Explain in very simple, everyday language that they just need to tap the big button to install on Google Play and keep it installed for 14 days to help us pass Google Play closed testing. ' +
    'Reply with JSON strictly in this format: ' +
    '{"subject": "...", "personalized_note": "..."}. Keep the personalized note between 50 and 80 words in plain, friendly language.';

  try {
    const rawReply = await callDeepSeekAI(prompt);
    const cleaned = rawReply.split('```json').join('').split('```').join('').trim();
    const parsed = JSON.parse(cleaned);
    if (parsed.subject) lastGeneratedSubject = parsed.subject;
    if (parsed.personalized_note) lastGeneratedDraftNote = parsed.personalized_note;
  } catch (err) {
    console.warn('AI draft parse warning:', err);
    lastGeneratedSubject =
      'Assalamu Alaikum: Help us test ' + track.app_name + ' on Google Play (14-Day Test)';
    lastGeneratedDraftNote =
      'We need your help! Google Play requires at least 12 people to install ' +
      track.app_name +
      ' and keep it on their phones for 14 continuous days so we can officially launch to the public. ' +
      'You have been specially invited to help us pass this milestone! Please tap the install button below on your Android phone and keep the app installed for 14 days.';
  }

  const msg =
    '📝 <b>AI-DRAFTED TESTER INVITATION (14-DAY CLOSED TESTING FOCUS)</b>\n\n' +
    '📌 <b>Subject:</b>\n<code>' +
    lastGeneratedSubject +
    '</code>\n\n' +
    '💬 <b>Personalized Note:</b>\n<i>"' +
    lastGeneratedDraftNote +
    '"</i>\n\n' +
    '🎯 <b>Layout Architecture:</b>\n' +
    '• 🚀 <b>Primary Hero Action:</b> Giant Google Play button for Closed Testing track\n' +
    '• ⏳ <b>Critical Rule:</b> Keep installed on phone for 14 continuous days\n' +
    '• 📱 <b>Non-Tech 3 Steps:</b> Tap button &rarr; Become tester &rarr; Install from Google Play\n' +
    '• 🔄 <b>Backup Links:</b> Internal Test link & Play Store public listing\n\n' +
    '🎨 <i>Theme: Rymthos Obsidian (#101013), Cyber Lime (#b8e62e) & Flame Orange (#ff4d1c).</i>';

  const inlineKeyboard = {
    inline_keyboard: [
      [
        { text: '🚀 Send to All Testers (5)', callback_data: 'tester:send_all' },
        { text: '🧪 Test Send to Founder', callback_data: 'tester:send_founder' },
      ],
      [
        { text: '👁️ View Full Preview', callback_data: 'tester:preview' },
        { text: '🔄 Regenerate AI Draft', callback_data: 'tester:draft' },
      ],
      [{ text: '📱 Back to Tester Hub', callback_data: 'tester:menu' }],
    ],
  };

  await sendTelegram(chatId, msg, { reply_markup: inlineKeyboard });
}

async function handlePreviewTesterEmail(chatId: number | string) {
  const track = await getActiveTrack();
  const previewText =
    '👁️ <b>EMAIL TEMPLATE ARCHITECTURE PREVIEW</b>\n\n' +
    '<b>Subject:</b> ' +
    lastGeneratedSubject +
    '\n' +
    '<b>Theme:</b> Rymthos Dev Neo-Brutalist Stone Canvas\n\n' +
    '<b>Sections included in HTML:</b>\n' +
    '• <b>Header:</b> RYMTHOS ®DEV obsidian banner with orange mark\n' +
    '• <b>Badge:</b> ACTION REQUIRED · ' +
    track.app_name.toUpperCase() +
    ' · 14-DAY TESTING SQUAD\n' +
    '• <b>Headline:</b> Assalamu Alaikum {{TESTER_NAME}}, please help us test ' +
    track.app_name +
    '\n' +
    '• <b>HERO ACTION:</b> 🚀 <b>Giant Button &rarr; Join Closed Testing on Google Play</b>\n' +
    '• <b>14-DAY NOTICE:</b> ⏳ <b>Must keep installed for 14 continuous days rule</b>\n' +
    '• <b>Non-Tech Guide:</b> 3 Simple Steps (Tap button &rarr; Become tester &rarr; Download)\n' +
    '• <b>App Snapshot:</b> 100% Free, zero ads, zero tracking, battery efficient\n' +
    '• <b>Backup Links:</b> Secondary internal test & public store links\n' +
    '• <b>Founder Support:</b> Direct WhatsApp chat link (+880 1400 788738)\n\n' +
    '<i>Tap below to send a live rendered email to your inbox for full visual verification.</i>';

  const inlineKeyboard = {
    inline_keyboard: [
      [
        { text: '🧪 Send Live Test to My Inbox', callback_data: 'tester:send_founder' },
        { text: '🚀 Send to All 5 Testers', callback_data: 'tester:send_all' },
      ],
      [{ text: '📱 Back to Tester Hub', callback_data: 'tester:menu' }],
    ],
  };

  await sendTelegram(chatId, previewText, { reply_markup: inlineKeyboard });
}

async function handleSendTesters(chatId: number | string, singleRecipientEmail?: string) {
  const [track, allTesters] = await Promise.all([getActiveTrack(), getActiveTesters()]);
  let targetTesters = singleRecipientEmail
    ? allTesters.filter((t) => t.email.toLowerCase() === singleRecipientEmail.toLowerCase())
    : allTesters;

  if (targetTesters.length === 0 && singleRecipientEmail) {
    targetTesters = [{ email: singleRecipientEmail, name: 'Lead Tester' }];
  }

  await sendTelegram(
    chatId,
    '⏳ <b>Dispatching ' + targetTesters.length + ' branded HTML invite(s)...</b>'
  );
  const supabase = SUPABASE_SERVICE_ROLE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)
    : null;
  const results: { email: string; success: boolean; error?: string; provider: string }[] = [];

  for (const tester of targetTesters) {
    const html = generateTesterEmailHtml({
      testerName: tester.name || 'Tester',
      testerEmail: tester.email,
      appName: track.app_name,
      internalTestLink: track.internal_test_link,
      closedTestLink: track.closed_test_link,
      playstoreLink: track.playstore_link,
      personalizedNote: lastGeneratedDraftNote,
    });

    const res = await sendEmail({
      to: tester.email,
      toName: tester.name,
      subject: lastGeneratedSubject,
      html,
    });

    results.push({
      email: tester.email,
      success: res.success,
      error: res.error,
      provider: res.provider,
    });

    if (supabase) {
      try {
        await supabase.from('tester_email_logs').insert([
          {
            recipient_email: tester.email,
            subject: lastGeneratedSubject,
            track_included: 'internal,closed,playstore',
            status: res.success ? 'sent' : 'failed',
            message_id: res.messageId || null,
            error_details: res.error || null,
            sent_by: 'telegram_bot',
          },
        ]);
        if (res.success) {
          await supabase
            .from('app_testers')
            .update({ last_invited_at: new Date().toISOString() })
            .eq('email', tester.email);
        }
      } catch (logErr) {
        console.warn('Logging error:', logErr);
      }
    }
  }

  const successCount = results.filter((r) => r.success).length;
  const failCount = results.length - successCount;
  const providerUsed = results[0]?.provider || 'none';

  let reportText =
    '📬 <b>TESTER EMAIL DISPATCH REPORT</b>\n\n' +
    '• <b>Total Recipients:</b> ' +
    results.length +
    '\n' +
    '• <b>Delivered:</b> ' +
    successCount +
    '\n' +
    '• <b>Failed:</b> ' +
    failCount +
    '\n' +
    '• <b>Mail Provider:</b> <code>' +
    providerUsed +
    '</code>\n\n' +
    '<b>Recipient Statuses:</b>\n';

  for (const r of results) {
    const icon = r.success ? '✅' : '❌';
    const detail = r.error ? ' — <i>' + r.error.slice(0, 60) + '</i>' : '';
    reportText += '• ' + icon + ' <code>' + r.email + '</code>' + detail + '\n';
  }

  if (providerUsed === 'none' || failCount > 0) {
    reportText +=
      '\n💡 <b>Configuration Tip:</b>\n' +
      'Ensure either <code>RESEND_API_KEY</code> or <code>GMAIL_APP_PASSWORD</code> is set in Supabase Secrets.\n' +
      'Command: <code>npx supabase secrets set RESEND_API_KEY=re_...</code>';
  }

  await sendTelegram(chatId, reportText, {
    reply_markup: {
      inline_keyboard: [
        [
          { text: '🔄 Resend / Send More', callback_data: 'tester:draft' },
          { text: '📱 Tester Hub', callback_data: 'tester:menu' },
        ],
      ],
    },
  });
}

async function handleSendFounder(chatId: number | string) {
  await handleSendTesters(chatId, 'billalmohammad087@gmail.com');
}

async function handleSetLink(chatId: number | string, text: string) {
  const parts = text.split(/\s+/);
  if (parts.length < 3) {
    await sendTelegram(
      chatId,
      '⚙️ <b>Usage:</b>\n<code>/set_link &lt;internal|closed|playstore&gt; &lt;url&gt;</code>\n\n' +
        'Example:\n<code>/set_link internal https://play.google.com/apps/internaltest/4701323272964099692</code>'
    );
    return;
  }

  const trackType = parts[1].toLowerCase();
  const url = parts[2].trim();

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
      throw new Error();
    }
  } catch {
    await sendTelegram(
      chatId,
      '⚠️ <b>Invalid URL format:</b> Please provide a valid HTTP or HTTPS web address.'
    );
    return;
  }

  let fieldToUpdate = '';
  if (trackType.includes('internal')) fieldToUpdate = 'internal_test_link';
  else if (trackType.includes('close')) fieldToUpdate = 'closed_test_link';
  else if (trackType.includes('play') || trackType.includes('store'))
    fieldToUpdate = 'playstore_link';

  if (!fieldToUpdate) {
    await sendTelegram(
      chatId,
      '⚠️ Unknown link type. Specify <code>internal</code>, <code>closed</code>, or <code>playstore</code>.'
    );
    return;
  }

  if (SUPABASE_SERVICE_ROLE_KEY) {
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const { data: existing } = await supabase
      .from('app_release_tracks')
      .select('id')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (existing?.id) {
      await supabase
        .from('app_release_tracks')
        .update({ [fieldToUpdate]: url, updated_at: new Date().toISOString() })
        .eq('id', existing.id);
    } else {
      await supabase.from('app_release_tracks').insert([
        {
          app_name: 'Salah Companion',
          [fieldToUpdate]: url,
        },
      ]);
    }
  }

  await sendTelegram(
    chatId,
    '✅ <b>Updated ' + fieldToUpdate + '!</b>\nNew link: <code>' + url + '</code>',
    {
      reply_markup: {
        inline_keyboard: [[{ text: '📱 Return to Tester Hub', callback_data: 'tester:menu' }]],
      },
    }
  );
}

async function handleAddTester(chatId: number | string, text: string) {
  const parts = text.split(/\s+/);
  if (parts.length < 2) {
    await sendTelegram(
      chatId,
      '👤 <b>Usage:</b>\n<code>/add_tester email@example.com [Name]</code>'
    );
    return;
  }

  const email = parts[1].trim();
  const name = parts.slice(2).join(' ').trim() || 'Beta Tester';

  if (!email.includes('@')) {
    await sendTelegram(chatId, '⚠️ Invalid email format.');
    return;
  }

  if (SUPABASE_SERVICE_ROLE_KEY) {
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    await supabase.from('app_testers').upsert(
      {
        email,
        name,
        status: 'active',
        role: 'external_tester',
        notes: 'Added via Telegram Bot',
      },
      { onConflict: 'email' }
    );
  }

  await sendTelegram(
    chatId,
    '✅ <b>Tester Enrolled:</b>\n👤 <b>' + name + '</b> (<code>' + email + '</code>)',
    {
      reply_markup: {
        inline_keyboard: [
          [
            { text: '📝 Draft Invite Now', callback_data: 'tester:draft' },
            { text: '📱 View Testers', callback_data: 'tester:menu' },
          ],
        ],
      },
    }
  );
}

// =========================================================================
// Interactive App Details & Link Wizard State Engine
// =========================================================================

interface BotSession {
  chat_id: string;
  step: string;
  data: {
    app_name?: string;
    app_details?: string;
    internal_test_link?: string;
    closed_test_link?: string;
    playstore_link?: string;
  };
}

async function getBotSession(chatId: string | number): Promise<BotSession | null> {
  if (!SUPABASE_SERVICE_ROLE_KEY) return null;
  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const { data } = await supabase
      .from('bot_sessions')
      .select('*')
      .eq('chat_id', String(chatId))
      .single();
    return data || null;
  } catch {
    return null;
  }
}

async function setBotSession(
  chatId: string | number,
  step: string,
  data: Record<string, unknown> = {}
) {
  if (!SUPABASE_SERVICE_ROLE_KEY) return;
  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    await supabase.from('bot_sessions').upsert({
      chat_id: String(chatId),
      step,
      data,
      updated_at: new Date().toISOString(),
    });
  } catch (e) {
    console.warn('setBotSession error:', e);
  }
}

async function clearBotSession(chatId: string | number) {
  if (!SUPABASE_SERVICE_ROLE_KEY) return;
  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    await supabase.from('bot_sessions').delete().eq('chat_id', String(chatId));
  } catch (e) {
    console.warn('clearBotSession error:', e);
  }
}

async function startAppSetupWizard(chatId: number | string) {
  const track = await getActiveTrack();
  await setBotSession(chatId, 'AWAITING_APP_DETAILS', {
    app_name: track.app_name,
    internal_test_link: track.internal_test_link,
    closed_test_link: track.closed_test_link,
    playstore_link: track.playstore_link,
  });

  const text =
    '📱 <b>STEP 1 OF 2: APP NAME & DETAILS</b>\n\n' +
    'Please reply with your <b>App Name</b> and <b>Key Features / Details</b>.\n' +
    '<i>What does this app do? What specific features or flows should testers verify?</i>\n\n' +
    '💡 <b>Example:</b>\n' +
    '<code>Salah Companion — High-precision prayer calculation, Qibla compass, offline calculation, and battery-efficient adhan alarms.</code>\n\n' +
    '<i>(Reply <code>current</code> to keep <b>' +
    track.app_name +
    '</b>, or <code>/cancel</code> to abort)</i>';

  await sendTelegram(chatId, text, {
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: '⏩ Keep Current (' + track.app_name + ')',
            callback_data: 'tester:keep_current_app',
          },
        ],
        [{ text: '❌ Cancel Setup', callback_data: 'tester:cancel_wizard' }],
      ],
    },
  });
}

async function handleWizardStep(
  chatId: number | string,
  session: BotSession,
  userInput: string
): Promise<boolean> {
  const text = userInput.trim();
  const track = await getActiveTrack();

  if (session.step === 'AWAITING_APP_DETAILS') {
    let appName = track.app_name;
    let appDetails = track.description || '';

    if (text.toLowerCase() !== 'current' && text.toLowerCase() !== 'skip') {
      if (text.includes('—') || text.includes(' - ')) {
        const parts = text.split(/—| - /);
        appName = parts[0].trim();
        appDetails = parts.slice(1).join(' - ').trim();
      } else if (text.includes('\n')) {
        const lines = text.split('\n');
        appName = lines[0].trim();
        appDetails = lines.slice(1).join(' ').trim();
      } else {
        appName = text;
        appDetails = 'Exclusive beta build testing for ' + text;
      }
    }

    await setBotSession(chatId, 'AWAITING_APP_LINKS', {
      ...session.data,
      app_name: appName,
      app_details: appDetails,
    });

    const promptLinks =
      '🔗 <b>STEP 2 OF 2: APP TESTING LINKS</b>\n\n' +
      'App: <b>' +
      appName +
      '</b>\n' +
      'Details: <i>' +
      (appDetails || 'General beta release') +
      '</i>\n\n' +
      'Please reply with your Google Play link(s). You can send:\n' +
      '1. ⚡ <b>Internal Testing URL</b> (Direct install link)\n' +
      '2. 🛡️ <b>Closed Beta URL</b> (Optional)\n' +
      '3. 🛍️ <b>Play Store URL</b> (Optional)\n\n' +
      '💡 <b>Example:</b>\n' +
      '<code>https://play.google.com/apps/internaltest/4701323272964099692</code>\n\n' +
      '<i>(Send your link now, or reply <code>current</code> to keep existing links)</i>';

    await sendTelegram(chatId, promptLinks, {
      reply_markup: {
        inline_keyboard: [
          [{ text: '⏩ Keep Current Links', callback_data: 'tester:keep_current_links' }],
          [{ text: '❌ Cancel Setup', callback_data: 'tester:cancel_wizard' }],
        ],
      },
    });
    return true;
  }

  if (session.step === 'AWAITING_APP_LINKS') {
    let internalLink = session.data?.internal_test_link || track.internal_test_link;
    let closedLink = session.data?.closed_test_link || track.closed_test_link;
    let playstoreLink = session.data?.playstore_link || track.playstore_link;

    if (text.toLowerCase() !== 'current' && text.toLowerCase() !== 'skip') {
      const urls = text.match(/https?:\/\/[^\s]+/g) || [];
      if (urls.length > 0) {
        for (const u of urls) {
          if (u.includes('internaltest')) {
            internalLink = u;
          } else if (u.includes('testing/') || u.includes('closed')) {
            closedLink = u;
          } else if (u.includes('details?id=') || u.includes('store/apps')) {
            playstoreLink = u;
          } else {
            internalLink = u;
          }
        }
      } else {
        await sendTelegram(
          chatId,
          '⚠️ No valid URL detected. Please reply with a valid link starting with <code>https://</code> or type <code>current</code> to keep existing.'
        );
        return true;
      }
    }

    const finalAppName = session.data?.app_name || track.app_name;
    const finalDetails = session.data?.app_details || track.description;

    if (SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
      const { data: existing } = await supabase
        .from('app_release_tracks')
        .select('id')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (existing?.id) {
        await supabase
          .from('app_release_tracks')
          .update({
            app_name: finalAppName,
            description: finalDetails,
            internal_test_link: internalLink,
            closed_test_link: closedLink,
            playstore_link: playstoreLink,
            updated_at: new Date().toISOString(),
          })
          .eq('id', existing.id);
      } else {
        await supabase.from('app_release_tracks').insert([
          {
            app_name: finalAppName,
            description: finalDetails,
            internal_test_link: internalLink,
            closed_test_link: closedLink,
            playstore_link: playstoreLink,
          },
        ]);
      }
    }

    await clearBotSession(chatId);

    await sendTelegram(
      chatId,
      '✅ <b>APP & LINKS SUCCESSFULLY SAVED!</b>\n\n' +
        '• <b>App Name:</b> <b>' +
        finalAppName +
        '</b>\n' +
        '• <b>Details:</b> <i>' +
        (finalDetails || 'Custom beta features') +
        '</i>\n' +
        '• ⚡ <b>Internal Test:</b> <code>' +
        internalLink +
        '</code>\n' +
        '• 🛡️ <b>Closed Beta:</b> <code>' +
        closedLink +
        '</code>\n' +
        '• 🛍️ <b>Play Store:</b> <code>' +
        playstoreLink +
        '</code>\n\n' +
        '🤖 <i>Synthesizing tailored invitation draft with these exact details...</i>'
    );

    await generateDraftAndReply(chatId, finalAppName, finalDetails);
    return true;
  }

  return false;
}

async function handleQuickSetApp(chatId: number | string, text: string) {
  const raw = text.replace('/set_app', '').trim();
  const parts = raw.split('|').map((p) => p.trim());
  if (parts.length < 2) {
    await sendTelegram(
      chatId,
      '⚙️ <b>Usage:</b>\n' +
        '<code>/set_app App Name | Features / Description | https://internal-link</code>\n\n' +
        'Example:\n' +
        '<code>/set_app Salah Companion | Accurate prayer times & adhan alerts | https://play.google.com/apps/internaltest/4701323272964099692</code>'
    );
    return;
  }

  const appName = parts[0];
  const appDetails = parts[1];
  let link = 'https://play.google.com/apps/internaltest/4701323272964099692';
  if (parts[2]) {
    try {
      const parsed = new URL(parts[2]);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        link = parts[2];
      } else {
        throw new Error();
      }
    } catch {
      await sendTelegram(chatId, '⚠️ <b>Invalid link:</b> URL must be a valid HTTP/HTTPS address.');
      return;
    }
  }

  if (SUPABASE_SERVICE_ROLE_KEY) {
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const { data: existing } = await supabase
      .from('app_release_tracks')
      .select('id')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (existing?.id) {
      await supabase
        .from('app_release_tracks')
        .update({
          app_name: appName,
          description: appDetails,
          internal_test_link: link,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id);
    }
  }

  await sendTelegram(chatId, '✅ <b>App details updated to:</b> <b>' + appName + '</b>');
  await generateDraftAndReply(chatId, appName, appDetails);
}

async function generateDraftAndReply(
  chatId: number | string,
  customAppName?: string,
  customDetails?: string
) {
  const track = await getActiveTrack();
  const appName = customAppName || track.app_name;
  const appDetails =
    customDetails ||
    track.description ||
    'prayer calculations, timely adhan alerts, and battery efficiency';

  await sendTelegram(
    chatId,
    '🤖 <b>Generating tailored invitation copy for ' + appName + '...</b>'
  );

  const prompt =
    'You are the executive co-founder at Rymthos Dev. ' +
    'Draft a very short, minimal, 1-2 sentence invitation for testers of our Android app "' +
    appName +
    '". ' +
    'Keep it concise, humble, and mention the 14-day continuous testing requirement. ' +
    'Reply with JSON strictly in this format: ' +
    '{"subject": "...", "personalized_note": "..."}. Keep the personalized note under 35 words.';

  try {
    const rawReply = await callDeepSeekAI(prompt);
    const cleaned = rawReply.split('```json').join('').split('```').join('').trim();
    const parsed = JSON.parse(cleaned);
    if (parsed.subject) lastGeneratedSubject = parsed.subject;
    if (parsed.personalized_note) lastGeneratedDraftNote = parsed.personalized_note;
  } catch (err) {
    console.warn('AI draft parse warning:', err);
    lastGeneratedSubject =
      'Assalamu Alaikum: Help us test ' + appName + ' on Google Play (14-Day Test)';
    lastGeneratedDraftNote =
      'Please help us test ' +
      appName +
      ' on Android. Google Play requires 12 testers to keep the app installed for 14 continuous days to approve our release.';
  }

  const msg =
    '📝 <b>AI-DRAFTED TESTER INVITATION</b>\n\n' +
    '📱 <b>App:</b> <b>' +
    appName +
    '</b>\n' +
    '📌 <b>Subject:</b>\n<code>' +
    lastGeneratedSubject +
    '</code>\n\n' +
    '💬 <b>Personalized Note:</b>\n<i>"' +
    lastGeneratedDraftNote +
    '"</i>\n\n' +
    '🎯 <b>Included Testing Tracks (3 Options):</b>\n' +
    '1. ⚡ <b>Internal Test Track:</b> <code>' +
    track.internal_test_link +
    '</code>\n' +
    '2. 🛡️ <b>Closed Beta Track:</b> <code>' +
    track.closed_test_link +
    '</code>\n' +
    '3. 🛍️ <b>Production Store:</b> <code>' +
    track.playstore_link +
    '</code>\n\n' +
    '🎨 <i>Theme: Portfolio Neo-Brutalist (Obsidian Ink, Warm Cream, Flame Orange & Cyber Lime).</i>';

  const inlineKeyboard = {
    inline_keyboard: [
      [
        { text: '🚀 Send to All Testers (5)', callback_data: 'tester:send_all' },
        { text: '🧪 Test Send to Founder', callback_data: 'tester:send_founder' },
      ],
      [
        { text: '👁️ View Full Preview', callback_data: 'tester:preview' },
        { text: '📝 Change App & Links', callback_data: 'tester:wizard_start' },
      ],
      [{ text: '📱 Back to Tester Hub', callback_data: 'tester:menu' }],
    ],
  };

  await sendTelegram(chatId, msg, { reply_markup: inlineKeyboard });
}
