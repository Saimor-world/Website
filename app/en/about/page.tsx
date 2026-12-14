import { publicMetadata } from '@/lib/publicMetadata';
import AboutFounder from '@/components/AboutFounder';

export const metadata = publicMetadata(
  'en', { de: '/de/ueber', en: '/en/about' },
  'Marius – Founder of SAIMÔR',
  'Marius, 26, from Stuttgart, is building SAIMÔR on his own. His background is in IT systems management and technical consulting.',
);

export default function Page() {
  return <AboutFounder locale="en" />;
}
