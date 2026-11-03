// Rymthos Dev — App Update HTML Email Generator
// Matches the exact Neo-Brutalist design language of Rymthos Dev.
// Hardened against Dark Mode auto-conversion across Apple Mail, Gmail, and Outlook.

export interface AppUpdateEmailOptions {
  testerName?: string;
  testerEmail?: string;
  appName?: string;
  version?: string;
  playstoreLink?: string;
  personalizedNote?: string;
}

function escapeHtml(str: string): string {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function generateAppUpdateEmailHtml(opts: AppUpdateEmailOptions): string {
  const safeName = opts.testerName ? escapeHtml(opts.testerName) : '';
  const greetingSuffix = safeName ? ', ' + safeName : '';
  const safeAppName = escapeHtml(opts.appName || 'Salah Companion');
  const safeVersion = escapeHtml(opts.version || 'v1.0.23');
  const playstoreLink =
    opts.playstoreLink ||
    'https://play.google.com/store/apps/details?id=com.rymthos.salahcompanion';
  const safeNote = opts.personalizedNote
    ? escapeHtml(opts.personalizedNote)
    : 'A new update for <b>' +
      safeAppName +
      ' (' +
      safeVersion +
      ')</b> is now live on Google Play. Please install to have a better experience.';

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeAppName} v1.0.23 — Update Available</title>
    <!-- Prevent Dark Mode Auto-Conversion Across Email Clients -->
    <meta name="color-scheme" content="light only" />
    <meta name="supported-color-schemes" content="light" />
    <style>
      :root {
        color-scheme: light only;
        supported-color-schemes: light;
      }
      /* Prevent Apple Mail & iOS Mail from auto-inverting colors */
      @media (prefers-color-scheme: dark) {
        body,
        .body-bg {
          background-color: #f4f4f0 !important;
          background-image: linear-gradient(#f4f4f0, #f4f4f0) !important;
          color: #101013 !important;
        }
        .main-card {
          background-color: #ffffff !important;
          background-image: linear-gradient(#ffffff, #ffffff) !important;
          color: #101013 !important;
        }
        .header-bar {
          background-color: #101013 !important;
          background-image: linear-gradient(#101013, #101013) !important;
          color: #f4f4f0 !important;
        }
        .update-card {
          background-color: #fafaf7 !important;
          background-image: linear-gradient(#fafaf7, #fafaf7) !important;
          color: #101013 !important;
        }
        .update-btn {
          background-color: #b8e62e !important;
          background-image: linear-gradient(#b8e62e, #b8e62e) !important;
          color: #101013 !important;
        }
        .checklist-box {
          background-color: #fafaf7 !important;
          background-image: linear-gradient(#fafaf7, #fafaf7) !important;
          color: #2b2b28 !important;
        }
        .whatsapp-btn {
          background-color: #25d366 !important;
          background-image: linear-gradient(#25d366, #25d366) !important;
          color: #ffffff !important;
        }
        .site-btn {
          background-color: #ffffff !important;
          background-image: linear-gradient(#ffffff, #ffffff) !important;
          color: #101013 !important;
        }
        .dark-text {
          color: #101013 !important;
        }
      }
      /* Prevent Outlook & WebKit auto-inversion */
      [data-ogsc] body,
      [data-ogsb] body,
      [data-ogsc] .body-bg,
      [data-ogsb] .body-bg {
        background-color: #f4f4f0 !important;
        color: #101013 !important;
      }
      [data-ogsc] .main-card,
      [data-ogsb] .main-card {
        background-color: #ffffff !important;
        color: #101013 !important;
      }
      [data-ogsc] .header-bar,
      [data-ogsb] .header-bar {
        background-color: #101013 !important;
      }
      [data-ogsc] .update-card,
      [data-ogsb] .update-card {
        background-color: #fafaf7 !important;
        color: #101013 !important;
      }
      [data-ogsc] .update-btn,
      [data-ogsb] .update-btn {
        background-color: #b8e62e !important;
        color: #101013 !important;
      }
      [data-ogsc] .checklist-box,
      [data-ogsb] .checklist-box {
        background-color: #fafaf7 !important;
        color: #2b2b28 !important;
      }
      [data-ogsc] .whatsapp-btn,
      [data-ogsb] .whatsapp-btn {
        background-color: #25d366 !important;
        color: #ffffff !important;
      }
      [data-ogsc] .site-btn,
      [data-ogsb] .site-btn {
        background-color: #ffffff !important;
        color: #101013 !important;
      }
      [data-ogsc] .dark-text {
        color: #101013 !important;
      }
    </style>
  </head>
  <body
    class="body-bg"
    style="
      margin: 0;
      padding: 24px 14px;
      background-color: #f4f4f0;
      background-image: linear-gradient(#f4f4f0, #f4f4f0);
      font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #101013;
      -webkit-font-smoothing: antialiased;
      -webkit-text-size-adjust: 100%;
    "
  >
    <div style="max-width: 520px; margin: 0 auto">
      <!-- Neo-Brutalist Top Brand Bar -->
      <table
        class="header-bar"
        width="100%"
        cellpadding="0"
        cellspacing="0"
        border="0"
        style="
          background-color: #101013;
          background-image: linear-gradient(#101013, #101013);
          color: #f4f4f0;
          padding: 14px 18px;
          border: 2px solid #101013;
          border-bottom: 3px solid #ff4d1c;
        "
      >
        <tr>
          <td style="vertical-align: middle">
            <span
              style="
                font-family: monospace, 'Courier New', Courier;
                font-size: 11px;
                font-weight: 800;
                letter-spacing: 2px;
                text-transform: uppercase;
                color: #b8e62e;
              "
              >APP UPDATE &middot; ${safeVersion}</span
            >
          </td>
          <td style="text-align: right; vertical-align: middle">
            <span
              style="
                font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, sans-serif;
                font-weight: 900;
                font-size: 13px;
                letter-spacing: 0.5px;
                color: #ffffff;
              "
              >RYMTHOS</span
            ><span
              style="
                color: #ff4d1c;
                font-weight: 800;
                font-size: 10px;
                vertical-align: top;
                margin-left: 2px;
              "
              >&reg;DEV</span
            >
          </td>
        </tr>
      </table>

      <!-- Main Brutalist Container -->
      <div
        class="main-card"
        style="
          background-color: #ffffff;
          background-image: linear-gradient(#ffffff, #ffffff);
          border: 2px solid #101013;
          border-top: 0;
          padding: 24px 20px;
          box-shadow: 5px 5px 0 #101013;
        "
      >
        <!-- Headline -->
        <h1
          class="dark-text"
          style="
            margin: 0 0 8px;
            color: #101013;
            font-size: 20px;
            line-height: 1.25;
            font-weight: 800;
            letter-spacing: -0.5px;
          "
        >
          Assalamu Alaikum${greetingSuffix}
        </h1>

        <p class="dark-text" style="color: #2b2b28; font-size: 14px; line-height: 1.5; margin: 0 0 16px">
          ${safeNote}
        </p>

        <!-- WHAT'S FIXED CARD (Concise & Minimal) -->
        <div
          class="update-card"
          style="
            background-color: #fafaf7;
            background-image: linear-gradient(#fafaf7, #fafaf7);
            border: 2px solid #101013;
            box-shadow: 4px 4px 0 #101013;
            padding: 16px 16px 14px;
            margin: 16px 0 20px;
          "
        >
          <!-- Header Bar -->
          <div style="margin-bottom: 12px; border-bottom: 2px dashed #101013; padding-bottom: 8px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="vertical-align: middle">
                  <span
                    class="dark-text"
                    style="
                      font-family: monospace, 'Courier New', Courier;
                      font-size: 11px;
                      font-weight: 800;
                      letter-spacing: 1.5px;
                      color: #101013;
                      text-transform: uppercase;
                    "
                  >
                    ✨ WHAT&rsquo;S FIXED &amp; UPDATED
                  </span>
                </td>
                <td style="text-align: right; vertical-align: middle">
                  <span
                    style="
                      background-color: #101013;
                      color: #b8e62e;
                      font-size: 10px;
                      font-weight: 800;
                      padding: 2px 7px;
                      border-radius: 2px;
                      font-family: monospace;
                      letter-spacing: 0.5px;
                    "
                  >
                    ${safeVersion}
                  </span>
                </td>
              </tr>
            </table>
          </div>

          <!-- Item 1: Battery Optimization -->
          <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 10px; width: 100%">
            <tr>
              <td style="vertical-align: top; width: 22px; padding-right: 8px; font-size: 14px; line-height: 1.3">
                🔋
              </td>
              <td style="vertical-align: top">
                <div class="dark-text" style="color: #101013; font-weight: 800; font-size: 13px; line-height: 1.3">
                  Battery Optimization Problem Fixed
                </div>
              </td>
            </tr>
          </table>

          <!-- Item 2: Salah Card Changes -->
          <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 10px; width: 100%">
            <tr>
              <td style="vertical-align: top; width: 22px; padding-right: 8px; font-size: 14px; line-height: 1.3">
                🕌
              </td>
              <td style="vertical-align: top">
                <div class="dark-text" style="color: #101013; font-weight: 800; font-size: 13px; line-height: 1.3">
                  Changes in the Salah Card
                </div>
              </td>
            </tr>
          </table>

          <!-- Item 3: Enhanced UI -->
          <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 10px; width: 100%">
            <tr>
              <td style="vertical-align: top; width: 22px; padding-right: 8px; font-size: 14px; line-height: 1.3">
                ✨
              </td>
              <td style="vertical-align: top">
                <div class="dark-text" style="color: #101013; font-weight: 800; font-size: 13px; line-height: 1.3">
                  Enhanced UI &amp; Visuals
                </div>
              </td>
            </tr>
          </table>

          <!-- Item 4: Other Fixes -->
          <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 0; width: 100%">
            <tr>
              <td style="vertical-align: top; width: 22px; padding-right: 8px; font-size: 14px; line-height: 1.3">
                🛠️
              </td>
              <td style="vertical-align: top">
                <div class="dark-text" style="color: #101013; font-weight: 800; font-size: 13px; line-height: 1.3">
                  Other Bug Fixes &amp; Stability Improvements
                </div>
              </td>
            </tr>
          </table>
        </div>

        <!-- PRIMARY ACTION: Update on Google Play Button -->
        <div style="margin: 18px 0 16px">
          <a
            class="update-btn"
            href="${playstoreLink}"
            target="_blank"
            style="
              background-color: #b8e62e;
              background-image: linear-gradient(#b8e62e, #b8e62e);
              color: #101013;
              display: block;
              padding: 13px 16px;
              text-decoration: none;
              border: 2px solid #101013;
              box-shadow: 4px 4px 0 #ff4d1c;
              text-align: center;
              font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            "
          >
            <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto">
              <tr>
                <td style="vertical-align: middle; padding-right: 12px; line-height: 0">
                  <img
                    src="https://fonts.gstatic.com/s/i/productlogos/play_prism/v8/web-96dp/logo_play_prism_color_2x_web_96dp.png"
                    width="28"
                    height="28"
                    alt="Google Play"
                    style="display: block; width: 28px; height: 28px; border: 0;"
                  />
                </td>
                <td style="vertical-align: middle; text-align: left">
                  <div class="dark-text" style="color: #101013; font-weight: 800; font-size: 10px; letter-spacing: 1.2px; text-transform: uppercase; line-height: 1.1">
                    INSTALL UPDATE ON
                  </div>
                  <div class="dark-text" style="color: #101013; font-weight: 900; font-size: 17px; letter-spacing: 0.3px; line-height: 1.15; margin-top: 1px">
                    Google Play
                  </div>
                  <div class="dark-text" style="color: #101013; font-size: 11px; font-weight: 800; margin-top: 2px; letter-spacing: 0.3px">
                    Tap to update to ${safeVersion} &rarr;
                  </div>
                </td>
              </tr>
            </table>
          </a>
        </div>

        <!-- Minimal Testing Streak Callout -->
        <div
          class="checklist-box"
          style="
            background-color: #fafaf7;
            background-image: linear-gradient(#fafaf7, #fafaf7);
            border-left: 3px solid #ff4d1c;
            padding: 10px 12px;
            margin: 16px 0 20px;
            font-size: 12px;
            line-height: 1.5;
            color: #2b2b28;
          "
        >
          <b>📌 Note:</b> Please install this update to maintain your continuous 14-day test streak on Google Play.
        </div>

        <!-- Contact Founder Section -->
        <div style="padding-top: 16px; border-top: 2px dashed #e2e2dc">
          <div
            class="dark-text"
            style="
              font-family: monospace, 'Courier New', Courier;
              font-size: 11px;
              font-weight: 800;
              letter-spacing: 1.5px;
              text-transform: uppercase;
              color: #101013;
              margin-bottom: 10px;
            "
          >
            CONTACT FOUNDER:
          </div>

          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="padding: 0 5px 0 0; width: 50%; vertical-align: top">
                <a
                  class="whatsapp-btn"
                  href="https://wa.me/8801400788738"
                  target="_blank"
                  style="
                    background-color: #25d366;
                    background-image: linear-gradient(#25d366, #25d366);
                    color: #ffffff;
                    display: block;
                    padding: 10px 12px;
                    text-decoration: none;
                    border: 2px solid #101013;
                    box-shadow: 3px 3px 0 #101013;
                    text-align: center;
                    font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                  "
                >
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto">
                    <tr>
                      <td style="vertical-align: middle; padding-right: 8px; line-height: 0">
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/120px-WhatsApp.svg.png"
                          width="16"
                          height="16"
                          alt="WhatsApp"
                          style="display: block; width: 16px; height: 16px; border: 0;"
                        />
                      </td>
                      <td style="vertical-align: middle; text-align: left; white-space: nowrap">
                        <span style="color: #ffffff; font-weight: 800; font-size: 12px; letter-spacing: 0.3px">
                          WhatsApp
                        </span>
                      </td>
                    </tr>
                  </table>
                </a>
              </td>
              <td style="padding: 0 0 0 5px; width: 50%; vertical-align: top">
                <a
                  class="site-btn"
                  href="https://rymthos.dev"
                  target="_blank"
                  style="
                    background-color: #ffffff;
                    background-image: linear-gradient(#ffffff, #ffffff);
                    color: #101013;
                    display: block;
                    padding: 10px 12px;
                    text-decoration: none;
                    border: 2px solid #101013;
                    box-shadow: 3px 3px 0 #101013;
                    text-align: center;
                    font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                  "
                >
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto">
                    <tr>
                      <td style="vertical-align: middle; padding-right: 8px; line-height: 0">
                        <span style="font-size: 15px; line-height: 1;">🌐</span>
                      </td>
                      <td style="vertical-align: middle; text-align: left; white-space: nowrap">
                        <span class="dark-text" style="color: #101013; font-weight: 800; font-size: 12px; letter-spacing: 0.3px">
                          rymthos.dev
                        </span>
                      </td>
                    </tr>
                  </table>
                </a>
              </td>
            </tr>
          </table>
        </div>

        <!-- Founder Signature Block -->
        <div style="margin-top: 20px; padding-top: 16px; border-top: 1px dashed #d1d5db">
          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="vertical-align: middle; width: 40px; padding-right: 10px">
                <div
                  style="
                    width: 40px;
                    height: 40px;
                    background-color: #101013;
                    border: 1px solid #101013;
                    text-align: center;
                    line-height: 40px;
                    color: #b8e62e;
                    font-weight: 900;
                    font-size: 15px;
                  "
                >
                  MB
                </div>
              </td>
              <td style="vertical-align: middle">
                <div class="dark-text" style="font-weight: 800; font-size: 13px; color: #101013; line-height: 1.2">
                  Md. Billal Hossain
                </div>
                <div style="font-size: 11px; color: #6b7280; margin-top: 2px">
                  Founder &middot; <a href="https://rymthos.dev" style="color: #ff4d1c; text-decoration: none; font-weight: 700">rymthos.dev</a>
                </div>
              </td>
            </tr>
          </table>
        </div>
      </div>

      <!-- Minimal Footer -->
      <div style="text-align: center; padding: 16px 10px; font-size: 11px; color: #71717a; line-height: 1.4">
        Dispatched via Rymthos Dev &middot; Salah Companion Testing Channel
      </div>
    </div>
  </body>
</html>`;
}
