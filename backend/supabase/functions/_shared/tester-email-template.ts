// Rymthos Dev — Branded Minimal HTML Email Generator for App Beta Testers
// Matches the exact Neo-Brutalist design language of the Rymthos Dev Portfolio site.
// Hardened against Dark Mode auto-conversion across Apple Mail, Gmail, and Outlook.

export interface TesterEmailOptions {
  testerName: string;
  testerEmail: string;
  appName?: string;
  internalTestLink?: string;
  closedTestLink?: string;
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

export function generateTesterEmailHtml(opts: TesterEmailOptions): string {
  const safeName = opts.testerName ? escapeHtml(opts.testerName) : '';
  const greetingSuffix = safeName ? ', ' + safeName : '';
  const safeAppName = escapeHtml(opts.appName || 'Salah Companion');
  const playstoreLink =
    opts.playstoreLink ||
    'https://play.google.com/store/apps/details?id=com.rymthos.salahcompanion';
  const closedLink =
    opts.closedTestLink || 'https://play.google.com/apps/testing/com.rymthos.salahcompanion';
  const safeNote = opts.personalizedNote
    ? escapeHtml(opts.personalizedNote)
    : 'Please help us test <b>' +
      safeAppName +
      '</b> on Android. Google Play requires 12 testers to keep the app installed for <b>14 continuous days</b> to approve our release.';

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeAppName} — Google Play Testing Invitation</title>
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
        .pipeline-card {
          background-color: #fafaf7 !important;
          background-image: linear-gradient(#fafaf7, #fafaf7) !important;
          color: #101013 !important;
        }
        .step1-btn {
          background-color: #101013 !important;
          background-image: linear-gradient(#101013, #101013) !important;
          color: #ffffff !important;
        }
        .step2-btn {
          background-color: #b8e62e !important;
          background-image: linear-gradient(#b8e62e, #b8e62e) !important;
          color: #101013 !important;
        }
        .guide-box {
          background-color: #fff9f5 !important;
          background-image: linear-gradient(#fff9f5, #fff9f5) !important;
          color: #101013 !important;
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
      [data-ogsc] .pipeline-card,
      [data-ogsb] .pipeline-card {
        background-color: #fafaf7 !important;
        color: #101013 !important;
      }
      [data-ogsc] .step1-btn,
      [data-ogsb] .step1-btn {
        background-color: #101013 !important;
        color: #ffffff !important;
      }
      [data-ogsc] .step2-btn,
      [data-ogsb] .step2-btn {
        background-color: #b8e62e !important;
        color: #101013 !important;
      }
      [data-ogsc] .guide-box,
      [data-ogsb] .guide-box {
        background-color: #fff9f5 !important;
        color: #101013 !important;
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
      padding: 30px 15px;
      background-color: #f4f4f0;
      background-image: linear-gradient(#f4f4f0, #f4f4f0);
      font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #101013;
      -webkit-font-smoothing: antialiased;
      -webkit-text-size-adjust: 100%;
    "
  >
    <div style="max-width: 560px; margin: 0 auto">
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
          padding: 16px 20px;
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
              >BETA TESTING PORTAL</span
            >
          </td>
          <td style="text-align: right; vertical-align: middle">
            <span
              style="
                font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, sans-serif;
                font-weight: 900;
                font-size: 14px;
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
          padding: 28px 24px;
          box-shadow: 5px 5px 0 #101013;
        "
      >
        <!-- Headline with Assalamu Alaikum -->
        <h1
          class="dark-text"
          style="
            margin: 0 0 12px;
            color: #101013;
            font-size: 22px;
            line-height: 1.25;
            font-weight: 800;
            letter-spacing: -0.5px;
          "
        >
          Assalamu Alaikum${greetingSuffix}
        </h1>

        <p class="dark-text" style="color: #2b2b28; font-size: 15px; line-height: 1.6; margin: 0 0 20px">
          ${safeNote}
        </p>

        <!-- 2-STEP SETUP PIPELINE (Strict Portfolio Design Language) -->
        <div
          class="pipeline-card"
          style="
            background-color: #fafaf7;
            background-image: linear-gradient(#fafaf7, #fafaf7);
            border: 2px solid #101013;
            box-shadow: 4px 4px 0 #101013;
            padding: 18px 18px 20px;
            margin: 22px 0 24px;
          "
        >
          <!-- Pipeline Header Bar -->
          <div style="margin-bottom: 16px; border-bottom: 2px dashed #101013; padding-bottom: 10px;">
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
                    ⚡ 2-STEP SETUP PROCESS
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
                    ~1 MINUTE
                  </span>
                </td>
              </tr>
            </table>
          </div>

          <!-- STEP 1: Web Opt-In -->
          <div style="margin-bottom: 16px;">
            <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 6px;">
              <tr>
                <td style="vertical-align: middle; padding-right: 8px;">
                  <span
                    style="
                      background-color: #101013;
                      color: #b8e62e;
                      font-weight: 800;
                      font-size: 11px;
                      padding: 2px 7px;
                      display: inline-block;
                      letter-spacing: 0.5px;
                      font-family: monospace;
                    "
                  >STEP 1</span>
                </td>
                <td style="vertical-align: middle;">
                  <span class="dark-text" style="font-size: 13px; font-weight: 800; color: #101013;">
                    Opt-In as Beta Tester on Web
                  </span>
                </td>
              </tr>
            </table>

            <div style="font-size: 12px; color: #52525b; line-height: 1.45; margin-bottom: 8px;">
              Google requires your Google account to register first before it allows downloading the private beta:
            </div>

            <!-- Button 1: Join Early Access (Portfolio Obsidian Black + Cyber Lime Shadow) -->
            <a
              class="step1-btn"
              href="${closedLink}"
              target="_blank"
              style="
                background-color: #101013;
                background-image: linear-gradient(#101013, #101013);
                color: #ffffff;
                display: block;
                padding: 14px 18px;
                text-decoration: none;
                border: 2px solid #101013;
                box-shadow: 4px 4px 0 #b8e62e;
                text-align: center;
                font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
              "
            >
              <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                <tr>
                  <td style="vertical-align: middle; padding-right: 10px; line-height: 0;">
                    <span style="font-size: 20px; line-height: 1;">👉</span>
                  </td>
                  <td style="vertical-align: middle; text-align: left;">
                    <div style="color: #ffffff; font-weight: 900; font-size: 15px; letter-spacing: 0.5px; text-transform: uppercase; line-height: 1.2;">
                      JOIN FOR EARLY ACCESS
                    </div>
                    <div style="color: #b8e62e; font-size: 11px; font-weight: 700; margin-top: 3px; letter-spacing: 0.3px;">
                      Step 1 &middot; Tap here &amp; then tap &ldquo;Become a tester&rdquo;
                    </div>
                  </td>
                </tr>
              </table>
            </a>

            <!-- Step 1 Guidance Callout (Portfolio Warm Paper + Flame Orange Dashed Border) -->
            <div
              class="guide-box"
              style="
                background-color: #fff9f5;
                background-image: linear-gradient(#fff9f5, #fff9f5);
                border: 1px dashed #ff4d1c;
                padding: 10px 12px;
                margin-top: 10px;
                font-size: 12px;
                line-height: 1.5;
                color: #101013;
              "
            >
              <span style="font-weight: 800; color: #ff4d1c;">💡 IMPORTANT NEXT STEP:</span>
              When Google opens, tap the blue button that says <b>&ldquo;Become a tester&rdquo;</b>. <i>(If it already says &ldquo;You are already a tester&rdquo;, jump directly to Step 2 below.)</i>
            </div>
          </div>

          <!-- Flow Downward Indicator -->
          <div style="text-align: center; margin: 14px 0 16px; color: #101013; font-size: 18px; font-weight: 900; line-height: 1;">
            &darr;
          </div>

          <!-- STEP 2: Install from Play Store -->
          <div>
            <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 6px;">
              <tr>
                <td style="vertical-align: middle; padding-right: 8px;">
                  <span
                    style="
                      background-color: #101013;
                      color: #b8e62e;
                      font-weight: 800;
                      font-size: 11px;
                      padding: 2px 7px;
                      display: inline-block;
                      letter-spacing: 0.5px;
                      font-family: monospace;
                    "
                  >STEP 2</span>
                </td>
                <td style="vertical-align: middle;">
                  <span class="dark-text" style="font-size: 13px; font-weight: 800; color: #101013;">
                    Install App from Google Play
                  </span>
                </td>
              </tr>
            </table>

            <div style="font-size: 12px; color: #52525b; line-height: 1.45; margin-bottom: 8px;">
              Now that your account is registered, open the Play Store to download the build:
            </div>

            <!-- Button 2: Install on Google Play (Portfolio Cyber Lime #b8e62e + Play Store Icon + 100% High-Contrast Black #101013 Text) -->
            <a
              class="step2-btn"
              href="${playstoreLink}"
              target="_blank"
              style="
                background-color: #b8e62e;
                background-image: linear-gradient(#b8e62e, #b8e62e);
                color: #101013;
                display: block;
                padding: 14px 18px;
                text-decoration: none;
                border: 2px solid #101013;
                box-shadow: 4px 4px 0 #ff4d1c;
                text-align: center;
                font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
              "
            >
              <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                <tr>
                  <td style="vertical-align: middle; padding-right: 12px; line-height: 0;">
                    <img
                      src="https://fonts.gstatic.com/s/i/productlogos/play_prism/v8/web-96dp/logo_play_prism_color_2x_web_96dp.png"
                      width="28"
                      height="28"
                      alt="Google Play"
                      style="display: block; width: 28px; height: 28px; border: 0;"
                    />
                  </td>
                  <td style="vertical-align: middle; text-align: left;">
                    <div class="dark-text" style="color: #101013; font-weight: 900; font-size: 15px; letter-spacing: 0.5px; text-transform: uppercase; line-height: 1.2;">
                      INSTALL ON GOOGLE PLAY
                    </div>
                    <div class="dark-text" style="color: #101013; font-size: 11px; font-weight: 800; margin-top: 3px; letter-spacing: 0.3px;">
                      Step 2 &middot; Direct App Download
                    </div>
                  </td>
                </tr>
              </table>
            </a>

            <!-- Step 2 Guidance Callout (Portfolio Warm Paper + Flame Orange Dashed Border) -->
            <div
              class="guide-box"
              style="
                background-color: #fff9f5;
                background-image: linear-gradient(#fff9f5, #fff9f5);
                border: 1px dashed #ff4d1c;
                padding: 10px 12px;
                margin-top: 10px;
                font-size: 12px;
                line-height: 1.5;
                color: #101013;
              "
            >
              <span style="font-weight: 800; color: #ff4d1c;">💡 ACTION IN PLAY STORE:</span>
              Tap <b>&ldquo;Install&rdquo;</b>, open the app, and <b>keep it installed for 14 continuous days</b>.
            </div>
          </div>
        </div>

        <!-- Testing Requirement Reminder Box (Portfolio Paper + Flame Orange accent) -->
        <div
          class="checklist-box"
          style="
            background-color: #fafaf7;
            background-image: linear-gradient(#fafaf7, #fafaf7);
            border-left: 3px solid #ff4d1c;
            padding: 12px 14px;
            margin: 18px 0 24px;
            font-size: 12px;
            line-height: 1.55;
            color: #2b2b28;
          "
        >
          <b>📌 Testing Checklist:</b><br />
          &bull; <b>Keep installed:</b> Leave Salah Companion installed for 14 continuous days.<br />
          &bull; <b>Quick check:</b> Open the app once daily to verify prayer times &amp; adhan notifications.<br />
          &bull; <b>Feedback:</b> Found any bug or calculation offset? Reply directly to this email or message on WhatsApp.
        </div>

        <!-- Contact Founder Section with Dedicated Icon Buttons -->
        <div style="padding-top: 18px; border-top: 2px dashed #e2e2dc">
          <div
            class="dark-text"
            style="
              font-family: monospace, 'Courier New', Courier;
              font-size: 11px;
              font-weight: 800;
              letter-spacing: 1.5px;
              text-transform: uppercase;
              color: #101013;
              margin-bottom: 12px;
            "
          >
            CONTACT FOUNDER DIRECTLY:
          </div>

          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="padding: 0 6px 0 0; width: 50%; vertical-align: top">
                <a
                  class="whatsapp-btn"
                  href="https://wa.me/8801400788738"
                  target="_blank"
                  style="
                    background-color: #25d366;
                    background-image: linear-gradient(#25d366, #25d366);
                    color: #ffffff;
                    display: block;
                    padding: 11px 12px;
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
                          width="18"
                          height="18"
                          alt="WhatsApp"
                          style="display: block; width: 18px; height: 18px; border: 0;"
                        />
                      </td>
                      <td style="vertical-align: middle; text-align: left; white-space: nowrap">
                        <span style="color: #ffffff; font-weight: 800; font-size: 13px; letter-spacing: 0.3px">
                          WhatsApp
                        </span>
                      </td>
                    </tr>
                  </table>
                </a>
              </td>
              <td style="padding: 0 0 0 6px; width: 50%; vertical-align: top">
                <a
                  class="site-btn"
                  href="https://rymthos.dev"
                  target="_blank"
                  style="
                    background-color: #ffffff;
                    background-image: linear-gradient(#ffffff, #ffffff);
                    color: #101013;
                    display: block;
                    padding: 11px 12px;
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
                        <span style="font-size: 16px; line-height: 1;">🌐</span>
                      </td>
                      <td style="vertical-align: middle; text-align: left; white-space: nowrap">
                        <span class="dark-text" style="color: #101013; font-weight: 800; font-size: 13px; letter-spacing: 0.3px">
                          rymthos.dev
                        </span>
                      </td>
                    </tr>
                  </table>
                </a>
              </td>
            </tr>
          </table>
          <div style="font-size: 11px; color: #6b7280; margin-top: 8px; line-height: 1.4">
            Direct Line: <b>+880 1400 788738</b> &middot; Quick response for bug reports or testing questions.
          </div>
        </div>

        <!-- Founder Signature Block -->
        <div style="margin-top: 24px; padding-top: 18px; border-top: 1px dashed #d1d5db">
          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="vertical-align: middle; width: 44px; padding-right: 12px">
                <div
                  style="
                    width: 44px;
                    height: 44px;
                    background-color: #101013;
                    border: 1px solid #101013;
                    text-align: center;
                    line-height: 44px;
                    color: #b8e62e;
                    font-weight: 900;
                    font-size: 16px;
                  "
                >
                  MB
                </div>
              </td>
              <td style="vertical-align: middle">
                <div class="dark-text" style="font-weight: 800; font-size: 14px; color: #101013; line-height: 1.2">
                  Md. Billal Hossain
                </div>
                <div style="font-size: 12px; color: #6b7280; margin-top: 2px">
                  Founder &amp; Lead Architect &middot;
                  <a href="https://rymthos.dev" style="color: #ff4d1c; text-decoration: none; font-weight: 700">rymthos.dev</a>
                </div>
              </td>
            </tr>
          </table>
        </div>
      </div>

      <!-- Footer Minimal Metadata -->
      <div style="text-align: center; padding: 20px 10px; font-size: 11px; color: #71717a; line-height: 1.5">
        This automated testing invitation was dispatched via Rymthos Dev Cloud Engine.<br />
        You are receiving this because your email is enrolled in our 14-day Google Play closed test group.
      </div>
    </div>
  </body>
</html>`;
}
