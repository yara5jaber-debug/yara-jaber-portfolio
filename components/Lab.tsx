'use client'

import Link from 'next/link'
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import AccessControlLab from './lab/AccessControlLab'
import BrandContrastLab from './lab/BrandContrastLab'
import RtlInspector from './lab/RtlInspector'
import { digits } from '@/lib/projects'
import { labKinds, safeUrl, type Experiment, type LabKind } from '@/lib/lab'
import '@/app/lab.css'

// Fallback generative line art when an experiment has no inline interactive workbench.
function Art({ kind }: { kind: LabKind | 'empty' }) {
  return (
    <svg viewBox="0 0 400 300" className="lab-art" aria-hidden="true">
      {kind === 'creative' && (
        <g transform="translate(200 150)">
          {[0, 30, 60].map((a) => (
            <ellipse key={a} rx="124" ry="44" transform={`rotate(${a})`} opacity=".42" />
          ))}
          <circle cx="0" cy="0" r="4" className="st" />
        </g>
      )}
      {kind === 'technical' && (
        <g opacity=".45">
          {[60, 120, 180, 240].map((y) => (
            <line key={y} x1="40" y1={y} x2="360" y2={y} strokeDasharray="3 5" />
          ))}
          {[100, 200, 300].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="40" x2={x} y2="260" opacity=".5" />
              <circle cx={x} cy={90 + i * 50} r="6" className="st" />
            </g>
          ))}
        </g>
      )}
      {kind === 'interface' && (
        <g opacity=".45">
          <rect x="64" y="48" width="272" height="204" rx="10" />
          <line x1="64" y1="88" x2="336" y2="88" />
          <rect x="88" y="112" width="108" height="114" rx="4" />
          <line x1="216" y1="126" x2="312" y2="126" />
          <line x1="216" y1="152" x2="292" y2="152" />
          <circle cx="90" cy="68" r="3" className="st" />
        </g>
      )}
      {kind === 'empty' && (
        <g transform="translate(200 150)" opacity=".35">
          <ellipse className="lab-spin" rx="105" ry="46" transform="rotate(-14)" />
          <ellipse rx="72" ry="72" strokeDasharray="3 6" />
          <path className="st" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" />
        </g>
      )}
    </svg>
  )
}

function InteractiveWorkbench({ experiment }: { experiment: Experiment }) {
  switch (experiment.interactive) {
    case 'rtl':
      return <RtlInspector />
    case 'contrast':
      return <BrandContrastLab />
    case 'rbac':
      return <AccessControlLab />
    default:
      return null
  }
}

