import nodemailer from 'nodemailer';
import { Resend } from 'resend';
import { euro } from '@/lib/domain-markt';

/**
 * Sagt Marius Bescheid, dass ein Angebot da ist. Ohne Mailadresse und Text des Käufers, die stehen nur hinter dem Login.
 * Vorschau- und Testfassungen schicken nichts.
 */
export async function meldeAngebot(a: { domain: string; price: number }, env: Record<string, string | undefined> = process.env) {
  if (env.VERCEL_ENV !== 'production') return false;
  const an = env.MARKT_MAIL_AN || 'contact@saimor.world';
  const subject = `${euro(a.price)} für ${a.domain}.xyz`;
  const text = `Jemand bietet ${euro(a.price)} für ${a.domain}.xyz.\n\nAnsehen und antworten:\nhttps://owner.saimor.world/owner/xyz`;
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
