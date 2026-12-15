import type { Article, ArticleBlock, CoverVariant, JournalCategory } from '@/lib/journal'

// PLACEHOLDER DRAFTS for design review only. Hidden in production builds.
// Delete them when real articles exist. Real articles: status 'published' + date + EN/AR title and excerpt.
// To add a cover image: put the file in /public/images/journal/ and set
//   cover: { src: '/images/journal/<slug>.jpg', alt: { en: '...', ar: '...' }, focus: '50% 50%' }
const placeholderExcerpt = {
  en: 'Placeholder text for design review only. Replace this draft with real writing before publishing.',
  ar: 'نص تجريبي لمراجعة التصميم فقط. استبدليه بكتابة حقيقية قبل النشر.',
}
const placeholderBody: ArticleBlock[] = [
  { type: 'p', text: { en: 'This is placeholder text used to preview the article layout. It is not real content.', ar: 'هذا نص تجريبي لمعاينة تخطيط المقال. وهو ليس محتوى حقيقياً.' } },
  { type: 'h2', text: { en: 'Placeholder heading', ar: 'عنوان تجريبي' } },
  { type: 'p', text: { en: 'A second placeholder paragraph shows line length, spacing and rhythm in the reading column.', ar: 'فقرة تجريبية ثانية تُظهر طول السطر والمسافات وإيقاع القراءة.' } },
  { type: 'quote', text: { en: 'Placeholder pull quote.', ar: 'اقتباس تجريبي بارز.' } },
  { type: 'p', text: { en: 'A closing placeholder paragraph after the quote.', ar: 'فقرة تجريبية ختامية بعد الاقتباس.' } },
  { type: 'code', code: '// Placeholder code sample\nconst isDraft = true' },
]

const draft = (id: string, category: JournalCategory, coverVariant: CoverVariant, en: string, ar: string, featured = false): Article => ({
  id, slug: id, status: 'draft', featured, category, coverVariant, date: null,
  title: { en: `Draft: ${en}`, ar: `مسودة: ${ar}` },
  excerpt: placeholderExcerpt, tags: [], body: placeholderBody,
})

export const journalArticles: Article[] = [
  draft('draft-featured-layout', 'engineering', 'orbit', 'featured article layout', 'تخطيط المقال المميز', true),
  draft('draft-gallery-card-a', 'engineering', 'constellation', 'gallery card A', 'بطاقة المعرض أ'),
  draft('draft-gallery-card-b', 'design', 'arc', 'gallery card B', 'بطاقة المعرض ب'),
  draft('draft-gallery-card-c', 'notes', 'grid', 'gallery card C', 'بطاقة المعرض ج'),
  draft('draft-gallery-card-d', 'design', 'bloom', 'gallery card D', 'بطاقة المعرض د'),
  draft('draft-gallery-card-e', 'notes', 'orbit', 'gallery card E', 'بطاقة المعرض هـ'),
]