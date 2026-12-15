'use client'
import { useRef, useState, type KeyboardEvent, type PointerEvent, type TouchEvent } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import MediaFrame from './MediaFrame'
import ProjectLinks from './ProjectLinks'
import { digits, type Project } from '@/lib/projects'
import '@/app/projects.css'
import '@/app/shot-nav.css'

function Stack({ stack }: { stack: string[] }) {
  return (
    <ul className="pj-stack" dir="ltr" aria-label="Technologies">
      {stack.map((x) => <li key={x}>{x}</li>)}
    </ul>
  )
}

const pad = (n: number) => `0${n}`.slice(-2)

function Chevron({ next = false }: { next?: boolean }) {
  return (
    <svg className={`pj-chev${next ? ' pj-chev-next' : ''}`} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  )
}

// Composition A (TALAQ): oversized upright title on one side; the screenshots are layered on the other.
// One screenshot is in front; the two behind it are clickable. Previous/next buttons sit BELOW the frames (never over a
// screenshot), work with the keyboard (Tab, then arrow keys) and with a swipe on touch screens.
function Layered({ project }: { project: Project }) {
  const { t, lang } = usePrefs()
  const s = t.projectsSection
  const rtl = lang === 'ar'
  const media = project.media
  const n = media.length
  const [active, setActive] = useState(0)
  const touchX = useRef<number | null>(null)
  const go = (d: number) => setActive((a) => (a + d + n) % n)
  const at = (k: number) => media[(active + k) % n]

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', String(((e.clientX - r.left) / r.width - 0.5) * 2))
    e.currentTarget.style.setProperty('--my', String(((e.clientY - r.top) / r.height - 0.5) * 2))
  }
  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') go(rtl ? -1 : 1)
    else if (e.key === 'ArrowLeft') go(rtl ? 1 : -1)
  }
  const onTouchEnd = (e: TouchEvent<HTMLElement>) => {
    const start = touchX.current
    touchX.current = null
    if (start === null) return
    const dx = e.changedTouches[0].clientX - start
    if (Math.abs(dx) > 40) go((dx < 0 ? 1 : -1) * (rtl ? -1 : 1))
  }
  const sizes = '(min-width: 1024px) 55vw, 100vw'

  return (
    <article className="pj pj-layered" aria-labelledby={`${project.slug}-name`}>
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="pj-eyebrow"><span className="pj-index">{digits(project.number, lang)}</span><span className="kicker">{project.category[lang]}</span></div>
          </Reveal>
          <h3 id={`${project.slug}-name`} className="pj-name pj-name-upright" dir="ltr">
            <span className="pj-mask"><Reveal as="span" variant="rise">{project.name}</Reveal></span>
          </h3>
          <Reveal delay={0.1}><p className="pj-summary">{project.summary[lang]}</p></Reveal>
          <Reveal delay={0.15}>
            <ul className="pj-highlights">{project.highlights[lang].map((h) => <li key={h}>{h}</li>)}</ul>
          </Reveal>
          <Reveal delay={0.2}><Stack stack={project.stack} /></Reveal>
          <Reveal delay={0.25}><ProjectLinks project={project} /></Reveal>
        </div>

        <div className="lg:col-span-7" onKeyDown={onKey}>
          <div className="pj-stage-layered" onPointerMove={onMove}>
            <Reveal className="layer layer-main">
              <div className="layer-move" onTouchStart={(e) => { touchX.current = e.touches[0].clientX }} onTouchEnd={onTouchEnd}>
                <div key={active} className="frame-swap">
                  <MediaFrame media={at(0)} domain={project.domain} sizes={sizes} priority={active === 0} />
                </div>
              </div>
            </Reveal>
            {n > 1 && (
              <Reveal delay={0.12} className="layer layer-a">
                <div className="layer-move">
                  <MediaFrame media={at(1)} domain={project.domain} sizes="(min-width: 1024px) 28vw, 50vw" />
                  <button type="button" className="layer-hit" aria-label={`${s.showShot}: ${at(1).caption[lang]}`} onClick={() => go(1)} />
                </div>
              </Reveal>
            )}
            {n > 2 && (
              <Reveal delay={0.24} className="layer layer-b">
                <div className="layer-move">
                  <MediaFrame media={at(2)} domain={project.domain} sizes="(min-width: 1024px) 24vw, 50vw" />
                  <button type="button" className="layer-hit" aria-label={`${s.showShot}: ${at(2).caption[lang]}`} onClick={() => go(2)} />
                </div>
              </Reveal>
            )}
            {project.notes?.map((note, i) => <span key={i} className={`note note-${i + 1} kicker`} aria-hidden="true">{note[lang]}</span>)}
          </div>

          {n > 1 && (
            <div className="pj-ctrl" role="group" aria-label={s.controls}>
              <button type="button" className="pj-ctrl-btn" aria-label={s.prev} onClick={() => go(-1)}><Chevron /></button>
              <div className="pj-ctrl-count">
                <p className="pj-ctrl-top" aria-live="polite">
                  <span className="pj-ctrl-num">{digits(pad(active + 1), lang)} / {digits(pad(n), lang)}</span>
                  <span className="pj-ctrl-cap">{media[active].caption[lang]}</span>
                </p>
                <div className="pj-bars" aria-hidden="true">
                  {media.map((m, i) => <span key={`${m.file}-${i}`} data-on={i === active} />)}
                </div>
              </div>
              <button type="button" className="pj-ctrl-btn" aria-label={s.nextShot} onClick={() => go(1)}><Chevron next /></button>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

// Composition B (EduTrack): full-width italic title, one large preview you can switch between
// (tabs), then a numbered feature index beside the summary and links.
function Stage({ project }: { project: Project }) {
  const { t, lang } = usePrefs()
  const [active, setActive] = useState(0)
  return (
    <article className="pj pj-stage" aria-labelledby={`${project.slug}-name`}>
      <Reveal>
        <div className="pj-eyebrow"><span className="pj-index">{digits(project.number, lang)}</span><span className="kicker">{project.category[lang]}</span></div>
      </Reveal>
      <h3 id={`${project.slug}-name`} className="pj-name pj-name-italic" dir="ltr">
        <span className="pj-mask"><Reveal as="span" variant="rise">{project.name}</Reveal></span>
      </h3>

      <Reveal className="mt-10 lg:mt-14">
        <div key={active} className="frame-swap">
          <MediaFrame media={project.media[active]} domain={project.domain} sizes="(min-width: 1280px) 1200px, 100vw" priority={active === 0} />
        </div>
      </Reveal>
      <div className="stage-tabs" role="group" aria-label={t.projectsSection.previews}>
        {project.media.map((m, i) => (
          <button key={`${m.file}-${i}`} type="button" className="stage-tab" aria-pressed={i === active} onClick={() => setActive(i)}>
            <span className="kicker">{digits(`0${i + 1}`, lang)}</span>
            <span>{m.caption[lang]}</span>
          </button>
        ))}
      </div>

      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal><p className="pj-summary">{project.summary[lang]}</p></Reveal>
          <Reveal delay={0.1}><Stack stack={project.stack} /></Reveal>
          <Reveal delay={0.15}><ProjectLinks project={project} /></Reveal>
        </div>
        <ol className="pj-index-list lg:col-span-6 lg:col-start-7">
          {project.highlights[lang].map((h, i) => (
            <li key={h}>
              <Reveal delay={i * 0.08} className="pj-index-item">
                <span className="pj-index-num">{digits(`0${i + 1}`, lang)}</span>
                <span>{h}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </article>
  )
}

export default function ProjectShowcase({ project }: { project: Project }) {
  return project.layout === 'layered' ? <Layered project={project} /> : <Stage project={project} />
}