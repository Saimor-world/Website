import { publicMetadata } from '@/lib/publicMetadata';
import LivingForestWorld from '@/components/LivingForestWorld';

export const metadata = publicMetadata(
  'en', { de: '/de', en: '/en' },
  'SAIMÔR – Make work fun again.',
  'SAIMÔR OS brings mail, tasks and meetings together. See how MÔRA highlights changes, YORI helps manage client projects and Studio brings ideas to life.',
);

export default function Page() {
  return (
    <>
      <LivingForestWorld locale="en" />
    </>
  );
}
