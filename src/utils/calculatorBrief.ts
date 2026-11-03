export interface CalculatorAddon {
  name: string;
  usd: number;
  bdt: number;
}

export interface CalculatorEstimateData {
  typeKey: 'website' | 'ecommerce' | 'mobile' | 'webapp';
  typeLabel: string;
  planName: string;
  planPriceUsd: number;
  planPriceBdt: number;
  currency: 'USD' | 'BDT';
  addons: CalculatorAddon[];
  careName: string;
  carePriceUsd: number;
  carePriceBdt: number;
  careDesc: string;
  hostingLabel: string;
  hostingPriceUsd: number;
  hostingPriceBdt: number;
  hasBusinessEmail: boolean;
  emailPriceUsd: number;
  emailPriceBdt: number;
  billing: 'mo' | 'yr';
  buildTotal: number;
  runningTotal: number;
}

export interface FormBriefPayload {
  type: string;
  budget: string;
  message: string;
  estimate?: {
    typeLabel: string;
    planName: string;
    buildTotalFormatted: string;
    runningTotalFormatted: string;
    addonsCount: number;
    addonsNames: string[];
    careName: string;
    currency: 'USD' | 'BDT';
  };
}

export function formatCalculatorBrief(data: CalculatorEstimateData): {
  briefPayload: FormBriefPayload;
  whatsappMessage: string;
  emailSubject: string;
  emailBody: string;
} {
  const sym = data.currency === 'USD' ? '$' : '৳';
  const getP = (usd: number, bdt: number) => (data.currency === 'USD' ? usd : bdt);

  const buildTotalStr = `${sym}${data.buildTotal.toLocaleString()} ${data.currency}`;
  const runningTotalStr = `${sym}${Math.round(data.runningTotal).toLocaleString()}/${data.billing}`;

  // Map type to Contact form dropdown option:
  // Options in Contact.tsx: ['Website', 'E-Commerce', 'Mobile App', 'Web App', 'AI System', 'Other']
  const typeMap: Record<CalculatorEstimateData['typeKey'], string> = {
    website: 'Website',
    ecommerce: 'E-Commerce',
    mobile: 'Mobile App',
    webapp: 'Web App',
  };
  const mappedType = typeMap[data.typeKey] || 'Website';

  // Map build price in USD equivalent to contact form budget dropdown
  // Options: ['Under $200', '$200–$500', '$500–$1,000', '$1,000–$2,500', '$2,500+']
  const usdEquivalent = data.currency === 'USD' ? data.buildTotal : data.buildTotal / 115;
  let mappedBudget = '$200–$500';
  if (usdEquivalent < 200) {
    mappedBudget = 'Under $200';
  } else if (usdEquivalent <= 500) {
    mappedBudget = '$200–$500';
  } else if (usdEquivalent <= 1000) {
    mappedBudget = '$500–$1,000';
  } else if (usdEquivalent <= 2500) {
    mappedBudget = '$1,000–$2,500';
  } else {
    mappedBudget = '$2,500+';
  }

  // Format add-ons list
  const addonLines =
    data.addons.length > 0
      ? data.addons
          .map((a) => `  • ${a.name} (+${sym}${getP(a.usd, a.bdt).toLocaleString()})`)
          .join('\n')
      : '  • None (Base configuration)';

  const addonShortList =
    data.addons.length > 0
      ? data.addons.map((a) => a.name).join(', ')
      : 'None';

  // Formatted structured message for textarea and lead storage
  const structuredMessage = [
    `📋 PROJECT BRIEF & ESTIMATE (Captured from Calculator)`,
    `═══════════════════════════════════════════`,
    `• Service: ${data.typeLabel} — ${data.planName} Tier`,
    `• Estimated One-Time Build: ${buildTotalStr}`,
    `• Estimated Ongoing Infrastructure: ${runningTotalStr}`,
    ``,
    `⚙️ CONFIGURED SPECIFICATIONS:`,
    `• Base Plan: ${data.planName} (${sym}${getP(data.planPriceUsd, data.planPriceBdt).toLocaleString()})`,
    `• Selected Add-ons (${data.addons.length}):`,
    addonLines,
    `• Care & Maintenance: ${data.careName}${
      data.carePriceUsd > 0
        ? ` (+${sym}${getP(data.carePriceUsd, data.carePriceBdt).toLocaleString()}/mo)`
        : ''
    } — ${data.careDesc}`,
    `• Cloud Infrastructure: ${data.hostingLabel} (~${sym}${getP(data.hostingPriceUsd, data.hostingPriceBdt).toLocaleString()}/mo)`,
    `• Business Email: ${
      data.hasBusinessEmail
        ? `Yes (~${sym}${getP(data.emailPriceUsd, data.emailPriceBdt).toLocaleString()}/seat/mo)`
        : 'Not requested'
    }`,
    `• Billing Cycle: ${data.billing === 'yr' ? 'Yearly (includes 2 months care discount)' : 'Monthly'}`,
    `═══════════════════════════════════════════`,
    `💬 PROJECT VISION & REQUIREMENTS:`,
    `(Please feel free to add your brand details, specific goals, target launch date, or reference links here)`,
  ].join('\n');

  // WhatsApp message (conversational and clean)
  const whatsappMessage = [
    `Hi Rymthos Dev,`,
    ``,
    `I've configured an estimate on your calculator for a *${data.typeLabel}* and would like to proceed with an exact quote.`,
    ``,
    `📋 *ESTIMATE SUMMARY*`,
    `• *Service:* ${data.typeLabel} (${data.planName} Tier)`,
    `• *Estimated Build:* ${buildTotalStr}`,
    `• *Ongoing Cost:* ${runningTotalStr}`,
    ``,
    `⚙️ *Configured Options:*`,
    `• *Base Plan:* ${data.planName}`,
    `• *Add-ons:* ${addonShortList}`,
    `• *After-Launch Care:* ${data.careName}`,
    `• *Infrastructure:* ${data.hostingLabel}`,
    `• *Business Email:* ${data.hasBusinessEmail ? 'Included' : 'Not needed'}`,
    ``,
    `Let's discuss the scope and timeline!`,
  ].join('\n');

  // Email subject & body
  const emailSubject = `Project Quote Request: ${data.typeLabel} (${data.planName}) — Rymthos Dev`;
  const emailBody = [
    `Hi Rymthos Dev Team,`,
    ``,
    `I configured an estimate using your project calculator and would like to receive an exact, fixed quote.`,
    ``,
    `=============================`,
    `ESTIMATE OVERVIEW`,
    `=============================`,
    `• Service: ${data.typeLabel} (${data.planName} Tier)`,
    `• Estimated One-Time Build: ${buildTotalStr}`,
    `• Estimated Ongoing Infrastructure: ${runningTotalStr}`,
    ``,
    `CONFIGURED SPECIFICATIONS:`,
    `• Base Plan: ${data.planName} (${sym}${getP(data.planPriceUsd, data.planPriceBdt).toLocaleString()})`,
    `• Add-ons (${data.addons.length}): ${addonShortList}`,
    `• After-Launch Care: ${data.careName} (${data.careDesc})`,
    `• Cloud Infrastructure: ${data.hostingLabel}`,
    `• Business Email: ${data.hasBusinessEmail ? 'Yes' : 'No'}`,
    `• Billing Cycle: ${data.billing === 'yr' ? 'Yearly' : 'Monthly'}`,
    ``,
    `=============================`,
    `ADDITIONAL PROJECT NOTES:`,
    `[Feel free to add your project background, desired timeline, or reference links]`,
    ``,
    `Best regards,`,
  ].join('\n');

  return {
    briefPayload: {
      type: mappedType,
      budget: mappedBudget,
      message: structuredMessage,
      estimate: {
        typeLabel: data.typeLabel,
        planName: data.planName,
        buildTotalFormatted: buildTotalStr,
        runningTotalFormatted: runningTotalStr,
        addonsCount: data.addons.length,
        addonsNames: data.addons.map((a) => a.name),
        careName: data.careName,
        currency: data.currency,
      },
    },
    whatsappMessage,
    emailSubject,
    emailBody,
  };
}
