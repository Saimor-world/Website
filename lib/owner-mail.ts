import nodemailer from 'nodemailer';
import { Resend } from 'resend';

/** Eine kurze Nachricht an den Inhaber. Vorschau- und Testfassungen schicken nichts. */
export async function schicke(an: string, subject: string, text: string, env: Record<string, string | undefined> = process.env) {
  if (env.VERCEL_ENV !== 'production') return false;
  if (env.RESEND_API_KEY) {
    const { error } = await new Resend(env.RESEND_API_KEY).emails.send({ from: env.RESEND_FROM || 'Saimôr <contact@saimor.world>', to: an, subject, text });
    if (error) throw new Error(`Resend: ${error.message}`);
    return true;
  }
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) return false;
  await nodemailer.createTransport({
    host: env.SMTP_HOST, port: parseInt(env.SMTP_PORT || '587', 10), secure: env.SMTP_SECURE === 'true',
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    tls: { rejectUnauthorized: env.SMTP_REJECT_UNAUTHORIZED !== 'false' },
  }).sendMail({ from: env.SMTP_FROM || env.SMTP_USER, to: an, subject, text });
  return true;
}
