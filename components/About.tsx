'use client'
import Image from 'next/image'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import { site } from '@/lib/site'
import '@/app/about.css'

// 01 / ABOUT ME: editorial profile. All text lives in lib/i18n.ts (t.aboutSection); the portrait comes from lib/site.ts.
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

        <h2 id="about-title" className="about-title mt-10 lg:mt-14">
          <span className="about-line"><Reveal as="span" variant="rise">{a.title[0]}</Reveal></span>
          <span className="about-line about-accent"><Reveal as="span" variant="rise" delay={0.12}>{a.title[1]}</Reveal></span>
        </h2>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <figure className={`about-figure lg:col-span-4 ${ar ? 'lg:mt-28' : 'lg:mt-8'}`}>
            <div className="about-stack">
              <div className="about-frame" aria-hidden="true" />
              <Reveal variant="clip" className="about-photo">
                <Image src={site.portrait.src} alt={t.portraitAlt} fill sizes="(min-width: 1024px) 320px, 70vw" className="about-img" style={{ objectPosition: site.portrait.focus }} />
              </Reveal>
            </div>
            <figcaption className="about-cap kicker">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0C12.8 7.2 16.8 11.2 24 12C16.8 12.8 12.8 16.8 12 24C11.2 16.8 7.2 12.8 0 12C7.2 11.2 11.2 7.2 12 0Z" /></svg>
              {t.location}
            </figcaption>
            <span className="about-vert kicker" aria-hidden="true">{a.vertical}</span>
          </figure>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal><p className="about-lead">{a.lead}</p></Reveal>
            <div className="about-body mt-8 grid gap-6 md:grid-cols-2">
              <Reveal delay={0.1}><p>{a.p1}</p></Reveal>
              <Reveal delay={0.2}><p>{a.p2}</p></Reveal>
            </div>
            <Reveal delay={0.1}><p className="about-close mt-8">{a.close}</p></Reveal>

            <dl className="about-info mt-12">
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