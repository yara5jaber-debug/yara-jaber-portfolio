'use client'
import Link from 'next/link'
import { useEffect } from 'react'
import Nav from '@/components/Nav'
import { usePrefs } from '@/components/PrefsProvider'
import '@/app/projects.css'

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t, lang } = usePrefs()
  const ep = t.errorPage

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <>
      <Nav />
      <main className={lang === 'ar' ? 'projects-ar' : undefined}>
        <section className="mx-auto flex min-h-[75svh] max-w-[1280px] flex-col justify-center px-6 pb-20 pt-32 lg:px-10" aria-labelledby="error-title">
          <div className="flex items-end gap-5 lg:gap-8">
            <span className="pj-num" aria-hidden="true">{ep.num}</span>
            <div className="mb-2 flex flex-1 items-center gap-4 lg:mb-4">
              <p className="kicker">{ep.label}</p>
              <span aria-hidden="true" className="h-px flex-1 bg-fg/30" />
            </div>
          </div>

          <h1 id="error-title" className="pj-title mt-10 lg:mt-14">
            <span className="pj-line">{ep.title[0]}</span>
            <span className="pj-line pj-accent">{ep.title[1]}</span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-relaxed text-muted">{ep.message}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button type="button" onClick={reset} className="btn btn-solid">{ep.retry}</button>
            <Link href="/" className="btn btn-ghost">{ep.home}</Link>
          </div>
        </section>
      </main>
    </>
  )
}
