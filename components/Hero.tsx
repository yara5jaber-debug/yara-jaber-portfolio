'use client'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import heroPortrait from '@/public/images/yara-hero-profile.webp'
import { usePrefs } from './PrefsProvider'
import Signature from './Signature'
import TechStrip from './TechStrip'
import { site } from '@/lib/site'

const d = (s: string) => ({ '--d': s }) as CSSProperties

export default function Hero() {
  const { t, lang } = usePrefs()
  const social = [['Email', `mailto:${site.email}`], ['LinkedIn', site.linkedin], ['GitHub', site.github]] as const
  const kickerParts = t.kicker.split(' | ')

  return (
    <section id="home" className="hero relative min-h-[82svh] overflow-hidden">
      <div className="relative mx-auto grid min-h-[82svh] max-w-[1280px] items-center gap-10 px-6 pb-12 pt-28 lg:grid-cols-12 lg:gap-6 lg:px-10">
        <div className="lg:col-span-7">
          <div className="rv flex items-center gap-4" style={d('0s')}>
            <p className="kicker flex flex-wrap items-center gap-x-2 gap-y-1">
              {kickerParts.map((part, i) => (
                <span key={part} className="inline-flex items-center gap-2">
                  <bdi dir={/^[A-Za-z0-9.\-+#/\s()]+$/.test(part) ? 'ltr' : undefined}>{part}</bdi>
                  {i < kickerParts.length - 1 && <span aria-hidden="true" className="opacity-50">|</span>}
                </span>
              ))}
            </p>
            <span aria-hidden="true" className="hidden h-px w-20 bg-fg/40 sm:block" />
          </div>
          <h1 className="mt-6">
            <Signature words={t.name} script={lang === 'ar' ? 'arabic' : 'latin'} size="clamp(60px, 10.5vw, 144px)" />
          </h1>
          <p className="rv mt-8 max-w-md border-s-2 border-accent ps-4 text-lg leading-relaxed" style={d('.2s')}>{t.intro}</p>
          <div className="rv mt-8 flex flex-wrap items-center gap-3" style={d('.3s')}>
            <a href="#projects" className="btn btn-solid">{t.explore} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">↗</span></a>
            <a href="#about" className="btn btn-ghost">{t.about}</a>
            <a href={site.cv} download="Yara-Hamed-Jaber-CV.pdf" className="ms-2 text-sm font-medium text-muted underline underline-offset-4 transition-colors hover:text-accent">
              {t.cv}
            </a>
          </div>
          <div className="rv mt-10" style={d('.4s')}><TechStrip /></div>
        </div>

        <div className="flex flex-col items-center gap-7 lg:col-span-5 lg:items-end lg:pe-4">
          <div className="portrait">
            <div className="portrait-back" aria-hidden="true" />
            <div className="portrait-frame">
              <Image
                src={heroPortrait}
                alt={t.portraitAlt}
                fill
                priority
                fetchPriority="high"
                placeholder={heroPortrait.blurDataURL ? 'blur' : undefined}
                sizes="(min-width: 1024px) 340px, 72vw"
                className="object-cover"
                style={{ objectPosition: '50% 25%' }}
              />
            </div>
          </div>
          <ul className="rv flex gap-6 text-sm font-medium" style={d('.45s')}>
            {social.map(([label, href]) => (
              <li key={label}><a className="link-u" href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} dir="ltr">{label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
