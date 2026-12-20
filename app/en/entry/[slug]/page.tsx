import { notFound } from 'next/navigation';
import EntryArticle from '@/components/EntryArticle';
import SecurityGuide from '@/components/SecurityGuide';
import { entryContent } from '@/lib/entry-content';

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{finding?: string|string[]; report?: string|string[]}>;
};

export async function generateStaticParams() {
  return entryContent.en.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === 'security-check') return { title: 'Security Check – Saimôr', description: 'Inspect publicly available domain signals and explore the findings in an isolated workspace.' };
  const article = entryContent.en.find((item) => item.slug === slug);

  return {
    title: article ? `${article.title} – Saimôr` : 'Article not found – Saimôr',
    description: article?.excerpt ?? 'Article from Saimor entry layer',
  };
}

export default async function EntryArticlePageEn({ params, searchParams }: Props) {
  const { slug } = await params;

  if (slug === 'security-check') {
    const {finding,report}=await searchParams;
    return <><SecurityGuide locale="en" restore={report==="tab"} finding={typeof finding==='string'?finding:undefined}/><EntryArticle locale="en" slug="security-check" embedded/></>;
  }
  const article = entryContent.en.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return <EntryArticle locale="en" slug={slug} />;
}

