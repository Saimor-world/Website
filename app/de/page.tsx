import { publicMetadata } from '@/lib/publicMetadata';
import LivingForestWorld from '@/components/LivingForestWorld';

export const metadata = publicMetadata(
  'de', { de: '/de', en: '/en' },
  'SAIMÔR – Make work fun again.',
  'SAIMÔR OS verbindet Post, Aufgaben und Termine. Entdecke, wie MÔRA Änderungen sichtbar macht, YORI Kundenaufträge begleitet und Studio Ideen umsetzt.',
);

export default function Page() {
  return (
    <>
      <LivingForestWorld locale="de" />
    </>
  );
}
