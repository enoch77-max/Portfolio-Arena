import { API_ENDPOINT, WEB3FORMS_KEY } from './lead';

export interface BriefInput {
  name: string;
  email: string;
  type: string;
  budget: string;
  message: string;
}

/**
 * Delivers a project brief. Tries the studio backend first; if that is not
 * configured or does not accept the lead, falls back to the independent form
 * inbox. Returns false when neither accepted it, so the caller can offer
 * WhatsApp / email instead. Used by the contact form and the project builder.
 */
export async function deliverBrief(brief: BriefInput): Promise<boolean> {
  let delivered = false;

  if (API_ENDPOINT) {
    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...brief, kind: 'project' }),
      });
      if (response.ok) delivered = true;
    } catch {
      /* try the independent inbox below */
    }
  }

  if (!delivered && WEB3FORMS_KEY) {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Project enquiry: ${brief.type} (${brief.name})`,
          from_name: brief.name,
          email: brief.email,
          project_type: brief.type,
          budget: brief.budget,
          message: brief.message,
        }),
      });
      if (response.ok) delivered = true;
    } catch {
      /* caller offers a manual channel */
    }
  }

  return delivered;
}
