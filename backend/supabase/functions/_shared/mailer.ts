// Rymthos Dev — Multi-Provider Mailer Utility
// Supports Resend HTTP API and Gmail SMTP (Nodemailer) with graceful diagnostics.

import { SECRETS } from './secrets.ts';

export interface SendEmailPayload {
  to: string;
  toName?: string;
  subject: string;
  html: string;
  from?: string;
}

export interface SendEmailResult {
  success: boolean;
  messageId?: string;
  provider: 'resend' | 'gmail' | 'none';
  error?: string;
}

export async function sendEmail(payload: SendEmailPayload): Promise<SendEmailResult> {
  const resendApiKey = Deno.env.get('RESEND_API_KEY') || SECRETS.RESEND_API_KEY;
  const gmailUser =
    Deno.env.get('GMAIL_APP_USER') || SECRETS.GMAIL_APP_USER || 'contact@rymthos.dev';
  const gmailPass = Deno.env.get('GMAIL_APP_PASSWORD') || SECRETS.GMAIL_APP_PASSWORD;

  // 1. Primary: Resend HTTP API
  if (resendApiKey) {
    try {
      const fromAddress =
        payload.from || 'Md. Billal Hossain — Rymthos Dev <onboarding@resend.dev>';
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: fromAddress,
          to: payload.to,
          subject: payload.subject,
          html: payload.html,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.id) {
        return { success: true, messageId: data.id, provider: 'resend' };
      }

      // If Resend failed with domain/sender restriction, record error but try fallback
      console.warn('Resend API returned non-200:', res.status, data);
      if (!gmailPass) {
        return {
          success: false,
          provider: 'resend',
          error: data?.message || `Resend HTTP ${res.status}`,
        };
      }
    } catch (e: unknown) {
      const errStr = e instanceof Error ? e.message : String(e);
      console.error('Resend API error:', errStr);
      if (!gmailPass) {
        return { success: false, provider: 'resend', error: errStr };
      }
    }
  }

  // 2. Secondary: Gmail SMTP via nodemailer
  if (gmailPass && gmailUser) {
    try {
      // Dynamic import to support Deno runtime
      const nodemailer = await import('npm:nodemailer@6.9.16');
      const transporter = nodemailer.default.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      const info = await transporter.sendMail({
        from: `Md. Billal Hossain — Rymthos Dev <${gmailUser}>`,
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
      });

      return {
        success: true,
        messageId: info.messageId,
        provider: 'gmail',
      };
    } catch (e: unknown) {
      const errStr = e instanceof Error ? e.message : String(e);
      console.error('Gmail SMTP error:', errStr);
      return { success: false, provider: 'gmail', error: errStr };
    }
  }

  return {
    success: false,
    provider: 'none',
    error:
      'No email service credentials configured. Please set RESEND_API_KEY or GMAIL_APP_PASSWORD in Supabase Edge Secrets.',
  };
}
