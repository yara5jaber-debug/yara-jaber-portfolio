'use client'
import Link from 'next/link'
import { useState, type PointerEvent } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import MediaFrame from './MediaFrame'
import SectionHeader from './SectionHeader'
import { digits } from '@/lib/projects'
import { publishedGalleryProjects, type PublishedGalleryProject } from '@/lib/gallery'
import '@/app/projects.css'
import '@/app/gallery.css'

const hostOf = (p: PublishedGalleryProject) => {
  if (!p.links?.live) return ''
  try {
    return new URL(p.links.live).host
  } catch {
    return ''
  }
}

// Text + links for one project.
function Detail({ project }: { project: PublishedGalleryProject }) {
  const { t, lang } = usePrefs()
  const g = t.gallerySection
  return (
    <div className="gal-detail">
      <p className="gal-summary">{project.summary[lang]}</p>
      {project.features && (
        <ul className="pj-highlights" aria-label={g.features}>
          {project.features[lang].map((f) => <li key={f}>{f}</li>)}
        </ul>
      )}
      <ul className="pj-stack" dir="ltr" aria-label="Technologies">
        {project.stack.map((x) => <li key={x}>{x}</li>)}
      </ul>
      <div className="pj-links">
        {project.links?.live
          ? <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{g.live} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">↗</span></a>
          : <span className="kicker gal-none">{g.noLive}</span>}
        {project.links?.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="link-u text-sm font-medium">{g.code}</a>}
        {project.detailsHref && <Link href={project.detailsHref} className="link-u text-sm font-medium">{g.details}</Link>}
      </div>
    </div>
  )
}

// A project's screenshot, plus a small switcher when it has more than one view.
function Shots({ project, shot, onPick, sizes }: { project: PublishedGalleryProject; shot: number; onPick: (i: number) => void; sizes: string }) {
  const { t, lang } = usePrefs()
  const media = project.media
  return (
    <>
      <div key={`${project.slug}-${shot}`} className="frame-swap">
        <MediaFrame media={media[shot]} domain={hostOf(project)} sizes={sizes} />
      </div>
      {media.length > 1 && (
        <div className="stage-tabs gal-tabs" role="group" aria-label={t.gallerySection.views}>
          {media.map((m, i) => (
            <button key={`${project.slug}-${m.file}-${i}`} type="button" className="stage-tab" aria-pressed={i === shot} onClick={() => onPick(i)}>
              <span className="kicker">{digits(`0${i + 1}`, lang)}</span>
              <span>{m.caption[lang]}</span>
            </button>
          ))}
        </div>
      )}
    </>
  )
}

// 03 / MORE WORK. An exhibition-style index: oversized project names on one side, a sticky preview stage on the other
// (on phones the preview opens under the selected name). Data comes from lib/gallery.ts, text from lib/i18n.ts.
export default function ProjectGallery() {
  const { t, lang } = usePrefs()
  const g = t.gallerySection
  const items = publishedGalleryProjects
  const [active, setActive] = useState(0)
  const [shots, setShots] = useState<Record<string, number>>({})
  if (items.length === 0) return null
  const current = items[Math.min(active, items.length - 1)]
  const shotOf = (p: PublishedGalleryProject) => Math.min(shots[p.slug] ?? 0, p.media.length - 1)
  const pick = (p: PublishedGalleryProject) => (i: number) => setShots((s) => ({ ...s, [p.slug]: i }))

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--gx', String(((e.clientX - r.left) / r.width - 0.5) * 2))
    e.currentTarget.style.setProperty('--gy', String(((e.clientY - r.top) / r.height - 0.5) * 2))
  }

  return (
    <section id="gallery" className={`gallery${lang === 'ar' ? ' gallery-ar' : ''}`} aria-labelledby="gallery-title">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <SectionHeader num={g.num} label={g.label} titleId="gallery-title" title={g.title} statement={g.statement} />

        <div className="gal-grid">
          <ol className="gal-list" aria-label={g.index}>
            {items.map((p, i) => (
              <li key={p.slug} className={`gal-row${i === active ? ' is-active' : ''}`}>
                <Reveal delay={i * 0.08}>
                  <button
                    type="button"
                    className="gal-btn"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => {
                      const btns = e.currentTarget.closest('.gal-list')?.querySelectorAll<HTMLButtonElement>('.gal-btn')
                      if (!btns || btns.length === 0) return
                      if (e.key === 'ArrowDown') {
                        e.preventDefault()
                        const next = (i + 1) % btns.length
                        btns[next].focus()
                        setActive(next)
                      } else if (e.key === 'ArrowUp') {
                        e.preventDefault()
                        const prev = (i - 1 + btns.length) % btns.length
                        btns[prev].focus()
                        setActive(prev)
                      } else if (e.key === 'Home') {
                        e.preventDefault()
                        btns[0].focus()
                        setActive(0)
                      } else if (e.key === 'End') {
                        e.preventDefault()
                        const last = btns.length - 1
                        btns[last].focus()
                        setActive(last)
                      }
                    }}
                    onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i) }}
                  >
                    <span className="gal-num">{digits(`0${i + 1}`.slice(-2), lang)}</span>
                    <span className="gal-name" dir="ltr">{p.name}</span>
                    <span className="gal-meta kicker">{p.category[lang]}</span>
                  </button>
                  {/* phones: only mount the active preview under the selected name to avoid duplicate hidden DOM trees */}
                  {i === active && (
                    <div className="gal-inline">
                      <Shots project={p} shot={shotOf(p)} onPick={pick(p)} sizes="100vw" />
                      <Detail project={p} />
                    </div>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>

          {/* large screens: one sticky stage that follows the selection */}
          <div className="gal-stage" onPointerMove={onMove} aria-live="polite">
            <div className="gal-parallax">
              <Shots project={current} shot={shotOf(current)} onPick={pick(current)} sizes="(min-width: 1024px) 42vw, 100vw" />
            </div>
            <ol className="gal-notes" dir="ltr" aria-hidden="true">
              {current.stack.map((x, i) => <li key={`${x}-${i}`}><span>{String(i + 1).padStart(2, '0')}</span>{x}</li>)}
            </ol>
            <Detail project={current} />
          </div>
        </div>

        <Reveal>
          <a href="#skills" className="gal-next">
            <span className="kicker">{g.next}</span>
            <span className="gal-next-name">{t.skillsSection.name}</span>
            <span aria-hidden="true" className="gal-next-arrow">↓</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}