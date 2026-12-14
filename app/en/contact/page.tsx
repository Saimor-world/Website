import { publicMetadata } from '@/lib/publicMetadata';
import ContactEditorial from '@/components/ContactEditorial';

export const metadata = publicMetadata(
  'en', { de: '/de/kontakt', en: '/en/contact' },
  'Get in touch | SAIMÔR',
  'What could work better? Contact Marius about a workflow, a project or a question about SAIMÔR, MÔRA or YORI.',
);

export default function Page() { return <ContactEditorial locale="en" />; }
