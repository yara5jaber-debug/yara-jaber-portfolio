'use client'
import { useState } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import { digits } from '@/lib/projects'
import { approvedTestimonials } from '@/lib/testimonials'
import '@/app/projects.css'
import '@/app/services.css'

const items = approvedTestimonials()

// Renders nothing until approved testimonials exist in lib/testimonials.ts.
export default function Testimonials({ n }: { n: number }) {
  const { t, lang } = usePrefs()
  const m = t.testimonialsSection
  const [i, setI] = useState(0)
  if (items.length === 0) return null
  const at = Math.min(i, items.length - 1)
  const cur = items[at]
  const go = (d: number) => setI((x) => (x + d + items.length) % items.length)
  const num = (v: number) => digits(String(v).padStart(2, '0'), lang)

  return (
    <section id="testimonials" className={`testimonials${lang === 'ar' ? ' services-ar' : ''}`} aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex items-end gap-5 lg:gap-8">
          <Reveal><span className="pj-num" aria-hidden="true">{num(n)}</span></Reveal>
          <div className="mb-2 flex flex-1 items-center gap-4 lg:mb-4">
            <Reveal delay={0.1}><p className="kicker">{m.label}</p></Reveal>
            <Reveal variant="line" delay={0.2} className="h-px flex-1 bg-fg/30" />
          </div>
        </div>
        <h2 id="testimonials-title" className="pj-title mt-10 lg:mt-14">
          <span className="pj-line"><Reveal as="span" variant="rise">{m.title[0]}</Reveal></span>
          <span className="pj-line pj-accent"><Reveal as="span" variant="rise" delay={0.12}>{m.title[1]}</Reveal></span>
        </h2>

        <figure key={cur.id} className="tm-fig" aria-live="polite">
          <span className="tm-mark" aria-hidden="true">“</span>
          <blockquote className="tm-quote"><p>{cur.quote[lang]}</p></blockquote>
          <figcaption className="tm-by"><strong>{cur.author}</strong><span>{cur.role[lang]}</span></figcaption>
        </figure>

        {items.length > 1 && (
          <div className="tm-controls">
            <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label={m.prev}><span aria-hidden="true" className="rtl:-scale-x-100">←</span></button>
            <span className="kicker" aria-hidden="true">{num(at + 1)} / {num(items.length)}</span>
            <button type="button" className="icon-btn" onClick={() => go(1)} aria-label={m.next}><span aria-hidden="true" className="rtl:-scale-x-100">→</span></button>
          </div>
        )}
      </div>
    </section>
  )
}