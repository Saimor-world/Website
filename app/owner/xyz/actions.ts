'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import type { Stand } from '@/lib/domain-markt';
import { Hinweis, abbrechen, antworten, weiter } from '@/lib/domain-markt-server';

async function tun(was: () => Promise<void>) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== 'owner') redirect('/login?callbackUrl=/owner/xyz');
  let hinweis = '';
  try { await was(); } catch (e) {
    if (!(e instanceof Hinweis)) throw e;
    hinweis = e.art;
  }
  revalidatePath('/owner/xyz');
  redirect(hinweis ? `/owner/xyz?hinweis=${hinweis}` : '/owner/xyz');
}
export async function zusagenAction(f: FormData) { await tun(() => antworten(String(f.get('id')), true)); }
export async function ablehnenAction(f: FormData) { await tun(() => antworten(String(f.get('id')), false)); }
export async function weiterAction(f: FormData) { await tun(() => weiter(String(f.get('id')), String(f.get('von')) as Stand)); }
export async function abbrechenAction(f: FormData) { await tun(() => abbrechen(String(f.get('id')))); }
