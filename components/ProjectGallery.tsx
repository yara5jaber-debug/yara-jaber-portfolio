'use client'
import Link from 'next/link'
import { useState, type PointerEvent } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import MediaFrame from './MediaFrame'
import { digits } from '@/lib/projects'
import { publishedGalleryProjects, type PublishedGalleryProject } from '@/lib/gallery'
import '@/app/projects.css'
import '@/app/gallery.css'

const hostOf = (p: PublishedGalleryProject) => (p.links?.live ? new URL(p.links.live).host : '')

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
            <button key={m.file} type="button" className="stage-tab" aria-pressed={i === shot} onClick={() => onPick(i)}>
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
        <div className="flex items-end gap-5 lg:gap-8">
          <Reveal><span className="pj-num" aria-hidden="true">{g.num}</span></Reveal>
          <div className="mb-2 flex flex-1 items-center gap-4 lg:mb-4">
            <Reveal delay={0.1}><p className="kicker">{g.label}</p></Reveal>
            <Reveal variant="line" delay={0.2} className="h-px flex-1 bg-fg/30" />
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <h2 id="gallery-title" className="pj-title lg:col-span-7">
            <span className="pj-line"><Reveal as="span" variant="rise">{g.title[0]}</Reveal></span>
            <span className="pj-line pj-accent"><Reveal as="span" variant="rise" delay={0.12}>{g.title[1]}</Reveal></span>
          </h2>
          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9"><p className="pj-statement">{g.statement}</p></Reveal>
        </div>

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
                    onFocus={() => setActive(i)}
                    onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i) }}
                  >
                    <span className="gal-num">{digits(`0${i + 1}`.slice(-2), lang)}</span>
                    <span className="gal-name" dir="ltr">{p.name}</span>
                    <span className="gal-meta kicker">{p.category[lang]}</span>
                  </button>
                  {/* phones: the preview opens right under the selected name */}
                  <div className="gal-inline" hidden={i !== active}>
                    <Shots project={p} shot={shotOf(p)} onPick={pick(p)} sizes="100vw" />
                    <Detail project={p} />
                  </div>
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
              {current.stack.map((x, i) => <li key={x}><span>{`0${i + 1}`}</span>{x}</li>)}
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