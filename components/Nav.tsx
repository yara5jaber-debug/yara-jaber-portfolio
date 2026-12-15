'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { usePrefs } from './PrefsProvider'
import { site } from '@/lib/site'

const ids = ['home', 'about', 'projects', 'experience', 'journal', 'services', 'lab', 'contact'] as const
const tracked: readonly [string, (typeof ids)[number]][] = [
  ['home', 'home'],
  ['about', 'about'],
  ['projects', 'projects'],
  ['gallery', 'projects'],
  ['skills', 'projects'],
  ['experience', 'experience'],
  ['journal', 'journal'],
  ['services', 'services'],
  ['lab', 'lab'],
  ['contact', 'contact'],
]

export default function Nav() {
  const { t, theme, toggleLang, toggleTheme } = usePrefs()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('home')
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const elements = tracked
      .map(([elId, navId]) => {
        const el = document.getElementById(elId)
        return el ? { el, navId } : null
      })
      .filter((x): x is { el: HTMLElement; navId: (typeof ids)[number] } => x !== null)

    const update = () => {
      setScrolled(window.scrollY > 8)
      if (elements.length === 0) return

      const doc = document.documentElement
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        setActive(elements[elements.length - 1].navId)
        return
      }

      const threshold = window.innerHeight * 0.4
      let next: (typeof ids)[number] = elements[0].navId
      for (const item of elements) {
        if (item.el.getBoundingClientRect().top <= threshold) {
          next = item.navId
        }
      }
      setActive(next)
    }

    const schedule = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        update()
      })
    }

    update()
    const io = new IntersectionObserver(schedule, { threshold: [0, 0.25], rootMargin: '-35% 0px -55% 0px' })
    elements.forEach(({ el }) => io.observe(el))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
      io.disconnect()
    }
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const raf = requestAnimationFrame(() => {
      drawerRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuBtnRef.current?.focus()
        return
      }
      if (e.key !== 'Tab' || !headerRef.current) return
      const focusable = Array.from(
        headerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  // Sub-pages have no homepage sections to observe: highlight the parent item (none on /recruiter).
  const current = pathname.startsWith('/projects') ? 'projects' : pathname.startsWith('/journal') ? 'journal' : pathname.startsWith('/recruiter') ? '' : active
  const links = ids.map((id) => (
    <Link key={id} href={`/#${id}`} className="nav-link" aria-current={current === id ? 'true' : undefined} onClick={() => setOpen(false)}>{t.nav[id]}</Link>
  ))
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 top-20 z-30 bg-fg/20 backdrop-blur-[2px] xl:hidden"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}
      <header ref={headerRef} className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled || open ? 'border-b border-line bg-bg/95 backdrop-blur' : ''}`}>
        <div className="mx-auto flex h-20 max-w-[1280px] items-center gap-6 px-6 lg:px-10">
          <Link href="/#home" className="logo" aria-label={t.homeAria} dir="ltr">YJ<span className="text-accent">.</span></Link>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-line xl:block" />
          <nav aria-label="Primary" className="hidden items-center gap-8 xl:flex">{links}</nav>
          <div className="ms-auto flex items-center gap-2 xl:ms-0">
            <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={t.theme}>
              {theme === 'light'
                ? <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500Z" /></svg>
                : <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" /></svg>}
            </button>
            <button type="button" className="icon-btn px-3 text-sm font-medium" onClick={toggleLang} aria-label={t.langLabel}>{t.langShort}</button>
            {/* wrapper hides the button on phones: .btn sets display itself, so `hidden` cannot be put on the link directly */}
            <span className="hidden md:block"><a href={`mailto:${site.email}`} className="btn btn-solid whitespace-nowrap !py-2.5">{t.getInTouch}</a></span>
            <button ref={menuBtnRef} type="button" className="icon-btn xl:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={t.menu} onClick={() => setOpen((v) => !v)}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
            </button>
          </div>
        </div>
        {open && (
          <div ref={drawerRef} id="mobile-nav" role="dialog" aria-modal="true" aria-label={t.menu} className="menu-in border-t border-line bg-bg px-6 pb-6 xl:hidden">
            <nav aria-label="Mobile" className="mobile-links flex flex-col">{links}</nav>
            <a href={`mailto:${site.email}`} className="btn btn-solid mt-5 w-full justify-center" onClick={() => setOpen(false)}>{t.getInTouch}</a>
          </div>
        )}
      </header>
    </>
  )
}