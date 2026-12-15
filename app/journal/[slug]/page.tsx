import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ArticleView from '@/components/ArticleView'
import Nav from '@/components/Nav'
import { getArticle, getNext, listSlugs } from '@/lib/journal-source'
import { siteUrl } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await listSlugs()).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const a = await getArticle(slug)
  if (!a) return {}
  const cover = a.cover?.src.startsWith('/') ? a.cover : undefined

  return {
    title: a.title.en,
    description: a.excerpt.en,
    alternates: { canonical: `/journal/${a.slug}` },
    openGraph: {
      type: 'article',
      url: `/journal/${a.slug}`,
      title: `${a.title.en} | Yara Jaber`,
      description: a.excerpt.en,
      publishedTime: a.date ?? undefined,
      tags: a.tags,
      images: cover ? [{ url: cover.src, alt: cover.alt.en }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${a.title.en} | Yara Jaber`,
      description: a.excerpt.en,
      images: cover ? [cover.src] : undefined,
    },
    robots: a.status === 'draft' ? { index: false, follow: false } : undefined,
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) notFound()
  const next = await getNext(slug)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title.en,
    description: article.excerpt.en,
    datePublished: article.date ?? undefined,
    keywords: article.tags.length > 0 ? article.tags.join(', ') : undefined,
    author: { '@type': 'Person', name: 'Yara Jaber', url: siteUrl },
    mainEntityOfPage: `${siteUrl}/journal/${article.slug}`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c') }}
      />
      <Nav />
      <main><ArticleView article={article} next={next} /></main>
    </>
  )
}