import { publicMetadata } from '@/lib/publicMetadata';
import AboutFounder from '@/components/AboutFounder';

export const metadata = publicMetadata(
  'de', { de: '/de/ueber', en: '/en/about' },
  'Marius – Gründer von SAIMÔR',
  'Marius, 26, aus Stuttgart, baut SAIMÔR allein. Sein Hintergrund liegt im IT-Systemmanagement und in der technischen Beratung.',
);

export default function Page() {
  return <AboutFounder locale="de" />;
}
