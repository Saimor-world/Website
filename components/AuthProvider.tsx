'use client';

import { SessionProvider } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const path = usePathname();
  // These public pages have no session consumers. Keep the provider for account and entry flows.
  if (/^\/(?:de|en|(?:en\/)?(?:mora|studio|yori)|de\/(?:ueber|kontakt|trust)|en\/(?:about|contact|trust))$/.test(path ?? '')) return <>{children}</>;
  return <SessionProvider>{children}</SessionProvider>;
}