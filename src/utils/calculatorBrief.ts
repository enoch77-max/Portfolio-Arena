/** A project brief handed to the contact form (type, budget band and message). */
export interface FormBriefPayload {
  type: string;
  budget: string;
  message: string;
  estimate?: {
    planName: string;
    buildTotalFormatted: string;
  };
}
