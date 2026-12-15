'use client'
import Link from 'next/link'
import Nav from '@/components/Nav'
import { usePrefs } from '@/components/PrefsProvider'
import '@/app/projects.css'

export default function NotFound() {
  const { t, lang } = usePrefs()
  const nf = t.notFound

  return (
    <>
      <Nav />
      <main className={lang === 'ar' ? 'projects-ar' : undefined}>
        <section className="mx-auto flex min-h-[75svh] max-w-[1280px] flex-col justify-center px-6 pb-20 pt-32 lg:px-10" aria-labelledby="not-found-title">
          <div className="flex items-end gap-5 lg:gap-8">
            <span className="pj-num" aria-hidden="true">{nf.num}</span>
            <div className="mb-2 flex flex-1 items-center gap-4 lg:mb-4">
              <p className="kicker">{nf.label}</p>
              <span aria-hidden="true" className="h-px flex-1 bg-fg/30" />
            </div>
          </div>

          <h1 id="not-found-title" className="pj-title mt-10 lg:mt-14">
            <span className="pj-line">{nf.title[0]}</span>
            <span className="pj-line pj-accent">{nf.title[1]}</span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-relaxed text-muted">{nf.message}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/" className="btn btn-solid">
              {nf.home} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
            </Link>
            <Link href="/#projects" className="btn btn-ghost">{nf.projects}</Link>
          </div>
        </section>
      </main>
    </>
  )
}
