'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { Inhalt } from '@/components/vollmacht/Blatt';
import { Nein, beende, entscheide, lerne, neuerSchluessel, schreibe } from '@/lib/vollmacht-server';
import { inhaber } from './wer';

async function tun<T extends object>(was: (mail: string) => Promise<T | void>): Promise<Partial<T> & { fehler?: string }> {
  const mail = await inhaber();
  try {
    const r = await was(mail);
    revalidatePath('/owner/vollmacht', 'layout');
    return (r ?? {}) as Partial<T>;
  } catch (e) {
    if (e instanceof Nein) return { fehler: e.message } as Partial<T> & { fehler: string };
    throw e;
  }
}
export async function schreibeAction(id: string | null, b: Inhalt & { unterschrift: string }, fuer?: 'helfer' | 'mora') {
  return tun(async (mail): Promise<{ id: string; schluessel?: string }> => schreibe(mail, id, b, fuer));
}
export async function schluesselAction(id: string) { return tun(async (mail) => ({ schluessel: await neuerSchluessel(mail, id) })); }
export async function entscheideAction(id: string, ja: boolean, unterschrift?: string) { return tun((mail) => entscheide(mail, id, ja, unterschrift)); }
export async function lerneAction(id: string, schluessel: string, ja: boolean) { return tun((mail) => lerne(mail, id, schluessel, ja)); }
export async function beendeAction(f: FormData) {
  await tun((mail) => beende(mail, String(f.get('id'))));
  redirect('/owner/vollmacht');
}