export default function Lab({ n, experiments }: { n: number; experiments: Experiment[] }) {
  const { t, lang } = usePrefs()
  const l = t.labSection
  const [kind, setKind] = useState<'all' | LabKind>('all')
  const [id, setId] = useState<string | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  const railButtons = useRef<(HTMLButtonElement | null)[]>([])
  const num = (v: number) => digits(String(v).padStart(2, '0'), lang)

  const kinds = labKinds.filter((k) => experiments.some((e) => e.kind === k))
  const list = kind === 'all' ? experiments : experiments.filter((e) => e.kind === kind)
  const cur = list.find((e) => e.id === id) ?? list[0]
  const isInteractive = Boolean(cur?.interactive)
  const demo = safeUrl(cur?.demoUrl)
  const repo = safeUrl(cur?.repoUrl)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = stage.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }

  const onRailKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (list.length <= 1) return
    let nextIndex: number | null = null
    if (e.key === 'ArrowDown') nextIndex = (index + 1) % list.length
    else if (e.key === 'ArrowUp') nextIndex = (index - 1 + list.length) % list.length
    else if (e.key === 'Home') nextIndex = 0
    else if (e.key === 'End') nextIndex = list.length - 1

    if (nextIndex === null) return
    e.preventDefault()
    const target = list[nextIndex]
    if (!target) return
    setId(target.id)
    railButtons.current[nextIndex]?.focus()
  }

  return (
    <section id="lab" className={`lab${lang === 'ar' ? ' lab-ar' : ''}`} aria-labelledby="lab-title">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <SectionHeader as="h1"
          num={num(n)}
          label={l.label}
          titleId="lab-title"
          title={l.title}
          statement={l.statement}
        />

        {kinds.length > 1 && (
          <div className="lab-filters-wrap">
            <div className="lab-filters" role="group" aria-label={l.filters}>
              <button
                type="button"
                className="lab-filter"
                aria-pressed={kind === 'all'}
                onClick={() => {
                  setKind('all')
                  setId(null)
                }}
              >
                {l.all}
              </button>
              {kinds.map((k) => (
                <button
                  key={k}
                  type="button"
                  className="lab-filter"
                  aria-pressed={kind === k}
                  onClick={() => {
                    setKind(k)
                    setId(null)
                  }}
                >
                  {l.kinds[k]}
                </button>
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              {digits(String(list.length), lang)} {l.results}
            </p>
          </div>
        )}

        <div className="lab-grid">
          {list.length > 0 && (
            <ul className="lab-rail" aria-label={l.list}>
              {list.map((e, i) => {
                const on = e.id === cur?.id
                return (
                  <li key={e.id}>
                    <Reveal delay={i * 0.07}>
                      <button
                        ref={(el) => {
                          railButtons.current[i] = el
                        }}
                        type="button"
                        className={`lab-spec${on ? ' is-on' : ''}`}
                        aria-pressed={on}
                        onClick={() => setId(e.id)}
                        onKeyDown={(ev) => onRailKeyDown(ev, i)}
                      >
                        <span className="lab-spec-num" aria-hidden="true">{num(i + 1)}</span>
                        <span className="lab-spec-name">{e.title[lang]}</span>
                        <span className="lab-spec-kind kicker">{l.kinds[e.kind]}</span>
                      </button>
                    </Reveal>
                  </li>
                )
              })}
            </ul>
          )}

          <div className={list.length === 0 ? 'lab-solo' : undefined}>
            <div
              ref={stage}
              className={`lab-stage${isInteractive ? ' lab-stage-interactive' : ' is-empty'}`}
              onPointerMove={onMove}
            >
              {isInteractive && cur ? (
                <InteractiveWorkbench key={cur.id} experiment={cur} />
              ) : (
                <>
                  <Art kind={cur ? cur.kind : 'empty'} />
                  <span className="lab-stage-tag kicker" aria-hidden="true">
                    {cur ? l.stages[cur.stage] : '—'}
                  </span>
                </>
              )}
            </div>

            {cur ? (
              <div key={cur.id} className="lab-detail" aria-live="polite">
                <div className="lab-flags">
                  <p className="kicker lab-kind">{l.kinds[cur.kind]} · {l.stages[cur.stage]}</p>
                  {cur.status === 'draft' && <span className="lab-draft">{l.draftBadge}</span>}
                </div>
                <h3 className="lab-title">{cur.title[lang]}</h3>
                <p className="lab-summary">{cur.summary[lang]}</p>
                {cur.status === 'draft' && <p className="lab-note" role="note">{l.draftNote}</p>}
                {cur.stack.length > 0 && (
                  <>
                    <p className="kicker lab-label">{l.stackLabel}</p>
                    <ul className="lab-stack" dir="ltr">{cur.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                  </>
                )}
                {(demo || repo) && (
                  <ul className="lab-links">
                    {demo && (
                      <li>
                        <a href={demo} target="_blank" rel="noopener noreferrer" className="link-u">
                          {l.demo}<span className="sr-only"> {l.newTab}</span>
                        </a>
                      </li>
                    )}
                    {repo && (
                      <li>
                        <a href={repo} target="_blank" rel="noopener noreferrer" className="link-u">
                          {l.repo}<span className="sr-only"> {l.newTab}</span>
                        </a>
                      </li>
                    )}
                  </ul>
                )}
              </div>
            ) : (
              <p className="lab-empty">
                <span aria-hidden="true">✦</span>
                {experiments.length === 0 ? l.empty : l.noneInKind}
              </p>
            )}
          </div>
        </div>

        <Reveal>
          <Link href="/contact" className="gal-next">
            <span className="kicker">{l.next}</span>
            <span className="gal-next-name">{t.nav.contact}</span>
            <span aria-hidden="true" className="gal-next-arrow">↓</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
