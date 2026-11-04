export interface CalculatorAddon {
  name: string;
  usd: number;
  bdt: number;
}

export interface CalculatorEstimateData {
  typeKey: 'website' | 'ai' | 'ecommerce' | 'mobile' | 'webapp';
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

  const typeMap: Record<CalculatorEstimateData['typeKey'], string> = {
    website: 'Website',
    ai: 'AI System',
    ecommerce: 'E-Commerce',
    mobile: 'Mobile App',
    webapp: 'Web App',
  };

  const usdEquiv =
    data.currency === 'USD' ? data.buildTotal : Math.round(data.buildTotal / 115);

  let budget = '$200–$500';
  if (usdEquiv < 200) budget = 'Under $200';
  else if (usdEquiv <= 500) budget = '$200–$500';
  else if (usdEquiv <= 1000) budget = '$500–$1,000';
  else if (usdEquiv <= 2500) budget = '$1,000–$2,500';
  else budget = '$2,500+';

  const planPriceFormatted = `${sym}${getP(data.planPriceUsd, data.planPriceBdt).toLocaleString()}`;
  const addonsLines =
    data.addons.length > 0
      ? data.addons
          .map((a) => `  • ${a.name} (+${sym}${getP(a.usd, a.bdt).toLocaleString()})`)
          .join('\n')
      : '  • None selected';

  const carePriceFormatted =
    data.carePriceUsd === 0
      ? 'Self-managed ($0)'
      : `${data.careName} (${sym}${getP(data.carePriceUsd, data.carePriceBdt).toLocaleString()}/mo — ${data.careDesc})`;

  const hostingLine = `${data.hostingLabel} (${sym}${getP(data.hostingPriceUsd, data.hostingPriceBdt).toLocaleString()}/mo)${
    data.hasBusinessEmail
      ? ` + Business Email (+${sym}${getP(data.emailPriceUsd, data.emailPriceBdt).toLocaleString()}/mo)`
      : ''
  }`;

  const summaryBlock = [
    `📋 PROJECT BRIEF & ESTIMATE`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `• Category: ${data.typeLabel}`,
    `• Base Package: ${data.planName} (${planPriceFormatted})`,
    `• Selected Add-Ons (${data.addons.length}):`,
    addonsLines,
    `• Care Plan: ${carePriceFormatted}`,
    `• Cloud & Email: ${hostingLine}`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `• Estimated One-Time Build: ${buildTotalStr} (50/50 milestone split)`,
    `• Estimated Running Cost: ${runningTotalStr}`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    ``,
    `Project goals & timeline notes:`,
    ``,
  ].join('\n');

  const whatsappMessage = [
    `Hello Rymthos Dev,`,
    ``,
    `I configured an estimate on the Rymthos website. Please review the scope and next steps:`,
    ``,
    summaryBlock,
  ].join('\n');

  const emailSubject = `Project Estimate: ${data.typeLabel} — ${data.planName} (${buildTotalStr})`;
  const emailBody = whatsappMessage;

  return {
    briefPayload: {
      type: typeMap[data.typeKey],
      budget,
      message: summaryBlock,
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
