'use client'
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type TouchEvent } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import MediaFrame from './MediaFrame'
import ProjectLinks from './ProjectLinks'
import { digits, type Project } from '@/lib/projects'
import '@/app/projects.css'
import '@/app/shot-nav.css'

const AUTO_INTERVAL_MS = 4000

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

function PlayPauseIcon({ paused }: { paused: boolean }) {
  return paused ? (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l10-6.5-10-6.5z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <rect x="6.5" y="5.5" width="3.5" height="13" rx="1" />
      <rect x="14" y="5.5" width="3.5" height="13" rx="1" />
    </svg>
  )
}

function useCarousel(count: number, rtl: boolean) {
  const [active, setActive] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [hoverPaused, setHoverPaused] = useState(false)
  const [focusPaused, setFocusPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const touchX = useRef<number | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const paused = count <= 1 || userPaused || hoverPaused || focusPaused || reducedMotion

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActive((a) => (a + 1) % count)
    }, AUTO_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [count, paused])

  const go = (delta: number, manual = false) => {
    if (manual) setUserPaused(true)
    setActive((a) => (a + delta + count) % count)
  }

  const goTo = (index: number, manual = false) => {
    if (manual) setUserPaused(true)
    setActive(((index % count) + count) % count)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (count <= 1) return
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(rtl ? -1 : 1, true)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(rtl ? 1 : -1, true)
    } else if (e.key === 'Home') {
      e.preventDefault()
      goTo(0, true)
    } else if (e.key === 'End') {
      e.preventDefault()
      goTo(count - 1, true)
    }
  }

  const onTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchX.current = e.touches[0].clientX
  }

  const onTouchEnd = (e: TouchEvent<HTMLElement>) => {
    const start = touchX.current
    touchX.current = null
    if (start === null || count <= 1) return
    const dx = e.changedTouches[0].clientX - start
    if (Math.abs(dx) > 40) go((dx < 0 ? 1 : -1) * (rtl ? -1 : 1), true)
  }

  const onBlurCapture = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setFocusPaused(false)
    }
  }

  return {
    active,
    userPaused,
    togglePause: () => setUserPaused((p) => !p),
    go,
    goTo,
    regionProps: {
      onKeyDown,
      onMouseEnter: () => setHoverPaused(true),
      onMouseLeave: () => setHoverPaused(false),
      onFocusCapture: () => setFocusPaused(true),
      onBlurCapture,
    },
    touchProps: { onTouchStart, onTouchEnd },
  }
}

function EditorialControls({
  project,
  active,
  userPaused,
  onPrev,
  onNext,
  onSelect,
  onTogglePause,
}: {
  project: Project
  active: number
  userPaused: boolean
  onPrev: () => void
  onNext: () => void
  onSelect: (index: number) => void
  onTogglePause: () => void
}) {
  const { t, lang } = usePrefs()
  const s = t.projectsSection
  const n = project.media.length
  if (n <= 1) return null

  return (
    <div className="pj-ctrl" role="group" aria-label={s.controls}>
      <button type="button" className="pj-ctrl-btn" aria-label={s.prev} onClick={onPrev}>
        <Chevron />
      </button>
      <div className="pj-ctrl-count">
        <p className="pj-ctrl-top" aria-live="polite">
          <span className="pj-ctrl-num">{digits(pad(active + 1), lang)} / {digits(pad(n), lang)}</span>
          <span className="pj-ctrl-cap">{project.media[active].caption[lang]}</span>
        </p>
        <div className="pj-bars" role="group" aria-label={s.previews}>
          {project.media.map((m, i) => (
            <button
              key={`${m.file}-${i}`}
              type="button"
              className="pj-bar-btn"
              data-on={i === active}
              aria-pressed={i === active}
              aria-label={`${s.showShot}: ${m.caption[lang]}`}
              onClick={() => onSelect(i)}
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        className="pj-ctrl-btn"
        aria-pressed={userPaused}
        aria-label={userPaused ? s.resumeAuto : s.pauseAuto}
        title={userPaused ? s.resumeAuto : s.pauseAuto}
        onClick={onTogglePause}
      >
        <PlayPauseIcon paused={userPaused} />
      </button>
      <button type="button" className="pj-ctrl-btn" aria-label={s.nextShot} onClick={onNext}>
        <Chevron next />
      </button>
    </div>
  )
}

// Composition A (TALAQ): editorial details on one side; single-frame auto carousel on the other (zero overlapping images).
function Layered({ project }: { project: Project }) {
  const { lang } = usePrefs()
  const media = project.media
  const carousel = useCarousel(media.length, lang === 'ar')
  const sizes = '(min-width: 1024px) 58vw, 100vw'

  return (
    <article className="pj pj-layered" aria-labelledby={`${project.slug}-name`}>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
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

        <div className="lg:col-span-7" {...carousel.regionProps}>
          <div className="pj-carousel-stage" {...carousel.touchProps}>
            <div key={carousel.active} className="frame-swap">
              <MediaFrame media={media[carousel.active]} domain={project.domain} sizes={sizes} priority={carousel.active === 0} />
            </div>
          </div>

          <EditorialControls
            project={project}
            active={carousel.active}
            userPaused={carousel.userPaused}
            onPrev={() => carousel.go(-1, true)}
            onNext={() => carousel.go(1, true)}
            onSelect={(idx) => carousel.goTo(idx, true)}
            onTogglePause={carousel.togglePause}
          />
        </div>
      </div>
    </article>
  )
}

// Composition B (EduTrack): full-width italic title, single-frame auto carousel + tabs, then numbered feature index.
function Stage({ project }: { project: Project }) {
  const { t, lang } = usePrefs()
  const carousel = useCarousel(project.media.length, lang === 'ar')

  return (
    <article className="pj pj-stage" aria-labelledby={`${project.slug}-name`}>
      <Reveal>
        <div className="pj-eyebrow"><span className="pj-index">{digits(project.number, lang)}</span><span className="kicker">{project.category[lang]}</span></div>
      </Reveal>
      <h3 id={`${project.slug}-name`} className="pj-name pj-name-italic" dir="ltr">
        <span className="pj-mask"><Reveal as="span" variant="rise">{project.name}</Reveal></span>
      </h3>

      <div className="mt-10 lg:mt-14" {...carousel.regionProps}>
        <Reveal>
          <div className="pj-carousel-stage" {...carousel.touchProps}>
            <div key={carousel.active} className="frame-swap">
              <MediaFrame media={project.media[carousel.active]} domain={project.domain} sizes="(min-width: 1280px) 1200px, 100vw" priority={carousel.active === 0} />
            </div>
          </div>
        </Reveal>

        <EditorialControls
          project={project}
          active={carousel.active}
          userPaused={carousel.userPaused}
          onPrev={() => carousel.go(-1, true)}
          onNext={() => carousel.go(1, true)}
          onSelect={(idx) => carousel.goTo(idx, true)}
          onTogglePause={carousel.togglePause}
        />

        <div className="stage-tabs" role="group" aria-label={t.projectsSection.previews}>
          {project.media.map((m, i) => (
            <button key={`${m.file}-${i}`} type="button" className="stage-tab" aria-pressed={i === carousel.active} onClick={() => carousel.goTo(i, true)}>
              <span className="kicker">{digits(`0${i + 1}`, lang)}</span>
              <span>{m.caption[lang]}</span>
            </button>
          ))}
        </div>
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
