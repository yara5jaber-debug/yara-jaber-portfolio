'use client'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import '@/app/about.css'

// 01 / ABOUT ME: editorial profile. All text lives in lib/i18n.ts (t.aboutSection).
export default function About() {
  const { t, lang } = usePrefs()
  const a = t.aboutSection
  const ar = lang === 'ar'

  return (
    <section id="about" className={`about${ar ? ' about-ar' : ''}`} aria-labelledby="about-title">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex items-end gap-5 lg:gap-8">
          <Reveal variant="up"><span className="about-num" aria-hidden="true">{a.num}</span></Reveal>
          <div className="mb-2 flex flex-1 items-center gap-4 lg:mb-4">
            <Reveal variant="up" delay={0.1}><p className="kicker">{a.label}</p></Reveal>
            <Reveal variant="line" delay={0.2} className="h-px flex-1 bg-fg/30" />
          </div>
        </div>

        <h1 id="about-title" className="about-title mt-10 lg:mt-14">
          <span className="about-line"><Reveal as="span" variant="rise">{a.title[0]}</Reveal></span>{' '}
          <span className="about-line about-accent"><Reveal as="span" variant="rise" delay={0.12}>{a.title[1]}</Reveal></span>
        </h1>

        <div className="section-content grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal><p className="about-lead">{a.lead}</p></Reveal>
            <Reveal delay={0.1}>
              <p className="kicker mt-6 text-muted">{a.vertical}</p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="about-body grid gap-6 md:grid-cols-2">
              <Reveal delay={0.1}><p>{a.p1}</p></Reveal>
              <Reveal delay={0.2}><p>{a.p2}</p></Reveal>
            </div>
            <dl className="about-info mt-10">
              {a.rows.map((row, i) => (
                <Reveal key={row.k} delay={i * 0.08} className="about-row">
                  <dt className="kicker">{row.k}</dt>
                  <dd dir={row.ltr ? 'ltr' : undefined}>{row.v}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
