import { notFound } from 'next/navigation';
import EntryArticle from '@/components/EntryArticle';
import ScanPage from '@/components/ScanPage';
import SecurityGuide from '@/components/SecurityGuide';
import { entryContent } from '@/lib/entry-content';

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{finding?: string|string[]; report?: string|string[]; wall_token?: string|string[]}>;
};

export async function generateStaticParams() {
  const staticSlugs = entryContent.de.map((article) => ({ slug: article.slug }));
  // security-check is dynamic (client-side), include it so the route is known
  const hasScan = staticSlugs.some((s) => s.slug === 'security-check');
  return hasScan ? staticSlugs : [...staticSlugs, { slug: 'security-check' }];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === 'security-check') {
    return {
      title: 'Security Check – Saimôr',
      description:
        'Was sieht man über dein Unternehmen von außen? Kostenloser Domain-Audit in Sekunden.',
    };
  }
  const article = entryContent.de.find((item) => item.slug === slug);
  return {
    title: article ? `${article.title} – Saimôr` : 'Artikel nicht gefunden – Saimôr',
    description: article?.excerpt ?? 'Artikel aus dem Saimor Einstieg',
  };
}

export default async function EntryArticlePageDe({ params, searchParams }: Props) {
  const { slug } = await params;

  if (slug === 'security-check') {
    const {finding,report,wall_token}=await searchParams;
    if(typeof wall_token==='string'&&wall_token)return <ScanPage locale="de"/>;
    return <><SecurityGuide locale="de" restore={report==="tab"} finding={typeof finding==='string'?finding:undefined}/><EntryArticle locale="de" slug="security-check" embedded/></>;
  }

  const article = entryContent.de.find((item) => item.slug === slug);
  if (!article) {
    notFound();
  }

  return <EntryArticle locale="de" slug={slug} />;
}

