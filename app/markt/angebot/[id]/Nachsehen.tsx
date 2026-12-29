'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/** Holt den Stand nach, solange jemand hinsieht. */
export default function Nachsehen() {
  const router = useRouter();
  useEffect(() => {
    const nach = () => { if (!document.hidden) router.refresh(); };
    const t = setInterval(nach, 30000);
    document.addEventListener('visibilitychange', nach);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', nach); };
  }, [router]);
  return null;
}
