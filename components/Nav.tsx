'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { usePrefs } from './PrefsProvider'
import { site } from '@/lib/site'

const ids = ['home', 'about', 'projects', 'experience', 'journal', 'contact'] as const

export default function Nav() {
  const { t, theme, toggleLang, toggleTheme } = usePrefs()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // On a case-study page there are no homepage sections to observe, so "Projects" is the active item.
  const current = pathname.startsWith('/projects') ? 'projects' : active
  const links = ids.map((id) => (
    <Link key={id} href={`/#${id}`} className="nav-link" aria-current={current === id ? 'true' : undefined} onClick={() => setOpen(false)}>{t.nav[id]}</Link>
  ))
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled || open ? 'border-b border-line bg-bg/90 backdrop-blur' : ''}`}>
      <div className="mx-auto flex h-20 max-w-[1280px] items-center gap-6 px-6 lg:px-10">
        <Link href="/#home" className="logo" aria-label={t.homeAria} dir="ltr">YJ<span className="text-accent">.</span></Link>
        <span aria-hidden="true" className="hidden h-px flex-1 bg-line lg:block" />
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">{links}</nav>
        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={t.theme}>
            {theme === 'light'
              ? <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20 14.5A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500Z" /></svg>
              : <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" /></svg>}
          </button>
          <button type="button" className="icon-btn px-3 text-sm font-medium" onClick={toggleLang} aria-label={t.langLabel}>{t.langShort}</button>
          {/* wrapper hides the button on phones: .btn sets display itself, so `hidden` cannot be put on the link directly */}
          <span className="hidden md:block"><a href={`mailto:${site.email}`} className="btn btn-solid whitespace-nowrap !py-2.5">{t.getInTouch}</a></span>
          <button type="button" className="icon-btn lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={t.menu} onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-nav" className="menu-in border-t border-line px-6 pb-6 lg:hidden">
          <nav aria-label="Mobile" className="mobile-links flex flex-col">{links}</nav>
          <a href={`mailto:${site.email}`} className="btn btn-solid mt-5 w-full justify-center">{t.getInTouch}</a>
        </div>
      )}
    </header>
  )
}