'use client'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import CodeBlock from './CodeBlock'
import JournalCover from './JournalCover'
import { digits } from '@/lib/projects'
import { formatDate, type ArticleFull, type ArticleLink } from '@/lib/journal'
import '@/app/journal.css'

export default function ArticleView({ article, next }: { article: ArticleFull; next: ArticleLink | null }) {
  const { t, lang } = usePrefs()
  const j = t.journalSection
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = bar.current
    if (!el) return
    const on = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      el.style.setProperty('--p', String(max > 0 ? Math.min(1, h.scrollTop / max) : 0))
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])

  const firstP = article.body.findIndex((b) => b.type === 'p')
  const minutes = `${digits(String(article.minutes[lang]), lang)} ${j.minRead}`

  return (
    <article className={`jra${lang === 'ar' ? ' jra-ar' : ''}`} aria-labelledby="article-title">
      <div ref={bar} className="jra-progress" aria-hidden="true" />
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Link href="/#journal" className="jra-back"><span aria-hidden="true" className="inline-block rtl:-scale-x-100">←</span> {j.back}</Link>

        {article.status === 'draft' && <p className="jra-draft-note" role="note"><span className="jr-draft">{j.draftBadge}</span> {j.draftNote}</p>}

        <header className="jra-head">
          <p className="kicker jra-cat">{j.categories[article.category]}</p>
          <h1 id="article-title" className="jra-title">{article.title[lang]}</h1>
          <p className="jra-lede">{article.excerpt[lang]}</p>
        </header>

        <figure className="jra-cover">
          <JournalCover article={article} sizes="(min-width: 1280px) 1200px, 100vw" />
        </figure>

        <div className="jra-grid">
          <aside className="jra-aside" aria-label={j.details}>
            <dl>
              <div><dt className="kicker">{j.categoryLabel}</dt><dd>{j.categories[article.category]}</dd></div>
              <div><dt className="kicker">{j.dateLabel}</dt><dd>{article.date ? <time dateTime={article.date}>{formatDate(article.date, lang)}</time> : j.undated}</dd></div>
              <div><dt className="kicker">{j.readingLabel}</dt><dd>{minutes}</dd></div>
              {article.tags.length > 0 && (
                <div><dt className="kicker">{j.topicsLabel}</dt><dd dir="ltr" className="jra-tags">{article.tags.map((tag) => <span key={tag}>{tag}</span>)}</dd></div>
              )}
            </dl>
          </aside>

          <div className="jra-body">
            {article.body.map((b, i) => {
              const key = `${b.type}-${i}`
              if (b.type === 'h2') return <h2 key={key}>{b.text[lang]}</h2>
              if (b.type === 'quote') return <blockquote key={key} className="jra-quote"><p>{b.text[lang]}</p></blockquote>
              if (b.type === 'code') return <CodeBlock key={key} code={b.code} />
              return <p key={key} className={i === firstP ? 'jra-first' : undefined}>{b.text[lang]}</p>
            })}
          </div>
        </div>

        <Reveal>
          {next ? (
            <Link href={`/journal/${next.slug}`} className="jra-next">
              <span className="kicker">{j.nextArticle}</span>
              <span className="jra-next-name">{next.title[lang]}</span>
              <span aria-hidden="true" className="jra-next-arrow">→</span>
            </Link>
          ) : (
            <Link href="/#journal" className="jra-next">
              <span className="kicker">{j.back}</span>
              <span className="jra-next-name">{t.nav.journal}</span>
              <span aria-hidden="true" className="jra-next-arrow">→</span>
            </Link>
          )}
        </Reveal>
      </div>
    </article>
  )
}