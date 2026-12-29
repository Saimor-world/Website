import { euro } from '@/lib/domain-markt';
import { schicke } from '@/lib/owner-mail';

/** Sagt Marius Bescheid, dass ein Angebot da ist. Ohne Mailadresse und Text des Käufers, die stehen nur hinter dem Login. */
export async function meldeAngebot(a: { domain: string; price: number }, env: Record<string, string | undefined> = process.env) {
  return schicke(env.MARKT_MAIL_AN || 'contact@saimor.world', `${euro(a.price)} für ${a.domain}.xyz`,
    `Jemand bietet ${euro(a.price)} für ${a.domain}.xyz.\n\nAnsehen und antworten:\nhttps://owner.saimor.world/owner/xyz`, env);
}
