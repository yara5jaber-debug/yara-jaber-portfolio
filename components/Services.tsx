'use client'
import Link from 'next/link'
import { useState } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import { digits } from '@/lib/projects'
import { services } from '@/lib/services'
import '@/app/projects.css'
import '@/app/gallery.css'
import '@/app/services.css'

export default function Services({ n }: { n: number }) {
  const { t, lang } = usePrefs()
  const s = t.servicesSection
  const [id, setId] = useState(services[0].id)
  const sv = services.find((x) => x.id === id) ?? services[0]
  const idx = services.findIndex((x) => x.id === sv.id)
  const num = (v: number) => digits(String(v).padStart(2, '0'), lang)

  return (
    <section id="services" className={`services${lang === 'ar' ? ' services-ar' : ''}`} aria-labelledby="services-title">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex items-end gap-5 lg:gap-8">
          <Reveal><span className="pj-num" aria-hidden="true">{num(n)}</span></Reveal>
          <div className="mb-2 flex flex-1 items-center gap-4 lg:mb-4">
            <Reveal delay={0.1}><p className="kicker">{s.label}</p></Reveal>
            <Reveal variant="line" delay={0.2} className="h-px flex-1 bg-fg/30" />
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <h1 id="services-title" className="pj-title lg:col-span-7">
            <span className="pj-line"><Reveal as="span" variant="rise">{s.title[0]}</Reveal></span>
            <span className="pj-line pj-accent"><Reveal as="span" variant="rise" delay={0.12}>{s.title[1]}</Reveal></span>
          </h1>
          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9"><p className="pj-statement">{s.statement}</p></Reveal>
        </div>

        <div className="sv-grid">
          <ul className="sv-list" aria-label={s.list}>
            {services.map((x, i) => {
              const on = x.id === sv.id
              return (
                <li key={x.id}>
                  <Reveal delay={i * 0.07}>
                    <button type="button" className={`sv-item${on ? ' is-on' : ''}`} aria-pressed={on} onClick={() => setId(x.id)}>
                      <span className="sv-num" aria-hidden="true">{num(i + 1)}</span>
                      <span className="sv-name">{x.title[lang]}</span>
                      <span className="sv-arrow" aria-hidden="true">→</span>
                    </button>
                  </Reveal>
                </li>
              )
            })}
          </ul>

          <div key={sv.id} className="sv-panel" aria-live="polite">
            <p className="kicker sv-kicker">{num(idx + 1)} — {sv.title[lang]}</p>
            <p className="sv-summary">{sv.summary[lang]}</p>

            <p className="kicker sv-label">{s.covers}</p>
            <ul className="sv-covers">{sv.covers.map((c) => <li key={c.en}>{c[lang]}</li>)}</ul>

            <p className="kicker sv-label">{s.stack}</p>
            <ul className="sv-stack" dir="ltr">{sv.stack.map((k) => <li key={k}>{k}</li>)}</ul>

            <p className="kicker sv-label">{s.seenIn}</p>
            <ul className="sv-proj-list">
              {sv.projects.map((p) => (
                <li key={p.name}>
                  <Link href={p.href} className="sv-proj">
                    <span className="sv-proj-name" dir="ltr">{p.name}</span>
                    <span aria-hidden="true" className="sv-proj-arrow">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Reveal>
          <p className="sv-cta">
            <span>{s.cta}</span>
            <a href="#contact" className="link-u">{s.ctaLink}</a>
          </p>
        </Reveal>
        <Reveal>
          <Link href="/lab" className="gal-next">
            <span className="kicker">{s.next}</span>
            <span className="gal-next-name">{t.nav.lab}</span>
            <span aria-hidden="true" className="gal-next-arrow">↓</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}