import { journalArticles } from '@/lib/journal-data'
import { isVisible, minutesOf, sortArticles, type Article, type ArticleFull, type ArticleLink, type ArticleSummary } from '@/lib/journal'

// Data-access seam. Today: local data. Later: replace these bodies with Supabase queries
// (public read where status = 'published'; drafts and writes only for the authenticated admin). Callers stay unchanged.
const visible = async (): Promise<Article[]> => sortArticles(journalArticles.filter(isVisible))

const toSummary = (a: Article): ArticleSummary => ({
  id: a.id, slug: a.slug, status: a.status, featured: a.featured, category: a.category,
  date: a.date, title: a.title, excerpt: a.excerpt, tags: a.tags, cover: a.cover, coverVariant: a.coverVariant, minutes: minutesOf(a),
})

export async function listSummaries(): Promise<ArticleSummary[]> {
  return (await visible()).map(toSummary)
}
export async function listSlugs(): Promise<string[]> {
  return (await visible()).map((a) => a.slug)
}
export async function getArticle(slug: string): Promise<ArticleFull | null> {
  const a = (await visible()).find((x) => x.slug === slug)
  return a ? { ...a, minutes: minutesOf(a) } : null
}
export async function getNext(slug: string): Promise<ArticleLink | null> {
  const list = await visible()
  const i = list.findIndex((a) => a.slug === slug)
  const n = i >= 0 ? list[i + 1] : undefined
  return n ? { slug: n.slug, title: n.title, status: n.status } : null
}