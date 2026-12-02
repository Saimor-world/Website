import type { Metadata } from 'next';
import TrustPage from '@/components/TrustPage';

export const metadata: Metadata = {
  title: 'Trust & Safety – Saimôr',
  description: 'What applies at SAIMÔR today: EU hosting, encrypted connections, anonymous analytics only with consent, disclosed AI models and approvals by you.',
};

export default function TrustPageEn() {
  return <TrustPage locale="en" />;
}
