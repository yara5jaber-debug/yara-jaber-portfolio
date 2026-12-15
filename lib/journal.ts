
import type { Lang } from '@/lib/i18n'

export type Localized = Record<Lang, string>

export type ArticleStatus = 'draft' | 'published'

export const journalCategories = [
  'engineering',
  'design',
  'notes',
] as const

export type JournalCategory = (typeof journalCategories)[number]

export type ArticleBlock =
  | { type: 'h2' | 'p' | 'quote'; text: Localized }
  | { type: 'code'; code: string }

export const coverVariants = [
  'orbit',
  'constellation',
  'arc',
  'grid',
  'bloom',
] as const

export type CoverVariant = (typeof coverVariants)[number]

// Future Supabase columns:
// cover_url, cover_alt, cover_focus, cover_variant.
export type ArticleCover = {
  src: string
  alt: Localized
  focus?: string
}

// Mirrors a future Supabase row.
export type Article = {
  id: string
  slug: string
  status: ArticleStatus
  featured?: boolean
  category: JournalCategory
  date: string | null
  title: Localized
  excerpt: Localized
  tags: string[]
  cover?: ArticleCover
  coverVariant?: CoverVariant
  body: ArticleBlock[]
  readingMinutes?: number
}

export type ArticleSummary = Omit<
  Article,
  'body' | 'readingMinutes'
> & {
  minutes: Record<Lang, number>
}

export type ArticleFull = Article & {
  minutes: Record<Lang, number>
}

export type ArticleLink = Pick<
  Article,
  'slug' | 'title' | 'status'
>

// Drafts are previewable in development only.
export const SHOW_DRAFTS =
  process.env.NODE_ENV !== 'production'

export const isVisible = (a: Article): boolean => {
  if (a.status === 'draft') return SHOW_DRAFTS

  return Boolean(
    a.slug.trim() &&
    a.date &&
    !Number.isNaN(Date.parse(a.date)) &&
    a.title.en.trim() &&
    a.title.ar.trim() &&
    a.excerpt.en.trim() &&
    a.excerpt.ar.trim()
  )
}

// Newest first; undated drafts retain authored order.
export const sortArticles = (list: Article[]): Article[] =>
  [...list].sort((a, b) =>
    (b.date ?? '').localeCompare(a.date ?? '')
  )

const words = (s: string) =>
  s.trim().split(/\s+/).filter(Boolean).length

const minutesFor = (a: Article, lang: Lang) => {
  if (a.readingMinutes) return a.readingMinutes

  const text = a.body
    .map((b) => (b.type === 'code' ? '' : b.text[lang]))
    .join(' ')

  return Math.max(
    1,
    Math.ceil(words(text) / (lang === 'ar' ? 180 : 220))
  )
}

export const minutesOf = (
  a: Article
): Record<Lang, number> => ({
  en: minutesFor(a, 'en'),
  ar: minutesFor(a, 'ar'),
})

export const formatDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(
    lang === 'ar' ? 'ar' : 'en',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }
  ).format(new Date(iso))

// Provides a stable branded cover variant for each article.
export const coverVariantFor = (
  a: { slug: string; coverVariant?: CoverVariant }
): CoverVariant => {
  if (a.coverVariant) return a.coverVariant

  let h = 0

  for (const c of a.slug) {
    h = (h * 31 + c.charCodeAt(0)) >>> 0
  }

  return coverVariants[h % coverVariants.length]
}
