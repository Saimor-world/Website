import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

/** Die Mailadresse des angemeldeten Inhabers. Alle anderen landen beim Login. */
export async function inhaber(zurueck = '/owner/vollmacht') {
  const s = await getServerSession(authOptions);
  if (s?.user?.role !== 'owner' || !s.user.email) redirect(`/login?callbackUrl=${zurueck}`);
  return s.user.email.toLowerCase();
}
