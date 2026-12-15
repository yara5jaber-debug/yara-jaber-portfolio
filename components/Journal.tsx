'use client'
import Link from 'next/link'
import { useState } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import JournalCover from './JournalCover'
import { digits } from '@/lib/projects'
import { formatDate, journalCategories, type ArticleSummary, type JournalCategory } from '@/lib/journal'
import '@/app/projects.css'
import '@/app/gallery.css'
import '@/app/journal.css'

// 06 / THE JOURNAL: featured article, category filters, asymmetric gallery. Data arrives as props.
function MetaRow({ a }: { a: ArticleSummary }) {
  const { t, lang } = usePrefs()
  const j = t.journalSection
  return (
    <ul className="jr-meta">
      <li>{j.categories[a.category]}</li>
      <li>{a.date ? <time dateTime={a.date}>{formatDate(a.date, lang)}</time> : j.undated}</li>
      <li>{digits(String(a.minutes[lang]), lang)} {j.minRead}</li>
    </ul>
  )
}

export default function Journal({ articles }: { articles: ArticleSummary[] }) {
  const { t, lang } = usePrefs()
  const j = t.journalSection
  const [cat, setCat] = useState<'all' | JournalCategory>('all')

  const featured = articles.find((a) => a.featured) ?? articles[0]
  const rest = featured ? articles.filter((a) => a.slug !== featured.slug) : []
  const chips = journalCategories.map((id) => ({ id, n: rest.filter((a) => a.category === id).length })).filter((c) => c.n > 0)
  const list = cat === 'all' ? rest : rest.filter((a) => a.category === cat)
  const num = (a: ArticleSummary) => digits(String(articles.findIndex((x) => x.slug === a.slug) + 1).padStart(2, '0'), lang)

  return (
    <section id="journal" className={`journal${lang === 'ar' ? ' journal-ar' : ''}`} aria-labelledby="journal-title">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex items-end gap-5 lg:gap-8">
          <Reveal><span className="pj-num" aria-hidden="true">{j.num}</span></Reveal>
          <div className="mb-2 flex flex-1 items-center gap-4 lg:mb-4">
            <Reveal delay={0.1}><p className="kicker">{j.label}</p></Reveal>
            <Reveal variant="line" delay={0.2} className="h-px flex-1 bg-fg/30" />
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <h2 id="journal-title" className="pj-title lg:col-span-7">
            <span className="pj-line"><Reveal as="span" variant="rise">{j.title[0]}</Reveal></span>
            <span className="pj-line pj-accent"><Reveal as="span" variant="rise" delay={0.12}>{j.title[1]}</Reveal></span>
          </h2>
          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9"><p className="pj-statement">{j.statement}</p></Reveal>
        </div>

        {!featured ? (
          <Reveal><p className="jr-empty"><span className="jr-empty-star" aria-hidden="true">✦</span>{j.empty}</p></Reveal>
        ) : (
          <>
            <Reveal>
              <article className="jr-feature">
                <Link href={`/journal/${featured.slug}`} tabIndex={-1} aria-hidden="true" className="jr-feature-cover"><JournalCover article={featured} n={num(featured)} decorative /></Link>
                <div className="jr-feature-body">
                  <div className="jr-flags">
                    <p className="kicker jr-featured-label">{j.featured}</p>
                    {featured.status === 'draft' && <span className="jr-draft">{j.draftBadge}</span>}
                  </div>
                  <h3 className="jr-feature-title">
                    <Link href={`/journal/${featured.slug}`} className="jr-link">{featured.title[lang]}</Link>
                  </h3>
                  <p className="jr-excerpt">{featured.excerpt[lang]}</p>
                  <MetaRow a={featured} />
                  <span className="jr-cta" aria-hidden="true">{j.read} <span className="jr-cta-arrow">→</span></span>
                </div>
              </article>
            </Reveal>

            {chips.length > 0 && (
              <div className="jr-filters" role="group" aria-label={j.filters}>
                <button type="button" className="jr-filter" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
                  {j.allLabel} <span className="jr-filter-count">{digits(String(rest.length), lang)}</span>
                </button>
                {chips.map((c) => (
                  <button key={c.id} type="button" className="jr-filter" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                    {j.categories[c.id]} <span className="jr-filter-count">{digits(String(c.n), lang)}</span>
                  </button>
                ))}
              </div>
            )}
            <p className="sr-only" aria-live="polite">{list.length} {j.results}</p>

            {list.length === 0 ? (
              <p className="jr-empty"><span className="jr-empty-star" aria-hidden="true">✦</span>{j.noneInCategory}</p>
            ) : (
              <Reveal>
                <ul key={cat} className="jr-grid" aria-label={j.list}>
                  {list.map((a, i) => (
                    <li key={a.id} className="jr-card" style={{ ['--i' as string]: i }}>
                      <article>
                        <JournalCover article={a} n={num(a)} decorative sizes="(min-width: 1024px) 50vw, 100vw" />
                        <div className="jr-flags">
                          <MetaRow a={a} />
                          {a.status === 'draft' && <span className="jr-draft">{j.draftBadge}</span>}
                        </div>
                        <h3 className="jr-card-title"><Link href={`/journal/${a.slug}`} className="jr-link">{a.title[lang]}</Link></h3>
                        <p className="jr-excerpt">{a.excerpt[lang]}</p>
                      </article>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </>
        )}

        <Reveal>
          <a href="#services" className="gal-next">
            <span className="kicker">{j.next}</span>
            <span className="gal-next-name">{t.nav.services}</span>
            <span aria-hidden="true" className="gal-next-arrow">↓</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}