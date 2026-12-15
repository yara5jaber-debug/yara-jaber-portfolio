'use client'
import Image from 'next/image'
import type { CSSProperties, PointerEvent } from 'react'
import portraitImg from '@/public/images/yara-portrait.jpg'
import { usePrefs } from './PrefsProvider'
import Signature from './Signature'
import TechStrip from './TechStrip'
import { site } from '@/lib/site'

const d = (s: string) => ({ '--d': s }) as CSSProperties

export default function Hero() {
  const { t, lang } = usePrefs()
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', String(((e.clientX - r.left) / r.width - 0.5) * 2))
    e.currentTarget.style.setProperty('--py', String(((e.clientY - r.top) / r.height - 0.5) * 2))
  }
  const social = [['Email', `mailto:${site.email}`], ['LinkedIn', site.linkedin], ['GitHub', site.github]] as const

  return (
    <section id="home" className="hero relative min-h-svh overflow-hidden" onPointerMove={onMove}>
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-svh max-w-[1280px] items-center gap-12 px-6 pb-14 pt-28 lg:grid-cols-12 lg:gap-6 lg:px-10">
        <div className="lg:col-span-7">
          <div className="rv flex items-center gap-4" style={d('0s')}>
            <p className="kicker">{t.kicker}</p>
            <span aria-hidden="true" className="hidden h-px w-24 bg-fg/60 sm:block" />
          </div>
          <h1 className="mt-6">
            <Signature words={t.name} variant="hero" script={lang === 'ar' ? 'arabic' : 'latin'} size="clamp(64px, 11.5vw, 156px)" />
          </h1>
          <p className="rv mt-9 max-w-md border-s-2 border-accent ps-4 text-lg leading-relaxed" style={d('.55s')}>{t.intro}</p>
          <div className="rv mt-8 flex flex-wrap items-center gap-3" style={d('.7s')}>
            <a href="#projects" className="btn btn-solid">{t.explore} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">↗</span></a>
            <a href="#about" className="btn btn-ghost">{t.about}</a>
            {/* Temporarily disabled until the verified final CV PDF is ready for deployment. */}
            <button
              type="button"
              disabled
              aria-label={`${t.cv} — ${t.cvPending}`}
              title={t.cvPending}
              className="ms-2 cursor-not-allowed text-sm font-medium text-muted opacity-75"
            >
              {t.cv}
            </button>
          </div>
          <div className="rv mt-12" style={d('.85s')}><TechStrip /></div>
        </div>

        <div className="flex flex-col items-center gap-9 lg:col-span-5 lg:items-end lg:pe-8">
          <div className="portrait rv" style={d('.35s')}>
            <div className="portrait-back" aria-hidden="true" />
            <div className="portrait-frame">
              <Image
                src={site.portrait.src}
                alt={t.portraitAlt}
                fill
                priority
                placeholder={portraitImg.blurDataURL ? 'blur' : undefined}
                blurDataURL={portraitImg.blurDataURL}
                sizes="(min-width: 1024px) 340px, 72vw"
                className="object-cover"
                style={{ objectPosition: site.portrait.focus }}
              />
            </div>
            <svg className="portrait-orbit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><ellipse className="draw" cx="50" cy="50" rx="49" ry="47" /></svg>
            <svg className="portrait-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0C12.8 7.200 16.800 11.200 24 12C16.800 12.800 12.800 16.800 12 24C11.200 16.800 7.200 12.800 0 12C7.200 11.200 11.200 7.200 12 0Z" /></svg>
          </div>
          <ul className="rv flex gap-6 text-sm font-medium" style={d('1s')}>
            {social.map(([label, href]) => (
              <li key={label}><a className="link-u" href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} dir="ltr">{label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}