'use client';

import { useFormStatus } from 'react-dom';

/** Ist gesperrt, solange der Klick gespeichert wird. */
export default function Knopf({ hell, children }: { hell?: boolean; children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return <button type="submit" className={hell ? 'hell' : undefined} disabled={pending}>{children}</button>;
}
